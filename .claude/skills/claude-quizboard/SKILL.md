---
name: claude-quizboard
description: Cria painel interativo de questões inéditas com cinco alternativas e resposta comentada que só aparece ao toque, para o Estudo Visual do Norte Concursos. Use quando pedirem quiz, quizboard, painel de questões ou treino rápido na tela. Para elaborar e revisar um lote de questões, sem peça visual, use claude-questions.
---

# Painel de questões

Treino curto na tela: a pessoa decide, **depois** toca em "Mostrar resposta". Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Escolha um subassunto e de 3 a 6 pontos diferentes dele, um por questão.
2. Escreva um caso concreto curto e cinco alternativas (A a E), com uma só correta. É o formato de múltipla escolha da prova; não atribua à banca um "estilo" que você não verificou.
3. Faça cada alternativa errada nascer de um erro real: fórmula trocada, unidade errada, conceito vizinho.
4. **Resolva de novo sem olhar o gabarito.** Em cálculo, refaça a conta por outro caminho.
5. No comentário, comece pela letra, mostre o motivo e explique o erro mais tentador.
6. Suba a dificuldade ao longo do painel e distribua as letras do gabarito.

## Critérios de qualidade
- Nenhuma questão depende da resposta de outra nem a entrega.
- Alternativas parecidas em tamanho e forma.
- A legenda diz "Questões inéditas". Nada de banca, ano ou prova sem fonte.
- O painel não entra no banco de questões nem conta no desempenho do aluno.

## Formato
`kind: "interativo"`, um bloco por questão: `h` (título), `p` (enunciado), `items` com `"A) …"` até `"E) …"` e `qa` com uma entrada, cuja resposta começa por `"C. "`.

## Entrega
A peça. No chat, mostre só os enunciados e espere as respostas antes do gabarito.

## Exemplo completo

```json
{
  "skill": "claude-quizboard",
  "card": {
    "id": "claude-contabilidade-juros-quiz",
    "kind": "interativo",
    "title": "Juros e porcentagem: três decisões",
    "area": "contabilidade",
    "topic": "cont_mf",
    "sub": "Juros simples e compostos",
    "alt": "Painel com três questões inéditas de cinco alternativas sobre juros simples, juros compostos e variações percentuais sucessivas.",
    "caption": "Questões inéditas. No regime composto, os juros do período entram na base do seguinte.",
    "order": 1,
    "generatedWith": "claude",
    "body": [
      {
        "h": "Questão 1: juros simples",
        "p": "Um valor de R$ 2.000,00 foi aplicado a juros simples de 2% ao mês durante 5 meses. Os juros obtidos foram de:",
        "items": [
          "A) R$ 100,00",
          "B) R$ 200,00",
          "C) R$ 400,00",
          "D) R$ 1.000,00",
          "E) R$ 2.200,00"
        ],
        "qa": [
          {
            "q": "Qual alternativa você marcou?",
            "a": "B. Juros = 2.000 × 0,02 × 5 = R$ 200,00. A letra E traz o montante, que soma o capital aos juros."
          }
        ]
      },
      {
        "h": "Questão 2: juros compostos",
        "p": "Um valor de R$ 1.000,00 foi aplicado a juros compostos de 10% ao mês durante 2 meses. O montante foi de:",
        "items": [
          "A) R$ 1.020,00",
          "B) R$ 1.100,00",
          "C) R$ 1.200,00",
          "D) R$ 1.210,00",
          "E) R$ 1.331,00"
        ],
        "qa": [
          {
            "q": "Qual alternativa você marcou?",
            "a": "D. Mês 1: 1.000 × 1,10 = 1.100. Mês 2: 1.100 × 1,10 = R$ 1.210,00. A letra C é o resultado dos juros simples."
          }
        ]
      },
      {
        "h": "Questão 3: percentuais sucessivos",
        "p": "Um preço subiu 20% e, depois, caiu 20%. Em relação ao preço inicial, o valor final representa:",
        "items": [
          "A) redução de 4%",
          "B) redução de 2%",
          "C) nenhuma variação",
          "D) aumento de 2%",
          "E) aumento de 4%"
        ],
        "qa": [
          {
            "q": "Qual alternativa você marcou?",
            "a": "A. 1,20 × 0,80 = 0,96, ou seja, 4% a menos. A letra C ignora que os 20% finais incidem sobre um valor maior."
          }
        ]
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Matemática financeira",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
