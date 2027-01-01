---
name: claude-steps
description: Resolve cálculo, questão ou procedimento passo a passo, com uma ação por passo e conferência do resultado, para o Estudo Visual do Norte Concursos. Use quando pedirem passo a passo, steps, 'como resolver', exemplo resolvido ou a conta detalhada. Se o caminho depender de respostas sim ou não use claude-flowchart.
---

# Passo a passo

Mostra o **raciocínio inteiro**, para a pessoa repetir em outra questão. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Diga o que se pede e quais dados foram dados.
2. Escolha números que facilitem ver o método, sem atalhos que só funcionam naquele caso.
3. Escreva de 3 a 10 passos. Cada um começa com verbo, faz uma ação e mostra a conta.
4. Não pule transformação: se a linha seguinte exige uma conta de cabeça, falta um passo.
5. **Confira por outro caminho**: estimativa, propriedade ou conta inversa. Execute as contas com uma ferramenta antes de entregar.
6. Aponte o erro comum no passo em que ele acontece.
7. Dê uma questão parecida, com outros números, para a pessoa aplicar.

## Critérios de qualidade
- Com os números trocados, os mesmos passos funcionam.
- Unidade em todo resultado.
- Procedimento legal: em cada passo, quem age, o prazo e o artigo conferido.

## Formato
`kind: "exemplo"`: um bloco com os dados e `steps`, outro com "Confira" e, se couber, `qa` com o treino.

## Entrega
A peça e o treino. Não mostre a resposta do treino até a pessoa tentar.

## Exemplo completo

```json
{
  "skill": "claude-steps",
  "card": {
    "id": "claude-estatistica-desvio-padrao-passos",
    "kind": "exemplo",
    "title": "Desvio-padrão em seis passos",
    "area": "estatistica",
    "topic": "dispersao",
    "sub": "Medidas de dispersão",
    "alt": "Exemplo resolvido do desvio-padrão populacional de oito valores, com média 5, variância 4 e desvio-padrão 2, e a conferência do resultado.",
    "caption": "Média, desvios, quadrados, soma, divisão e raiz: sempre nesta ordem.",
    "order": 2,
    "generatedWith": "claude",
    "body": [
      {
        "h": "Dados fictícios: 2, 4, 4, 4, 5, 5, 7 e 9 ocorrências por dia (população)",
        "steps": [
          "Some os valores e divida por 8: 40 ÷ 8 = 5. A média é 5 ocorrências.",
          "Subtraia a média de cada valor: −3, −1, −1, −1, 0, 0, 2 e 4.",
          "Eleve cada desvio ao quadrado: 9, 1, 1, 1, 0, 0, 4 e 16.",
          "Some os quadrados: 9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32.",
          "Divida por 8: 32 ÷ 8 = 4. A variância populacional é 4.",
          "Extraia a raiz: √4 = 2. O desvio-padrão é 2 ocorrências."
        ]
      },
      {
        "h": "Confira",
        "items": [
          "Os desvios do passo 2 somam zero: −6 + 6 = 0.",
          "O desvio-padrão, 2, é menor que a amplitude, 9 − 2 = 7."
        ],
        "alert": "Se o enunciado disser que os dados são uma amostra, divida por n − 1 no passo 5, e não por n."
      },
      {
        "h": "Agora você",
        "qa": [
          {
            "q": "Qual é o desvio-padrão populacional de 1, 3, 5 e 7?",
            "a": "√5, cerca de 2,24. Média 4; quadrados 9, 1, 1 e 9; soma 20; 20 ÷ 4 = 5."
          }
        ]
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Medidas de dispersão",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
