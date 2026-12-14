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
const canonical = value => Array.isArray(value) ? value.map(canonical) : value !== null && typeof value === "object" ? Object.fromEntries(Object.keys(value).sort().map(k => [k,canonical(value[k])])) : value;
const rowBytes = row => JSON.stringify(canonical(row))+"\n";
const manifest={format_version:2,project:"gkwphadbveiyjcwiiizw",created_at:new Date().toISOString(),tables:[]};
for(const [table,pk] of [["drive_question_import_documents","drive_id"],["drive_question_import_candidates","id"]]){
 const count=async()=>{const r=await db.from(table).select(pk,{count:"exact",head:true});check(r);return r.count;};
 const before=await count();
 let cursor=null,total=0;const parts=[]; const sourceHash=createHash("sha256");
 while(true){
  let q=db.from(table).select("*").order(pk).limit(table.endsWith("documents")?5:100);
  if(cursor!==null)q=q.gt(pk,cursor);
  const rows=check(await q);if(!rows.length)break;
  for(const row of rows) sourceHash.update(rowBytes(row));
  parts.push(await store(table+"-"+parts.length,rows));
  total+=rows.length;cursor=rows.at(-1)[pk];
 }
 if(total!==before||await count()!==before)throw new Error("Source count changed: "+table);
 manifest.tables.push({table,pk,count:total,source_sha256:sourceHash.digest("hex"),parts});
}
// Re-read every archived part and the entire source in primary-key order.
for (const entry of manifest.tables) {
 const archiveHash=createHash("sha256"); let archived=0;
 for(const part of entry.parts){
  const zip=Buffer.from(await check(await db.storage.from(bucket).download(part.path)).arrayBuffer());
  const raw=gunzipSync(zip);
  if(hash(zip)!==part.sha256||hash(raw)!==part.raw_sha256) throw new Error("Invalid archive part");
  for(const row of JSON.parse(raw.toString("utf8"))){archiveHash.update(rowBytes(row)); archived++;}
 }
 const liveHash=createHash("sha256"); let cursor=null, live=0;
 while(true){
  let q=db.from(entry.table).select("*").order(entry.pk).limit(entry.table.endsWith("documents")?5:100);
  if(cursor!==null) q=q.gt(entry.pk,cursor);
  const rows=check(await q); if(!rows.length)break;
  for(const row of rows)liveHash.update(rowBytes(row));
  live+=rows.length;cursor=rows.at(-1)[entry.pk];
 }
 if(archived!==entry.count||live!==entry.count||archiveHash.digest("hex")!==entry.source_sha256||liveHash.digest("hex")!==entry.source_sha256)throw new Error("Source/archive mismatch: "+entry.table);
}
manifest.verified_at=new Date().toISOString();
manifest.consistency="two-pass comparison; not a transactional snapshot";
manifest.deletion_authorized=false;
const result=await store("manifest",manifest);
console.log(JSON.stringify(result));
// Counts and round-trip hashes are not a consistent snapshot. Pause import/review
// writers and verify source hashes against the archive before any future deletion.
