import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { normalizeLibrarySearch } from "@/lib/librarySearch";

type Art = { n: string; p: string[]; r?: string };
type Doc = { fonte: string; baixado: string; s: { t: string; arts: Art[] }[] };

const fileId = (id: string) => id.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const cache = new Map<string, Doc>();

/** Texto compilado da lei, por título e capítulo, com artigos retráteis e busca. Carregado só quando aberto. */
export function LawFullText({ lawId, sourceUrl }: { lawId: string; sourceUrl: string | null }) {
  const [doc, setDoc] = useState<Doc | null | "missing">(cache.get(lawId) ?? null);
  const [q, setQ] = useState("");
  const [all, setAll] = useState<boolean | null>(null);

  useEffect(() => {
    setQ("");
    setAll(null);
    const hit = cache.get(lawId);
    if (hit) return setDoc(hit);
    setDoc(null);
    let alive = true;
    fetch(`/leis-edital/${fileId(lawId)}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<Doc>) : Promise.reject(new Error(String(r.status)))))
      .then((d) => {
        cache.set(lawId, d);
        if (alive) setDoc(d);
      })
      .catch(() => alive && setDoc("missing"));
    return () => {
      alive = false;
    };
  }, [lawId]);

  const term = normalizeLibrarySearch(q.trim());
  const sections = useMemo(() => {
    if (!doc || doc === "missing") return [];
    if (!term) return doc.s;
    return doc.s
      .map((s) => ({ ...s, arts: s.arts.filter((a) => normalizeLibrarySearch(`${a.n} ${a.r ?? ""} ${a.p.join(" ")}`).includes(term)) }))
      .filter((s) => s.arts.length);
  }, [doc, term]);
  const total = sections.reduce((n, s) => n + s.arts.length, 0);

  if (doc === null) return <p className="pel-note">Carregando o texto da lei…</p>;
  if (doc === "missing")
    return (
      <p className="pel-note">
        O texto desta lei ainda não está disponível dentro da plataforma.
        {sourceUrl && (
          <>
            {" "}
            <a href={sourceUrl} target="_blank" rel="noreferrer">Abra a lei na íntegra na fonte oficial</a>.
          </>
        )}
      </p>
    );

  return (
    <section className="plt" aria-label="Texto da lei">
      <div className="plt-bar">
        <label className="pel-search">
          <Search aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar no texto (ex.: art. 33, fiança, prisão)" aria-label="Buscar no texto da lei" />
        </label>
        <span>{total} {total === 1 ? "artigo" : "artigos"}</span>
        <button type="button" onClick={() => setAll((v) => !(v ?? false))}>{all ? "Recolher tudo" : "Expandir tudo"}</button>
      </div>
      {!total && <p className="pel-note">Nenhum artigo com “{q}”.</p>}
      {sections.map((s, i) => (
        <details key={`${s.t}-${i}`} className="plt-sec" open={!!term || (all ?? (sections.length === 1 || i === 0))}>
          <summary>
            <span>{s.t || "Disposições"}</span>
            <small>{s.arts.length} {s.arts.length === 1 ? "artigo" : "artigos"}</small>
          </summary>
          {s.arts.map((a) => (
            <article key={a.n} className="plt-art">
              {a.r && <small className="plt-rub">{a.r}</small>}
              <h4>{a.n}</h4>
              {a.p.map((p, k) => (
                <p key={k} data-k={/^§|^Parágrafo/i.test(p) ? "par" : /^[IVXLC]+\s*[-–]/.test(p) ? "inc" : /^[a-z]\)/.test(p) ? "ali" : /^Pena/i.test(p) ? "pena" : undefined}>
                  {p}
                </p>
              ))}
            </article>
          ))}
        </details>
      ))}
      <p className="pel-foot">
        Texto compilado de normas.leg.br{doc.baixado ? `, baixado em ${doc.baixado.split("-").reverse().join("/")}` : ""}. Confira a vigência na{" "}
        {doc.fonte ? <a href={doc.fonte} target="_blank" rel="noreferrer">fonte oficial</a> : "fonte oficial"} antes da prova.
      </p>
    </section>
  );
}
