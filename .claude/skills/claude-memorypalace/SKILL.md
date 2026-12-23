---
name: claude-memorypalace
description: Cria palácio da memória (técnica dos locais) que associa cada item de uma lista a um cômodo de um percurso, para o Estudo Visual do Norte Concursos. Use quando pedirem palácio da memória, método de loci, técnica de locais ou ajuda para decorar uma lista em ordem. Para um conceito que não é lista use claude-analogy.
---

# Palácio da memória

Serve para **lista em ordem**: camadas, etapas, incisos. Não ensina o conceito; se ele ainda não foi entendido, comece por claude-explain. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Confira a lista e a ordem em fonte. Palácio com ordem errada fixa o erro.
2. Monte um percurso que a pessoa faria sem pensar: porta, sala, cozinha, quarto. Se ela contar como é a casa dela, use essa casa.
3. Dê um local diferente a cada item, sempre na ordem do caminho.
4. Crie a cena com **ação** e algo exagerado, ligada ao som ou ao sentido do item. "Um cabo na sala" não gruda; "um cabo grosso atravessa a porta e prende o seu pé" gruda.
5. Faça a cena apontar para o que o item faz, e não só para o nome.
6. Peça o percurso de ida, depois o de volta e, por fim, um item avulso ("o que estava na cozinha?").

## Critérios de qualidade
- De 3 a 8 locais. Lista maior: dois palácios.
- Cenas sem violência gratuita, pessoas reais ou estereótipos.
- Cada cena lembra um item só; se servir para dois, refaça.

## Formato
`kind: "historia"`, `desenho.tipo: "palacio"`, com `locais: [{local, icone, cena, item}]`. Ícones: porta, janela, sofa, mesa, fogao, cama, escada, chuveiro, jardim, garagem, livros, relogio. Nome do local com até 12 letras.

## Entrega
A imagem, o percurso para fazer de olhos fechados e a data da próxima passada (amanhã, em 3 e em 7 dias).

## Exemplo completo

```json
{
  "skill": "claude-memorypalace",
  "card": {
    "id": "claude-ti-modelo-osi-palacio",
    "kind": "historia",
    "title": "As 7 camadas do modelo OSI em casa",
    "area": "ti",
    "topic": "ti_redes",
    "sub": "Protocolos de comunicação",
    "alt": "Palácio da memória com sete cômodos, da porta à janela, cada um com uma cena para uma camada do modelo OSI, da física à aplicação.",
    "caption": "Da porta à janela: física, enlace, rede, transporte, sessão, apresentação, aplicação.",
    "order": 1,
    "generatedWith": "claude"
  },
  "desenho": {
    "tipo": "palacio",
    "apoio": "Faça o caminho de olhos fechados, da camada 1 à 7.",
    "locais": [
      {
        "local": "Porta",
        "icone": "porta",
        "cena": "Um cabo grosso atravessa a porta e prende o seu pé.",
        "item": "Física"
      },
      {
        "local": "Sala",
        "icone": "sofa",
        "cena": "Dois sofás vizinhos estão amarrados por um laço.",
        "item": "Enlace"
      },
      {
        "local": "Varanda",
        "icone": "jardim",
        "cena": "Uma rede de dormir balança e joga cartas para o endereço certo.",
        "item": "Rede"
      },
      {
        "local": "Garagem",
        "icone": "garagem",
        "cena": "Um caminhão confere se todas as caixas chegaram.",
        "item": "Transporte"
      },
      {
        "local": "Quarto",
        "icone": "cama",
        "cena": "Começa a sessão de cinema: alguém abre, mantém e encerra o filme.",
        "item": "Sessão"
      },
      {
        "local": "Banheiro",
        "icone": "chuveiro",
        "cena": "No espelho, um ator troca de roupa e de idioma antes da apresentação.",
        "item": "Apresentação"
      },
      {
        "local": "Janela",
        "icone": "janela",
        "cena": "Pela janela, você toca nos aplicativos de um celular gigante.",
        "item": "Aplicação"
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Redes de computadores",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    },
    {
      "titulo": "Recomendação ITU-T X.200, modelo de referência OSI (sete camadas)",
      "url": "https://www.itu.int/rec/T-REC-X.200-199407-I/en",
      "conferidoEm": "2026-12-23"
    }
  ]
}
```
