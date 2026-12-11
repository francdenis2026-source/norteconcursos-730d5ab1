(function(){
/* Motor de aulas guiadas (nuvem e redes). Usa as classes .bkz / .bz-* do laboratório de backup. */
function dots(z,L){var h='<div class="bz-top"><div class="bz-dots">';L.steps.forEach(function(x,i){h+='<button type="button" data-az="go" data-i="'+i+'" class="'+(i===z.i?"on":i<z.i?"done":"")+'" aria-label="Passo '+(i+1)+': '+x.t+'"></button>'});return h+'</div><p class="bz-n">Passo '+(z.i+1)+' de '+L.steps.length+'</p></div>'}
function seg(key,cur,items,cls){return '<div class="bz-seg'+(cls?" "+cls:"")+'" style="grid-template-columns:repeat('+items.length+',1fr)">'+items.map(function(x){return '<button type="button" data-az="set" data-k="'+key+'" data-v="'+x[0]+'" aria-pressed="'+(cur===x[0])+'">'+x[1]+'</button>'}).join("")+'</div>'}
function quiz(z,key,Q){var v=z.v[key]=z.v[key]||{i:0,a:null,s:0},q=Q[v.i];
 var h='<p class="bz-lt">Pergunta '+(v.i+1)+' de '+Q.length+' · acertos: '+v.s+'</p><p class="az-q">'+q.q+'</p><div class="az-o">';
 q.o.forEach(function(o,i){var c=v.a==null?"":i===q.a?"ok":i===v.a?"no":"";h+='<button type="button" class="'+c+'" data-az="ans" data-k="'+key+'" data-i="'+i+'"'+(v.a!=null?" disabled":"")+'>'+o+'</button>'});
 h+='</div>';if(v.a!=null)h+='<div class="bz-say"><b>'+(v.a===q.a?"Certo.":"Não é essa.")+'</b><span>'+q.e+'</span></div>';
 h+='<div class="bz-act"><button type="button" data-az="qn" data-k="'+key+'"'+(v.a==null?" disabled":"")+'>'+(v.i>=Q.length-1?"Recomeçar":"Próxima pergunta")+'</button></div>';return h}
function qAns(z,key,Q,i){var v=z.v[key];if(v.a!=null)return;v.a=i;if(i===Q[v.i].a)v.s++}
function qNext(z,key,Q){var v=z.v[key];if(v.i>=Q.length-1){v.i=0;v.s=0}else v.i++;v.a=null}
function card(rows){return '<dl class="az-dl">'+rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'}).join("")+'</dl>'}
function key(t){return '<div class="bz-key">'+t+'</div>'}
function table(head,rows){return '<div class="az-tb">'+rows.map(function(r){return '<div class="az-tr"><b>'+r[0]+'</b>'+r.slice(1).map(function(c,i){return '<p><i>'+head[i+1]+'</i><span>'+c+'</span></p>'}).join("")+'</div>'}).join("")+'</div>'}

/* ================= NUVEM ================= */
var STACK=["Aplicativos","Dados","Ambiente de execução (runtime)","Sistema operacional","Virtualização","Servidores","Armazenamento","Rede"];
var YOU={local:8,iaas:4,paas:2,saas:0};
var MODEL_N={local:"Local (própria empresa)",iaas:"IaaS",paas:"PaaS",saas:"SaaS"};
var SVC={
 iaas:[["O que é","<b>Infraestrutura como serviço.</b> O provedor entrega servidores virtuais, armazenamento e rede. Você recebe uma máquina vazia."],["Você cuida de","Sistema operacional, ambiente de execução, aplicativos e dados."],["Quem usa","Administradores de TI e equipes de infraestrutura."],["Exemplos","Amazon EC2, Azure Virtual Machines, Google Compute Engine."],["Pista da prova","\"máquina virtual\", \"servidor virtual\", \"alugar infraestrutura\"."]],
 paas:[["O que é","<b>Plataforma como serviço.</b> Ambiente pronto para desenvolver, testar e publicar aplicações, sem cuidar de servidor nem de sistema operacional."],["Você cuida de","Só do seu aplicativo e dos seus dados."],["Quem usa","Desenvolvedores."],["Exemplos","Google App Engine, Azure App Service, Heroku."],["Pista da prova","\"plataforma de desenvolvimento\", \"publicar aplicações sem gerenciar servidores\"."]],
 saas:[["O que é","<b>Software como serviço.</b> Programa pronto, usado pelo navegador ou aplicativo, normalmente por assinatura."],["Você cuida de","Apenas de usar (e de configurar contas e permissões)."],["Quem usa","Usuário final."],["Exemplos","Gmail, Google Docs, Microsoft 365, Dropbox."],["Pista da prova","\"usa o software pronto\", \"nada instalado\", \"acesso pelo navegador\"."]]};
var DEP={
 publica:[["O que é","Nuvem de um provedor, compartilhada por <b>vários clientes</b> pela internet."],["Vantagem","Custo baixo e crescimento rápido."],["Exemplos","AWS, Microsoft Azure, Google Cloud."]],
 privada:[["O que é","Nuvem <b>exclusiva de uma organização</b>, no próprio local ou hospedada por terceiro."],["Vantagem","Mais controle e isolamento dos dados."],["Exemplo","Data center próprio de um órgão público, com a mesma tecnologia de nuvem."]],
 hibrida:[["O que é","<b>Pública + privada</b>, ligadas e trabalhando juntas."],["Vantagem","Dados sensíveis ficam no ambiente privado; o excesso de demanda vai para a pública."],["Exemplo","Sistema interno no data center próprio e site aberto ao público na nuvem pública."]],
 comunitaria:[["O que é","Nuvem <b>compartilhada por organizações com interesses em comum</b> (missão, segurança, regras)."],["Vantagem","Divide custo e padrões entre os participantes."],["Exemplo","Órgãos do mesmo setor do governo compartilhando uma infraestrutura."]]};
var QNV=[
 {q:"Uma empresa aluga servidores virtuais e instala o próprio sistema operacional e banco de dados. Qual modelo?",o:["IaaS","PaaS","SaaS"],a:0,e:"Ela recebe a infraestrutura vazia e cuida do sistema operacional para cima: é IaaS."},
 {q:"Uma equipe publica seu sistema numa plataforma pronta, sem se preocupar com servidores nem sistema operacional. Qual modelo?",o:["IaaS","PaaS","SaaS"],a:1,e:"O provedor cuida da plataforma; o cliente cuida só do aplicativo e dos dados: PaaS."},
 {q:"Os servidores do órgão passam a usar documentos online pelo navegador, sem instalar nada. Qual modelo?",o:["IaaS","PaaS","SaaS"],a:2,e:"Programa pronto, usado como serviço: SaaS."},
 {q:"Entre IaaS, PaaS e SaaS, qual deixa MAIS responsabilidade com o cliente?",o:["IaaS","PaaS","SaaS"],a:0,e:"No IaaS o cliente cuida de sistema operacional, runtime, aplicativos e dados."},
 {q:"Parte dos dados fica em servidores próprios e parte na nuvem de um provedor, integrados. Qual modelo de implantação?",o:["Pública","Privada","Híbrida"],a:2,e:"Pública + privada, trabalhando juntas: nuvem híbrida."}];
var NUVEM={steps:[
 {t:"O que é computação em nuvem",r:function(z){return '<p class="bz-p">Em vez de comprar servidores e programas, você <b>aluga pela internet</b>, paga pelo que usa e aumenta ou diminui quando quiser. O que muda entre IaaS, PaaS e SaaS é <b>o quanto o provedor cuida por você</b>.</p><div class="az-two"><div class="az-b"><b>Antes</b><span>Comprar servidor, montar sala, contratar equipe, trocar peça quebrada.</span></div><div class="az-b ok"><b>Na nuvem</b><span>Pedir o recurso pela internet, pagar pelo uso, cancelar quando quiser.</span></div></div><p class="bz-lt">As 5 características que a prova cobra:</p><ul class="bz-ul"><li><b>Autoatendimento:</b> você pede o recurso sozinho, na hora.</li><li><b>Acesso pela rede:</b> de qualquer aparelho, pela internet.</li><li><b>Recursos compartilhados</b> entre vários clientes.</li><li><b>Elasticidade:</b> cresce e diminui conforme a demanda.</li><li><b>Serviço medido:</b> paga-se pelo que usa.</li></ul>'}},
 {t:"Uma comparação para entender: morar",r:function(z){var s=z.v.an||"local";return '<p class="bz-p">Pense em <b>conseguir um lugar para morar</b>. Toque em cada opção:</p>'+seg("an",s,[["local","Construir"],["iaas","IaaS"],["paas","PaaS"],["saas","SaaS"]])+({local:'<div class="bz-say"><b>Construir a casa (nuvem não usada).</b><span>Você compra o terreno, ergue as paredes, liga água e luz e cuida de tudo. É ter o servidor na sua empresa.</span></div>',iaas:'<div class="bz-say"><b>IaaS = alugar um terreno com água, luz e rua.</b><span>A infraestrutura está pronta. Você constrói a casa, mobília e faz a manutenção dela.</span></div>',paas:'<div class="bz-say"><b>PaaS = alugar uma casa pronta, sem móveis.</b><span>Estrutura e instalações são do dono. Você só coloca os seus móveis (seu aplicativo e seus dados).</span></div>',saas:'<div class="bz-say"><b>SaaS = ficar num hotel.</b><span>Tudo pronto. Você só usa o quarto, sem se preocupar com nada da construção.</span></div>'})[s]}},
 {t:"Quem cuida de quê",r:function(z){var m=z.v.st||"iaas",n=YOU[m],h='<p class="bz-p">Cada linha é uma camada do ambiente. <b>Azul = você cuida. Cinza = o provedor cuida.</b> Escolha o modelo:</p>'+seg("st",m,[["local","Local"],["iaas","IaaS"],["paas","PaaS"],["saas","SaaS"]]);
  h+='<div class="az-stack">'+STACK.map(function(x,i){return '<div class="'+(i<n?"you":"prov")+'"><span>'+x+'</span><em>'+(i<n?"Você":"Provedor")+'</em></div>'}).join("")+'</div>';
  return h+'<div class="bz-say"><b>'+MODEL_N[m]+': você cuida de '+n+' das 8 camadas.</b><span>'+({local:"Tudo é seu: da rede ao aplicativo.",iaas:"Você cuida de sistema operacional, runtime, dados e aplicativos. O provedor cuida do hardware e da virtualização.",paas:"Você cuida só do aplicativo e dos dados. O provedor cuida da plataforma.",saas:"Você só usa. O provedor cuida de tudo."})[m]+'</span></div>'}},
 {t:"Os três modelos de serviço",r:function(z){var m=z.v.sv||"iaas";return '<p class="bz-p">Toque em cada modelo para ver o que você recebe, quem usa, exemplos e a pista que aparece na prova.</p>'+seg("sv",m,[["iaas","IaaS"],["paas","PaaS"],["saas","SaaS"]])+card(SVC[m])+key("<b>Ordem de memória:</b> <b>I</b>nfraestrutura (base) → <b>P</b>lataforma (meio) → <b>S</b>oftware (topo). Quanto mais para o topo, <b>menos trabalho</b> para o cliente.")}},
 {t:"Modelos de implantação: onde a nuvem fica",r:function(z){var m=z.v.dp||"publica";return '<p class="bz-p">Os modelos de serviço dizem <b>o que</b> é entregue. Os de implantação dizem <b>onde e para quem</b> a nuvem existe.</p>'+seg("dp",m,[["publica","Pública"],["privada","Privada"],["hibrida","Híbrida"],["comunitaria","Comunitária"]])+card(DEP[m])}},
 {t:"Teste: descubra o modelo",r:function(z){return '<p class="bz-p">Leia a situação e escolha. Você recebe a explicação depois de cada resposta.</p>'+quiz(z,"qz",QNV)}},
 {t:"Resumo e pistas da prova",r:function(z){return table(["","IaaS","PaaS","SaaS"],[["Entrega","Servidor, rede e armazenamento virtuais","Plataforma para desenvolver e publicar","Software pronto"],["Você cuida","SO, runtime, app e dados","App e dados","Só o uso"],["Quem usa","Equipe de TI","Desenvolvedor","Usuário final"],["Exemplo","Amazon EC2","App Engine","Gmail, Docs"]])+key("<b>Atalho:</b> pensou em <b>máquina virtual</b>? IaaS. Em <b>desenvolver e publicar</b>? PaaS. Em <b>usar o programa pronto</b>? SaaS. Pública, privada, híbrida ou comunitária dizem <b>onde</b> a nuvem fica.")}}
]};
NUVEM.act=function(z,a,b){if(a==="ans")qAns(z,b.k,QNV,+b.i);else if(a==="qn")qNext(z,b.k,QNV)};

/* ================= REDES: OSI e TCP/IP ================= */
var OSI=[
 {n:7,nome:"Aplicação",pdu:"Dados",f:"Entrega o serviço ao usuário: navegar, enviar e-mail, transferir arquivo.",pr:"HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, SSH",eq:"—",c:"#2563eb"},
 {n:6,nome:"Apresentação",pdu:"Dados",f:"Traduz o formato dos dados: codificação, compressão e criptografia.",pr:"TLS/SSL (criptografia), JPEG, MPEG, ASCII",eq:"—",c:"#0891b2"},
 {n:5,nome:"Sessão",pdu:"Dados",f:"Abre, mantém e encerra a conversa (sessão) entre os dois lados.",pr:"NetBIOS, RPC",eq:"—",c:"#0d9488"},
 {n:4,nome:"Transporte",pdu:"Segmento (TCP) ou datagrama (UDP)",f:"Leva os dados de ponta a ponta entre programas, usando portas. O TCP garante a entrega.",pr:"TCP, UDP",eq:"Firewall de camada 4",c:"#16a34a"},
 {n:3,nome:"Rede",pdu:"Pacote",f:"Escolhe o caminho entre redes diferentes usando o endereço IP (roteamento).",pr:"IP, ICMP, roteamento",eq:"<b>Roteador</b>",c:"#ca8a04"},
 {n:2,nome:"Enlace",pdu:"Quadro (frame)",f:"Entrega dentro da mesma rede local usando o endereço MAC.",pr:"Ethernet, Wi-Fi (802.11), PPP",eq:"<b>Switch</b>, ponte, placa de rede",c:"#ea580c"},
 {n:1,nome:"Física",pdu:"Bits",f:"Transmite os sinais: cabos, fibra, ondas de rádio, tensões elétricas.",pr:"Cabos, conectores, Wi-Fi (rádio)",eq:"<b>Hub</b>, repetidor, cabos",c:"#dc2626"}];
var TCPIP=[
 {n:"Aplicação",osi:[7,6,5],d:"Reúne as três camadas de cima do OSI: serviços ao usuário, formato dos dados e sessão.",ex:"HTTP, FTP, SMTP, DNS"},
 {n:"Transporte",osi:[4],d:"Igual à camada 4 do OSI: portas e entrega ponta a ponta.",ex:"TCP, UDP"},
 {n:"Internet",osi:[3],d:"Igual à camada 3 do OSI: endereço IP e roteamento. Também chamada de camada de Rede ou Inter-rede.",ex:"IP, ICMP"},
 {n:"Acesso à rede",osi:[2,1],d:"Reúne enlace e física: como o quadro sai pelo cabo ou pelo ar. Também chamada de Interface de rede ou Enlace.",ex:"Ethernet, Wi-Fi"}];
var ENC=[
 {n:"Aplicação",d:"O programa gera a mensagem. Neste exemplo, o texto \"Olá\" no navegador.",pdu:"Dados",pre:[]},
 {n:"Transporte",d:"O TCP coloca um <b>cabeçalho</b> com as portas de origem e destino. Vira um <b>segmento</b>.",pdu:"Segmento",pre:[["TCP","portas","#16a34a"]]},
 {n:"Rede",d:"O IP coloca um cabeçalho com os endereços IP de origem e destino. Vira um <b>pacote</b>.",pdu:"Pacote",pre:[["IP","endereços IP","#ca8a04"],["TCP","portas","#16a34a"]]},
 {n:"Enlace",d:"A camada de enlace coloca o cabeçalho com os endereços MAC e um final de verificação. Vira um <b>quadro</b>.",pdu:"Quadro",pre:[["MAC","endereços MAC","#ea580c"],["IP","endereços IP","#ca8a04"],["TCP","portas","#16a34a"]],post:["FCS","#ea580c"]},
 {n:"Física",d:"O quadro é convertido em <b>bits</b> (sinais elétricos, luz ou rádio) e enviado pelo meio.",pdu:"Bits",bits:true}];
var HS=[["Cliente","Servidor","SYN","\"Quero conversar. Posso começar?\"","O cliente pede para abrir a conexão."],["Servidor","Cliente","SYN + ACK","\"Pode. Eu também estou pronto.\"","O servidor aceita e confirma."],["Cliente","Servidor","ACK","\"Confirmado. Vamos conversar.\"","A conexão está aberta e os dados podem fluir."]];
var QRD=[
 {q:"O roteador atua em qual camada do modelo OSI?",o:["Camada 1 (Física)","Camada 2 (Enlace)","Camada 3 (Rede)"],a:2,e:"O roteador decide o caminho usando o endereço IP: camada 3, Rede."},
 {q:"O switch (comutador) encaminha os quadros usando qual endereço?",o:["Endereço MAC","Endereço IP","Número da porta"],a:0,e:"O switch trabalha na camada 2 e usa o endereço MAC."},
 {q:"A PDU (unidade de dados) da camada de Transporte no TCP chama-se:",o:["Pacote","Segmento","Quadro"],a:1,e:"Transporte: segmento (TCP) ou datagrama (UDP). Pacote é da camada de Rede; quadro, de Enlace."},
 {q:"Uma videochamada ao vivo prefere TCP ou UDP?",o:["TCP","UDP"],a:1,e:"Em tempo real, perder um pedacinho é melhor do que atrasar tudo para reenviar. Por isso, UDP."},
 {q:"Baixar um arquivo sem nenhum erro prefere TCP ou UDP?",o:["TCP","UDP"],a:0,e:"O TCP confirma e reenvia o que se perdeu, garantindo que o arquivo chegue completo."},
 {q:"O modelo TCP/IP tem quantas camadas (na versão mais cobrada)?",o:["4","5","7"],a:0,e:"TCP/IP: Aplicação, Transporte, Internet e Acesso à rede. O OSI é que tem 7."}];
var OSI_L={steps:[
 {t:"Por que existem camadas",r:function(z){return '<p class="bz-p">Mandar uma mensagem pela rede é um trabalho grande. Para ficar organizado, ele é <b>dividido em camadas</b>. Cada camada faz uma tarefa e só conversa com a camada vizinha. É como enviar uma carta:</p>'+table(["Na carta","Na rede","Camada"],[["Você escreve a carta","O programa gera a mensagem","Aplicação"],["Escolhe entre carta simples ou registrada","Escolhe entre entrega garantida (TCP) ou rápida (UDP)","Transporte"],["Escreve o endereço da cidade e da rua","Coloca o endereço IP","Rede"],["O carteiro leva até a agência seguinte","Entrega quadro a quadro pelo cabo ou Wi-Fi","Enlace e Física"]])+key("Existem dois modelos: o <b>OSI</b>, com <b>7 camadas</b> (de referência), e o <b>TCP/IP</b>, com <b>4 camadas</b> (o da internet de verdade).")}},
 {t:"As 7 camadas do modelo OSI",r:function(z){var s=z.v.ol||7,L=OSI.filter(function(x){return x.n===s})[0];
  var h='<p class="bz-p">Toque numa camada para ver o que ela faz. A numeração vai de <b>baixo (1)</b> para <b>cima (7)</b>.</p><div class="az-osi">'+OSI.map(function(x){return '<button type="button" data-az="set" data-k="ol" data-v="'+x.n+'" aria-pressed="'+(x.n===s)+'" style="--c:'+x.c+'"><b>'+x.n+'</b><span>'+x.nome+'</span></button>'}).join("")+'</div>';
  h+='<div class="az-cardx" style="--c:'+L.c+'"><h5>Camada '+L.n+' · '+L.nome+'</h5><p>'+L.f+'</p>'+card([["Unidade de dados (PDU)",L.pdu],["Protocolos",L.pr],["Equipamentos",L.eq]])+'</div>';
  return h+key("<b>Macete (de baixo para cima):</b> <b>F</b>ernando <b>E</b>studa <b>R</b>edes <b>T</b>odo <b>S</b>ábado; <b>A</b>na <b>A</b>prende = <b>F</b>ísica, <b>E</b>nlace, <b>R</b>ede, <b>T</b>ransporte, <b>S</b>essão, <b>A</b>presentação, <b>A</b>plicação.")}},
 {t:"O modelo TCP/IP: o da internet",r:function(z){var s=z.v.tl==null?1:z.v.tl,T=TCPIP[s];
  var h='<p class="bz-p">O TCP/IP é mais simples: junta camadas do OSI. Toque em uma camada do TCP/IP e veja <b>quais camadas do OSI</b> ela cobre.</p><div class="az-map"><div class="az-col">'+TCPIP.map(function(x,i){return '<button type="button" data-az="set" data-k="tl" data-v="'+i+'" aria-pressed="'+(i===s)+'" style="flex:'+x.osi.length+'">'+x.n+'</button>'}).join("")+'</div><div class="az-col o">'+OSI.map(function(x){var on=T.osi.indexOf(x.n)>=0;return '<div class="'+(on?"on":"")+'" style="--c:'+x.c+'">'+x.n+' · '+x.nome+'</div>'}).join("")+'</div></div>';
  return h+'<div class="bz-say"><b>'+T.n+'</b><span>'+T.d+' Exemplos: '+T.ex+'.</span></div>'+key("Alguns livros dividem o TCP/IP em <b>5 camadas</b> (separando Física e Enlace). Se a questão disser \"4 camadas\", é o modelo clássico acima.")}},
 {t:"Encapsulamento: a mensagem descendo as camadas",r:function(z){var s=z.v.es||0,E=ENC[s],h='<p class="bz-p">Ao enviar, cada camada <b>embrulha</b> os dados com o seu cabeçalho. No destino, o caminho inverso <b>desembrulha</b>. Use os botões e acompanhe.</p><div class="az-enc">';
  for(var i=0;i<=s;i++){var e=ENC[i],row='<div class="az-er'+(i===s?" cur":"")+'"><i>'+e.n+'</i><em>'+e.pdu+'</em><div class="az-bar">';
   if(e.bits)row+='<span class="az-bits">0100 1111 1100 0011 …</span>';else{(e.pre||[]).forEach(function(p){row+='<span class="az-h" style="--c:'+p[2]+'" title="'+p[1]+'">'+p[0]+'</span>'});row+='<span class="az-d">Olá</span>';if(e.post)row+='<span class="az-h" style="--c:'+e.post[1]+'">'+e.post[0]+'</span>'}
   h+=row+'</div></div>'}
  h+='</div><div class="bz-say"><b>'+E.n+':</b> <span>'+E.d+'</span></div><div class="bz-act"><button type="button" class="go" data-az="es" data-d="1"'+(s>=4?" disabled":"")+'>▼ Descer uma camada</button><button type="button" data-az="es" data-d="-1"'+(s<=0?" disabled":"")+'>▲ Subir (receptor)</button></div>';
  return h+key("<b>Emissor:</b> desce e <b>encapsula</b>. <b>Receptor:</b> sobe e <b>desencapsula</b>. Ordem das unidades: dados → segmento → pacote → quadro → bits.")}},
 {t:"TCP: a conversa em 3 passos",r:function(z){var s=z.v.hs||0,h='<p class="bz-p">Antes de enviar dados, o <b>TCP abre uma conexão</b> com o aperto de mãos em três vias (<i>three-way handshake</i>). Avance passo a passo.</p><div class="az-hs">';
  for(var i=0;i<HS.length;i++){var x=HS[i],on=i<s;h+='<div class="az-hr'+(on?" on":"")+(i===s-1?" cur":"")+'"><span>'+x[0]+'</span><b>'+(on?x[2]:"?")+'</b><span>'+x[1]+'</span><p>'+(on?x[3]+" "+x[4]:"Passo "+(i+1)+" ainda não aconteceu.")+'</p></div>'}
  h+='</div><div class="bz-act"><button type="button" class="go" data-az="hs" data-d="1"'+(s>=3?" disabled":"")+'>'+(s>=3?"Conexão aberta":"Próximo passo")+'</button><button type="button" data-az="hs" data-d="-9">Recomeçar</button></div>';
  return h+table(["","TCP","UDP"],[["Conexão","Abre e fecha (handshake)","Não abre: só envia"],["Entrega","Garantida: confirma e reenvia","Sem garantia"],["Velocidade","Mais lento","Mais rápido e leve"],["Usos","Web, e-mail, arquivos","Vídeo ao vivo, voz, DNS, jogos"]])}},
 {t:"Teste: camadas, equipamentos e TCP/UDP",r:function(z){return '<p class="bz-p">Escolha e leia a explicação de cada resposta.</p>'+quiz(z,"qr",QRD)}},
 {t:"Resumo e pistas da prova",r:function(z){return table(["Camada","Unidade","Endereço","Equipamento"],[["7 a 5 · Aplicação, Apresentação, Sessão","Dados","—","—"],["4 · Transporte","Segmento","Porta","Firewall L4"],["3 · Rede","Pacote","IP","Roteador"],["2 · Enlace","Quadro","MAC","Switch"],["1 · Física","Bits","—","Hub, cabos"]])+key("<b>Pistas:</b> <b>IP</b> = camada 3, <b>MAC</b> = camada 2, <b>porta</b> = camada 4. <b>Roteador</b> = 3, <b>switch</b> = 2, <b>hub</b> = 1. <b>TCP</b> garante a entrega; <b>UDP</b> é rápido e sem garantia.")}}
]};
OSI_L.act=function(z,a,b){
 if(a==="es"){z.v.es=Math.max(0,Math.min(4,(z.v.es||0)+(+b.d)))}
 else if(a==="hs"){var d=+b.d;z.v.hs=d<-1?0:Math.max(0,Math.min(3,(z.v.hs||0)+d))}
 else if(a==="ans")qAns(z,b.k,QRD,+b.i);else if(a==="qn")qNext(z,b.k,QRD)};

var LESSONS={nuvem:NUVEM,osi:OSI_L};
function draw(el){var z=el._z,L=LESSONS[el.getAttribute("data-aula")],S=L.steps[z.i];
 el.innerHTML=dots(z,L)+'<h4 class="bz-h">'+S.t+'</h4>'+S.r(z)+'<div class="bz-nav"><button type="button" data-az="prev"'+(z.i===0?" disabled":"")+'>← Anterior</button><button type="button" class="go" data-az="fwd"'+(z.i>=L.steps.length-1?" disabled":"")+'>Próximo →</button></div>'}
function init(el){if(el._z)return;if(!LESSONS[el.getAttribute("data-aula")])return;el._z={i:0,v:{}};el.setAttribute("data-ready","1");draw(el)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-az]");if(!b)return;var el=b.closest(".bkz[data-aula]");if(!el||!el._z)return;var z=el._z,L=LESSONS[el.getAttribute("data-aula")],a=b.getAttribute("data-az"),d={k:b.getAttribute("data-k"),v:b.getAttribute("data-v"),i:b.getAttribute("data-i"),d:b.getAttribute("data-d")};
 if(a==="fwd"&&z.i<L.steps.length-1)z.i++;else if(a==="prev"&&z.i>0)z.i--;else if(a==="go")z.i=+d.i;
 else if(a==="set")z.v[d.k]=/^\d+$/.test(d.v)?+d.v:d.v;
 else L.act(z,a,d);
 draw(el);var t=el.getBoundingClientRect().top;if(t<0)el.scrollIntoView({block:"start"})});
function scan(){var l=document.querySelectorAll(".bkz[data-aula]:not([data-ready])");for(var i=0;i<l.length;i++)init(l[i])}
var raf=0;new MutationObserver(function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;scan()})}).observe(document.documentElement,{childList:true,subtree:true});

