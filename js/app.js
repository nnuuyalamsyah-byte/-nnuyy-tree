const P = {
 instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z"/><path d="M17.5 6.5h.01"/>',
 tiktok:'<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2 4.2 5 4.5"/>',
 youtube:'<path d="M22.5 6.4a2.8 2.8 0 0 0-1.9-2C18.9 4 12 4 12 4s-6.900 0-8.600.5a2.800 2.800 0 0 0-1.900 2A29 29 0 0 0 1 11.800a29 29 0 0 0 .5 5.300A2.800 2.800 0 0 0 3.400 19c1.700.5 8.600.5 8.600.5s6.900 0 8.600-.5a2.800 2.800 0 0 0 1.900-2 29 29 0 0 0 .5-5.200 29 29 0 0 0-.5-5.400z"/><path d="M9.750 15 15.500 11.750 9.750 8.500z"/>',
 whatsapp:'<path d="M21 11.500a8.400 8.400 0 0 1-.9 3.800 8.500 8.500 0 0 1-7.600 4.700 8.400 8.400 0 0 1-3.800-.9L3 21l1.900-5.700a8.400 8.400 0 0 1-.9-3.800 8.500 8.500 0 0 1 4.700-7.600 8.400 8.400 0 0 1 3.800-.9h.5a8.500 8.500 0 0 1 8 8z"/><path d="M9 9c0 3.500 2.500 6 6 6l1-2-2-1-1 .8c-.8-.4-1.400-1-1.800-1.800L12 10 11 8z"/>',
 telegram:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
 facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 github:'<path d="M9 19c-5 1.500-5-2.500-7-3m14 6v-3.900a3.400 3.400 0 0 0-.9-2.600c3.100-.4 6.400-1.500 6.400-7A5.400 5.400 0 0 0 20 4.800 5.100 5.100 0 0 0 19.900 1S18.700.7 16 2.500a13.400 13.400 0 0 0-7 0C6.300.7 5.100 1 5.100 1A5.100 5.100 0 0 0 5 4.800a5.400 5.400 0 0 0-1.500 3.800c0 5.400 3.300 6.600 6.400 7A3.400 3.400 0 0 0 9 18.100V22"/>',
 linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
 spotify:'<circle cx="12" cy="12" r="10"/><path d="M7 9.500c3.500-1 7.500-.8 10.500 1M7.500 12.800c2.800-.8 5.700-.6 8.300.8M8 16c2.300-.6 4.400-.4 6.300.6"/>',
 discord:'<path d="M7 7c3-1.200 7-1.200 10 0 1.800 2.600 2.700 5.600 2.800 9-1.400 1-2.800 1.600-4.300 2l-1-1.600M7 7c-1.800 2.600-2.700 5.600-2.800 9 1.400 1 2.800 1.600 4.300 2l1-1.600"/><circle cx="9.500" cy="12.500" r="1"/><circle cx="14.500" cy="12.500" r="1"/>',
 email:'<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="m22 6-10 7L2 6"/>',
 website:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.300 15.300 0 0 1 4 10 15.300 15.300 0 0 1-4 10 15.300 15.300 0 0 1-4-10 15.300 15.300 0 0 1 4-10z"/>',
 phone:'<path d="M22 16.900v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.300 1.800.6 2.800.7a2 2 0 0 1 1.700 2z"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.500.5l3-3a5 5 0 0 0-7-7l-1.700 1.700"/><path d="M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.700-1.700"/>'
};
export const ICONS = Object.fromEntries(Object.entries(P).map(([k,v])=>[k,v.replace(/(\d)\.(\d)00/g,'$1.$2').replace(/\.(\d)00/g,'.$1')]));
const L=(t,u,i)=>({title:t,url:u,icon:i,img:'',on:true});
export const D={title:'nnuuysyh tree',name:'nnuuysyh',bio:'Selamat datang di link pribadi saya ✨',footer:'© nnuuysyh',
 photo:'',pw:110,ph:110,pr:50,px:50,py:50,pz:100,bg:'',bgBlur:0,dim:25,c1:'#0b3d91',c2:'#38bdf8',
 accent:'#7dd3fc',text:'#ffffff',glass:14,blur:22,glow:40,round:22,layout:'list',isize:40,ishape:'rounded',ipos:'left',
 fx:{ripple:1,spark:1,tilt:1,float:1,shine:1,cursor:1},
 links:[L('Instagram','https://instagram.com/','instagram'),L('TikTok','https://tiktok.com/','tiktok'),L('YouTube','https://youtube.com/','youtube'),L('WhatsApp','https://wa.me/','whatsapp'),L('Telegram','https://t.me/','telegram')]};
