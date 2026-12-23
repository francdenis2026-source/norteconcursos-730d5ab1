---
name: claude-mindmap
description: Cria mapa mental hierárquico (centro, ramos e folhas) para o Estudo Visual do Norte Concursos, com foco no Oficial Investigador PC-AC. Use quando pedirem mapa mental, mindmap, visão geral de um assunto ou 'os ramos' de um tema. Se as ligações precisarem de um verbo que explique a relação, use claude-conceptmap.
---

# Mapa mental

Mostra em uma olhada **como um assunto se divide**. Serve para abrir o estudo e para reconstruir de memória depois. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Escreva o centro como tema do edital, não como frase.
2. Separe de 3 a 7 ramos por **um só critério** (etapas, tipos ou elementos). Misturar critérios é o erro que mais atrapalha: "Tipos", "Prazos" e "Importância" no mesmo nível não formam uma divisão.
3. Dê a cada ramo de 1 a 4 folhas, com até 8 palavras cada uma. Folha é gatilho de memória: se precisa de vírgula e explicação, o lugar é claude-summary ou claude-explain.
4. Ordene os ramos na sequência em que se estuda ou se executa, no sentido de leitura.
5. Use `nota` para a confusão mais provável do assunto.
6. Valide, desenhe, abra o SVG e confira a leitura no tamanho de um celular.

## Critérios de qualidade
- Um ramo não contém outro, e juntos eles cobrem o subassunto do edital.
- Nenhuma folha repete o título do ramo.
- Tampe as folhas: os títulos dos ramos bastam para tentar lembrar o resto? Se não, renomeie os ramos.

## Formato
`kind: "esquema"`, `desenho.tipo: "mapa"`, com `centro`, `ramos: [{titulo, folhas[]}]`, `apoio` e `nota` opcionais.

## Entrega
A imagem, uma frase sobre o critério de divisão e o convite: "feche o mapa e refaça os ramos de memória".

## Exemplo completo

```json
{
  "skill": "claude-mindmap",
  "card": {
    "id": "claude-analise-registros-comunicacao-mapa",
    "kind": "esquema",
    "title": "Registros de comunicação: o que analisar",
    "area": "analise",
    "topic": "ana_com",
    "sub": "Análise de registros de comunicação",
    "alt": "Mapa mental com quatro ramos da análise de registros de comunicação: organizar em tabela, medir, comparar e interpretar.",
    "caption": "Organize, meça, compare e só então interprete.",
    "order": 1,
    "generatedWith": "claude"
  },
  "desenho": {
    "tipo": "mapa",
    "apoio": "Quatro etapas, da tabela à conclusão.",
    "centro": "Registros de comunicação",
    "ramos": [
      {
        "titulo": "1. Organizar",
        "folhas": [
          "Uma linha por contato",
          "Data, hora e duração",
          "Origem e destino"
        ]
      },
      {
        "titulo": "2. Medir",
        "folhas": [
          "Frequência dos contatos",
          "Duração de cada um",
          "Sequência no tempo"
        ]
      },
      {
        "titulo": "3. Comparar",
        "folhas": [
          "Horários entre registros",
          "Contatos em comum"
        ]
      },
      {
        "titulo": "4. Interpretar",
        "folhas": [
          "Padrões e mudanças",
          "Lacunas nos dados"
        ]
      }
    ],
    "nota": {
      "titulo": "Pegadinha",
      "texto": "O registro mostra que houve contato. Sozinho, não revela o conteúdo da conversa nem prova participação em crime."
    }
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Análise de registros de comunicação",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
