---
name: claude-flashcards
description: Cria flashcards de frente e verso para evocação ativa no Estudo Visual do Norte Concursos. Use quando pedirem flashcards, cartões de memorização, 'pergunta e resposta para decorar', fórmulas ou definições para fixar. Para questões com alternativas use claude-quizboard; para uma sessão guiada de revisão use claude-review.
---

# Flashcards

O ganho vem de **tentar lembrar antes de virar**. Um cartão que mostra a resposta na pergunta não treina nada. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Liste os fatos que precisam sair de memória: definição, fórmula, exceção, distinção. Conteúdo que exige raciocínio longo não vira cartão.
2. Escreva um fato por cartão. Se a resposta tem "e", provavelmente são dois.
3. Faça a frente como pergunta ou lacuna (`___`), com uma única resposta possível.
4. Escreva o verso curto, de até 20 palavras, com o termo técnico da prova.
5. Use `dica` só quando a pergunta puder ter duas leituras. A dica delimita, não entrega.
6. Misture as direções: do termo para a definição e do caso para o termo.

## Critérios de qualidade
- Leia só a frente: outra resposta também estaria certa? Reescreva.
- O verso responde exatamente ao que foi perguntado.
- Até 4 cartões por folha. Para um tema maior, faça folhas numeradas em sequência no `order`.

## Formato
`kind: "flashcard"`, `desenho.tipo: "cartao"`, com `cartoes: [{frente, verso, dica?}]`. O gerador cria a frente e o verso com os cartões na mesma posição, e o visualizador ganha o botão de virar.

## Entrega
As duas imagens e a instrução: responda em voz alta, vire, separe o que errou e repita os erros amanhã.

## Exemplo completo

```json
{
  "skill": "claude-flashcards",
  "card": {
    "id": "claude-estatistica-dispersao-flashcards",
    "kind": "flashcard",
    "title": "Medidas de dispersão",
    "area": "estatistica",
    "topic": "dispersao",
    "sub": "Medidas de dispersão",
    "alt": "Quatro flashcards sobre amplitude, variância, desvio-padrão e coeficiente de variação, com perguntas na frente e respostas no verso.",
    "caption": "Quatro medidas para dizer o quanto os dados se espalham.",
    "order": 1,
    "generatedWith": "claude"
  },
  "desenho": {
    "tipo": "cartao",
    "apoio": "Responda em voz alta antes de virar.",
    "cartoes": [
      {
        "frente": "Como se calcula a amplitude?",
        "verso": "Maior valor menos o menor valor."
      },
      {
        "frente": "A variância populacional é a média de quê?",
        "verso": "Dos quadrados dos desvios em relação à média."
      },
      {
        "frente": "Qual medida é a raiz quadrada da variância?",
        "verso": "O desvio-padrão, que volta à unidade dos dados."
      },
      {
        "frente": "Que medida compara a dispersão de grupos com médias diferentes?",
        "verso": "Coeficiente de variação: desvio-padrão ÷ média.",
        "dica": "costuma vir em porcentagem"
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
