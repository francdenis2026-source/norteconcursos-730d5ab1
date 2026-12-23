---
name: claude-timeline
description: Cria linha do tempo de fatos, prazos, leis ou eventos em ordem cronológica para o Estudo Visual do Norte Concursos. Use quando pedirem linha do tempo, timeline, cronologia, sequência de datas, evolução histórica ou análise temporal de um caso. Para um procedimento sem datas use claude-steps.
---

# Linha do tempo

Organiza **quando** cada coisa aconteceu e deixa visíveis a ordem e os intervalos. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Escolha uma só escala: anos, dias ou horas. Escalas misturadas enganam a leitura.
2. Junte os marcos com data confirmada em fonte. Data sem confirmação fica fora ou aparece como "sem data confirmada" em um alerta.
3. Ordene e calcule os intervalos entre marcos vizinhos.
4. Escreva cada marco como `quando: o que aconteceu`, com um fato por marco.
5. Aponte no `alert` o intervalo, a simultaneidade ou a lacuna que importa.
6. Em prazo legal, diga de onde ele começa a contar e cite o artigo conferido.

## Critérios de qualidade
- De 3 a 9 marcos, todos na mesma escala e em ordem.
- O texto antes dos dois-pontos tem até 22 caracteres. Escreva a hora como `14h30`: com `14:30` o visualizador quebra o rótulo no lugar errado.
- Vir antes não significa causar. Não escreva "por isso" entre marcos sem prova.

## Formato
`kind: "linha"`, `body` com `items`. No celular a linha rola para o lado dentro da própria peça.

## Entrega
A peça e uma pergunta sobre ordem ou intervalo, por exemplo "quanto tempo ficou sem registro?".

## Exemplo completo

```json
{
  "skill": "claude-timeline",
  "card": {
    "id": "claude-analise-noite-registros-linha",
    "kind": "linha",
    "title": "Uma noite em cinco registros",
    "area": "analise",
    "topic": "ana_tempo",
    "sub": "Construção e interpretação de linhas do tempo",
    "alt": "Linha do tempo fictícia com cinco registros entre 19h40 e 22h05 e um intervalo de uma hora e dez minutos sem registro.",
    "caption": "A lacuna também é informação: aponte-a, não a preencha com suposição.",
    "order": 1,
    "generatedWith": "claude",
    "body": [
      {
        "h": "Caso fictício",
        "items": [
          "19h40: câmera registra a entrada do veículo no pátio",
          "20h05: ligação de 3 minutos entre os números A e B",
          "20h15: segunda ligação, do número B para o número C",
          "21h25: portão registra a saída do veículo",
          "22h05: saque em caixa eletrônico"
        ],
        "alert": "Entre 20h15 e 21h25 há 1h10 sem registro. O analista indica a lacuna e busca outra fonte; ele não conclui o que ocorreu nela."
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Análise temporal",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
