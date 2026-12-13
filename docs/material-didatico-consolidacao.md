# Consolidação do material didático — estado e plano (2026-12-12)

Etapas 1–6 executadas no código; etapa 7 é só pontes e este registro.
**Nenhuma teoria foi apagada.** Apagar/fundir continua dependendo de
conferência de cobertura disciplina a disciplina com o Franc.

## Nomes oficiais (um por tela)

Material didático (hub) · Biblioteca (coleção de textos) ·
Legislação e súmulas (coleção de leis) · Leis especiais (localizador) ·
Meu edital (edital geral) · Checklist do edital PC-AC ·
Estudo PC-AC (teoria + questões + simuladores) · Plano de hoje ·
Agenda de estudos. Fonte única: `src/lib/materialAreas.ts`.

## As três teorias e a cobertura conhecida

| Fonte | O que tem | Onde |
| --- | --- | --- |
| Biblioteca (`study_materials`) | Textos por disciplina e legislação, com quiz/flashcards | `/dashboard/library` |
| Guias interativos PC-AC | 15 HTML em `src/estudo/*-pcac.html` (14 disciplinas + plano) | rotas `/dashboard/*-pcac` |
| Estudo PC-AC (iframe) | Teoria embutida de 99 assuntos + questões/simuladores | `/dashboard/estudo-pc-acre` |
| Cursos autorais | Arquivologia (16 aulas), Noções de Administração (15), Administração Pública (6) | Biblioteca, `?guia=` |

Pontes por disciplina (texto ↔ guia ↔ treino) vivem em
`DISCIPLINE_BRIDGES` (`src/lib/materialAreas.ts`) e aparecem no detalhe
da disciplina. Disciplina sem material de texto não diz mais
"em preparação" quando existe guia/treino: aponta para eles.

Sem acesso ao Supabase do Norte, a cobertura real da Biblioteca por
disciplina (quantos `study_materials` ativos por disciplina) não foi
confirmada por consulta — conferir antes de qualquer fusão.

## Fontes únicas por tipo

- Texto: `study_materials` · Lei artigo a artigo: `legal_*` ·
  Vídeo/podcast: `media_*` (importação do catálogo estático em
  `supabase/migrations/20261212210000_import_static_media_catalog.sql`;
  antes de aplicar, o app mostra a união banco+estático deduplicada;
  depois, o banco cobre o catálogo e vira fonte única) ·
  Edital: `syllabus_*` (importação real no Admin → Edital e leis) ·
  Progresso: `src/lib/studyProgress.ts` (por usuário, com migração
  das chaves antigas sem apagar nada).

## Pendente de decisão do Franc

1. Regra público/gratuito/pago: a trava de 3 materiais/dia do plano
   Gratuito vale para Biblioteca e percurso de leis, mas trilhas,
   cursos embutidos e mídia são lidos sem trava. Não foi alterada.
2. Aplicar no Supabase as migrations novas (mídia e gestão admin) e
   clicar Publish > Update no Lovable.
3. Teoria única: só depois de conferir, disciplina a disciplina, o
   que a Biblioteca cobre do que guias/iframe têm — sem apagar antes.
