(function(){
var FILES={A:4,B:2,C:3,D:5,E:2,F:4},KEYS=Object.keys(FILES),DAYS=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"],
CH=[[],["A"],["B"],["C"],["D"],["E"],["A"]],TOTAL=20;
var MODE={full:{n:"Completo todo dia",c:"full"},inc:{n:"Incremental",c:"inc"},dif:{n:"Diferencial",c:"dif"}};
var QZ=[
{q:"Completo no domingo e incremental diário. O disco falha na quinta de manhã, depois do backup de quarta. Quantas peças restaurar?",o:["2 peças","4 peças","5 peças"],a:1,e:"Domingo + segunda + terça + quarta = 4 peças. O incremental exige a corrente inteira, em ordem."},
{q:"Qual tipo copia o que mudou desde o último completo e NÃO tira a marca?",o:["Incremental","Diferencial","Completo"],a:1,e:"Diferencial: a marca fica, então o backup seguinte repete tudo desde o completo."},
{q:"Qual tipo usa menos espaço na semana?",o:["Incremental","Diferencial","Completo todo dia"],a:0,e:"Incremental: cada dia guarda só o que mudou desde o backup anterior."},
{q:"Entre os parciais, qual restaura com menos peças?",o:["Incremental","Diferencial","Nenhum, são iguais"],a:1,e:"Diferencial: completo + o último diferencial, só 2 peças."},
{q:"Depois de um backup incremental, o atributo de arquivamento dos arquivos copiados fica...",o:["Marcado (mantido)","Desmarcado (limpo)","Inalterado, o que importa é a data"],a:1,e:"O incremental limpa a marca. Por isso o próximo incremental pega só o que mudou depois."}];
function st(m){var s={m:m,d:0,mk:{},cp:KEYS.slice(),log:["Domingo: backup completo. Todos os arquivos copiados e a marca limpa."],bk:[{k:"full",gb:TOTAL,files:KEYS.slice()}],rs:false,ch:[]};return s}
function gb(list){var t=0;list.forEach(function(k){t+=FILES[k]});return t}
function step(s){
 if(s.d>=6)return;s.d++;s.rs=false;
 var ch=CH[s.d];s.ch=ch.slice();ch.forEach(function(k){s.mk[k]=1});
 var mk=Object.keys(s.mk),day=DAYS[s.d],txt="",k;
 if(s.m==="full"){s.cp=KEYS.slice();s.mk={};k="full";txt="mudou "+ch.join(", ")+". O completo copia <b>tudo</b> ("+TOTAL+" GB) e limpa a marca."}
 else if(s.m==="inc"){s.cp=mk;s.mk={};k="inc";txt="mudou "+ch.join(", ")+". O incremental copia o que está marcado ("+mk.join(", ")+" = "+gb(mk)+" GB) e <b>limpa</b> a marca."}
 else{s.cp=mk;k="dif";txt="mudou "+ch.join(", ")+". O diferencial copia tudo o que está marcado desde o completo ("+mk.join(", ")+" = "+gb(mk)+" GB) e <b>mantém</b> a marca."}
 s.bk.push({k:k,gb:gb(s.cp),files:s.cp.slice()});s.log=[day+": "+txt];s.why=s.m==="full"?"O completo ignora a marca: copia todos os arquivos, tenham mudado ou não, e depois apaga a marca de todos.":s.m==="inc"?"O incremental copia só os arquivos com marca (mudaram desde o último backup) e apaga a marca deles. Amanhã a lista começa vazia.":"O diferencial copia todos os arquivos com marca, mas NÃO apaga a marca. Amanhã eles entram de novo, junto com os novos."
}
function chain(s){var d=s.d,a=[];
 if(s.m==="full")a=[d];else if(s.m==="inc"){for(var i=0;i<=d;i++)a.push(i)}else a=d===0?[0]:[0,d];return a}
function esc(t){return t}
function draw(el){
 var s=el._s,h="";
 h+='<p class="bk-h"><i aria-hidden="true">▶</i>Simulador de backup</p><p class="bk-s">Escolha o tipo e avance os dias. Observe a marca vermelha (atributo de arquivamento) e o que cada backup copia.</p>';
 h+='<div class="bk-seg" role="group" aria-label="Tipo de backup">';
 ["full","inc","dif"].forEach(function(m){h+='<button type="button" data-bk="mode" data-m="'+m+'" aria-pressed="'+(s.m===m)+'">'+MODE[m].n+'</button>'});
 h+='</div><div class="bk-days">';
 DAYS.forEach(function(n,i){var c=i<s.d?"past":i===s.d?"now":"fut",b=s.bk[i];h+='<div class="bk-d '+c+'"><b>'+n+'</b><span>'+(b?b.gb+" GB":"–")+'</span></div>'});
 h+='</div><p class="bk-lbl">Arquivos do servidor ('+TOTAL+' GB)</p><div class="bk-files">';
 KEYS.forEach(function(k){var mk=s.mk[k],cp=s.cp.indexOf(k)>=0&&s.d>=0,ch=s.ch.indexOf(k)>=0,c="bk-f"+(mk?" mk":"")+(!mk&&cp?" cp":""),t=mk?(ch?"mudou, marcado":"marcado"):(cp?"copiado":"");
  h+='<div class="'+c+'"><b>'+k+'</b><span>'+FILES[k]+' GB</span><em>'+t+'</em></div>'});
 h+='</div><div class="bk-leg"><span><i style="background:#dc2626"></i>marca = mudou e ainda não foi limpa</span><span><i style="background:#16a34a"></i>copiado e sem marca</span></div>';
 h+='<div class="bk-act"><button type="button" class="go" data-bk="next"'+(s.d>=6?" disabled":"")+'>'+(s.d>=6?"Semana completa":"▶ Avançar para "+DAYS[s.d+1])+'</button><button type="button" data-bk="reset">↺ Reiniciar</button><button type="button" class="bad" data-bk="fail"'+(s.d<1?" disabled":"")+'>💥 Disco falhou</button></div>';
 h+='<div class="bk-log" aria-live="polite">'+s.log[0]+'</div>';
 var tot=0;s.bk.forEach(function(b){tot+=b.gb});
 var ch=chain(s);
 h+='<div class="bk-st"><div><small>Espaço usado na semana</small><b>'+tot+' GB</b></div><div><small>Peças para restaurar hoje</small><b>'+ch.length+'</b></div></div>';
 if(s.rs){var rg=0;h+='<div class="bk-rs"><p><b>'+DAYS[s.d]+', de manhã: o disco falhou.</b> Para restaurar, use as peças abaixo, nesta ordem:</p><div class="bk-ch">';
  ch.forEach(function(i,n){var b=s.bk[i];rg+=b.gb;h+=(n?'<u>→</u>':'')+'<span class="'+b.k+'">'+DAYS[i]+' · '+(b.k==="full"?"completo":b.k==="inc"?"incr.":"dif.")+' '+b.gb+' GB</span>'});
  h+='</div><p style="margin:8px 0 0">'+(s.m==="inc"?"Se uma peça da corrente faltar, o restante não serve.":s.m==="dif"?"Só duas peças: o completo e o último diferencial.":"Basta o último completo, mas o backup de todo dia é o mais pesado.")+' Dados a copiar de volta: <b>'+rg+' GB</b>.</p></div>'}
 var q=QZ[s.q||0],a=s.qa;
 h+='<div class="bk-qz"><h5>Desafio '+((s.q||0)+1)+' de '+QZ.length+'</h5><p style="margin:0 0 8px">'+q.q+'</p><div class="bk-qo">';
 q.o.forEach(function(o,i){var c=a==null?"":i===q.a?"ok":i===a?"no":"";h+='<button type="button" data-bk="ans" data-i="'+i+'" class="'+c+'"'+(a!=null?" disabled":"")+'>'+o+'</button>'});
 h+='</div>';
 if(a!=null)h+='<p class="bk-fb"><b>'+(a===q.a?"✓ Certo. ":"✗ Não é essa. ")+'</b>'+q.e+'</p>';
 h+='<div class="bk-qn"><span>Acertos: '+(s.sc||0)+'</span><button type="button" data-bk="qn"'+(a==null?" disabled":"")+'>'+((s.q||0)>=QZ.length-1?"Recomeçar":"Próximo desafio")+'</button></div></div>';
 el.innerHTML=h
}
function init(el){if(el._s)return;el._s=st("inc");el._s.q=0;el._s.sc=0;el.setAttribute("data-ready","1");draw(el)}
function scan(){var l=document.querySelectorAll(".bkw:not([data-ready])");for(var i=0;i<l.length;i++)init(l[i]);var z=document.querySelectorAll(".bkz:not([data-ready]):not([data-aula])");for(var j=0;j<z.length;j++)zInit(z[j])}
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest("[data-bk]");if(!b)return;var el=b.closest(".bkw");if(!el||!el._s)return;var s=el._s,a=b.getAttribute("data-bk");
 if(a==="mode"){var q=s.q,sc=s.sc,qa=s.qa;el._s=st(b.getAttribute("data-m"));el._s.q=q;el._s.sc=sc;el._s.qa=qa}
 else if(a==="next")step(s);else if(a==="reset"){var m=s.m,q2=s.q,sc2=s.sc,qa2=s.qa;el._s=st(m);el._s.q=q2;el._s.sc=sc2;el._s.qa=qa2}
 else if(a==="fail")s.rs=true;
 else if(a==="ans"&&s.qa==null){s.qa=+b.getAttribute("data-i");if(s.qa===QZ[s.q].a)s.sc=(s.sc||0)+1}
 else if(a==="qn"){if(s.q>=QZ.length-1){s.q=0;s.sc=0}else s.q++;s.qa=null}
 draw(el)
});


