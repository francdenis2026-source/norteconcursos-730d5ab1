---
name: claude-sticky-notes
description: Cria notas adesivas curtas, uma ideia por bilhete, para revisão rápida no Estudo Visual do Norte Concursos. Use quando pedirem post-it, sticky notes, notas adesivas, lembrete, 'a pegadinha em um bilhete' ou recado para revisar antes da prova. Para um resumo com vários pontos use claude-summary.
---

# Notas adesivas

Um bilhete para ler em **10 segundos** e lembrar na hora da prova. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Escolha uma confusão específica. "Correlação" é tema; "correlação não prova causa" é bilhete.
2. Escreva até 3 linhas de `items`, cada uma com uma afirmação completa.
3. Feche com `alert`: a troca que levaria ao erro e como percebê-la.
4. Leia em voz alta. Passou de 10 segundos, corte ou divida em dois bilhetes.
5. Para um conjunto, faça de 3 a 5 bilhetes com o mesmo `sub` e `order` em sequência, do mais básico à exceção.

## Critérios de qualidade
- Funciona sozinho: quem não viu a aula entende a frase.
- Diz o certo primeiro. O erro aparece uma vez, marcado como erro.
- Não abrevia termo técnico que precisa ser reconhecido na prova.
- Mantém a palavra que muda a regra: "salvo", "somente", "em regra".

## Formato
`kind: "postit"`, `body` com um bloco (`h`, `items`, `alert`) ou, no máximo, dois.

## Entrega
O bilhete e a sugestão de quando reler: na véspera e no dia em que errar uma questão do tema.

## Exemplo completo

```json
{
  "skill": "claude-sticky-notes",
  "card": {
    "id": "claude-estatistica-correlacao-postit",
    "kind": "postit",
    "title": "Correlação não é causa",
    "area": "estatistica",
    "topic": "correlacao",
    "sub": "Distinção entre correlação e causalidade",
    "alt": "Post-it lembrando que correlação mostra variação conjunta entre duas variáveis e que, sozinha, não prova que uma causa a outra.",
    "caption": "Duas variáveis podem andar juntas por causa de uma terceira.",
    "order": 1,
    "generatedWith": "claude",
    "body": [
      {
        "h": "Antes de concluir",
        "items": [
          "Correlação: duas variáveis variam juntas.",
          "Causalidade: uma produz efeito na outra.",
          "Uma terceira variável pode explicar as duas."
        ],
        "alert": "Se a alternativa disser “logo, uma causa a outra” só porque a correlação é alta, desconfie: falta prova da causa."
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Análise de relações entre variáveis",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
