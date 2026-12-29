/* ABERTURA DO CALENDÁRIO: o ano inteiro na tela. As datas vêm de EMENDAS (conteudo.js); nada é escrito duas vezes. */
const ANO=(()=>{
const A=2027, MES=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const FER=new Set(["01-01","03-26","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"]), CONF=new Set(["02-08","02-09","05-27"]);
const CURTO={"Sexta-Feira Santa e Páscoa":"Páscoa","Nossa Senhora Aparecida":"Aparecida","Proclamação da República":"República"};
const CASOS=[["zero","Sem pedir","folga"],["um","Pedindo","1 dia"],["semana","Pedindo","3 ou 4 dias"]];
const z=n=>String(n).padStart(2,"0"), md=d=>z(d.getMonth()+1)+"-"+z(d.getDate()), iso=d=>d.getFullYear()+"-"+md(d);
// livre = fim de semana ou feriado; conf = depende da cidade ou da empresa; pede = dia de folga a pedir
const tipo=d=>CONF.has(md(d))?"conf":d.getDay()%6===0||FER.has(md(d))?"livre":"pede";
const jan=c=>lista(c).map(x=>{const[a,m,d]=x[0].split("-").map(Number);return{fim:x[0],n:x[1],per:x[2],nome:x[3],pede:x[4],conf:x[5],mes:m-1,dias:Array.from({length:x[1]},(_,i)=>new Date(a,m-1,d-x[1]+1+i,12))}});
let caso;
const conta=()=>{const J=jan(caso);return J.length?`<b>${J.length}</b> ${J.length===1?"viagem":"viagens"} de até <b>${Math.max(...J.map(j=>j.n))}</b> dias seguidos<span class="dica">Toque num mês aceso</span>`:"As datas deste caso já passaram"};
function acende(){
 const J=jan(caso),T={};J.forEach(j=>j.dias.forEach(d=>T[iso(d)]=tipo(d)));
 document.querySelectorAll(".mes").forEach(m=>{const i=+m.dataset.mes,D=J.filter(j=>j.mes===i),toca=J.some(j=>j.dias.some(d=>d.getMonth()===i));
  m.classList.toggle("on",D.length>0);m.disabled=!toca;
  m.querySelector("em").textContent=D.length===1?D[0].n+" dias":D.length?D.length+" datas":"";
  m.querySelector("small").textContent=D.length>1?D.length+" feriados":D.map(j=>CURTO[j.nome]||j.nome).join("");
  m.setAttribute("aria-label",MES[i]+(D.length?": "+D.map(j=>`${j.nome}, ${j.per}, ${j.n} dias`).join("; "):toca?": começo de uma viagem":": sem feriado que emenda"))});
 document.querySelectorAll(".mes i[data-d]").forEach(c=>{c.className=(T[c.dataset.d]||"")+(c.dataset.d<HJ?" foi":"")});
 document.querySelectorAll("[data-caso]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.caso===caso));
 const s=document.querySelector(".seg-c");s.style.setProperty("--p",CASOS.findIndex(c=>c[0]===caso));
 const o=document.querySelector(".conta");o.innerHTML=conta();o.classList.remove("pisca");void o.offsetWidth;o.classList.add("pisca");
}
const mes=(nome,i)=>{const v=new Date(A,i,1).getDay(),n=new Date(A,i+1,0).getDate();
 return`<button class="mes" data-mes="${i}" style="--m:${i};--s:${Math.ceil((v+n)/7)}"><span class="mt"><b>${nome.slice(0,3)}</b><em></em></span><span class="mg" aria-hidden="true">${"<i></i>".repeat(v)}${Array.from({length:n},(_,d)=>`<i data-d="${A}-${z(i+1)}-${z(d+1)}" style="--k:${v+d}"></i>`).join("")}</span><small></small></button>`};
function abre(i){
 const J=jan(caso).filter(j=>j.dias.some(d=>d.getMonth()===i)),S="DSTQQSS";if(!J.length)return;
 PP.mostra("p-pista.webp",MES[i],J.map(j=>`<section class="vg"><div class="vh"><strong>${j.n}<small>dias</small></strong><div><h3>${j.nome}</h3><span>${j.per}</span></div></div><div class="fita" style="--n:${j.n}">${j.dias.map((d,k)=>`<span class="${tipo(d)}" style="--k:${k}"><small>${S[d.getDay()]}</small>${d.getDate()}</span>`).join("")}</div><p>${PP.fr(j.pede+(/[.]$/.test(j.pede)?"":"."))}</p>${j.conf?`<p class="cf">${PP.fr("Não é feriado nacional. Depende do estado, da cidade ou da empresa.")}</p>`:""}<button class="ouro" data-quero="${j.fim}">Viajar nesta data</button>${PP.zap("Perguntar o preço à VEM",`Quero viajar de ${j.per} (${j.nome}). Quanto fica?`)}</section>`).join("")+leg);
}
const leg=`<div class="leg"><span><i class="livre"></i>Dia livre</span><span><i class="pede"></i>Folga a pedir</span><span><i class="conf"></i>Confirme</span></div>`;
addEventListener("click",e=>{
 const c=e.target.closest("[data-caso]"),m=e.target.closest("[data-mes]"),q=e.target.closest("[data-quero]");
 if(c){caso=c.dataset.caso;acende()}
 else if(m)abre(+m.dataset.mes)
 else if(q){const j=jan(caso).find(j=>j.fim===q.dataset.quero);document.querySelector("#janela").close();PP.S.r.folga=caso;PP.S.r.data=`${j.per} (${j.nome})`;PP.vai("destino")}
});
// Fundo com movimento leve ao rolar a tela
const F=document.createElement("div");F.className="fundo";F.innerHTML='<img src="f-europa.webp" alt="">';document.body.prepend(F);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){let t;addEventListener("scroll",()=>{t||=requestAnimationFrame(()=>{t=0;F.firstChild.style.transform=`translateY(${Math.max(-90,-scrollY*.12)}px) scale(${1.08+Math.min(scrollY,900)*.00012})`})},{passive:true})}
return{tela(){
 caso=PP.S.r.folga||"semana";setTimeout(acende,60);
 return`<div class="ab"><div class="ab1"><img class="mini" src="logo-vem.webp" alt="VEM" width="440" height="248"><h1 tabindex="-1">${PAGINA.titulo}</h1><p class="sub">${PP.fr("Quantos dias de folga você consegue pedir?")}</p><div class="seg-c" role="group" aria-label="Dias de folga">${CASOS.map(([k,a,b])=>`<button data-caso="${k}" aria-pressed="false"><small>${a}</small>${b}</button>`).join("")}</div><p class="conta" aria-live="polite"></p><button class="ouro so-pc" data-ir="folga">Montar a minha viagem</button></div><div class="ab2"><div class="ano">${MES.map(mes).join("")}</div>${leg}<button class="ouro so-cel" data-ir="folga">Montar a minha viagem</button></div></div>`}};
})();
