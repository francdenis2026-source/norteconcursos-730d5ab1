import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Printer } from "lucide-react";
import { Clauses, PublicPage, type Clause } from "@/components/landing/PublicPage";

export const Route = createFileRoute("/privacy")({
  component: Privacy,
  head: () => ({ meta: [{ title: "Privacidade | Norte Concursos" }] }),
});

const CLAUSES: Clause[] = [
  {
    id: "dados",
    label: "Dados utilizados",
    title: "Informações da sua conta e dos seus estudos",
    body: (
      <>
        <p>
          Para criar e manter a sua conta, são utilizados o nome, o CPF, o e-mail e as
          credenciais de acesso. O e-mail permite entrar na plataforma e recuperar a senha;
          nas contas antigas, o login também pode ser feito com o CPF.
        </p>
        <p>Durante a preparação, são registradas informações do seu estudo, como:</p>
        <ul>
          <li>respostas às questões e resultados dos simulados;</li>
          <li>progresso, cadernos e preferências de preparação.</li>
        </ul>
        <p>
          Informe apenas o necessário para usar cada recurso. Em relatos de erro, não envie
          senhas, documentos pessoais nem dados de terceiros.
        </p>
      </>
    ),
  },
  {
    id: "finalidades",
    label: "Finalidades",
    title: "Para que essas informações são usadas",
    body: (
      <>
        <p>As informações da conta e dos estudos são usadas para:</p>
        <ul>
          <li>autenticar o seu acesso e manter a sua conta;</li>
          <li>registrar a sua evolução e organizar os seus materiais;</li>
          <li>apresentar indicadores de desempenho;</li>
          <li>gerir o acesso aos recursos do plano ou da assinatura contratada.</li>
        </ul>
        <p>
          Dados técnicos de falhas também podem ser utilizados para diagnosticar problemas e
          melhorar o funcionamento da plataforma.
        </p>
      </>
    ),
  },
  {
    id: "servicos",
    label: "Serviços e armazenamento",
    title: "Infraestrutura e armazenamento local",
    body: (
      <>
        <p>
          A plataforma utiliza o Supabase para autenticação e persistência de dados. Quando
          há integração de pagamento, valem também as informações apresentadas pelo
          respectivo provedor no fluxo de contratação.
        </p>
        <p>
          O navegador pode armazenar a sessão e informações locais de funcionamento, como as
          preferências e a contagem de questões respondidas no acesso de visitante. Limpar
          esses dados pode encerrar a sessão ou redefinir as preferências locais.
        </p>
        <p>
          A conservação das informações considera a finalidade do tratamento e as obrigações
          aplicáveis. Esta página não estabelece um prazo único para todos os tipos de
          registro.
        </p>
      </>
    ),
  },
  {
    id: "direitos",
    label: "Seus direitos",
    title: "Direitos e solicitações",
    body: (
      <>
        <p>
          A Lei Geral de Proteção de Dados (LGPD) prevê direitos como a confirmação do
          tratamento, o acesso e a correção dos dados e, nas hipóteses legais, a eliminação e
          a revogação do consentimento. Consulte a{" "}
          <a
            href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"
            target="_blank"
            rel="noreferrer"
          >
            Lei Geral de Proteção de Dados, especialmente o art. 18
          </a>
          .
        </p>
        <p>
          Você pode revisar os seus dados na área Meu perfil. Para outras solicitações, use a{" "}
          <Link to="/suporte">central de suporte</Link> com o assunto “Privacidade”: o pedido
          inclui o seu e-mail e o relato, é recebido pela administração e tem acesso restrito.
          Não inclua dados sensíveis desnecessários.
        </p>
      </>
    ),
  },
];

function Privacy() {
  return (
    <PublicPage page="/privacy" name="privacy">
      <header>
        <img src="/media/hero/carreiras-bancada.webp" alt="" width={755} height={1024} />
        <div>
          <h1>Privacidade</h1>
          <p>
            Quais dados participam da sua preparação, para que são usados e como exercer os
            seus direitos.
          </p>
          <p>
            Atualizado em <time dateTime="2026-12-19">19/12/2026</time>
          </p>
          <nav aria-label="Ações do documento">
            <Link to="/suporte" hash="pedido" className="nh-btn nh-btn--gold">
              <MessageCircle aria-hidden="true" /> Fazer um pedido
            </Link>
            <button type="button" className="nh-btn nh-btn--glass" onClick={() => window.print()}>
              <Printer aria-hidden="true" /> Imprimir
            </button>
          </nav>
        </div>
      </header>
      <Clauses clauses={CLAUSES} label="Seções de privacidade" />
    </PublicPage>
  );
}
