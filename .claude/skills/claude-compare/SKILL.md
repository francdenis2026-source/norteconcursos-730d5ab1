---
name: claude-compare
description: Cria quadro comparativo de dois ou mais conceitos, institutos ou prazos, com a diferença decisiva, para o Estudo Visual do Norte Concursos. Use quando pedirem comparar, compare, diferença entre, versus, 'x ou y' ou disserem que confundem dois temas. Para comparar com algo do cotidiano use claude-analogy.
---

# Quadro comparativo

Existe para a pessoa **parar de confundir**. A diferença decisiva vem antes da tabela. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Confirme que os itens são da mesma categoria. Se não forem, essa é a resposta.
2. Escreva a diferença decisiva em uma frase; ela vira a `caption`.
3. Escolha de 3 a 7 critérios que valham para todos: finalidade, momento, quem faz, efeito, exceção.
4. Preencha toda a tabela com até 14 palavras por célula. "Não se aplica" é resposta; célula vazia não é.
5. Ponha primeiro as linhas em que há diferença. Critério em que tudo é igual vira uma linha só, no fim.
6. Feche com a pergunta que separa os itens ("o documento ainda é usado com frequência?").
7. Em norma, confira cada célula no texto vigente.

## Critérios de qualidade
- A mesma ordem de informação em todas as colunas, para ler na horizontal.
- Termos exatos da norma onde a troca de palavra muda a resposta.
- Até 4 itens. Acima disso, agrupe ou divida.

## Formato
Dois itens: `kind: "comparativo"` com `table.head: ["", "A", "B"]`, que vira um lado a lado. Três ou quatro: `kind: "tabela"`.

## Entrega
A frase decisiva, a peça e um caso curto para classificar.

## Exemplo completo

```json
{
  "skill": "claude-compare",
  "card": {
    "id": "claude-arquivologia-tres-idades-tabela",
    "kind": "tabela",
    "title": "Corrente, intermediário e permanente na lei",
    "area": "arquivologia",
    "topic": "arq_ciclo",
    "sub": "Arquivos correntes, intermediários e permanentes",
    "alt": "Tabela que compara documentos correntes, intermediários e permanentes segundo o artigo 8º da Lei 8.159 de 1991: uso, motivo da guarda e destino.",
    "caption": "Em uso, aguardando destino ou preservado para sempre: é isso que separa as três idades.",
    "order": 6,
    "generatedWith": "claude",
    "body": [
      {
        "h": "Lei nº 8.159/1991, art. 8º",
        "table": {
          "head": [
            "Critério",
            "Corrente",
            "Intermediário",
            "Permanente"
          ],
          "rows": [
            [
              "Uso no órgão",
              "Em curso ou, mesmo parado, com consultas frequentes",
              "Não é de uso corrente no órgão produtor",
              "A lei não condiciona ao uso"
            ],
            [
              "Razão da guarda",
              "As próprias consultas",
              "Interesse administrativo",
              "Valor histórico, probatório e informativo"
            ],
            [
              "Destino previsto no artigo",
              "Não mencionado",
              "Aguarda eliminação ou recolhimento para guarda permanente",
              "Preservação definitiva"
            ]
          ]
        },
        "alert": "Pergunte: ainda é consultado com frequência? Então é corrente, mesmo que esteja sem movimentação. A lei diz isso de forma expressa no § 1º."
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Lei nº 8.159/1991, texto atualizado (Câmara dos Deputados)",
      "url": "https://www2.camara.leg.br/legin/fed/lei/1991/lei-8159-8-janeiro-1991-322180-normaatualizada-pl.html",
      "conferidoEm": "2026-12-23"
    },
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Ciclo de vida dos documentos",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
