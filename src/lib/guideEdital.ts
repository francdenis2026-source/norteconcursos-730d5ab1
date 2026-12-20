import { pcAcVerticalCargos } from "@/data/pcAcreVerticalizado";
import { pcAcVerticalKey } from "@/lib/pcAcreVerticalizado";
import { pcAcVerticalTopicGroups } from "@/lib/pcAcreTopicStructure";
import { LEIS_REFERENCIA } from "@/data/leisReferencia";
import leiRefRuntime from "@/estudo/lei-ref.js?raw";
import nvBlocosRuntime from "@/estudo/nv-blocos.js?raw";
import nvLabsRuntime from "@/estudo/nv-labs.js?raw";
import nvDesempenhoRuntime from "@/estudo/nv-desempenho.js?raw";
import nvGraficosRuntime from "@/estudo/nv-graficos.js?raw";
import nvPrevisaoRuntime from "@/estudo/nv-previsao.js?raw";
import nvSimuladoRuntime from "@/estudo/nv-simulado.js?raw";
import nvMaterialRuntime from "@/estudo/nv-material.js?raw";
import nvProgressoRuntime from "@/estudo/nv-progresso.js?raw";

/** Recurso "apontar a lei": cada citação de lei conferida (ex.: LC 105/2001) mostra o que ela traz. */
const LEI_REF_SNIPPET =
  `<script>window.__LEIS__=${JSON.stringify(LEIS_REFERENCIA).replace(/</g, "\\u003c")}</script>` +
  `<script>${leiRefRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;

/** Barra lateral do Estudo PC-AC por blocos coloridos (Básicos dourado, Jurídicos
 * violeta, Específicos esmeralda) com disciplinas em destaque. Nas áreas sem
 * essa barra, o trecho não faz nada. */
const NV_BLOCOS_SNIPPET = `<script>${nvBlocosRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;

/** Simuladores e prática: disciplinas destacadas na cor do bloco e grade de
 * assuntos preenchendo a janela, sem corte nem vão vazio. Nas áreas sem esse
 * hub, o trecho não faz nada. */
const NV_LABS_SNIPPET = `<script>${nvLabsRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;

/** Meu desempenho e Painel analítico: painéis contidos sem sobreposição
 * (colisão da classe .dc com o cartão de diagnóstico) e rolagem destravada.
 * Nas áreas sem esses painéis, o trecho não faz nada. */
const NV_DESEMPENHO_SNIPPET = `<script>${nvDesempenhoRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;

/** Evolução do acerto: gráfico interativo e legível (resumo, grade, média do
 * período, mira com leitura por mouse/toque/teclado e janela 10/20/30) a
 * partir das respostas reais do filtro/histórico. Fora desses cartões, o
 * trecho não faz nada. */
const NV_GRAFICOS_SNIPPET = `<script>${nvGraficosRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;

/** Previsão da prova: itens esperados e assuntos com maior chance em
 * desenho profissional (ranking, selos na cor do bloco, chance dentro do
 * painel) e rótulos claros. Nas áreas sem essa tela, não faz nada. */
const NV_PREVISAO_SNIPPET = `<script>${nvPrevisaoRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;

/** Modo Simulado: apresentação sem vão, cartão de configuração com resumo
 * vivo do que vai começar e simulados completos como cartões com a
 * composição da prova e a última nota. Nas áreas sem essa tela, não faz nada. */
const NV_SIMULADO_SNIPPET = `<script>${nvSimuladoRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;

/** Rótulos honestos do material didático: rodapé "Provas em PDF de Estatística"
 * e aba "Material didático" com o mesmo nome da área principal. */
const NV_MATERIAL_SNIPPET = `<script>${nvMaterialRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;

/** Ponte de progresso: espelha os assuntos estudados do Estudo PC-AC
 * (pcac_seen/pcac_prog, sem usuário) na chave-ponte que o pai importa para
 * o progresso único do usuário logado (src/lib/studyProgress.ts). */
const NV_PROGRESSO_SNIPPET = `<script>${nvProgressoRuntime.replace(/<\/script/gi, "<\\/script")}</script>`;


/** Leitura dos guias e do Estudo PC-AC: teoria justificada e hifenizada, com o mesmo
 * ritmo dos demais materiais. Questões, alternativas, tabelas, títulos e controles
 * ficam à esquerda. Vale no desktop e no celular, claro e escuro. */
const NV_LEITURA_FORTE = "html" + ":not(#_)".repeat(90) + " body ";
const NV_LEITURA_SNIPPET =
  "<style>" +
  NV_LEITURA_FORTE + "main .card :is(p,li,.exemplo,.edital)," + NV_LEITURA_FORTE + ".wrap .c.sec :is(p,li)," + NV_LEITURA_FORTE + ".wrap .c .mac," + NV_LEITURA_FORTE + ".wrap .c .ex{text-align:justify!important;text-align-last:left!important;text-justify:inter-word;hyphens:auto!important;-webkit-hyphens:auto!important;line-height:1.65}" +
  "main .card p,.wrap .c.sec p{margin-block:.9em}" +
  "main .card li+li,.wrap .c.sec li+li{margin-top:.45em}" +
  "main .card :is(h1,h2,h3,h4,td,th,summary,button,label),.wrap .c.sec :is(h1,h2,h3,h4,td,th,summary,button,label),.wrap .qz :is(p,li,button),main .card .qz :is(p,li,button){text-align:left!important;hyphens:manual!important}" +
  "</style>";


/** Assinatura discreta no fim dos guias HTML (mesma grafia do site). */
const NV_ASSINATURA_SNIPPET =
  "<style>.nc-material-signature{display:flex;align-items:center;justify-content:center;gap:.45rem;margin:1.4rem auto .4rem;padding-top:.8rem;border-top:1px solid rgba(128,128,128,.35);opacity:.75;font-size:.72rem;line-height:1.45;text-align:center}.nc-material-signature img{width:18px;height:18px;border-radius:5px}</style>" +
  '<p class="nc-material-signature" role="contentinfo"><img src="/media/brand/norte-mark.svg" width="18" height="18" alt="" aria-hidden="true"><span><strong>Norte Concursos</strong> · Desenvolvido por <strong>Franc D\'nis</strong>, Feijó, Acre</span></p>';

/** Injeta no guia interativo a lista oficial do edital (a mesma do Checklist do edital) e a chave
 * de progresso do aluno, para que marcar "estudado" no guia e no checklist seja a mesma coisa.
 * Também alinha o tema inicial do documento ao da página-mãe, evitando o flash do guia
 * nascer escuro quando o aluno está no modo claro. */
export function withInitialTheme(html: string) {
  const themeInit =
    "<script>try{if(parent.document.documentElement.classList.contains('dark'))" +
    "document.documentElement.classList.add('dark');else document.documentElement.classList.remove('dark')}" +
    "catch(e){}</script>";
  const withTheme = html.replace("<head>", `<head>${themeInit}`);
  const at = withTheme.lastIndexOf("</body>");
  return at < 0
    ? withTheme
    : withTheme.slice(0, at) +
      LEI_REF_SNIPPET +
      NV_BLOCOS_SNIPPET +
      NV_LABS_SNIPPET +
      NV_DESEMPENHO_SNIPPET +
      NV_GRAFICOS_SNIPPET +
      NV_PREVISAO_SNIPPET +
      NV_SIMULADO_SNIPPET +
      NV_PROGRESSO_SNIPPET +
      NV_MATERIAL_SNIPPET +
      NV_LEITURA_SNIPPET +
      NV_ASSINATURA_SNIPPET +
      withTheme.slice(at);
}

export function withEditalChecklist(html: string, userId: string | undefined, disciplineId: string) {
  html = withInitialTheme(html);
  if (!userId) return html;
  const cargo = pcAcVerticalCargos.find((c) => c.id === "investigador");
  if (!cargo) return html;
  for (const block of cargo.blocks) {
    const discipline = block.disciplines.find((d) => d.id === disciplineId);
    if (!discipline) continue;
    const payload = {
      key: pcAcVerticalKey(userId, cargo.id),
      block: block.title,
      did: discipline.id,
      groups: pcAcVerticalTopicGroups(discipline).map((g) => ({ title: g.title, subtopics: g.subtopics })),
    };
    const script = `<script>window.__NC_EDL__=${JSON.stringify(payload).replace(/</g, "\\u003c")}</script>`;
    return html.replace("<head>", `<head>${script}`);
  }
  return html;
}