/* ---- Aula guiada ---- */
var Z=[
{t:"O que é backup",k:"intro",p:"<b>Backup</b> é uma <b>cópia dos seus arquivos guardada em outro lugar</b>: disco externo, outro servidor ou nuvem. Se o original sumir, você recupera a cópia.",l:["Disco queimou ou o servidor quebrou","Alguém apagou um arquivo sem querer","Vírus de sequestro de dados (ransomware)","Incêndio, enchente ou roubo"],lt:"O backup protege de:"},
{t:"A marca dos arquivos",k:"mark",p:"O sistema coloca uma <b>marca</b> (o <i>atributo de arquivamento</i>) em todo arquivo <b>novo ou alterado</b>. A marca significa: <b>\"este arquivo ainda não tem backup\"</b>. Cada tipo de backup decide <b>o que copiar</b> e <b>se apaga a marca</b> depois."},
{t:"Backup completo",k:"sim",m:"full",p:"Copia <b>todos</b> os arquivos, sempre, e <b>apaga a marca</b>. É a base de todos os outros tipos. Restaurar é simples: basta ele. Em compensação, gasta mais tempo e espaço.",lead:"Toque em \"Fazer o backup\" para ver dia a dia."},
{t:"Backup incremental",k:"sim",m:"inc",p:"Copia só o que <b>mudou desde o último backup</b> (de qualquer tipo) e <b>apaga a marca</b>. Cada dia gera uma peça pequena. É o mais leve, mas a restauração precisa de <b>todas as peças</b>, em ordem.",lead:"Repare: depois de cada backup, as marcas somem."},
{t:"Backup diferencial",k:"sim",m:"dif",p:"Copia tudo o que mudou desde o <b>último completo</b> e <b>mantém a marca</b>. Por isso cada dia repete o anterior e acrescenta o novo: a peça <b>cresce</b>. Em troca, a restauração usa só <b>duas peças</b>.",lead:"Repare: as marcas continuam depois do backup."},
{t:"Restaurar depois de uma falha",k:"rest",p:"O disco quebrou. Quantas peças do backup você precisa juntar para voltar ao normal? <b>Escolha o tipo e o dia da falha.</b>"},
{t:"Resumo e como acertar na prova",k:"sum",p:"Compare os três tipos e guarde as pistas que a prova usa."}
];
function zst(m,d){var s=st(m);for(var i=0;i<d;i++)step(s);return s}
function zServer(s,clickable){var h='<div class="bz-files">';KEYS.forEach(function(k){var mk=s.mk[k],lb=s.bk[s.bk.length-1],cp=!!(lb&&lb.files&&lb.files.indexOf(k)>=0);
 h+='<'+(clickable?'button type="button" data-bz="tog" data-f="'+k+'"':'div')+' class="bz-f'+(mk?" mk":"")+(cp?" cp":"")+'"><b>'+k+'</b><span>'+FILES[k]+' GB</span><em>'+(mk?"sem backup":"com backup")+'</em></'+(clickable?'button':'div')+'>'});return h+'</div>'}
