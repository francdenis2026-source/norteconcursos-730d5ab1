---
name: claude-questions
description: Elabora e valida questões inéditas de cinco alternativas, com gabarito e comentário de cada uma, em rascunho para revisão no Norte Concursos. Use quando pedirem para criar questões, questions, exercícios sobre um tema do edital, ou para revisar questões e gabaritos. Não grava no banco. Para treino na tela use claude-quizboard.
---

# Elaboração e validação de questões

Produz **rascunhos revisáveis**. Nada daqui entra no banco: a questão só é publicada depois da revisão prevista em `CONTENT_GOVERNANCE.md`. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Elaborar
1. Defina o item do edital e a habilidade: lembrar, aplicar ou analisar um caso.
2. Escreva primeiro a afirmação correta, com a fonte. Dela saem o enunciado e o gabarito.
3. Monte o enunciado com tudo o que é preciso para resolver, e nada que não sirva.
4. Crie quatro erradas plausíveis, cada uma com **um** defeito que você saiba nomear.
5. Comente as cinco, dizendo qual é o defeito de cada errada.
6. Confira se já não existe questão igual em `src/data/bateriaIdecan*.json`.

## Validar (as suas ou as de outra pessoa)
Faça nesta ordem e registre o resultado de cada item:
1. Resolva sem olhar o gabarito. A resposta bate?
2. Tente defender cada errada. Se conseguir, a questão tem duas respostas.
3. Refaça os cálculos com ferramenta.
4. Em norma, compare com o texto vigente em fonte oficial.
5. Procure pistas: alternativa correta mais longa, concordância que elimina opções, "sempre" e "nunca" só nas erradas.
6. Confira que o tema está no edital.

Se achar erro em questão já publicada, **relate** com a fonte e a correção proposta. Não altere o banco sem autorização específica.

## Critérios de qualidade
- Origem "inédita". Questão oficial só com prova, ano e gabarito definitivo identificados, e nunca reescrita como se fosse nova.
- "Incorreta" e "exceto", quando inevitáveis, em maiúsculas.
- Gabarito distribuído entre as letras.

## Formato
Rascunho em `docs/content-review/claude-questoes/<area>-<tema>-<AAAA-MM-DD>.json`, no modelo abaixo. O comando `validar` confere a estrutura; o mérito é com você.

## Entrega
No chat, os enunciados sem gabarito, salvo se a pessoa pedir tudo. Depois, a lista do que foi conferido e do que depende de revisão humana.

## Exemplo completo

```json
{
  "skill": "claude-questions",
  "area": "analise",
  "topic": "ana_met",
  "sub": "Identificação de fatos, inferências e hipóteses",
  "titulo": "Fato, inferência e hipótese",
  "origem": "inédita",
  "status": "rascunho",
  "questoes": [
    {
      "nivel": "médio",
      "enunciado": "Em um relatório fictício, o analista escreveu: “A câmera registrou o veículo V no pátio às 19h40”. Quanto à natureza, essa afirmação é:",
      "alternativas": {
        "A": "uma hipótese, pois depende de teste futuro.",
        "B": "um fato, pois descreve um registro verificável.",
        "C": "uma inferência, pois decorre de raciocínio do analista.",
        "D": "uma opinião, pois expressa a avaliação do analista.",
        "E": "uma conclusão, pois encerra a análise do caso."
      },
      "gabarito": "B",
      "comentarios": {
        "A": "Hipótese é uma explicação provisória a testar; aqui há um registro.",
        "B": "Correta: a gravação pode ser consultada e a afirmação, conferida.",
        "C": "Inferência iria além do registro, como dizer quem dirigia.",
        "D": "Não há juízo de valor na frase.",
        "E": "A frase relata um dado e não encerra a análise."
      }
    },
    {
      "nivel": "médio",
      "enunciado": "Com base apenas no registro do veículo V no pátio às 19h40, o analista afirma que o proprietário estava no local. Essa afirmação é:",
      "alternativas": {
        "A": "um fato, pois o registro da câmera é autêntico.",
        "B": "um dado bruto, pois não passou por tratamento.",
        "C": "uma prova direta da presença do proprietário.",
        "D": "uma inferência, que exige outras fontes para se sustentar.",
        "E": "uma correlação estatística entre veículo e proprietário."
      },
      "gabarito": "D",
      "comentarios": {
        "A": "O fato é a presença do veículo, não a do proprietário.",
        "B": "A afirmação já é interpretação, não dado bruto.",
        "C": "O registro mostra o veículo; outra pessoa poderia dirigir.",
        "D": "Correta: parte do registro e acrescenta algo que ele não mostra.",
        "E": "Não há medida estatística entre duas variáveis."
      }
    }
  ],
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Métodos de análise de informações",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
