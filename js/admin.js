import {D,ICONS,LS,load,api,render,initFx,esc} from './app.js';
const $=s=>document.querySelector(s);
let cfg,remote,tok=localStorage.getItem('nnt_tok');
const LOCAL_PW='admin123';
const get=p=>p.split('.').reduce((o,k)=>o?.[k],cfg);
const set=(p,v)=>{const k=p.split('.'),l=k.pop();k.reduce((o,x)=>o[x],cfg)[l]=v};
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='on';setTimeout(()=>t.className='',2500)};
const S=[['Verifikasi',[['noverify','check','Sembunyikan centang biru']]],
['Umum',[['title','text','Judul tab browser'],['name','text','Nama'],['bio','area','Deskripsi'],['footer','text','Teks footer']]],
['Foto Profil',[['photo','img','Ganti foto profil',900],['pw','range','Lebar (px)',[40,400]],['ph','range','Tinggi (px)',[40,400]],['pr','range','Bentuk (0 kotak – 50 bulat)',[0,50]],['px','range','Posisi X %',[0,100]],['py','range','Posisi Y %',[0,100]],['pz','range','Zoom %',[100,300]]]],
['Background',[['bg','img','Ganti foto background',1920],['bgBlur','range','Blur background',[0,30]],['dim','range','Gelapkan %',[0,90]],['c1','color','Warna gradasi 1'],['c2','color','Warna gradasi 2']]],
['Tampilan Kaca',[['accent','color','Warna aksen'],['text','color','Warna teks'],['glass','range','Transparansi kaca',[2,50]],['blur','range','Blur kaca',[0,50]],['glow','range','Glow',[0,100]],['round','range','Lengkung sudut',[0,40]]]],
['Tombol & Ikon',[['layout','select','Layout',['list','grid','icons']],['isize','range','Ukuran ikon',[20,90]],['ishape','select','Bentuk ikon',['circle','rounded','square']],['ipos','select','Posisi ikon',['left','right']]]],
['Efek & Animasi',[['fx.ripple','check','Ripple saat klik'],['fx.spark','check','Percikan saat sentuh layar'],['fx.tilt','check','Kartu miring 3D'],['fx.float','check','Foto melayang'],['fx.shine','check','Kilau pada tombol'],['fx.cursor','check','Cahaya mengikuti kursor']]]];
const fld=([p,t,l,o])=>{const v=get(p);
 if(t==='range')return`<label>${l}: <output>${v}</output></label><input type=range data-p="${p}" min=${o[0]} max=${o[1]} value=${v}>`;
 if(t==='color')return`<label>${l}</label><input type=color data-p="${p}" value="${v}">`;
 if(t==='check')return`<label><input type=checkbox data-p="${p}" ${v?'checked':''}>${l}</label>`;
 if(t==='select')return`<label>${l}</label><select data-p="${p}">${o.map(x=>`<option ${x==v?'selected':''}>${x}</option>`).join('')}</select>`;
 if(t==='area')return`<label>${l}</label><textarea data-p="${p}" rows=3>${esc(v)}</textarea>`;
 if(t==='img')return`<label>${l}</label><input type=file accept="image/*" data-up="${p}" data-max=${o}><button class=btn data-clr="${p}">Hapus gambar</button>`;
 return`<label>${l}</label><input data-p="${p}" value="${esc(v)}">`};
