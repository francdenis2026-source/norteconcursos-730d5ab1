# Questões da Área de estudo PC-AC no treinador

Cadastra as 1211 questões da Área de estudo (só conteúdo do cargo de Oficial Investigador) em `board_exam_questions`,
a mesma tabela das provas da IDECAN. Com elas no catálogo, o banco passa a guardar **uma única primeira tentativa por
questão** (`question_first_answers`), valendo para o treinador, o simulado e a área.

## Como aplicar
1. Rode os arquivos `01` a `27` (ou só o `96-aplicar-contabilidade.sql` se os anteriores já foram aplicados) no SQL Editor do Supabase, na ordem. Cada um é idempotente (`on conflict do nothing`).
2. Rode `99-conferir.sql`: esperado `total = 1211` e `sem_topico = 0`.
3. Gerado por `scripts/build-pcac-area-catalog.py` (os ids vêm do enunciado; rodar de novo não os altera).

## Observações
- Itens marcados como `active` por serem questões autorais não jurídicas já exibidas aos alunos na própria área.
- `syllabus_topic_id` aponta para a disciplina na matriz do Edital 001/2026 SEAD/PCAC (Oficial Investigador).


## Questões jurídicas (base legal conferida)
As questões de Direito Penal e Processual Penal, Constitucional, Administrativo e Legislação Institucional só vão para o banco quando
têm base legal conferida no texto oficial do Planalto (`legal_basis` com a URL, `law_version_checked_at` com a data da conferência),
conforme o `CONTENT_GOVERNANCE.md`. Elas ficam nos arquivos `30-juridicas-*.sql` (idempotentes). Depois de rodá-los, rode
`99-conferir-juridicas.sql`: esperado `sem_topico = 0` e `sem_base_legal = 0`.
Gerado por `scripts/build-pcac-area-catalog.py` (as questões carregam o campo `lg`, gravado por `scripts/qlib.py`).

## Entrega consolidada
`ENTREGA-TUDO-consolidado.sql` reúne, em um único arquivo, os arquivos 27, 28 e 30 a 33 e as duas conferências finais. Rode-o uma vez no SQL Editor.
