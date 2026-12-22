import { studentGroupLabel } from './studentNavigation';
import { navigationKey, type NavigationTarget } from './dashboardNavigation';

type SearchTarget = NavigationTarget & { label: string; group: string; soon?: boolean };
const DETAILS: Record<string, { description: string; terms: string }> = {
  '/dashboard': { description: 'Resumo da sua preparação.', terms: 'inicio painel resumo home' },
  '/dashboard/study-coach': { description: 'Disponibilidade e distribuição da semana.', terms: 'estrategia de estudos orientacao estudar planejamento configuracao rotina' },
  '/dashboard/cronograma': { description: 'Conteúdo do edital distribuído na sua rotina.', terms: 'agenda calendario horario cronograma' },
  '/dashboard/my-contest': { description: 'Concurso que orienta sua preparação.', terms: 'objetivo cargo concurso alvo' },
  '/dashboard/edital': { description: 'Meu edital: disciplinas e assuntos do seu concurso.', terms: 'meu edital conteudo programatico materias edital estudar pelo edital' },
  '/dashboard/pc-acre-edital': { description: 'Checklist do edital PC-AC por cargo e assunto.', terms: 'PCAC policia civil acre checklist edital verticalizado edital por cargo tópicos cargo disciplinas marcar estudado' },
  '/dashboard/painel-investigador': { description: 'Disciplinas do cargo na proporção da prova, com aula e treino.', terms: 'investigador disciplinas conteudos treino aula' },
  '/dashboard/mapa-idecan': { description: 'O que mais cai e quanto vale cada disciplina.', terms: 'mapa prova banca idecan incidencia peso' },
  '/dashboard/library': { description: 'Leis artigo por artigo, resumos e súmulas.', terms: 'biblioteca lei leis seca sumula sumulas legislacao direito material textos' },
  '/dashboard/leis': { description: 'Encontre a lei por número, nome ou tema.', terms: 'lei leis seca extravagante extravagantes especiais legislacao direito localizador' },
  '/dashboard/disciplinas': { description: 'Materiais por disciplina e sessão de foco.', terms: 'materias assuntos disciplinas trilhas foco cronometro timer pomodoro' },
  '/dashboard/trilhas': { description: 'Aulas em sequência, por matéria.', terms: 'trilha trilhas roteiro aulas progresso' },
  '/dashboard/estudo-pc-acre': { description: 'Estudo interativo do edital PC-AC, por assunto.', terms: 'teoria exemplos guias estudo interativo pc acre investigador questões' },
  '/dashboard/inteligencia-idecan': { description: 'Inteligência de prova IDECAN e estratégia de preparação.', terms: 'banca incidência inteligência idecan assuntos prioridade estatisticas' },
  '/dashboard/cruzamento-provas-pc-2026': { description: 'Assuntos que se repetem entre provas de PC.', terms: 'provas anteriores cruzamento materias comuns bancas pc 2026' },
  '/dashboard/exam-panorama': { description: 'O que cada prova cobrou, por assunto.', terms: 'incidencia panorama provas estatisticas' },
  '/dashboard/perfil-bancas': { description: 'Perfil e características das bancas examinadoras.', terms: 'perfil bancas edital idecan estilo gabarito comparativo' },
  '/dashboard/media': { description: 'Aulas em vídeo e áudio por disciplina.', terms: 'video videos aula aulas podcast podcasts audio' },
  '/dashboard/question-trainer': { description: 'Pratique questões e aprenda com as respostas.', terms: 'treinar treino praticar exercicio exercicios questao questoes' },
  '/dashboard/bateria-idecan': { description: 'Bateria de questões de peso 2 em PDF, por chance de cair na IDECAN.', terms: 'bateria exercicios lista pdf baixar exportar idecan peso questoes codigo gabarito' },
  '/dashboard/question-codes': { description: 'Lista de códigos das questões, busca e PDF.', terms: 'codigo codigos questao lista pdf baixar consultar' },
  '/dashboard/errors': { description: 'Revise as questões que você errou.', terms: 'revisar revisao erros erradas corrigir caderno automatico' },
  '/dashboard/flashcards': { description: 'Resumos visuais, mapas mentais, flashcards e mnemônicos.', terms: 'flashcards cartao cartoes memorizar memoria revisao revisar resumo resumos visual mapa mental mnemonico dicas' },
  '/dashboard/mock-exams': { description: 'Treino com tempo e ritmo de prova.', terms: 'simulado simulados simulacao simular prova provas' },
  '/dashboard/student-exams': { description: 'Provas realizadas e diagnóstico de resultado.', terms: 'minhas provas e diagnostico gabarito resultado concursos realizados' },
  '/dashboard/performance': { description: 'Resultados e evolução.', terms: 'estatistica estatisticas desempenho evolucao acertos progresso plano por resultados ajustes pelos resultados historico diagnostico' },
  '/dashboard/study-room': { description: 'Conteúdo e cronômetro de foco.', terms: 'estudar sala estudos pomodoro timer foco revisar revisao ferramentas central' },
  '/dashboard/notebooks': { description: 'Suas questões em cadernos e coleções.', terms: 'meus cadernos favoritas favoritos colecoes' },
  '/dashboard/question-bank': { description: 'Acervo de questões com filtros.', terms: 'acervo banco catalogo explorar questoes' },
  '/dashboard/ctb': { description: 'Código de Trânsito Brasileiro e resoluções.', terms: 'ferramentas painel transito ctb multas pontos' },
  '/dashboard/calculadora-penal': { description: 'Cálculo de pena e prazos.', terms: 'ferramentas calculadora pena calculo penal' },
  '/dashboard/questions': { description: 'Concursos, editais e objetivo em foco.', terms: 'concursos editais oportunidades buscar catálogo objetivo' },
  '/dashboard/material': { description: 'Todas as disciplinas com aulas, edital e guias.', terms: 'material didatico materiais disciplinas biblioteca central estudos guias' },
  '/dashboard/dicionario': { description: 'Termos técnicos e jurídicos explicados.', terms: 'dicionario glossario termos significado' },
  '/dashboard/essays': { description: 'Redação PC-AC: critérios, temas prováveis, esqueletos e treino.', terms: 'redacao discursiva texto correcao tema esqueleto modelo treino banca idecan' },
  '/dashboard/ai-solver': { description: 'Resolução de questões passo a passo.', terms: 'ia inteligencia artificial resolver resolucao' },
  '/dashboard/ranking': { description: 'Sua pontuação entre os estudantes.', terms: 'ranking classificacao pontos posicao' },
  '/dashboard/medals': { description: 'Conquistas por constância e desempenho.', terms: 'medalhas conquistas insignias' },
  '/dashboard/enem': { description: 'Questões e simulados do ENEM.', terms: 'enem vestibular' },
  '/dashboard/profile': { description: 'Dados e preferências.', terms: 'conta dados senha cadastro perfil' },
  '/dashboard/subscriptions': { description: 'Plano, uso e assinatura.', terms: 'assinatura pagamento premium plus gratuito plano' },
};
export const normalizeNavigationText = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export function navigationDetails(item: SearchTarget) {
  if (item.href === "/dashboard/question-bank" && item.search?.["area"] === "policia-civil") return { description: "Escolha uma prova oficial da Polícia Civil e resolva suas questões.", terms: "provas policia civil cadernos concursos anteriores pc idecan investigador agente bahia" };
  return DETAILS[item.href] ?? { description: `Acesse ${item.label.toLocaleLowerCase('pt-BR')}.`, terms: '' };
}
export function searchNavigation<T extends SearchTarget>(items: T[], query: string, group = 'all'): T[] {
  const terms = normalizeNavigationText(query).split(/\s+/).filter(Boolean);
  return items.filter(item => {
    if (group !== 'all' && item.group !== group) return false;
    const details = navigationDetails(item);
    const text = normalizeNavigationText(`${item.label} ${item.group} ${studentGroupLabel(item.group)} ${details.description} ${details.terms}`);
    return terms.every(term => text.includes(term));
  }).sort((a, b) => {
    const exact = (item: T) => normalizeNavigationText(item.label).startsWith(normalizeNavigationText(query)) ? 1 : 0;
    return Number(!!a.soon) - Number(!!b.soon) || (terms.length ? exact(b) - exact(a) : 0);
  });
}
export function recentNavigation<T extends SearchTarget>(items: T[], keys: string[]) {
  return [...new Set(keys)].map(key => items.find(item => navigationKey(item) === key && !item.soon)).filter((item): item is T => !!item).slice(0, 3);
}
