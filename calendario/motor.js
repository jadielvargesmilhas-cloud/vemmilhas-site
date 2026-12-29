/* MOTOR DO PASSO A PASSO DA VEM · não mexer aqui para fazer um brinde novo.
   Tudo o que muda (textos, fotos, perguntas, passos, fontes) fica em conteudo.js.
   Explicação no projeto: doc claude/vem-modelo-passo-a-passo.md */
{
const P=PAGINA, WA="5571982758060", CHAVE="vem-"+P.codigo+"-v1";
let S={tela:"inicio",r:{},ok:[],foi:null};
try{const g=JSON.parse(localStorage.getItem(CHAVE)||"{}");S={...S,...g,r:{...g.r},ok:Array.isArray(g.ok)?g.ok:[]}}catch{}
const guarda=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(S))}catch{}};
const TR={sim:'<path d="M5.500 12.600l4.300 4.300 8.900-9.400"/>',nao:'<path d="M7 7l10 10M17 7L7 17"/>',duv:'<path d="M8.700 9.200a3.400 3.400 0 1 1 5 3c-1.100.6-1.700 1.300-1.700 2.400M12 18v.02"/>',av:'<path d="M12 6.500v6.800M12 17.300v.02"/>',top:'<path d="M12 4.500l2.300 4.800 5.200.7-3.800 3.600.9 5.200-4.600-2.500-4.600 2.500.9-5.200L4.500 10l5.200-.7z"/>',aviao:'<path d="M12 3.500c1 0 1.500 1.200 1.500 2.700v3.300l6.500 4v2l-6.500-2v3.800l2 1.500v1.400l-3.500-1-3.500 1v-1.400l2-1.500v-3.800l-6.500 2v-2l6.500-4V6.200c0-1.500.5-2.700 1.500-2.700z"/>',pessoa:'<path d="M12 11.500a3.700 3.700 0 1 0 0-7.400 3.700 3.700 0 0 0 0 7.400M5 19.500c.6-3.600 3.400-5.500 7-5.500s6.400 1.900 7 5.500"/>',grupo:'<path d="M9 11a3.200 3.200 0 1 0 0-6.400A3.200 3.200 0 0 0 9 11M3.500 18.500c.5-3 2.700-4.700 5.500-4.700s5 1.700 5.500 4.700M15.500 5a3 3 0 0 1 0 5.800M17.500 14c1.700.7 2.700 2.200 3 4.500"/>',mala:'<path d="M6 8.500h12v10.500H6zM9.500 8.500V5h5v3.500M9.500 12v4M14.500 12v4"/>',data:'<path d="M5 6.500h14V19H5zM5 10.500h14M8.500 4.500v3.500M15.500 4.500v3.500"/>',doc:'<path d="M7 4h10v16H7zM12 12.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4M9.500 16.500h5"/>',sai:'<path d="M14 5.500h4.500V10M18.500 5.500L11 13M16.500 14v4.500h-11v-11H10"/>',vol:'<path d="M14.500 5.500L8 12l6.500 6.500"/>',seg:'<path d="M9.500 5.500L16 12l-6.500 6.500"/>'};
const COR={sim:"sim",nao:"nao",duv:"duv",av:"av",top:"top"};
const tr=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${TR[n]}</svg>`, ic=n=>`<span class="ic i-${COR[n]||"car"}">${tr(n)}</span>`;
const WAI='<svg class="wai" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.150l-.3-.18-3 .78.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.25-.13-1.460-.72-1.690-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.13-1.050-.39-2-1.230-.74-.66-1.240-1.470-1.380-1.720-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.350-.77-1.840-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.070s.89 2.400 1.010 2.560c.12.170 1.750 2.670 4.230 3.740.59.26 1.050.41 1.410.52.59.19 1.130.16 1.560.1.47-.07 1.460-.6 1.670-1.180.2-.58.2-1.070.14-1.180-.06-.1-.22-.16-.47-.28z"/></svg>';
// Uma ideia por linha: cada frase numa linha; "|" força a quebra.
const fr=t=>t.split(/\||(?<=[.!:?]) (?=[A-ZÀ-Ú<])/).map(x=>`<span class="l">${x}</span>`).join("");
const $=s=>document.querySelector(s), v=(x,...a)=>typeof x==="function"?x(S.r,...a):x;
const hoje=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const vale=x=>!x.ate||hoje()<=x.ate;                       // número com data de validade some sozinho
const QS=()=>(P.perguntas||[]).filter(q=>!q.se||q.se(S.r));
const PS=()=>P.passos.filter(p=>!p.se||p.se(S.r));
const TB=()=>(P.tabelas||[]).filter(vale);
const wa=p=>{const d=(P.perguntas||[]).filter(q=>q.id in S.r&&(!q.se||q.se(S.r))).map(q=>`${q.curto}: ${q.o.find(o=>o[0]===S.r[q.id])?.[1]??""}`).concat(S.r.data?["Data: "+S.r.data]:[]).join("\n");return`https://wa.me/${WA}?text=${encodeURIComponent(`Oi, Jadiel!\nVim ${P.origem}.\n${p}`+(d?`\n\n${d}`:""))}`};
const zap=(t,p,c="liga")=>`<a class="${c}" target="_blank" rel="noopener" href="${wa(p)}">${WAI}${t}</a>`;
const linhas=(t)=>`<div class="tb${t.largo?" largo":""}">${v(t.linhas).map(([a,b,c,d,bom,info],n)=>`<div${bom?' class="bom"':""}><strong>${a}${b?`<small>${b}</small>`:""}</strong><span>${c}${d?`<small>${d}</small>`:""}</span>${info?`<button class="inf" aria-label="Saiba mais: ${c}" aria-expanded="false"><b aria-hidden="true">i</b></button><p class="ex" hidden>${fr(info)}</p>`:""}</div>`).join("")}</div>`;
// Para páginas com abertura própria (ex.: calendario/ano.js)
window.PP={S,fr,zap,vai,mostra(f,t,h){const D=$("#janela");D.innerHTML=`<div class="cap"><img src="${f}" alt=""><h2 id="jt">${t}</h2></div><div class="jc">${h}<button class="fechar" data-x>Fechar</button></div>`;if(!D.open)D.showModal();D.scrollTop=0}};
const B={sim:"Deu certo",nao:"Ainda não",pergunta:"Deu certo?",feito:"Este passo já está feito",...P.botoes};
function pinta(foco){
 const T=$("#tela"),qs=QS(),i=qs.findIndex(q=>q.id===S.tela);
 if(S.tela!=="inicio"&&S.tela!=="lista"&&i<0)S.tela="inicio";
 if(S.tela==="inicio"){const a=P.abertura;
  T.innerHTML=a.tela?a.tela():`${P.kit?`<a class="volta" href="https://vemmilhas.com.br/ferramentas/">${tr("vol")}Voltar ao Kit</a>`:""}<div class="capa"><img src="${a.foto}" alt=""><div>${a.numero?`<b>${a.numero}</b>`:""}${a.legenda}</div></div><h1 tabindex="-1">${P.titulo}</h1><p class="sub">${fr(a.texto)}</p><button class="ouro" data-ir="${qs[0]?.id||"lista"}">${a.botao||"Começar"}</button><h2 class="de">${a.tres.titulo}</h2><ul class="tres">${a.tres.itens.map(([x,y,k],n)=>`<li${k?` class="ico"`:""}>${k?ic(k):`<i>${n+1}</i>`}<div><b>${x}</b><span>${y}</span></div></li>`).join("")}</ul>${a.nota?`<p class="nota">${fr(a.nota)}</p>`:""}`}
 else if(i>=0){const q=qs[i];
  T.innerHTML=`<button class="volta" data-ir="${i?qs[i-1].id:"inicio"}">${tr("vol")}Voltar</button><div class="q"><div class="cena"><img src="${q.foto}" alt=""></div><h2 tabindex="-1">${q.t}</h2>${q.s?`<p class="sub">${fr(q.s)}</p>`:""}<div class="ops">${q.o.map(([,t,k,s],n)=>`<button class="op" data-r="${n}">${ic(k)}<span class="ot">${t}${s?`<small>${s}</small>`:""}</span><span class="se">${tr("seg")}</span></button>`).join("")}</div>${zap("Tenho uma dúvida","Tenho uma dúvida sobre esta pergunta: "+q.t)}</div>`}
 else{const ps=PS(),f=ps.filter(p=>S.ok.includes(p.id)).length,vez=ps.find(p=>!S.ok.includes(p.id)),R=v(P.resumo,S.ok);
  T.innerHTML=`<button class="volta" data-ir="${qs.at(-1)?.id||"inicio"}">${tr("vol")}Voltar</button>${R?`<button class="soma" data-j="resumo" style="background-image:linear-gradient(rgba(11,20,48,.72),rgba(11,20,48,.9)),url(${R.foto})">${R.antes}<b class="${R.texto?"txt":""}">${R.numero||R.texto}</b>${R.depois||""}<br><u>${R.botao||"Ver a conta"}</u></button>`:""}<div class="barra"><i style="width:${f/ps.length*100}%"></i></div><div class="quanto"><h2 tabindex="-1">${v(P.nomeLista,ps.length)}</h2><span>${f} de ${ps.length}</span></div><div class="lista">${ps.map((p,n)=>`<button data-j="${p.id}" class="${S.ok.includes(p.id)?"ok":p===vez?"vez":""}">${p.logo?`<span class="lgo"${p.logo[2]?` style="background:${p.logo[2]}"`:""}><img src="${p.logo[0]}" alt="${p.logo[1]}"></span>`:`<img src="${v(p.foto)}" alt="">`}<span><small>${P.nomePasso||"Passo"} ${n+1}${S.ok.includes(p.id)?" · "+(P.feitoCurto||"feito"):p===vez?(f?" · agora":" · comece aqui"):""}</small>${v(p.t)}</span><i class="tk" aria-hidden="true">${tr("sim")}</i></button>`).join("")}</div>${f===ps.length?`<section class="fim"><h2>${P.fim.titulo}</h2><p>${fr(P.fim.texto)}</p>${zap("Falar com a VEM",P.fim.pedido,"ouro")}</section>`:zap("Quero ajuda da VEM",P.ajuda)}${TB().map((t,n)=>`<button class="fio" data-j="tab-${n}">${t.botao}</button>`).join("")}${(P.links||[]).map(([t,h])=>`<a class="fio" target="_blank" rel="noopener" href="${h}">${t}</a>`).join("")}<button class="fio" data-j="fontes">De onde vêm estas regras</button>${qs.length?`<button class="fio" data-ir="${qs[0].id}">Responder de novo</button>`:""}<p class="nota">A página lembra onde você parou, neste celular.</p>`}
 if(foco){scrollTo(0,0);$("#tela :is(h1,h2)")?.focus({preventScroll:true})}
}
function abre(j){
 const D=$("#janela"),cap=(f,t)=>`<div class="cap"><img src="${f}" alt=""><h2 id="jt">${t}</h2></div><div class="jc">`,x=`<button class="fechar" data-x>Fechar</button></div>`;let h;
 if(j==="resumo"){const R=v(P.resumo,S.ok);h=cap(R.foto,R.janela)+(R.p?`<p>${fr(R.p)}</p>`:"")+(R.conta?`<div class="ct">${R.conta.map(([a,b,c],n)=>`<div class="${n===R.conta.length-1&&R.total?"tt":""}"><span>${a}${b?`<small>${b}</small>`:""}</span><strong>${c}</strong></div>`).join("")}</div>`:"")+(R.linhas?linhas(R):"")+(R.aviso?`<div class="at"><b>${ic("av")}${R.aviso[0]}</b>${fr(R.aviso[1])}</div>`:"")+zap(R.zap[0],R.zap[1])+x}
 else if(j.startsWith("tab-")){const t=TB()[+j.slice(4)];h=cap(t.foto,t.titulo)+(t.p?`<p>${fr(t.p)}</p>`:"")+linhas(t)+(t.aviso?`<div class="at"><b>${ic("av")}${t.aviso[0]}</b>${fr(t.aviso[1])}</div>`:"")+zap(...(t.zap||["Quero ajuda da VEM",P.ajuda]))+x}
 else if(j==="fontes")h=cap("p-lupa.webp","De onde vêm as regras")+`<p>${fr(`Lemos estas páginas em ${P.lido}.|As regras podem mudar.|${P.confira||"Veja sempre antes de viajar."}`)}</p><div class="fontes">${P.fontes.map(([t,u])=>`<a target="_blank" rel="noopener" href="${u}">${t}</a>`).join("")}</div>`+zap("Tenho uma dúvida","Tenho uma dúvida sobre as regras.")+x;
 else{const ps=PS(),n=ps.findIndex(p=>p.id===j);if(n<0)return;const p=ps[n],f=S.ok.includes(j),l=v(p.l),a=v(p.a),o=v(p.oficial),k=v(p.link),t=v(p.t);
  h=cap(v(p.foto),`<span class="nb"><small>${P.nomePasso||"Passo"}</small>${n+1}</span><span class="tx">${t}</span>`)+(p.logo?`<span class="lp"${p.logo[2]?` style="background:${p.logo[2]}"`:""}><img src="${p.logo[0]}" alt="${p.logo[1]}"></span>`:"")+`<p>${fr(v(p.p))}</p>${l?`<ol>${l.map(y=>`<li><span>${fr(y)}</span></li>`).join("")}</ol>`:""}${o?`<div class="of"><b>${ic("sim")}Regra oficial</b>${fr(o[0])}<a target="_blank" rel="noopener" href="${o[2]}">${o[1]}</a></div>`:""}${a?`<div class="at"><b>${ic("av")}${a[0]}</b>${fr(a[1])}</div>`:""}${p.vem?`<div class="vf"><b>O que a VEM faz</b>${fr(v(p.vem))}</div>`:""}${k?`<a class="liga" data-foi="${j}" target="_blank" rel="noopener" href="${k[1]}">${tr("sai")}${k[0]}</a><p class="nota">Faça lá e volte aqui para marcar.</p>`:""}<div class="certo" id="certo"><h3 tabindex="-1">${f?B.feito:B.pergunta}</h3>${f?`<button class="fio" data-ok="${j}">Desmarcar</button>`:`<div><button class="ouro" data-ok="${j}">${ic("sim")}${B.sim}</button><button class="fio" data-nao>${ic("nao")}${B.nao}</button></div>`}<div id="nao" hidden><p class="at"><b>${ic("duv")}Tente isto</b>${fr(v(p.n))}</p>${zap("Pedir ajuda à VEM",`Preciso de ajuda: ${t}`)}</div></div>`+x}
 D.innerHTML=h;if(!D.open)D.showModal();D.scrollTop=0;
}
// Trocar de tela deixa rastro no navegador: a setinha de voltar do celular vai para a tela anterior.
function vai(t){S.tela=t;guarda();pinta(1);const h=t==="inicio"?"":t;if(location.hash.slice(1)!==h)location.hash=h}
addEventListener("hashchange",()=>{const t=location.hash.slice(1)||"inicio";if(t===S.tela||!(t==="inicio"||t==="lista"||QS().some(q=>q.id===t)))return;if($("#janela").open)$("#janela").close();S.tela=t;guarda();pinta(1)});
// A pessoa abriu o site de fora e voltou: mostra a pergunta daquele passo.
function voltou(){
 if(document.hidden||S.foi===null)return;const i=S.foi;S.foi=null;guarda();if(S.tela!=="lista"||S.ok.includes(i))return;
 if(!$("#janela").open)abre(i);const c=$("#certo");if(!c)return;c.classList.add("volte");c.querySelector("h3").textContent="Você voltou! "+B.pergunta;c.scrollIntoView({block:"center"});c.querySelector("h3").focus({preventScroll:true});
}
document.addEventListener("visibilitychange",voltou);addEventListener("pageshow",voltou);
addEventListener("click",e=>{
 const D=$("#janela");if(e.target===D||e.target.closest("[data-x]"))return D.close();
 const g=e.target.closest("[data-foi]");if(g){S.foi=g.dataset.foi;guarda();return}
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(b.matches(".inf")){const x=b.nextElementSibling;D.querySelectorAll(".inf[aria-expanded=true]").forEach(o=>{if(o!==b){o.setAttribute("aria-expanded",false);o.nextElementSibling.hidden=true}});x.hidden=!x.hidden;b.setAttribute("aria-expanded",!x.hidden);if(!x.hidden)x.scrollIntoView({block:"nearest"})}
 else if(d.ir)vai(d.ir)
 else if(d.r){const q=QS().find(q=>q.id===S.tela);if(q.limpa&&S.r[q.id]!==q.o[d.r][0])delete S.r[q.limpa];S.r[q.id]=q.o[d.r][0];const qs=QS();vai(qs[qs.findIndex(y=>y.id===q.id)+1]?.id||"lista")}
 else if(d.ok){S.ok=S.ok.includes(d.ok)?S.ok.filter(y=>y!==d.ok):[...S.ok,d.ok];guarda();D.close();pinta()}
 else if("nao" in d){$("#nao").hidden=false;$("#nao").scrollIntoView({block:"nearest"})}
 else if(d.j)abre(d.j);
});
pinta();
}