function zPieces(s,upto){var h='<div class="bz-pcs">';s.bk.forEach(function(b,i){h+='<div class="bz-pc '+b.k+'"><b>'+DAYS[i]+'</b><span>'+(b.k==="full"?"completo":b.k==="inc"?"incremental":"diferencial")+'</span><i>'+b.gb+' GB</i></div>'});
 if(!s.bk.length)h+='<p class="bz-e">Nenhuma peça ainda.</p>';return h+'</div>'}
function zHead(z){var h='<div class="bz-top"><div class="bz-dots" role="progressbar" aria-valuemin="1" aria-valuemax="'+Z.length+'" aria-valuenow="'+(z.i+1)+'">';
 Z.forEach(function(x,i){h+='<button type="button" data-bz="go" data-i="'+i+'" class="'+(i===z.i?"on":i<z.i?"done":"")+'" aria-label="Passo '+(i+1)+': '+x.t+'"></button>'});
 return h+'</div><p class="bz-n">Passo '+(z.i+1)+' de '+Z.length+'</p></div>'}
function zDraw(el){
 var z=el._z,P=Z[z.i],h=zHead(z)+'<h4 class="bz-h">'+P.t+'</h4><p class="bz-p">'+P.p+'</p>';
 if(P.k==="intro"){
  h+='<div class="bz-flow"><div class="bz-box"><b>Original</b><span>servidor ou computador</span></div><div class="bz-arr">cópia →</div><div class="bz-box bk"><b>Backup</b><span>disco externo ou nuvem</span></div></div>';
  h+='<p class="bz-lt">'+P.lt+'</p><ul class="bz-ul">'+P.l.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>';
 } else if(P.k==="mark"){
  if(!z.mk)z.mk={};var s0={mk:z.mk,cp:[],d:0,bk:[]};
  h+='<p class="bz-lead">Toque num arquivo para <b>alterá-lo</b> e veja a marca aparecer. Toque de novo para simular que o backup já foi feito.</p>'+zServer(s0,true);
  h+='<div class="bz-leg"><span><i class="r"></i>com marca = sem backup ainda</span><span><i class="g"></i>sem marca = já tem backup</span></div>';
  h+='<div class="bz-key"><b>Regra de ouro.</b> Quem <b>apaga</b> a marca (completo e incremental) faz o próximo backup enxergar só o que mudou depois. Quem <b>mantém</b> a marca (diferencial) enxerga tudo de novo.</div>';
 } else if(P.k==="sim"){
  var s=z.s[P.m];h+='<p class="bz-lead">'+P.lead+'</p><div class="bz-cols"><div><p class="bz-c">Servidor <small>(com ou sem marca)</small></p>'+zServer(s,false)+'</div><div><p class="bz-c">Backup guardado <small>(as peças)</small></p>'+zPieces(s)+'</div></div>';
  h+='<div class="bz-act"><button type="button" class="go" data-bz="next"'+(s.d>=6?" disabled":"")+'>'+(s.d>=6?"Semana completa":"Fazer o backup de "+DAYS[s.d+1])+'</button><button type="button" data-bz="reset">Recomeçar</button></div>';
  h+='<div class="bz-say" aria-live="polite">'+(s.d===0?"<b>Domingo:</b> backup completo. Os 6 arquivos foram copiados ("+TOTAL+" GB) e todas as marcas foram apagadas.":"<b>"+s.log[0].replace(": ",":</b> "))+(s.d>0?'<span>'+s.why+'</span>':"")+'</div>';
  var tot=0;s.bk.forEach(function(b){tot+=b.gb});h+='<p class="bz-tot">Espaço usado até agora: <b>'+tot+' GB</b></p>';
 } else if(P.k==="rest"){
  var m=z.rm||"inc",d=z.rd||4,s2=zst(m,d-1),ch=chain(s2),NM={full:"completo",inc:"incremental",dif:"diferencial"};
  var intro={full:"Todo dia você copia <b>tudo</b>. Cada peça é uma cópia inteira.",inc:"Domingo: cópia de tudo. Depois, cada dia guarda só <b>o que mudou naquele dia</b>.",dif:"Domingo: cópia de tudo. Depois, cada dia guarda <b>tudo o que mudou desde domingo</b> (a peça vai crescendo)."}[m];
  h+='<p class="bz-lt">1. Escolha como o backup foi feito na semana:</p><div class="bz-seg">'+["full","inc","dif"].map(function(k){return '<button type="button" data-bz="rm" data-m="'+k+'" aria-pressed="'+(m===k)+'">'+MODE[k].n+'</button>'}).join("")+'</div><p class="rs-n">'+intro+'</p>';
  h+='<p class="bz-lt">2. Em que dia o disco quebra? (na manhã desse dia)</p><div class="bz-seg d">'+[2,3,4,5,6].map(function(x){return '<button type="button" data-bz="rd" data-d="'+x+'" aria-pressed="'+(d===x)+'">'+DAYS[x]+'</button>'}).join("")+'</div>';
  h+='<p class="bz-lt">3. Veja a semana. Azul = peça que você vai usar:</p><div class="rs-w">';
  var rg=0,full={Dom:"Domingo",Seg:"Segunda",Ter:"Terça",Qua:"Quarta",Qui:"Quinta",Sex:"Sexta","Sáb":"Sábado"};
  for(var i=0;i<7;i++){
   if(i===d)h+='<div class="rs-x"><b>Disco quebrou</b><span>manhã de '+full[DAYS[i]]+': perdeu tudo do servidor</span></div>';
   if(i<d){var b=s2.bk[i],use=ch.indexOf(i)>=0;if(use)rg+=b.gb;
    h+='<div class="rs-r'+(use?" use":"")+'"><div class="rs-d">'+full[DAYS[i]]+'</div><div class="rs-b '+b.k+'">'+NM[b.k]+'</div><div class="rs-c">'+(b.k==="full"?"todos os arquivos":"arquivos "+b.files.join(", "))+' · '+b.gb+' GB</div><div class="rs-s">'+(use?"USAR "+(ch.indexOf(i)+1)+"º":"não precisa")+'</div></div>'}
   else if(i>d)h+='<div class="rs-r off"><div class="rs-d">'+full[DAYS[i]]+'</div><div class="rs-c">ainda não aconteceu</div></div>'}
  h+='</div><p class="bz-lt">4. Como restaurar, em ordem:</p><ol class="rs-o">'+ch.map(function(i,n){var b=s2.bk[i];return '<li>'+(b.k==="full"?"Copie de volta o <b>completo de "+full[DAYS[i]]+"</b> (todos os arquivos).":"Por cima, aplique o <b>"+NM[b.k]+" de "+full[DAYS[i]]+"</b> ("+b.files.join(", ")+"): ele traz as versões mais novas desses arquivos.")+'</li>'}).join("")+'</ol>';
  var msg=m==="inc"?"Faltou uma peça no meio? A cadeia quebra e você perde dados. Por isso o incremental restaura mais devagar e com mais risco.":m==="dif"?"Basta o completo e <b>a última peça diferencial</b>, porque ela já contém tudo o que mudou desde domingo. Restaura rápido.":"Só uma peça: a mais recente. É o mais simples de restaurar, mas fazer cópia inteira todo dia é o que mais gasta tempo e espaço.";
  h+='<div class="bz-say"><b>Resultado: '+ch.length+' peça'+(ch.length>1?"s":"")+', '+rg+' GB para copiar de volta.</b><span>'+msg+'</span></div>';
  var R={};["full","inc","dif"].forEach(function(k){var q=zst(k,d-1),c=chain(q),r=0,t=0,w=0;c.forEach(function(i){r+=q.bk[i].gb});q.bk.forEach(function(b,i){t+=b.gb;if(i>0)w+=b.gb});R[k]={n:c.length,r:r,t:t,w:w}});
  function mn(f,low){var v=["full","inc","dif"].map(function(k){return R[k][f]});var x=low?Math.min.apply(0,v):Math.max.apply(0,v);return function(k){return R[k][f]===x}}
  var fR=mn("r",1),fT=mn("t",1),fW=mn("w",1),mx={r:Math.max(R.full.r,R.inc.r,R.dif.r),t:Math.max(R.full.t,R.inc.t,R.dif.t),w:Math.max(R.full.w,R.inc.w,R.dif.w)};
  function bar(k,f,win){var pc=Math.max(6,Math.round(R[k][f]/mx[f]*100));return '<div class="cp-bar"><span class="'+(win?"win":"")+'" style="width:'+pc+'%"></span><em>'+R[k][f]+' GB'+(win?" · menor":"")+'</em></div>'}
  h+='<p class="bz-lt">5. Compare os três tipos nesse mesmo dia ('+full[DAYS[d]]+'):</p><div class="cp-g">';
  [["Tempo para fazer os backups da semana","w",fW,"Soma do que foi copiado de segunda em diante (menos GB = mais rápido)."],["Espaço ocupado no disco de backup","t",fT,"Soma de todas as peças guardadas (menos GB = gasta menos espaço)."],["Tempo para restaurar","r",fR,"O que precisa voltar para o servidor (menos GB e menos peças = mais rápido)."]].forEach(function(x){
   h+='<div class="cp-c"><b>'+x[0]+'</b><small>'+x[3]+'</small>'+["full","inc","dif"].map(function(k){return '<div class="cp-l"><i>'+NM[k]+'</i>'+bar(k,x[1],x[2](k))+(x[1]==="r"?'<u>'+R[k].n+' peça'+(R[k].n>1?"s":"")+'</u>':"")+'</div>'}).join("")+'</div>'});
  h+='</div><div class="bz-key"><b>Resumo:</b> <b>Incremental</b> faz o backup mais rápido e ocupa menos espaço, mas é o <b>mais demorado e arriscado para restaurar</b> (muitas peças). <b>Completo</b> restaura mais rápido (1 peça), mas é o que mais gasta tempo e espaço. <b>Diferencial</b> fica no meio: restaura com 2 peças e gasta espaço médio.</div>';
 } else {
  h+='<div class="bz-tw"><table><thead><tr><th></th><th>Completo</th><th>Incremental</th><th>Diferencial</th></tr></thead><tbody><tr><th>Copia</th><td>Tudo</td><td>O que mudou desde o último backup</td><td>O que mudou desde o último completo</td></tr><tr><th>Marca</th><td>Apaga</td><td>Apaga</td><td>Mantém</td></tr><tr><th>Espaço</th><td>Maior</td><td>Menor</td><td>Médio, cresce</td></tr><tr><th>Restaurar</th><td>1 peça</td><td>Completo + todas</td><td>Completo + a última</td></tr></tbody></table></div>';
  h+='<div class="bz-key"><b>Pistas da prova.</b><ul><li>\"desde o <b>último backup</b>\" = incremental</li><li>\"desde o <b>último completo</b>\" = diferencial</li><li>\"restaurar exige <b>todas</b> as peças\" = incremental</li><li>\"restaurar exige completo + <b>a última</b>\" = diferencial</li></ul></div>';
  h+='<div class="bz-act"><button type="button" class="go" data-bz="tab" data-t="sim">Praticar no simulador</button><button type="button" data-bz="tab" data-t="321">Ver a regra 3-2-1</button></div>';
 }
 h+='<div class="bz-nav"><button type="button" data-bz="prev"'+(z.i===0?" disabled":"")+'>← Anterior</button><button type="button" class="go" data-bz="fwd"'+(z.i>=Z.length-1?" disabled":"")+'>Próximo →</button></div>';
 el.innerHTML=h}
