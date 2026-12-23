---
name: claude-diagram
description: Cria diagrama explicativo da estrutura ou do funcionamento de algo (ciclo, camadas ou rede de elementos) para o Estudo Visual do Norte Concursos. Use quando pedirem diagrama, esquema de funcionamento, 'desenhe como funciona', ciclo, camadas ou diagrama de vínculos. Para decisões use claude-flowchart; para dividir um assunto em ramos use claude-mindmap.
---

# Diagrama

Mostra **como as partes funcionam juntas**. A forma já é informação, por isso ela vem antes do desenho. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Escolha a forma
| O que você quer mostrar | Forma |
|---|---|
| Etapas que voltam ao começo | `ciclo` |
| Níveis em que um se apoia no outro | `camadas` |
| Entidades ligadas em sequência, com a fonte de cada vínculo | `body` com `network` |

Se nenhuma servir, o assunto pede outra skill. Não force um processo com fim a virar ciclo.

## Fluxo
1. Complete a frase "este diagrama mostra que…". Ela vira a `caption`.
2. Liste as partes (3 a 6) e o papel de cada uma em até 15 palavras.
3. Em `camadas`, a última da lista é a base. Em `ciclo`, a última etapa precisa mesmo levar à primeira.
4. Em `network`, cada vínculo traz a relação e a fonte, e `note` diz o que o diagrama **não** prova.
5. Valide, desenhe e teste: tirando os textos, a forma ainda comunica a relação?

## Critérios de qualidade
- Uma relação por diagrama.
- Toda seta ou posição tem significado explicável.
- Nas redes, separe conexão direta de indireta e use nomes fictícios.

## Formato
`kind: "resumo"` com `desenho.tipo` `ciclo` (`etapas`, `centro`) ou `camadas` (`camadas`); ou `kind: "interativo"` com `body[].network`.

## Entrega
A imagem e uma pergunta que se responda olhando para ela.

## Exemplo completo

```json
{
  "skill": "claude-diagram",
  "card": {
    "id": "claude-analise-dado-conhecimento-camadas",
    "kind": "resumo",
    "title": "Dado, informação e conhecimento",
    "area": "analise",
    "topic": "ana_conc",
    "sub": "Conceitos fundamentais de dados, informação e conhecimento",
    "alt": "Diagrama em três camadas: o dado na base, a informação no meio e o conhecimento no topo, com um exemplo fictício em cada uma.",
    "caption": "O conhecimento se apoia na informação, que se apoia no dado.",
    "order": 1,
    "generatedWith": "claude"
  },
  "desenho": {
    "tipo": "camadas",
    "apoio": "Leia de baixo para cima. Exemplo fictício.",
    "camadas": [
      {
        "titulo": "Conhecimento",
        "texto": "Uso da informação para compreender e agir: vale revisar a rotina das 22h."
      },
      {
        "titulo": "Informação",
        "texto": "Dado com contexto: o acesso das 22h ocorreu fora do expediente."
      },
      {
        "titulo": "Dado",
        "texto": "Registro bruto, sem interpretação: acesso, 22h, porta 3."
      }
    ],
    "nota": {
      "titulo": "Pegadinha",
      "texto": "Dado não é sinônimo de informação. Sem contexto, “22h” não diz se houve algo fora do normal."
    }
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Conceitos fundamentais de dados, informação e conhecimento",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
