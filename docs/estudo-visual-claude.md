# Peças do Estudo Visual feitas com Claude

Regras comuns às 17 skills `claude-*` de `.claude/skills/`. Cada skill traz o próprio método; aqui fica só o que vale para todas. `AGENTS.md` e `CONTENT_GOVERNANCE.md` vencem em caso de conflito.

## Foco
Oficial Investigador da Polícia Civil do Acre, banca IDECAN, Edital nº 001 SEAD/PCAC. O bloco de conhecimentos específicos tem 60 das 100 questões e peso 2. Sem tema definido pelo usuário, comece por ele:

| Disciplina | `area` |
|---|---|
| Contabilidade Geral e Análise Financeira | `contabilidade` |
| Estatística | `estatistica` (sem `topic`; use só `sub`) |
| Arquivologia | `arquivologia` |
| Tecnologia da Informação e Segurança da Informação | `ti` |
| Análise de Dados e Informações | `analise` |
| Noções de Administração | `adm` |

O edital dá o total do bloco, não o número de questões de cada disciplina: não invente essa divisão. O programa literal está em `src/data/pcAcreVerticalizado.ts` (cargo `investigador`).

## Antes de criar
1. Veja o que já existe, para completar em vez de repetir:
   `node --import ./scripts/alias.mjs scripts/claude-visual/pecas.mjs acervo ti` (sem área, lista as seis).
2. Parta do material do projeto: `src/data/estudoPcAcConteudo.json` (teoria), `src/data/visualPackages.ts` (peças) e a Biblioteca.
3. Confirme que o subassunto está no edital.

## Fontes
- Norma, súmula ou jurisprudência: leia o texto vigente em fonte oficial (Planalto, Câmara, Senado, tribunal, órgão) nesta sessão e registre a URL e a data. Se o site não abrir, tente outro oficial; se nenhum abrir, não afirme.
- Sem norma: cite o material do projeto (`arquivo`) ou o edital.
- Nunca atribua questão, frequência ou preferência à IDECAN sem prova identificada. Questão criada aqui é "inédita".
- Nomes, números e casos de exemplo são fictícios, e a peça diz isso.

## O arquivo da peça
Grave o rascunho em `scripts/claude-visual/rascunhos/<nome>.json` (pasta ignorada pelo git):

```
{
  "skill": "claude-…",
  "card": { "id": "claude-<area>-<tema>-<formato>", "kind": "…", "title": "…", "area": "…", "topic": "…",
            "sub": "subassunto do edital", "alt": "descrição para leitor de tela", "caption": "a ideia em uma frase",
            "order": 1, "generatedWith": "claude", "body": [ … ] },
  "desenho": { "tipo": "…" },
  "fontes": [ { "titulo": "…", "url": "https://…", "conferidoEm": "AAAA-MM-DD" }, { "titulo": "…", "arquivo": "src/data/…" } ]
}
```

Use `body` (texto interativo, segue o tema claro/escuro) **ou** `desenho` (imagem). Um bloco de `body` aceita `h`, `p`, `items`, `steps`, `qa`, `table`, `check`, `network` e `alert`. Peças do mesmo pacote usam o mesmo `topic` e o mesmo `sub`, com `order` na sequência de estudo.

## Validar, mostrar e publicar
```
node --import ./scripts/alias.mjs scripts/claude-visual/pecas.mjs validar  scripts/claude-visual/rascunhos/x.json
node --import ./scripts/alias.mjs scripts/claude-visual/pecas.mjs desenhar scripts/claude-visual/rascunhos/x.json --png
node --import ./scripts/alias.mjs scripts/claude-visual/pecas.mjs publicar scripts/claude-visual/rascunhos/x.json
```
- **Validar** barra peça sem fonte, sem vínculo, longa demais ou com texto que não cabe. Corrija a causa; não afrouxe a regra.
- **Desenhar** grava o SVG ao lado do rascunho; com `--png`, também uma cópia em PNG. Abra o PNG e olhe antes de entregar.
- **Entregar**: a mensagem final traz o conteúdo da peça no chat (o texto do bilhete, a tabela, os passos), o arquivo, as fontes e os avisos da validação. Dizer só "passou na validação" não é entrega: a pessoa precisa poder estudar e aprovar por ali.
- **Publicar** registra a peça em `src/data/visualClaude.json` e a imagem em `public/media/visuais/claude/`. Só com o pedido ou o OK do usuário. Peça existente não é sobrescrita; `--atualizar` exige autorização para aquela peça.

Depois de publicar: `npx tsc --noEmit -p .`, `npm run lint`, `npm test`, `npm run build`, reverter os arquivos gerados pelo build e enviar à `main` conforme o `AGENTS.md`. O site só muda depois de Publish > Update no Lovable.

## Identidade
A logo, "Desenvolvido por Franc D'nis" e "Gerado com Claude" entram sozinhas: no visualizador, por `generatedWith`; nas imagens, gravadas no arquivo. Não escreva a assinatura no conteúdo nem use emoji como ícone.

## Limites desta coleção
Não altere o banco de questões, migrations, peças existentes, outras áreas da plataforma nem skills `gpt-*`.
