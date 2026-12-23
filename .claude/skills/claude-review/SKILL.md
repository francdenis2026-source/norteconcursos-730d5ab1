---
name: claude-review
description: Conduz revisão ativa de assunto já estudado, com perguntas antes do conteúdo, correção e retomada espaçada, para o Estudo Visual do Norte Concursos. Use quando pedirem revisão, review, revisar a matéria, 'me ajuda a relembrar', revisão de véspera ou plano de retomada. Não serve para revisar código ou texto. Para cartões avulsos use claude-flashcards.
---

# Revisão ativa

Reler dá sensação de domínio; **tentar lembrar** é o que fixa e mostra a lacuna. Por isso a revisão começa por perguntas. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Sessão no chat
1. Peça que a pessoa escreva, em um minuto, tudo o que lembra do assunto.
2. Faça de 3 a 8 perguntas, **uma por vez**, e espere. Peça a confiança: certeza, dúvida ou chute.
3. Corrija em até 3 linhas: certo, parcial ou errado, o motivo e a fonte.
4. Volte aos erros no fim, com a pergunta escrita de outro jeito.
5. Feche com a tabela: ponto, situação, próxima revisão com a data completa.

Erro com certeza vem primeiro: é informação errada já fixada.

## Peça para o site
1. Abra com pelo menos 3 perguntas em `qa`, do essencial à exceção.
2. Depois, liste em `check` o que a pessoa deve conseguir fazer sem consulta. Comece com verbo: "explico", "calculo", "diferencio".
3. Termine com as retomadas: amanhã, em 3 dias e em 7 dias.
4. Aponte as peças do acervo que resolvem cada lacuna (comando `acervo`).

## Critérios de qualidade
- Nenhuma pergunta traz a resposta na própria frase.
- Os intervalos são prática sugerida, não promessa de resultado. Não preveja nota nem aprovação.
- Véspera de prova: sem matéria nova, até 40 minutos, só exceções e erros anteriores.

## Formato
`kind: "checklist"`, com blocos de `qa` e de `check`. As marcações ficam salvas no aparelho do aluno.

## Entrega
A sessão ou a peça e a data da próxima retomada.

## Exemplo completo

```json
{
  "skill": "claude-review",
  "card": {
    "id": "claude-contabilidade-partidas-dobradas-revisao",
    "kind": "checklist",
    "title": "Revisão ativa: partidas dobradas",
    "area": "contabilidade",
    "topic": "cont_escrit",
    "sub": "Método das partidas dobradas",
    "alt": "Revisão ativa com três perguntas sobre partidas dobradas, quatro habilidades para marcar e três datas de retomada.",
    "caption": "Responda antes de abrir. O que errar volta amanhã.",
    "order": 1,
    "generatedWith": "claude",
    "body": [
      {
        "h": "Primeiro, de memória",
        "qa": [
          {
            "q": "O que o método das partidas dobradas exige em todo lançamento?",
            "a": "Que o total dos débitos seja igual ao total dos créditos."
          },
          {
            "q": "Compra de mesa por R$ 500,00 à vista: o que se debita e o que se credita?",
            "a": "Debita-se Móveis e Utensílios e credita-se Caixa, R$ 500,00 em cada conta."
          },
          {
            "q": "Se o balancete fecha, a escrituração está certa?",
            "a": "Não necessariamente. Um lançamento na conta errada, com valor igual nos dois lados, não aparece no balancete."
          }
        ]
      },
      {
        "h": "Marque só o que faz sem consultar",
        "check": [
          "Explico a igualdade entre débitos e créditos",
          "Lanço uma compra à vista e uma a prazo",
          "Digo a natureza do saldo de contas do ativo e do passivo",
          "Aponto um erro que o balancete não revela"
        ]
      },
      {
        "h": "Retomadas",
        "check": [
          "Amanhã: refazer as perguntas que errei",
          "Em 3 dias: três lançamentos novos",
          "Em 7 dias: as perguntas todas, sem consulta"
        ]
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Escrituração contábil",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
