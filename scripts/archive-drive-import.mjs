// Run locally with Node 22+, never in the browser. Archive only; no deletes.
import { createClient } from "@supabase/supabase-js";
import { gzipSync, gunzipSync } from "node:zlib";
import { createHash, randomUUID } from "node:crypto";
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key || new URL(url).hostname !== "gkwphadbveiyjcwiiizw.supabase.co") throw new Error("Configure the correct project and server-side credentials");
const db = createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
const bucket = "private-import-archive";
const prefix = new Date().toISOString().replaceAll(":","-")+"-"+randomUUID();
const hash = b => createHash("sha256").update(b).digest("hex");
const check = r => {if(r.error) throw r.error; return r.data;};
const existing = check(await db.storage.listBuckets()).find(b=>b.id===bucket);
if(existing?.public) throw new Error("Archive bucket must be private");
if(!existing) check(await db.storage.createBucket(bucket,{public:false}));
const store = async (name, data) => {
 const raw=Buffer.from(JSON.stringify(data));
 const zip=gzipSync(raw);
 const path=prefix+"/"+name+".json.gz";
 check(await db.storage.from(bucket).upload(path,zip,{contentType:"application/gzip",upsert:false}));
 const downloaded=Buffer.from(await check(await db.storage.from(bucket).download(path)).arrayBuffer());
 if(hash(downloaded)!==hash(zip)||!gunzipSync(downloaded).equals(raw)) throw new Error("Archive verification failed: "+path);
 return {path,sha256:hash(zip),raw_sha256:hash(raw),bytes:zip.length};
};
const manifest={project:"gkwphadbveiyjcwiiizw",created_at:new Date().toISOString(),tables:[]};
for(const [table,pk] of [["drive_question_import_documents","drive_id"],["drive_question_import_candidates","id"]]){
 const count=async()=>{const r=await db.from(table).select(pk,{count:"exact",head:true});check(r);return r.count;};
 const before=await count();
 let cursor=null,total=0;const parts=[];
 while(true){
  let q=db.from(table).select("*").order(pk).limit(table.endsWith("documents")?5:100);
  if(cursor!==null)q=q.gt(pk,cursor);
  const rows=check(await q);if(!rows.length)break;
  parts.push(await store(table+"-"+parts.length,rows));
  total+=rows.length;cursor=rows.at(-1)[pk];
 }
 if(total!==before||await count()!==before)throw new Error("Source count changed: "+table);
 manifest.tables.push({table,pk,count:total,parts});
}
const result=await store("manifest",manifest);
console.log(JSON.stringify(result));
// Counts and round-trip hashes are not a consistent snapshot. Pause import/review
// writers and verify source hashes against the archive before any future deletion.
