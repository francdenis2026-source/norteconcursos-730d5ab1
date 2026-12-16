// Administrative read-only audit; never use the service key in a browser.
import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { compareArticles } from "./compare-auxiliary-laws.mjs";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in a trusted terminal");
const db = createClient(url, key, {auth:{persistSession:false,autoRefreshToken:false}});
const slugs = process.argv.slice(2);
let query = db.from("legal_courses").select("id,slug,legal_review").order("slug");
if (slugs.length) query = query.in("slug",slugs);
const {data:courses,error} = await query;
if (error) throw error;
if (slugs.length && courses.length !== new Set(slugs).size) throw new Error("Missing courses");
for (const course of courses) {
  const source = course.legal_review?.auxiliary_repository;
  if (!source || course.slug === "direito-constitucional-cf" || course.slug === "budapeste") {
    console.log(JSON.stringify({slug:course.slug, status:"skipped", reason:!source?"no_pinned_source":"requires_section_aware_parser",legalValidation:false}));
    continue;
  }
  try {
  if (source?.repository !== "ctresb/leis" || !/^[a-f0-9]{40}$/.test(source.blob_sha)) throw new Error("Invalid pinned source for "+course.slug);
  const response = await fetch("https://api.github.com/repos/ctresb/leis/git/blobs/"+source.blob_sha, {headers:{Accept:"application/vnd.github+json",...(process.env.GITHUB_TOKEN ? {Authorization:"Bearer "+process.env.GITHUB_TOKEN}: {})},signal:AbortSignal.timeout(60000)});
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
  } catch (error) {
    process.exitCode = 1;
    console.error(JSON.stringify({slug:course.slug,status:"error",message:error instanceof Error ? error.message : String(error),legalValidation:false}));
  }
}