const row=(l,i)=>`<div class=lr><input data-i=${i} data-f=title placeholder="Judul" value="${esc(l.title)}"><input data-i=${i} data-f=url placeholder="https://..." value="${esc(l.url)}"><select data-i=${i} data-f=icon>${Object.keys(ICONS).map(k=>`<option ${k==l.icon?'selected':''}>${k}</option>`).join('')}</select><label>Ikon sendiri (gambar):</label><input type=file accept="image/*" data-i=${i} data-li><label><input type=checkbox data-i=${i} data-f=on ${l.on!==false?'checked':''}>Tampilkan</label><button class=btn data-a=up data-i=${i}>↑</button><button class=btn data-a=dn data-i=${i}>↓</button><button class=btn data-a=ci data-i=${i}>Hapus gambar</button><button class=btn data-a=del data-i=${i}>🗑 Hapus</button></div>`;
const links=()=>$('#ll').innerHTML=cfg.links.map(row).join('');
function panel(){
 $('#panel').innerHTML=`<details open><summary>🔗 Tombol Link</summary><div id=ll></div><button class=btn data-a=add>＋ Tambah tombol</button></details>`+S.map(([t,f])=>`<details><summary>${t}</summary>${f.map(fld).join('')}</details>`).join('');
 links();
}
const draw=()=>render(cfg);
const shrink=(f,max,type)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);ok(c.toDataURL(type,.82))};i.onerror=no;i.src=URL.createObjectURL(f)});
const hdr=()=>({'Content-Type':'application/json',Authorization:'Bearer '+tok});
async function up(f,max,type='image/webp'){
 const d=await shrink(f,remote?max:Math.min(max,1280),type);
 return remote?(await api('upload',{method:'POST',headers:hdr(),body:JSON.stringify({data:d})})).url:d;
}
async function save(){
 try{
  if(remote)await api('config',{method:'POST',headers:hdr(),body:JSON.stringify(cfg)});
  else localStorage.setItem(LS,JSON.stringify(cfg));
  toast('Tersimpan ✓');
 }catch(e){if(e.status===401){out();toast('Sesi habis, login lagi')}else toast('Gagal: '+e.message)}
}
function out(){localStorage.removeItem('nnt_tok');tok=null;$('#ed').hidden=true;$('#login').hidden=false}
const P=$('#panel');
P.addEventListener('input',e=>{const t=e.target,p=t.dataset.p;
 if(p){set(p,t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value);if(t.type==='range')t.previousElementSibling.querySelector('output').textContent=t.value;draw()}
 else if(t.dataset.f){cfg.links[t.dataset.i][t.dataset.f]=t.type==='checkbox'?t.checked:t.value;draw()}});
P.addEventListener('change',async e=>{const t=e.target,f=t.files?.[0];if(!f)return;
 try{toast('Mengunggah…');
  if(t.dataset.up){set(t.dataset.up,await up(f,+t.dataset.max,t.dataset.up==='bg'?'image/jpeg':'image/webp'))}
  else if('li'in t.dataset){cfg.links[t.dataset.i].img=await up(f,256)}
  draw();toast('Gambar siap — klik Simpan')}catch(x){toast('Upload gagal: '+x.message)}});
P.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,a=b.dataset.a,L=cfg.links;
 if(b.dataset.clr){set(b.dataset.clr,'');draw();return}
 if(a==='add')L.push({title:'Link baru',url:'https://',icon:'link',img:'',on:true});
 if(a==='del')L.splice(i,1);
 if(a==='ci')L[i].img='';
 if(a==='up'&&i>0)[L[i-1],L[i]]=[L[i],L[i-1]];
 if(a==='dn'&&i<L.length-1)[L[i+1],L[i]]=[L[i],L[i+1]];
 links();draw()});
$('#save').onclick=save;$('#out').onclick=out;
$('#reset').onclick=()=>{if(confirm('Kembalikan semua pengaturan ke bawaan?')){cfg=structuredClone(D);panel();draw()}};
function open(){$('#login').hidden=true;$('#ed').hidden=false;panel();draw()}
$('#go').onclick=async()=>{const pw=$('#pw').value;
 if(remote){try{tok=(await api('login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:pw})})).token;localStorage.setItem('nnt_tok',tok);open()}catch(e){toast(e.message)}}
 else if(pw===LOCAL_PW)open();else toast('Password salah');
};
$('#pw').onkeydown=e=>e.key==='Enter'&&$('#go').click();
const r=await load();cfg=r.cfg;remote=r.remote;initFx(()=>cfg);
$('#mode').textContent=remote?'Masukkan password admin':'Mode lokal (tanpa server): password "admin123". Data hanya tersimpan di browser ini.';
if(remote&&tok)open();
