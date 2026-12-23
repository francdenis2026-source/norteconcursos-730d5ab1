---
name: claude-summary
description: Cria resumo estratégico de um assunto do edital, em blocos curtos com regra, exceção e alerta, para o Estudo Visual do Norte Concursos. Use quando pedirem resumo, summary, síntese, pontos principais ou 'o essencial' de um tema, lei ou material. Para uma página com números e gráficos use claude-infographic.
---

# Resumo estratégico

Permite revisar **sem voltar ao texto**. O risco é encurtar demais e deixar errado, por isso exceções e limites ficam. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Leia a fonte inteira antes de escrever. Se só leu parte, diga qual.
2. Marque o que decide questão: conceito, regra, exceção, prazo, competência, diferença entre termos próximos.
3. Corte histórico, repetição e exemplo longo. Preserve "salvo", "somente", "vedado", "poderá" e "deverá".
4. Monte de 2 a 5 blocos, cada um respondendo a uma pergunta que o aluno faria.
5. Termine com um `alert`: a exceção ou a confusão do tema.
6. Volte à fonte e confira, frase por frase, se o alcance é o mesmo.

## Critérios de qualidade
- Lista e contraste no lugar de parágrafo. Parágrafo tem no máximo duas frases.
- Nenhuma afirmação que não esteja na fonte.
- Os títulos dos blocos, lidos em sequência, já contam o assunto.
- Se algo importante ficou de fora, a entrega avisa.

## Formato
`kind: "resumo"`, `body` com `h` e mais `p`, `items` ou `table`, e `alert` no fim.

## Entrega
A peça e, em uma linha, o que não coube e onde estudar.

## Exemplo completo

```json
{
  "skill": "claude-summary",
  "card": {
    "id": "claude-adm-tres-es-resumo",
    "kind": "resumo",
    "title": "Eficiência, eficácia e efetividade",
    "area": "adm",
    "topic": "adm_funcoes",
    "sub": "Eficiência, eficácia e efetividade",
    "alt": "Resumo em três blocos que separa eficiência, ligada aos recursos, eficácia, ligada à meta, e efetividade, ligada ao impacto, com um exemplo fictício.",
    "caption": "Eficiência olha o meio, eficácia olha a meta, efetividade olha o impacto.",
    "order": 1,
    "generatedWith": "claude",
    "body": [
      {
        "h": "O que cada uma mede",
        "items": [
          "Eficiência: relação entre o resultado e os recursos usados.",
          "Eficácia: grau em que a meta foi alcançada.",
          "Efetividade: impacto produzido na realidade do público."
        ]
      },
      {
        "h": "No mesmo exemplo fictício",
        "p": "Meta: 100 atendimentos no mês, para reduzir a fila de espera.",
        "items": [
          "Atendeu os 100: foi eficaz.",
          "Atendeu gastando menos tempo e material: foi eficiente.",
          "A fila diminuiu de fato: foi efetivo."
        ]
      },
      {
        "h": "Uma não garante a outra",
        "items": [
          "Dá para cumprir a meta com desperdício: eficaz, mas não eficiente.",
          "Dá para cumprir a meta sem mudar a realidade: eficaz, mas não efetivo."
        ],
        "alert": "“Fazer com menos recursos” indica eficiência. “Atingir o objetivo” indica eficácia. Trocar as duas é a confusão mais comum do tema."
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Conceitos e princípios gerais da administração",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
