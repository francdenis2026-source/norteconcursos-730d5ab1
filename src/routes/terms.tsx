import { createFileRoute, Link } from "@tanstack/react-router";
import { Printer } from "lucide-react";
import { Clauses, PublicPage, type Clause } from "@/components/landing/PublicPage";

export const Route = createFileRoute("/terms")({
  component: Terms,
  head: () => ({ meta: [{ title: "Termos de uso | Norte Concursos" }] }),
});

const CLAUSES: Clause[] = [
  {
    id: "objetivo",
    label: "A plataforma",
    title: "O que a plataforma oferece",
    body: (
      <>
        <p>
          A Norte Concursos é uma plataforma independente de preparação para concursos. Ela reúne
          questões, simulados, organização de estudos e indicadores de desempenho, sem representar
          bancas examinadoras, órgãos públicos ou instituições de segurança.
        </p>
        <p>
          Usar as ferramentas não garante aprovação, nomeação ou posse. O resultado depende da
          preparação de cada pessoa e das regras próprias de cada concurso.
        </p>
      </>
    ),
  },
  {
    id: "conta",
    label: "Conta e acesso",
    title: "Sua conta e seu acesso",
    body: (
      <>
        <p>
          Informe dados corretos, proteja suas credenciais e use sua conta, que é pessoal, de
          forma responsável. Não compartilhe a senha nem tente acessar informações ou recursos de
          outros usuários sem autorização.
        </p>
        <p>
          Parte da experiência pode ser usada como visitante. Outras áreas exigem autenticação ou
          um plano que inclua os recursos correspondentes.
        </p>
      </>
    ),
  },
  {
    id: "conteudo",
    label: "Conteúdo e fontes",
    title: "Material de estudo e atualização",
    body: (
      <>
        <p>
          Questões e explicações servem como instrumento de aprendizagem. Para decidir sobre
          inscrição e preparação, consulte o edital, as publicações da banca e as demais fontes
          oficiais, sobretudo em temas sujeitos a alterações legislativas.
        </p>
        <p>
          Se encontrar uma possível inconsistência, registre na{" "}
          <Link to="/suporte">central de suporte</Link> o identificador da questão, o trecho, o
          motivo e a fonte consultada. Após a revisão, o conteúdo pode ser corrigido.
        </p>
      </>
    ),
  },
  {
    id: "planos",
    label: "Planos e contratação",
    title: "Recursos e contratação",
    body: (
      <>
        <p>
          Antes de contratar, confira os recursos incluídos, o valor, a duração e as condições
          apresentadas na oferta e no fluxo de pagamento. Estes termos não substituem as condições
          específicas exibidas na contratação nem restringem direitos previstos na legislação
          aplicável.
        </p>
        <p>
          Se as condições de cobrança não estiverem claras, não conclua o pagamento. Em caso de
          divergência no acesso ou na assinatura, procure o suporte.
        </p>
      </>
    ),
  },
  {
    id: "convivencia",
    label: "Uso responsável",
    title: "Uso responsável e privacidade",
    body: (
      <>
        <p>
          Não use a plataforma para fraude, exploração de vulnerabilidades, coleta indevida de
          dados ou distribuição de materiais sem autorização. Respeite os direitos sobre os
          conteúdos e a privacidade das outras pessoas.
        </p>
        <p>
          Como os seus dados são utilizados está explicado na{" "}
          <Link to="/privacy">página de privacidade</Link>. Alterações nestas informações serão
          identificadas pela data de atualização indicada nesta página.
        </p>
      </>
    ),
  },
];

function Terms() {
  return (
    <PublicPage page="/terms" name="terms">
      <Clauses
        clauses={CLAUSES}
        label="Seções dos termos de uso"
        lead={
          <header>
            <img src="/media/brand/carreiras-brasao.webp" alt="" width={760} height={828} />
            <div>
              <h1>Termos de uso</h1>
              <p>Regras de acesso e uso, recursos da plataforma e responsabilidades do usuário.</p>
              <p>
                Atualizado em <time dateTime="2026-12-19">19/12/2026</time>
              </p>
              <button type="button" className="nh-btn" onClick={() => window.print()}>
                <Printer aria-hidden="true" /> Imprimir
              </button>
            </div>
          </header>
        }
      />
    </PublicPage>
  );
}
