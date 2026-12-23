---
name: claude-conceptmap
description: Cria mapa conceitual em que cada seta traz o verbo que explica a relação entre dois conceitos, para o Estudo Visual do Norte Concursos. Use quando pedirem mapa conceitual, conceptmap, 'como esses conceitos se relacionam' ou a ligação entre institutos. Para só dividir um tema em ramos use claude-mindmap.
---

# Mapa conceitual

Cada ligação forma uma frase que se pode julgar **verdadeira ou falsa**: conceito, verbo, conceito. É isso que o separa do mapa mental. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Escreva a pergunta que o mapa responde, por exemplo "como as chaves ligam as tabelas?".
2. Liste de 3 a 9 conceitos, em substantivos. Verbo não é conceito.
3. Escreva as relações como frases completas e confira cada uma sozinha.
4. Troque verbos vagos ("tem relação com", "envolve") por verbos que se possam checar: identifica, é formado por, referencia, depende de, exclui.
5. Posicione os conceitos em `col` (0 esquerda, 0.5 meio, 1 direita) e `lin` (0 em cima). Deixe o foco no alto.
6. Valide. Se uma seta passar sobre um conceito ou o verbo não couber, mude a posição, sem apagar uma relação verdadeira.

## Critérios de qualidade
- Lida na direção da seta, cada frase é correta e completa.
- Existe pelo menos uma ligação cruzada, que sai da simples hierarquia.
- Nenhum conceito fica solto.

## Formato
`kind: "esquema"`, `desenho.tipo: "conceitual"`, com `foco`, `conceitos: [{id, texto, col, lin}]` e `relacoes: [{de, verbo, para}]`. Verbos de até 3 palavras.

## Entrega
A imagem e as frases das relações em lista, para a pessoa cobrir o verbo e tentar completar.

## Exemplo completo

```json
{
  "skill": "claude-conceptmap",
  "card": {
    "id": "claude-ti-chaves-tabelas-conceitual",
    "kind": "esquema",
    "title": "Tabelas e chaves: quem liga quem",
    "area": "ti",
    "topic": "ti_bd",
    "sub": "Tabelas, registros, campos, chaves e relacionamentos",
    "alt": "Mapa conceitual: a tabela reúne registros, o registro é formado por campos, a chave primária identifica o registro e a chave estrangeira referencia a chave primária.",
    "caption": "A chave primária identifica; a estrangeira referencia.",
    "order": 1,
    "generatedWith": "claude"
  },
  "desenho": {
    "tipo": "conceitual",
    "apoio": "Leia cada seta como uma frase.",
    "foco": "tabela",
    "conceitos": [
      {
        "id": "tabela",
        "texto": "Tabela",
        "col": 0,
        "lin": 0
      },
      {
        "id": "registro",
        "texto": "Registro (linha)",
        "col": 1,
        "lin": 0
      },
      {
        "id": "primaria",
        "texto": "Chave primária",
        "col": 0,
        "lin": 1
      },
      {
        "id": "campo",
        "texto": "Campo (coluna)",
        "col": 1,
        "lin": 1
      },
      {
        "id": "estrangeira",
        "texto": "Chave estrangeira",
        "col": 0,
        "lin": 2
      }
    ],
    "relacoes": [
      {
        "de": "tabela",
        "verbo": "reúne",
        "para": "registro"
      },
      {
        "de": "registro",
        "verbo": "é formado por",
        "para": "campo"
      },
      {
        "de": "primaria",
        "verbo": "identifica",
        "para": "registro"
      },
      {
        "de": "estrangeira",
        "verbo": "referencia",
        "para": "primaria"
      },
      {
        "de": "estrangeira",
        "verbo": "é um",
        "para": "campo"
      }
    ],
    "nota": {
      "titulo": "Pegadinha",
      "texto": "A chave primária não se repete na tabela. A estrangeira pode se repetir: vários registros podem apontar para o mesmo cadastro."
    }
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Bancos de dados",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
