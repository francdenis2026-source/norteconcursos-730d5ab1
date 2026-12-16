// Administrative read-only audit; never use the service key in a browser.
import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { compareArticles } from "./compare-auxiliary-laws.mjs";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in a trusted terminal");
const db = createClient(url, key, {auth:{persistSession:false,autoRefreshToken:false}});
const slugs = ["codigo-penal","codigo-processo-penal","drogas"];
const {data:courses,error} = await db.from("legal_courses").select("id,slug,legal_review").in("slug",slugs);
if (error) throw error;
if (courses.length !== slugs.length) throw new Error("Missing courses");
for (const course of courses) {
  const source = course.legal_review?.auxiliary_repository;
  if (source?.repository !== "ctresb/leis" || !/^[a-f0-9]{40}$/.test(source.blob_sha)) throw new Error("Invalid pinned source for "+course.slug);
  const response = await fetch("https://api.github.com/repos/ctresb/leis/git/blobs/"+source.blob_sha, {headers:{Accept:"application/vnd.github+json"}});
  if (!response.ok) throw new Error("GitHub HTTP "+response.status);
  const blob = await response.json();
  if (blob.encoding !== "base64") throw new Error("Unexpected blob encoding");
  const bytes = Buffer.from(blob.content,"base64");
  const hash = createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
  if (hash !== source.blob_sha) throw new Error("Blob integrity mismatch");
  const units = [];
  for (let offset=0;;offset+=500) {
    const {data,error} = await db.from("legal_course_units").select("unit_key,content_status,body_text").eq("course_id",course.id).order("unit_key").range(offset,offset+499);
    if (error) throw error;
    units.push(...data);
    if (data.length<500) break;
  }
  const report = compareArticles(bytes.toString("utf8"),units);
  console.log(JSON.stringify({slug:course.slug,blobSha:hash,...report}));
}
