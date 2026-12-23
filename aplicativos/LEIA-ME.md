# Aplicativos do Norte Concursos

Os dois aplicativos abrem o site publicado (`https://norteconcursos.xyz`). Mudou o projeto e publicou, o aplicativo já mostra a versão nova: não é preciso gerar nem instalar de novo.

Só é preciso gerar outra versão para mudar o nome, o ícone, o endereço do site ou uma permissão do aparelho.

## TV Samsung (`tizen/`)

1. Na TV: **Apps > Configurações**, digite `12345`, ligue o **Developer mode**, informe o IP do computador e reinicie a TV.
2. No computador: instale o Tizen Studio com as extensões de TV e de certificado.
3. Em **Tools > Device Manager > Remote Device Manager**, adicione o IP da TV (porta 26101) e ligue a conexão.
4. Em **Tools > Certificate Manager**, crie um certificado Samsung para TV com a sua conta Samsung.
5. Importe a pasta `tizen` como projeto e use **Run As > Tizen Web Application**.

No aplicativo não há cursor: as setas do controle escolhem, OK abre e Voltar retorna. Quem faz isso no site é `src/lib/tvKeys.ts`.

## Android (`android/`)

Precisa do JDK 17 ou mais novo, do Android SDK 36 e do Gradle 8.14.

1. Coloque `norte-concursos.jks` e `assinatura.properties` nesta pasta `android`. **Nunca envie esses dois arquivos ao repositório.** Sem eles não é possível atualizar o aplicativo já instalado.
2. Aumente `versionCode` em `app/build.gradle`.
3. Rode `gradle assembleRelease` (APK) ou `gradle bundleRelease` (Play Store).

`public/.well-known/assetlinks.json` prova que o site e o aplicativo são do mesmo dono; é o que tira a barra de endereço. Ao publicar na Play Store, acrescente ali a impressão SHA-256 que aparece em **Integridade do app**.
