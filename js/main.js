/* main.js: componentes (cabeçalho, rodapé, ficha), tema, armazenamento local, busca/filtros e páginas.
   Scripts clássicos (sem módulos) para funcionar também ao abrir o arquivo direto (file://). */
(function(){
var A=window.AP,D=document,H=D.documentElement,R=H.dataset.root||"./",P=H.dataset.page||"home",NV0="Não verificado";
function $(s){return D.querySelector(s)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function L(p){return R+p}
/* Armazenamento: localStorage é POR NAVEGADOR, não é banco compartilhado */
A.get=function(k,d){try{var v=localStorage.getItem("ap:"+k);return v?JSON.parse(v):d}catch(e){return d}};
A.set=function(k,v){try{localStorage.setItem("ap:"+k,JSON.stringify(v))}catch(e){}};
A.todos=function(){return A.get("pub",[]).concat(A.ITENS)};
function rec(ds){return ds.slice().sort(function(a,b){return a.dataPublicacao<b.dataPublicacao?1:-1})}
H.dataset.tema=A.get("tema","claro");
/* Ficha de catálogo (componente reutilizado em todas as listas) */
A.ficha=function(i){var e=A.EIXOS[i.eixo];return '<article class="ficha"><a href="'+L("pages/ficha/index.html?id="+i.id)+'"><div class="top"><span>EIXO '+e.n+' · '+i.tipoArquivo+'</span><span>'+i.numeroRegistro+'</span></div><div class="corpo"><h3>'+esc(i.titulo)+'</h3><p>'+esc(i.descricao)+'</p><p class="meta">'+esc(i.categoria)+', '+i.ano+' · '+esc(i.status)+'</p></div></a></article>'};
/* Cabeçalho e rodapé */
$("#topo").innerHTML='<a class="sr" href="#principal">Ir ao conteúdo</a><div class="barra">C:\\ARQUIVO_PARALELO\\'+P.toUpperCase()+'&gt;_ · protótipo demonstrativo</div><header class="cab"><a class="logo" href="'+L("index.html")+'"><span class="sel">AP</span>Arquivo Paralelo</a><nav aria-label="Principal"><a href="'+L("pages/acervo/index.html")+'">/gavetas</a><a href="'+L("index.html#como")+'">/como-funciona</a><a href="'+L("pages/comunidade/index.html")+'">/comunidade</a><a href="'+L("pages/perfil/index.html")+'">/perfil</a></nav><button class="bt" id="tema" aria-pressed="false"></button><a class="bt pri" href="'+L("pages/publicar/index.html")+'">+ arquivar algo</a></header>';
$("#rodape").innerHTML='<footer><p><strong>O conhecimento não precisa estar nos lugares oficiais para merecer ser preservado.</strong></p><p>DEMONSTRAÇÃO: nada é enviado a servidor; dados locais ficam só neste navegador. <a href="'+L("pages/sobre/index.html")+'">Sobre, regras e privacidade</a></p></footer><nav class="inf" aria-label="Rápida"><a href="'+L("index.html")+'">início</a><a href="'+L("pages/acervo/index.html")+'">acervo</a><a href="'+L("pages/comunidade/index.html")+'">comunidade</a><a href="'+L("pages/publicar/index.html")+'">+ postar</a></nav>';
function tema(){var t=H.dataset.tema,b=$("#tema");b.textContent="tema: "+t;b.setAttribute("aria-pressed",t=="escuro")}
$("#tema").onclick=function(){H.dataset.tema=H.dataset.tema=="escuro"?"claro":"escuro";A.set("tema",H.dataset.tema);tema()};tema();

function home(){
 var ds=A.todos(),T=Object.keys(A.EIXOS),g=$("#gavetas"),h='<div class="abas" role="tablist">';
 $("#pilha").innerHTML=[2,1,0].map(function(n){return A.ficha(A.ITENS[n])}).join("")+'<div class="carimbo">PRESERVADO<small>arquivado, não verificado</small></div>';
 T.forEach(function(k,n){var e=A.EIXOS[k];h+='<button role="tab" class="e-'+e.cor+'" id="a-'+k+'" aria-controls="p-'+k+'" aria-selected="'+(n==0)+'">'+e.nome+'</button>'});
 h+='</div>';
 T.forEach(function(k,n){var e=A.EIXOS[k];h+='<div class="painel" role="tabpanel" id="p-'+k+'" aria-labelledby="a-'+k+'"'+(n?' hidden':'')+'><p style="margin:0"><strong>'+e.nome+'.</strong> '+e.d+'</p><div class="grade">'+ds.filter(function(i){return i.eixo==k}).slice(0,3).map(A.ficha).join("")+'</div><a class="bt" href="'+L("pages/"+e.pasta+"/index.html")+'">abrir a gaveta completa</a></div>'});
 g.innerHTML=h;
 g.querySelectorAll("[role=tab]").forEach(function(b){b.onclick=function(){g.querySelectorAll("[role=tab]").forEach(function(x){var s=x==b;x.setAttribute("aria-selected",s);g.querySelector("#"+x.getAttribute("aria-controls")).hidden=!s})}});
 $("#rec").innerHTML=rec(ds).slice(0,3).map(A.ficha).join("");
 $("#dest").innerHTML=ds.slice().sort(function(a,b){return b.avaliacao-a.avaliacao}).slice(0,3).map(A.ficha).join("");
}

/* Busca textual + filtros + ordenação sobre data.js (acervo e 3 eixos) */
function lista(){
 var m=$("#principal"),ex=m.dataset.eixo,base=A.todos().filter(function(i){return !ex||i.eixo==ex}),
 N={categoria:"Categoria",escola:"Escola",disciplina:"Disciplina",professor:"Professor",turma:"Turma",ano:"Ano",tipoArquivo:"Tipo"},
 F=Object.keys(N).filter(function(c){return !(ex=="educacao"&&c=="disciplina")}),
 h='<h1>'+(ex?A.EIXOS[ex].nome:'Acervo completo')+'</h1><p style="margin:0;max-width:640px">'+(ex?A.EIXOS[ex].d:'As três gavetas juntas. Busque por título, descrição, categoria ou disciplina.')+'</p><form id="f" class="filtros"><label>Buscar<input name="q" value="'+esc(new URLSearchParams(location.search).get("q")||"")+'"></label>';
 F.forEach(function(c){var v=base.map(function(i){return i[c]}).filter(function(x,k,a){return a.indexOf(x)==k}).sort();h+='<label>'+N[c]+'<select name="'+c+'"><option value="">todos</option>'+v.map(function(x){return '<option>'+esc(x)+'</option>'}).join("")+'</select></label>'});
 m.innerHTML=h+'<label>Ordenar<select name="o"><option value="r">mais recentes</option><option value="a">mais antigos</option><option value="n">melhor nota</option></select></label></form><p id="n" class="meta" aria-live="polite"></p><div id="g" class="grade"></div>';
 var f=$("#f");
 function r(){var d=new FormData(f),q=(d.get("q")||"").toLowerCase(),o=d.get("o"),
  Z=base.filter(function(i){return(!q||(i.titulo+" "+i.descricao+" "+i.categoria+" "+i.disciplina).toLowerCase().indexOf(q)>-1)&&F.every(function(c){return !d.get(c)||String(i[c])==d.get(c)})});
  Z.sort(function(a,b){return o=="n"?b.avaliacao-a.avaliacao:o=="a"?(a.dataPublicacao<b.dataPublicacao?-1:1):(a.dataPublicacao<b.dataPublicacao?1:-1)});
  $("#n").textContent=Z.length+" ficha(s) encontrada(s)";
  var y="",s="";Z.forEach(function(i){if(ex=="memoria"&&i.ano!=y){y=i.ano;s+='<h2 class="ano">'+y+'</h2>'}s+=A.ficha(i)});
  $("#g").innerHTML=s||'<p class="vazio">Nenhuma ficha encontrada. Tire algum filtro ou busque outro termo.</p>'}
 f.oninput=r;f.onsubmit=function(e){e.preventDefault()};r();
}

/* Ficha aberta: leitura, download, salvar, offline (demo), nota, comentários, denúncia (demo) */
function pagFicha(){
 var m=$("#principal"),id=new URLSearchParams(location.search).get("id"),i=A.todos().filter(function(x){return x.id==id})[0];
 if(!i){m.innerHTML='<h1>Ficha não encontrada</h1><p><a href="'+L("pages/acervo/index.html")+'">Voltar ao acervo</a></p>';return}
 var e=A.EIXOS[i.eixo],nota=A.get("nota:"+id,0),cs=A.get("com:"+id,[]),sv=A.get("salvos",[]).indexOf(id)>-1,loc=id.indexOf("local")==0;
 D.title=i.titulo+" · Arquivo Paralelo";
 var h='<p class="meta" style="margin:0"><a href="'+L("pages/"+e.pasta+"/index.html")+'">← '+e.nome+'</a></p><h1 style="font-size:clamp(30px,5vw,52px)">'+esc(i.titulo)+'</h1><p style="margin:0"><span class="tag">EIXO '+e.n+'</span> <span class="tag">'+i.numeroRegistro+'</span> <span class="tag">'+esc(i.categoria)+'</span> <span class="tag">'+i.tipoArquivo+'</span> <span class="tag">'+esc(i.status)+'</span></p><p style="margin:0">'+esc(i.descricao)+'</p>'
 +'<dl><dt>autor</dt><dd>'+esc(i.autor)+'</dd><dt>publicado</dt><dd>'+i.dataPublicacao+'</dd><dt>escola</dt><dd>'+esc(i.escola)+'</dd><dt>disciplina</dt><dd>'+esc(i.disciplina)+'</dd><dt>professor</dt><dd>'+esc(i.professor)+'</dd><dt>turma</dt><dd>'+esc(i.turma)+', '+i.ano+'</dd><dt>origem</dt><dd>'+esc(i.origem)+'</dd></dl>'
 +'<section class="prev"><h2 style="font-size:22px">Pré-visualização</h2><p class="meta">SIMULADA: texto de demonstração, não é o material completo.</p><p>'+esc(i.descricao)+' Conteúdo fictício do protótipo.</p></section>'
 +'<div class="acoes">'+(loc?'':'<a class="bt pri" href="'+L("assets/downloads/"+id+".txt")+'" download>Baixar demonstração (.txt)</a>')+'<button class="bt" id="sv">'+(sv?"Salvo (remover)":"Salvar material")+'</button><button class="bt" id="of">Guardar para ler offline (demo)</button><button class="bt dest" id="dn">Denunciar</button></div>'
 +'<p id="st" class="meta" aria-live="polite"></p><div id="dnp" hidden class="aviso"><label>Motivo<select id="mot">'+A.MOTIVOS.map(function(x){return '<option>'+x+'</option>'}).join("")+'</select></label><p><button class="bt dest" id="dn2">Enviar denúncia</button></p><p class="meta">DEMONSTRAÇÃO: nada é enviado nem analisado.</p></div>'
 +'<section><h2 style="font-size:24px">Avaliação</h2><p>Média de exemplo: '+i.avaliacao+' de 5. Sua nota: <strong id="nt">'+(nota||"nenhuma")+'</strong></p><div class="acoes" role="group" aria-label="Dar nota de 1 a 5">'+[1,2,3,4,5].map(function(n){return '<button class="bt nt" data-n="'+n+'">'+n+'</button>'}).join("")+'</div></section>'
 +'<section><h2 style="font-size:24px">Comentários</h2><div id="cs"></div><form id="cf"><label>Seu comentário (aparece como Você (demo))<textarea name="t" maxlength="400" required></textarea></label><p><button class="bt">Comentar</button></p></form><p class="meta">Comentários ficam só neste navegador.</p></section>'
 +'<section><h2 style="font-size:24px">Relacionadas</h2><div class="grade">'+A.todos().filter(function(x){return x.eixo==i.eixo&&x.id!=id}).slice(0,3).map(A.ficha).join("")+'</div></section>';
 m.innerHTML=h;
 function cm(){$("#cs").innerHTML='<div class="com"><strong>Estudante Demo 2</strong><br>Ajudou na revisão! (exemplo fictício)</div>'+cs.map(function(c){return '<div class="com"><strong>Você (demo)</strong><br>'+esc(c)+'</div>'}).join("")}cm();
 $("#cf").onsubmit=function(ev){ev.preventDefault();var t=this.t.value.trim();if(!t)return;cs.push(t);A.set("com:"+id,cs);this.reset();cm()};
 $("#sv").onclick=function(){var s=A.get("salvos",[]),k=s.indexOf(id);if(k>-1)s.splice(k,1);else s.push(id);A.set("salvos",s);this.textContent=k>-1?"Salvar material":"Salvo (remover)"};
 $("#of").onclick=function(){A.set("off:"+id,i.titulo+"\n\n"+i.descricao);$("#st").textContent="Disponível offline neste navegador (demonstração). Não é sincronização nem PWA."};
 $("#dn").onclick=function(){$("#dnp").hidden=false};$("#dn2").onclick=function(){$("#st").textContent="DEMONSTRAÇÃO: denúncia simulada; nada foi enviado."};
 D.querySelectorAll(".nt").forEach(function(b){b.onclick=function(){A.set("nota:"+id,+b.dataset.n);$("#nt").textContent=b.dataset.n}});
}

/* Publicar: salva só no localStorage deste navegador */
function pub(){
 var m=$("#principal");
 m.innerHTML='<h1>Abrir uma ficha nova</h1><p class="aviso"><strong>DEMONSTRAÇÃO:</strong> nada é enviado a servidor e nenhum arquivo é anexado. A ficha fica só neste navegador. Não escreva dados pessoais reais nem copie material protegido por direitos autorais.</p><form id="pf" class="filtros" novalidate><label>Título (obrigatório)<input name="titulo"></label><label>Gaveta<select name="eixo">'+Object.keys(A.EIXOS).map(function(k){return '<option value="'+k+'">'+A.EIXOS[k].nome+'</option>'}).join("")+'</select></label><label>Categoria (obrigatório)<input name="categoria" placeholder="ex.: Provas, Reparos"></label><label>Tipo de arquivo<select name="tipoArquivo"><option>PDF</option><option>TXT</option><option>Imagem</option></select></label><label>Origem (obrigatório)<input name="origem" placeholder="ex.: escrito por mim"></label><label>Escola (opcional)<input name="escola"></label><label>Disciplina (opcional)<input name="disciplina"></label><label>Ano (opcional)<input name="ano" type="number"></label><label style="grid-column:1/-1">Descrição (obrigatória)<textarea name="descricao"></textarea></label><button class="bt pri">Publicar (demo)</button></form><p id="msg" role="alert"></p>';
 $("#pf").onsubmit=function(ev){ev.preventDefault();var v={},f=this;new FormData(f).forEach(function(x,k){v[k]=String(x).trim()});
  var falta=["titulo","categoria","origem","descricao"].filter(function(k){return !v[k]});
  if(falta.length){$("#msg").textContent="Faltam campos obrigatórios: "+falta.join(", ")+".";return}
  var ps=A.get("pub",[]),n=ps.length+1;
  ps.unshift({id:"local-"+n,numeroRegistro:"#L"+("00"+n).slice(-3),titulo:v.titulo,descricao:v.descricao,eixo:v.eixo,categoria:v.categoria,escola:v.escola||"não informada",disciplina:v.disciplina||"não informada",professor:"não informado",turma:"não informada",ano:+v.ano||new Date().getFullYear(),autor:"Você (demo)",dataPublicacao:new Date().toISOString().slice(0,10),tipoArquivo:v.tipoArquivo,status:NV0,origem:v.origem,avaliacao:0});
  A.set("pub",ps);$("#msg").innerHTML='Ficha salva neste navegador. <a href="'+L("pages/ficha/index.html?id=local-"+n)+'">Abrir a ficha</a>';f.reset()};
}

function perfil(){
 var s=A.get("salvos",[]),vz=function(t){return '<p class="vazio">'+t+'</p>'};
 $("#principal").innerHTML='<h1>Perfil demo</h1><p class="aviso">Perfil fictício. Não existe login real e nenhum dado pessoal é pedido.</p><h2>Minhas publicações</h2><div class="grade">'+(A.get("pub",[]).map(A.ficha).join("")||vz("Nenhuma publicação local ainda."))+'</div><h2>Materiais salvos</h2><div class="grade">'+(A.todos().filter(function(i){return s.indexOf(i.id)>-1}).map(A.ficha).join("")||vz("Nada salvo ainda."))+'</div><h2>Configurações</h2><p>Tema: use o botão "tema" no cabeçalho.</p><p><button class="bt dest" id="lp">Apagar dados deste navegador</button></p>';
 $("#lp").onclick=function(){try{Object.keys(localStorage).filter(function(k){return k.indexOf("ap:")==0&&k!="ap:tema"}).forEach(function(k){localStorage.removeItem(k)})}catch(e){}location.reload()};
}

function com(){
 var h='<h1>Comunidade</h1><p class="aviso">DEMONSTRAÇÃO: discussões de exemplo; suas respostas ficam só neste navegador.</p><h2>Discussões</h2>';
 A.DISC.forEach(function(d,n){h+='<article class="painel"><h3>'+esc(d[0])+'</h3><p class="meta" style="margin:0">aberta por '+esc(d[1])+'</p><p style="margin:0">'+esc(d[2])+'</p>'+A.get("resp:"+n,[]).map(function(r){return '<div class="com"><strong>Você (demo)</strong><br>'+esc(r)+'</div>'}).join("")+'<form data-n="'+n+'"><label>Responder<input name="t" required></label><p><button class="bt">Responder</button></p></form></article>'});
 $("#principal").innerHTML=h+'<h2>Participantes (fictícios)</h2><p>'+A.USERS.join(" · ")+'</p><h2>Publicações recentes</h2><div class="grade">'+rec(A.todos()).slice(0,3).map(A.ficha).join("")+'</div>';
 D.querySelectorAll("form[data-n]").forEach(function(f){f.onsubmit=function(ev){ev.preventDefault();var n=f.dataset.n,rs=A.get("resp:"+n,[]),t=f.t.value.trim();if(t){rs.push(t);A.set("resp:"+n,rs);com()}}});
}
var pg={home:home,acervo:lista,educacao:lista,memoria:lista,popular:lista,ficha:pagFicha,publicar:pub,perfil:perfil,comunidade:com}[P];
if(pg)pg();
})();
