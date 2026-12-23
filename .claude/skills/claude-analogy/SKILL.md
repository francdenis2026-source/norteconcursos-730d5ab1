---
name: claude-analogy
description: Cria analogia com o cotidiano para entender e lembrar um conceito, com a correspondência entre as partes e o ponto em que ela falha, para o Estudo Visual do Norte Concursos. Use quando pedirem analogia, metáfora, associação, 'é parecido com o quê' ou 'explica com algo do dia a dia'. Para comparar dois conceitos da matéria use claude-compare.
---

# Analogia

Uma boa analogia copia a **relação** entre as partes, não a aparência. E sempre falha em algum ponto, que precisa ser dito para não virar erro na prova. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Escreva a regra do conceito em uma frase técnica.
2. Isole a relação: quem age, sobre o quê, com que condição e efeito.
3. Procure a mesma relação em algo comum no Acre e no Brasil: correio, feira, barco, ônibus, condomínio, futebol. Se a pessoa contou o que faz, use isso.
4. Monte a correspondência parte por parte, com pelo menos 3 pares. Se só um par funciona, é comparação solta: troque.
5. Teste a exceção do conceito dentro da analogia. Onde não couber, é o ponto de falha.
6. Volte ao termo técnico, que é o que a pessoa vai marcar.

## Critérios de qualidade
- Entregue uma analogia, a melhor.
- A situação do cotidiano é mais simples que o conceito.
- O ponto de falha mudaria a resposta de uma questão.
- Sem estereótipos, tragédias ou pessoas reais.

## Formato
`kind: "comparativo"`, `table.head: ["", "Na analogia", "No conceito"]` e `alert` começando por "Onde a analogia falha".

## Entrega
A analogia em até 3 frases, a peça e a pergunta "em que situação ela deixa de valer?".

## Exemplo completo

```json
{
  "skill": "claude-analogy",
  "card": {
    "id": "claude-ti-ip-endereco-analogia",
    "kind": "comparativo",
    "title": "Endereço IP é como endereço de entrega",
    "area": "ti",
    "topic": "ti_redes",
    "sub": "Endereçamento IP",
    "alt": "Analogia entre a entrega de uma encomenda e o endereçamento IP, com quatro correspondências e o ponto em que a comparação falha.",
    "caption": "O IP diz para onde levar os dados, não quem está usando o aparelho.",
    "order": 1,
    "generatedWith": "claude",
    "body": [
      {
        "h": "A mesma relação",
        "table": {
          "head": [
            "",
            "Na analogia",
            "No conceito"
          ],
          "rows": [
            [
              "O que circula",
              "Encomenda",
              "Pacote de dados"
            ],
            [
              "Para onde vai",
              "Endereço na etiqueta",
              "Endereço IP de destino"
            ],
            [
              "Quem encaminha",
              "Centros de distribuição",
              "Roteadores"
            ],
            [
              "Quem mandou",
              "Remetente",
              "Endereço IP de origem"
            ]
          ]
        },
        "alert": "Onde a analogia falha: a casa não muda de endereço todo dia, mas o IP de um aparelho pode mudar, e vários aparelhos podem sair para a internet com o mesmo IP. Por isso o IP, sozinho, não identifica a pessoa."
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Redes de computadores",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