const merge=c=>({...D,...c,fx:{...D.fx,...(c.fx||{})}});
export const LS='nnt_cfg';
export const api=async(a,o={})=>{const r=await fetch('/api/site?a='+a,o);const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||r.status),{status:r.status});return j};
export async function load(){
 try{return{cfg:merge(await api('config')),remote:true}}
 catch{let c={};try{c=JSON.parse(localStorage.getItem(LS)||'{}')}catch{}return{cfg:merge(c),remote:false}}
}
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>/^(https?:|mailto:|tel:)/i.test(u)?u:'https://'+u;
export function render(c,el=document.getElementById('app')){
 const r=document.documentElement.style;
 Object.entries({'--acc':c.accent,'--tx':c.text,'--gl':c.glass/100,'--bl':c.blur+'px','--glow':c.glow/100,'--rd':c.round+'px','--is':c.isize+'px','--ir':{circle:'50%',rounded:'30%',square:'4px'}[c.ishape]||'30%','--c1':c.c1,'--c2':c.c2,'--dim':c.dim/100,'--bgb':c.bgBlur+'px'}).forEach(([k,v])=>r.setProperty(k,v));
 document.title=c.title;document.body.dataset.v=c.noverify?0:1;
 document.getElementById('bg').style.backgroundImage=c.bg?`url("${c.bg}")`:'';
 document.body.className=['float','shine'].filter(k=>c.fx[k]).map(k=>'fx-'+k).join(' ');
 el.innerHTML=`<div class="card glass ${c.fx.tilt?'tilt':''}"><div class="av" style="width:${c.pw}px;height:${c.ph}px;border-radius:${c.pr}%">${c.photo?`<img src="${esc(c.photo)}" style="object-position:${c.px}% ${c.py}%;transform:scale(${c.pz/100})">`:'<span>'+esc((c.name||'?')[0])+'</span>'}</div>
 <h1>${esc(c.name)}</h1><p>${esc(c.bio)}</p>
 <nav class="links ${c.layout} ipos-${c.ipos}">${c.links.filter(l=>l.on!==false).map(l=>`<a class="lk glass" href="${esc(safe(l.url))}" target="_blank" rel="noopener"><i class="ic">${l.img?`<img src="${esc(l.img)}" alt="">`:`<svg viewBox="0 0 24 24">${ICONS[l.icon]||ICONS.link}</svg>`}</i><b>${esc(l.title)}</b></a>`).join('')}</nav>
 <footer>${esc(c.footer)}</footer></div>`;
}
export function initFx(get){
 const g=document.getElementById('glow');
 addEventListener('pointermove',e=>{const f=get().fx;g.style.opacity=f.cursor?1:0;g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;
  const t=document.querySelector('.card.tilt');if(t&&f.tilt&&e.pointerType==='mouse'&&t.closest('#app')){const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;t.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`}});
 addEventListener('pointerdown',e=>{const f=get().fx;
  if(f.ripple){const l=e.target.closest('.lk,.btn');if(l){const b=l.getBoundingClientRect(),s=document.createElement('s');s.className='rp';s.style.left=e.clientX-b.left+'px';s.style.top=e.clientY-b.top+'px';l.appendChild(s);setTimeout(()=>s.remove(),700)}}
  if(f.spark)for(let i=0;i<10;i++){const p=document.createElement('u');p.className='sp';const a=Math.random()*6.28,d=30+Math.random()*50;p.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),700)}});
}
