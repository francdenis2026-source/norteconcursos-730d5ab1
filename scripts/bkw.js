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
function st(m){var s={m:m,d:0,mk:{},cp:KEYS.slice(),log:["Domingo: backup completo. Todos os arquivos copiados e a marca limpa."],bk:[{k:"full",gb:TOTAL}],rs:false,ch:[]};return s}
function gb(list){var t=0;list.forEach(function(k){t+=FILES[k]});return t}
function step(s){
 if(s.d>=6)return;s.d++;s.rs=false;
 var ch=CH[s.d];s.ch=ch.slice();ch.forEach(function(k){s.mk[k]=1});
 var mk=Object.keys(s.mk),day=DAYS[s.d],txt="",k;
 if(s.m==="full"){s.cp=KEYS.slice();s.mk={};k="full";txt="mudou "+ch.join(", ")+". O completo copia <b>tudo</b> ("+TOTAL+" GB) e limpa a marca."}
 else if(s.m==="inc"){s.cp=mk;s.mk={};k="inc";txt="mudou "+ch.join(", ")+". O incremental copia o que está marcado ("+mk.join(", ")+" = "+gb(mk)+" GB) e <b>limpa</b> a marca."}
 else{s.cp=mk;k="dif";txt="mudou "+ch.join(", ")+". O diferencial copia tudo o que está marcado desde o completo ("+mk.join(", ")+" = "+gb(mk)+" GB) e <b>mantém</b> a marca."}
 s.bk.push({k:k,gb:gb(s.cp)});s.log=[day+": "+txt]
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
function scan(){var l=document.querySelectorAll(".bkw:not([data-ready])");for(var i=0;i<l.length;i++)init(l[i])}
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest("[data-bk]");if(!b)return;var el=b.closest(".bkw");if(!el||!el._s)return;var s=el._s,a=b.getAttribute("data-bk");
 if(a==="mode"){var q=s.q,sc=s.sc,qa=s.qa;el._s=st(b.getAttribute("data-m"));el._s.q=q;el._s.sc=sc;el._s.qa=qa}
 else if(a==="next")step(s);else if(a==="reset"){var m=s.m,q2=s.q,sc2=s.sc,qa2=s.qa;el._s=st(m);el._s.q=q2;el._s.sc=sc2;el._s.qa=qa2}
 else if(a==="fail")s.rs=true;
 else if(a==="ans"&&s.qa==null){s.qa=+b.getAttribute("data-i");if(s.qa===QZ[s.q].a)s.sc=(s.sc||0)+1}
 else if(a==="qn"){if(s.q>=QZ.length-1){s.q=0;s.sc=0}else s.q++;s.qa=null}
 draw(el)
});

/* ---- Laboratório de backup (aba Backup): substitui a versão antiga ---- */
function labBk(){
 var S=NL.s.bk; if(["sim","tipos","321"].indexOf(S.mode)<0)S.mode="sim";
 var h='<div class="bkl-hero"><img src="/media/backup/hero.webp" alt="" decoding="async"><div><b>Backup: copiar, guardar e restaurar</b><span>Veja a marca de arquivamento, os tipos de backup e quantas peças a restauração exige.</span></div></div>';
 h+=NL.tabs([["sim","Simulador"],["tipos","Os tipos"],["321","Regra 3-2-1"]],S.mode,"NL.bkMode");
 if(S.mode==="sim")h+='<div class="bkw"></div>';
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
