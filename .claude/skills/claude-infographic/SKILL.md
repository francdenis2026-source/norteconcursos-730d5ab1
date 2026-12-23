---
name: claude-infographic
description: Cria infográfico educacional de uma página, com números em destaque, barras, fatos e etapas, para o Estudo Visual do Norte Concursos. Use quando pedirem infográfico, infographic, 'uma página visual', pôster de estudo ou dados em forma visual. Para resumo só de texto use claude-summary; para um mapa de ramos use claude-mindmap.
---

# Infográfico

Uma página que conta **uma história com dados ou etapas**. Se a peça continuar igual sem os números, as barras e as etapas, ela é um resumo. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Escreva a mensagem em uma frase. Ela vira o título ou a `caption`.
2. Reúna os dados com fonte. Dado fictício é aceito para ensinar método, desde que o `apoio` diga "dados fictícios".
3. Escolha de 2 a 5 blocos e a ordem de leitura:
   - `numeros`: 2 ou 3 valores que abrem a história;
   - `barras`: comparação de 2 a 6 quantidades na mesma unidade;
   - `fatos`: 2 a 5 pontos independentes;
   - `passos`: 2 a 5 etapas em ordem.
4. Confira totais e porcentagens com uma ferramenta. As barras começam sempre do zero.
5. Feche com `nota`: como não ler errado os dados.
6. Desenhe e olhe de longe: o olho cai primeiro na mensagem principal?

## Critérios de qualidade
- Os números do topo reaparecem ou se explicam embaixo.
- Texto de apoio com até 20 palavras por item.
- Nenhuma estatística sobre a banca, a prova ou a segurança pública sem fonte identificada.
- Uma página: se passou de 5 blocos, são dois infográficos.

## Formato
`kind: "resumo"`, `desenho.tipo: "infografico"`, com `apoio`, `blocos` e `nota`.

## Entrega
A imagem e a mensagem principal em uma frase.

## Exemplo completo

```json
{
  "skill": "claude-infographic",
  "card": {
    "id": "claude-contabilidade-extrato-infografico",
    "kind": "resumo",
    "title": "Leia o extrato em três olhares",
    "area": "contabilidade",
    "topic": "cont_mov",
    "sub": "Análise de entradas e saídas de recursos",
    "alt": "Infográfico com dados fictícios: 12.000 reais de entradas, 11.400 de saídas, saldo do período de 600, barras das saídas por destino e três etapas de leitura.",
    "caption": "Total, destino e tempo: três olhares antes de chamar algo de atípico.",
    "order": 1,
    "generatedWith": "claude"
  },
  "desenho": {
    "tipo": "infografico",
    "apoio": "Dados fictícios de uma conta em um mês.",
    "blocos": [
      {
        "tipo": "numeros",
        "itens": [
          {
            "valor": "12.000",
            "texto": "reais de entradas"
          },
          {
            "valor": "11.400",
            "texto": "reais de saídas"
          },
          {
            "valor": "600",
            "texto": "reais de saldo do período"
          }
        ]
      },
      {
        "tipo": "barras",
        "titulo": "Para onde o dinheiro foi",
        "unidade": "reais",
        "dados": [
          {
            "rotulo": "Conta X",
            "valor": 7200
          },
          {
            "rotulo": "Conta Y",
            "valor": 2700
          },
          {
            "rotulo": "Saque",
            "valor": 1500
          }
        ]
      },
      {
        "tipo": "passos",
        "titulo": "Os três olhares",
        "itens": [
          {
            "titulo": "Total",
            "texto": "Entradas menos saídas batem com a variação do saldo?"
          },
          {
            "titulo": "Destino",
            "texto": "A Conta X recebeu cerca de 63% das saídas: há concentração."
          },
          {
            "titulo": "Tempo",
            "texto": "Os valores se repetem ou foram divididos em datas próximas?"
          }
        ]
      }
    ],
    "nota": {
      "titulo": "Cuidado",
      "texto": "Movimentação atípica pede verificação. Sozinha, não prova ilícito."
    }
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Análise de movimentações financeiras",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
