import { DidacticSourceNotice } from "./DidacticSourceNotice";
// Código permanente da questão, com cópia em um toque. Serve para o aluno
// informar exatamente qual item tem problema (ver src/lib/questionIdentity.ts).
import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStatus } from "@/components/auth/AuthStatusProvider";
import { questionCode, questionTableOf, type QuestionReference } from "@/lib/questionIdentity";
import { cn } from "@/lib/utils";
import { Hint } from "@/components/ui/hint";

export function QuestionCode({
  question,
  className,
}: {
  question: QuestionReference;
  className?: string;
}) {
  // Código curto NC-XXXXXXXX: é o que o campo "Código da questão" aceita. Só existe para as três tabelas globais.
  const { isAuthenticated } = useAuthStatus();
  const table = questionTableOf(question);
  const { data: shortCode } = useQuery({
    queryKey: ["question-short-code", table, question.id],
    enabled: isAuthenticated && table !== "question_bank",
    staleTime: Infinity,
    gcTime: 30 * 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_question_short_code", { p_table: table, p_id: question.id });
      if (error) throw error;
      return typeof data === "string" ? data : null;
    },
  });
  const code = shortCode ?? questionCode(question);
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Navegadores sem permissão de área de transferência: cópia por seleção temporária.
      const field = document.createElement("textarea");
      field.value = code;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      field.remove();
      if (!ok) {
        toast.error("Não foi possível copiar. Selecione o código exibido.");
        return;
      }
    }
    setCopied(true);
    toast.success("Código da questão copiado.");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <Hint content={`${code} · toque para copiar o identificador da questão`}>
        <button
          type="button"
          onClick={() => void copy()}
          aria-label={`Copiar código da questão ${code}`}
          data-question-code={code}
          className={cn(
            "inline-flex min-h-6 max-w-full items-center gap-1 rounded-md px-1.5 py-1 text-left font-mono text-xs leading-tight text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
            className,
          )}
        >
          <span className="min-w-0 break-all tracking-wide">{code}</span>
          {copied ? (
            <Check className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="h-3 w-3 shrink-0" aria-hidden="true" />
          )}
        </button>
      </Hint>
      <DidacticSourceNotice provenance={question.didacticProvenance} />
    </>
  );
}
