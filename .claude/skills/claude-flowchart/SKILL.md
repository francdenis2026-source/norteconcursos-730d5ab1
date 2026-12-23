---
name: claude-flowchart
description: Cria fluxograma de processo ou decisão, com perguntas de sim ou não e saídas claras, para o Estudo Visual do Norte Concursos. Use quando pedirem fluxograma, flowchart, 'qual caminho seguir', árvore de decisão ou como classificar um caso. Para uma sequência sem decisão use claude-steps; para datas use claude-timeline.
---

# Fluxograma

Ensina a **decidir na ordem certa**. Se não há pergunta no caminho, o formato é outro. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Defina a situação inicial e todos os resultados possíveis.
2. Transforme cada critério em pergunta de sim ou não, que se responda olhando o caso.
3. Ponha primeiro a pergunta que elimina mais possibilidades ou a que a norma manda verificar antes.
4. Na decisão, diga o que acontece nas **duas** saídas: `segue` continua para baixo e `lado` resolve ao lado.
5. Percorra o fluxo com dois casos fictícios que terminem em saídas diferentes. Se algum parar no meio, falta uma saída.
6. Em procedimento legal, cada passo precisa de quem age e do artigo conferido.

## Critérios de qualidade
- De 3 a 9 passos e no máximo 4 decisões. Acima disso, divida.
- Uma pergunta por caixa, sem "e/ou".
- A saída lateral diz o que fazer, não só "não se aplica".

## Formato
`kind: "fluxograma"`. Prefira `desenho.tipo: "fluxo"`, com `passos` dos tipos `inicio`, `acao`, `decisao` (com `segue` e `lado: {rotulo, texto}`) e `fim`. Para um caminho curto e quase linear, use `body` com `steps`; o passo que tem "?" ganha o selo "decisão".

## Entrega
A imagem e um caso curto para a pessoa percorrer. Espere a resposta antes de mostrar o caminho.

## Exemplo completo

```json
{
  "skill": "claude-flowchart",
  "card": {
    "id": "claude-ti-registro-duplicado-fluxo",
    "kind": "fluxograma",
    "title": "Registro repetido: duplicidade ou divergência?",
    "area": "ti",
    "topic": "ti_org",
    "sub": "Identificação de duplicidades",
    "alt": "Fluxograma com duas decisões para tratar registros parecidos: comparar o identificador, comparar os demais campos e então marcar duplicidade ou divergência.",
    "caption": "Mesmo identificador e campos iguais: duplicidade. Campos diferentes: divergência a verificar.",
    "order": 1,
    "generatedWith": "claude"
  },
  "desenho": {
    "tipo": "fluxo",
    "apoio": "Duas perguntas antes de apagar qualquer linha.",
    "passos": [
      {
        "tipo": "inicio",
        "texto": "Dois registros parecem iguais"
      },
      {
        "tipo": "decisao",
        "texto": "O identificador é o mesmo?",
        "segue": "Sim",
        "lado": {
          "rotulo": "Não",
          "texto": "Compare outros campos antes de concluir."
        }
      },
      {
        "tipo": "decisao",
        "texto": "Os demais campos coincidem?",
        "segue": "Sim",
        "lado": {
          "rotulo": "Não",
          "texto": "Divergência: confira na fonte original."
        }
      },
      {
        "tipo": "acao",
        "texto": "Marque como duplicidade, sem alterar o original"
      },
      {
        "tipo": "fim",
        "texto": "Mantenha um registro e anote o critério"
      }
    ],
    "nota": {
      "titulo": "Pegadinha",
      "texto": "Nome igual não basta: homônimos existem. Decida por um identificador que não se repita."
    }
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Organização e tratamento de informações digitais",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