/* ligação com os laboratórios */
function hook(){
 if(typeof NL==="undefined"||typeof LABS==="undefined")return false;
 var K=NL.kinds;
 if(!K.nuvem)K.nuvem={id:"nlNv",nome:"Laboratório de nuvem",tabs:[["aula","Aula guiada"]],hint:"Aprenda IaaS, PaaS e SaaS passo a passo, com exemplos e perguntas."};
 if(K.redes&&K.redes.tabs[0][0]!=="aula")K.redes.tabs.unshift(["aula","Aula guiada"]);
 NL.aula=function(){return '<div class="bkz" data-aula="'+(NL.cur==="nuvem"?"nuvem":"osi")+'"></div>'};
 var old=LABS.ti_conc;if(old&&!old._aula){var nv=NL.render("nuvem"),o=old.render;LABS.ti_conc={id:old.id,nome:old.nome,_aula:1,render:function(){return nv()+o()}}}else if(!old)LABS.ti_conc={id:"nlNv",nome:"Laboratório de nuvem",render:NL.render("nuvem")};
 return true}
if(!hook())document.addEventListener("DOMContentLoaded",hook);
scan()
})();

/* Atalho "Backup" no topo do assunto Segurança da informação (item 4.6: cópias de segurança) */
(function(){
 function put(){
  if(typeof S==="undefined"||S.t!=="ti_seg"||S.tab!=="estudar")return;
  var nav=document.querySelector(".tpmap");if(!nav||document.getElementById("bk-hub"))return;
  var k=-1;document.querySelectorAll(".tpmap li button[data-k]").forEach(function(b){if(/^\s*\d*\s*Backup/i.test(b.textContent.replace(/\s+/g," ").trim().replace(/^\d+\s*/,""))||/Backup, RAID/.test(b.textContent))k=+b.getAttribute("data-k")});
  var d=document.createElement("div");d.id="bk-hub";d.className="bkh";
  d.innerHTML='<div class="bkh-t"><b>Backup e restauração</b><span>Item 4.6 do edital: cópias de segurança</span></div><p>Completo, incremental e diferencial, como restaurar e qual gasta menos tempo e espaço. Faça nesta ordem:</p><ol><li><button type="button" data-bkh="lab"><b>1. Aula guiada</b><span>7 passos com exemplos · 10 min</span></button></li>'+(k>=0?'<li><button type="button" data-bkh="teo" data-k="'+k+'"><b>2. Teoria completa</b><span>Backup, RAID e continuidade · 15 min</span></button></li>':'')+'<li><button type="button" data-bkh="q"><b>3. Questões</b><span>Do assunto inteiro, com várias sobre backup</span></button></li></ol>';
  nav.parentNode.insertBefore(d,nav)}
 document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-bkh]");if(!b)return;var a=b.getAttribute("data-bkh");
  if(a==="lab")go("topic",{tab:"lab"});else if(a==="q")go("topic",{tab:"questoes"});else if(typeof tpGo==="function")tpGo(+b.getAttribute("data-k"))});
 var raf=0;new MutationObserver(function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;put()})}).observe(document.documentElement,{childList:true,subtree:true});put()
})();
