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
                  A Norte Concursos é uma plataforma independente de preparação, com questões,
                  simulados, organização de estudos e indicadores de desempenho. Não representa
                  bancas examinadoras, órgãos públicos ou instituições de segurança.
                </p>
                <p>
                  O uso das ferramentas não garante aprovação, nomeação ou posse. Resultados
                  dependem da preparação individual e das regras de cada concurso.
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
                  Informe dados corretos, proteja suas credenciais e utilize sua conta pessoal de
                  forma responsável. Não compartilhe senhas nem tente acessar informações ou
                  recursos de outros usuários sem autorização.
                </p>
                <p>
                  Algumas experiências podem ser utilizadas como visitante; outras exigem
                  autenticação ou um plano com os recursos correspondentes.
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
                  Questões e explicações são instrumentos de aprendizagem. Consulte o edital, as
                  publicações da banca e as fontes oficiais para decisões sobre sua inscrição e
                  preparação, especialmente em assuntos sujeitos a alterações legislativas.
                </p>
                <p>
                  Ao identificar uma possível inconsistência, registre o identificador da questão, o
                  trecho, o motivo e a fonte consultada na{" "}
                  <Link to="/suporte">central de suporte</Link>. Conteúdos podem ser corrigidos após
                  revisão.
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
                  Antes de contratar, confira os recursos, o valor, a duração e as condições
                  apresentados na oferta e no fluxo de pagamento. Estes termos não substituem as
                  condições específicas exibidas na contratação nem restringem direitos previstos na
                  legislação aplicável.
                </p>
                <p>
                  Não conclua um pagamento se as condições de cobrança não estiverem claras.
                  Consulte o suporte em caso de divergência no acesso ou na assinatura.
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
                  Não utilize a plataforma para fraude, exploração de vulnerabilidades, coleta
                  indevida de dados ou distribuição de materiais sem autorização. Respeite os
                  direitos sobre os conteúdos e a privacidade de outras pessoas.
                </p>
                <p>
                  O uso dos seus dados é explicado na{" "}
                  <Link to="/privacy">página de privacidade</Link>. Mudanças nestas informações
                  serão identificadas pela data de atualização da página.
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
              <p>Regras de acesso, recursos e compromissos de uso da plataforma.</p>
              <p>
                Atualizado em <time dateTime="2026-09-30">30/09/2026</time>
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
