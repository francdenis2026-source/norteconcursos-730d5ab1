import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download, Hash, Loader2, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { QuestionCodeLookup } from "@/components/questions/QuestionCodeLookup";
import "@/styles/question-codes-page.css";

export const Route = createFileRoute("/dashboard/question-codes")({
  head: () => ({ meta: [{ title: "Códigos das questões | Norte Concursos" }] }),
  component: QuestionCodesPage,
});

type Row = { subject: string; topic: string | null; code: string; preview: string };
const PAGE = 200;

function norm(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function QuestionCodesPage() {
  const q = useQuery({
    queryKey: ["question-codes"],
    staleTime: 10 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("list_question_codes" as never);
      if (error) throw error;
      return ((data ?? []) as [string, string | null, string, string][]).map(
        ([subject, topic, code, preview]) => ({ subject, topic, code, preview }) as Row,
      );
    },
  });
  const rows = React.useMemo(() => q.data ?? [], [q.data]);
  const subjects = React.useMemo(
    () => [...new Set(rows.map((r) => r.subject))].sort((a, b) => a.localeCompare(b, "pt-BR")),
    [rows],
  );
  const [subject, setSubject] = React.useState("");
  const [term, setTerm] = React.useState("");
  const [limit, setLimit] = React.useState(PAGE);
  const [open, setOpen] = React.useState<{ code: string; nonce: number } | null>(null);
  const [making, setMaking] = React.useState(false);

  const filtered = React.useMemo(() => {
    const t = norm(term.trim());
    const compactCode = t.replace(/[^a-z0-9]/g, "");
    return rows.filter(
      (r) =>
        (!subject || r.subject === subject) &&
        (!t ||
          norm(r.preview).includes(t) ||
          norm(r.topic ?? "").includes(t) ||
          (compactCode.length >= 3 && r.code.toLowerCase().replace(/-/g, "").includes(compactCode))),
    );
  }, [rows, subject, term]);
  React.useEffect(() => setLimit(PAGE), [subject, term]);

  const groups = React.useMemo(() => {
    const map = new Map<string, Map<string, Row[]>>();
    for (const r of filtered.slice(0, limit)) {
      const bySubject = map.get(r.subject) ?? new Map<string, Row[]>();
      const topic = r.topic ?? "Sem assunto definido";
      bySubject.set(topic, [...(bySubject.get(topic) ?? []), r]);
      map.set(r.subject, bySubject);
    }
    return map;
  }, [filtered, limit]);

  const downloadPdf = async () => {
    if (!filtered.length || making) return;
    setMaking(true);
    try {
      const { questionCodesPdf } = await import("@/lib/questionCodesPdf");
      const blob = questionCodesPdf(filtered, subject || "Todas as disciplinas");
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `codigos-questoes${subject ? `-${norm(subject).replace(/[^a-z0-9]+/g, "-")}` : ""}.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } finally {
      setMaking(false);
    }
  };

  return (
    <div className="qcp">
      <header className="qcp__head">
        <div>
          <p className="qcp__kicker">
            <Hash aria-hidden="true" /> Questões
          </p>
          <h1>Códigos das questões</h1>
        </div>
        <button type="button" className="qcp__pdf" onClick={downloadPdf} disabled={!filtered.length || making}>
          {making ? <Loader2 className="qcp__spin" aria-hidden="true" /> : <Download aria-hidden="true" />}
          Baixar PDF{filtered.length ? ` (${filtered.length.toLocaleString("pt-BR")})` : ""}
        </button>
      </header>

      <div className="qcp__filters" role="search">
        <label className="qcp__search">
          <Search aria-hidden="true" />
          <span className="qcp__sr">Buscar</span>
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Buscar por palavra do enunciado, assunto ou código"
          />
        </label>
        <label className="qcp__select">
          <span className="qcp__sr">Disciplina</span>
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Todas as disciplinas</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      {q.isPending ? (
        <p className="qcp__state">
          <Loader2 className="qcp__spin" aria-hidden="true" /> Carregando códigos…
        </p>
      ) : q.isError ? (
        <p className="qcp__state">
          Não foi possível carregar a lista.{" "}
          <button type="button" onClick={() => void q.refetch()}>
            Tentar novamente
          </button>
        </p>
      ) : !filtered.length ? (
        <p className="qcp__state">Nenhuma questão encontrada com esses filtros.</p>
      ) : (
        <>
          <p className="qcp__count">
            {filtered.length.toLocaleString("pt-BR")} questões · clique no código para responder
          </p>
          {[...groups].map(([subj, topics]) => (
            <section key={subj} className="qcp__subject">
              <h2>{subj}</h2>
              {[...topics].map(([topic, items]) => (
                <div key={topic} className="qcp__topic">
                  <h3>{topic}</h3>
                  <ul>
                    {items.map((r) => (
                      <li key={r.code}>
                        <button
                          type="button"
                          className="qcp__code"
                          onClick={() => setOpen({ code: r.code, nonce: Date.now() })}
                          title="Abrir e responder"
                        >
                          {r.code}
                        </button>
                        <span className="qcp__preview">{r.preview}…</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
          {filtered.length > limit && (
            <button type="button" className="qcp__more" onClick={() => setLimit((n) => n + PAGE * 2)}>
              Mostrar mais ({(filtered.length - limit).toLocaleString("pt-BR")} restantes)
            </button>
          )}
        </>
      )}

      <QuestionCodeLookup variant="compact" hideForm openCode={open?.code} openNonce={open?.nonce} />
    </div>
  );
}