function zInit(el){if(el._z)return;el._z={i:0,rm:"inc",rd:4,s:{full:st("full"),inc:st("inc"),dif:st("dif")}};el.setAttribute("data-ready","1");zDraw(el)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-bz]");if(!b)return;var el=b.closest(".bkz");if(!el||!el._z)return;var z=el._z,a=b.getAttribute("data-bz"),P=Z[z.i];
 if(a==="fwd"&&z.i<Z.length-1)z.i++;else if(a==="prev"&&z.i>0)z.i--;else if(a==="go")z.i=+b.getAttribute("data-i");
 else if(a==="tog"){var f=b.getAttribute("data-f");if(z.mk[f])delete z.mk[f];else z.mk[f]=1}
 else if(a==="next")step(z.s[P.m]);else if(a==="reset")z.s[P.m]=st(P.m);
 else if(a==="rm")z.rm=b.getAttribute("data-m");else if(a==="rd")z.rd=+b.getAttribute("data-d");
 else if(a==="tab"){var t=b.getAttribute("data-t");if(typeof NL!=="undefined"){NL.s.bk.mode=t;NL.draw();return}}
 zDraw(el);var top=el.getBoundingClientRect().top;if(top<0)el.scrollIntoView({block:"start"})});
/* ---- Laboratório de backup (aba Backup): substitui a versão antiga ---- */
function labBk(){
 var S=NL.s.bk; if(!S._i){S._i=1;S.mode="aula"} if(["aula","sim","tipos","321"].indexOf(S.mode)<0)S.mode="aula";
 var h='';
 h+=NL.tabs([["aula","Aula guiada"],["sim","Simulador"],["tipos","Os tipos"],["321","Regra 3-2-1"]],S.mode,"NL.bkMode");
 if(S.mode==="aula")h+='<div class="bkz"></div>';else if(S.mode==="sim")h+='<div class="bk-how"><b>Como ler o simulador.</b> Cada quadrado é um arquivo. <b>Ponto vermelho = mudou e ainda não tem backup.</b> Avance os dias e veja o que cada tipo copia e se apaga a marca. Se preferir, comece pela <b>Aula guiada</b>.</div><div class="bkw"></div>';
 else if(S.mode==="tipos"){
  var T=[["full","Completo","Copia <b>tudo</b>, sempre.","Só ele","Limpa","Usa mais espaço e tempo","#2563eb"],
   ["inc","Incremental","Copia só o que mudou desde o <b>último backup</b>, de qualquer tipo.","Completo + todos os incrementais, em ordem","Limpa","O mais leve para fazer","#0d9488"],
   ["dif","Diferencial","Copia o que mudou desde o <b>último completo</b>; cresce a cada dia.","Completo + o último diferencial","Mantém","Restaura com poucas peças","#b45309"],
   ["rest","Restauração","Quando o disco falha, o tipo escolhido decide <b>quantas peças</b> você precisa e quanto tempo o sistema fica parado.","","","Meta de tempo: RTO","#dc2626"]];
  h+='<div class="bkl-grid">'+T.map(function(t){return '<article class="bkl-c" style="--c:'+t[6]+'"><img src="/media/backup/'+t[0]+'.webp" alt="" loading="lazy" decoding="async"><div class="bkl-b"><h4>'+t[1]+'</h4><p>'+t[2]+'</p>'+(t[3]?'<dl><div><dt>Restaurar</dt><dd>'+t[3]+'</dd></div><div><dt>Marca</dt><dd>'+t[4]+'</dd></div></dl>':'')+'<span class="bkl-tag">'+t[5]+'</span></div></article>'}).join("")+'</div>';
 } else {
  h+='<div class="bkl-321">'+[["3","cópias","O original e mais duas cópias."],["2","tipos de mídia","Por exemplo, disco externo e nuvem."],["1","fora do local","Para sobreviver a incêndio, roubo ou enchente."]].map(function(x){return '<div><b>'+x[0]+'</b><strong>'+x[1]+'</strong><span>'+x[2]+'</span></div>'}).join("")+'</div><p class="bkl-n">Contra <b>ransomware</b>, uma das cópias precisa ficar <b>offline ou imutável</b> e ser <b>testada</b> com restauração de verdade. Espelho e sincronização <b>não</b> são backup: replicam a exclusão e o vírus.</p>';
 }
 return h
}
function patch(){if(typeof NL!=="undefined"&&NL){NL.bk=labBk;NL.bkMode=function(m){NL.s.bk.mode=m;NL.draw()};return true}return false}
if(!patch())document.addEventListener("DOMContentLoaded",patch);

var raf=0;function sched(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;scan()})}
new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
scan()
})();
