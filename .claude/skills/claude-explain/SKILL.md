---
name: claude-explain
description: Explica um conceito em níveis, do básico ao de prova, com exemplo, contraexemplo e pergunta de checagem, para o Estudo Visual do Norte Concursos. Use quando pedirem explique, explain, 'não entendi', 'me ensina', o significado de um artigo ou por que uma alternativa está errada. Se bastar uma comparação com o cotidiano use claude-analogy.
---

# Explicação progressiva

Leva da ideia simples ao nível de prova **sem pular degrau**. Leia `docs/estudo-visual-claude.md` antes de criar: ele traz o foco no edital, as regras de fonte, o formato do arquivo e os comandos `acervo`, `validar`, `desenhar` e `publicar`.

## Fluxo
1. Descubra o ponto da dúvida. Se a pessoa disse o que não entendeu, comece dali.
2. **Degrau 1, a ideia**: uma ou duas frases, sem jargão.
3. **Degrau 2, o termo**: apresente a palavra técnica e use-a daqui em diante, porque é ela que aparece na prova.
4. **Degrau 3, exemplo**: um caso fictício em que a regra se aplica, passo a passo.
5. **Degrau 4, contraexemplo**: um caso parecido em que ela não se aplica. É o que mostra o limite do conceito.
6. **Checagem**: uma ou duas perguntas que não se respondam copiando o texto.

Se a pessoa disser "ainda não entendi", mude o caminho (caso menor, desenho, analogia). Repetir com outras palavras costuma falhar de novo.

## Critérios de qualidade
- Uma ideia nova por bloco.
- Artigo de lei: primeiro o texto conferido, entre aspas curvas, depois o comentário. Use `kind: "lei"`.
- Divergência: mostre as posições e quem as adota, sem fingir consenso.
- Exemplo e contraexemplo diferem em um só detalhe, o decisivo.

## Formato
`kind: "interativo"` com blocos de `h`, `p`, `items` e `qa`; ou `kind: "lei"` para artigo comentado. Os títulos usam as palavras "Exemplo" e "Contraexemplo".

## Entrega
No chat, os degraus e a pergunta; espere a resposta antes de corrigir.

## Exemplo completo

```json
{
  "skill": "claude-explain",
  "card": {
    "id": "claude-ti-criptografia-explica",
    "kind": "interativo",
    "title": "Criptografia: uma chave ou duas?",
    "area": "ti",
    "topic": "ti_seg",
    "sub": "Criptografia: conceitos fundamentais",
    "alt": "Explicação em degraus sobre criptografia simétrica e assimétrica, com exemplo, contraexemplo sobre hash e duas perguntas de checagem.",
    "caption": "Simétrica: mesma chave. Assimétrica: par de chaves, uma pública e uma privada.",
    "order": 1,
    "generatedWith": "claude",
    "body": [
      {
        "h": "A ideia",
        "p": "Criptografar é embaralhar uma mensagem para que só quem tem a chave certa consiga ler. A diferença está em quantas chaves existem."
      },
      {
        "h": "Os termos",
        "items": [
          "Simétrica: a mesma chave cifra e decifra.",
          "Assimétrica: um par de chaves; o que a pública cifra, só a privada correspondente decifra."
        ]
      },
      {
        "h": "Exemplo",
        "p": "Ana quer enviar um arquivo sigiloso a Beto. Ela cifra com a chave pública de Beto. Só a chave privada dele abre, e ela nunca precisou ser enviada."
      },
      {
        "h": "Contraexemplo",
        "p": "Um hash também gera um código embaralhado, mas não há chave para voltar ao original. Ele serve para conferir integridade, não para guardar segredo."
      },
      {
        "h": "Confira se entendeu",
        "qa": [
          {
            "q": "Se Ana cifrar com a própria chave pública, Beto consegue ler?",
            "a": "Não. Só a chave privada de Ana decifra. Para Beto ler, ela deve usar a chave pública dele."
          },
          {
            "q": "Qual é a dificuldade prática da criptografia simétrica?",
            "a": "Combinar e proteger a chave única: quem a obtiver consegue ler tudo."
          }
        ]
      }
    ]
  },
  "fontes": [
    {
      "titulo": "Edital nº 001 SEAD/PCAC, programa do Oficial Investigador: Segurança da informação",
      "arquivo": "src/data/pcAcreVerticalizado.ts"
    }
  ]
}
```
