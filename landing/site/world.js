const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const textos=$$('[data-pt]').map(el=>({el,en:el.innerHTML,pt:el.dataset.pt}));
let pt=localStorage.getItem('pt')==='1';
const aplicar=()=>{textos.forEach(t=>t.el.innerHTML=pt?t.pt:t.en);$('#lingua').textContent=pt?'EN':'PT';document.documentElement.lang=pt?'pt-BR':'en';dispatchEvent(new Event('lingua'))};
$('#lingua').onclick=()=>{pt=!pt;localStorage.setItem('pt',pt?'1':'0');aplicar()};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('v')),{threshold:.15});$$('.r').forEach(e=>io.observe(e));
const cenas=$$('[data-cena]').map(el=>({el,f:window[el.dataset.cena]}));
const rolar=()=>cenas.forEach(c=>{const r=c.el.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));c.el.style.setProperty('--p',p);c.f&&c.f(p,c.el)});
addEventListener('scroll',rolar,{passive:true});addEventListener('resize',rolar);addEventListener('lingua',rolar);aplicar();rolar();
