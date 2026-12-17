(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={
 dash:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 tv:'<rect x="2" y="5" width="20" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
 desk:'<path d="M4 18l3-12h10l3 12z"/><path d="M4 18h16"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 010 7M18 14.5c2.2.6 3.5 2.6 3.5 5.5"/>',
 tpl:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 rep:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
 set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.2-1.5 2.3M12 17.5v.01"/>',
 up:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 ck:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 dl:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>'
};
const ico=(k,cls)=>'<svg class="i '+(cls||'')+'" viewBox="0 0 24 24">'+IC[k]+'</svg>';
/* ---------- data ---------- */
const KEY='ghub_v1';
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ymd(new Date());
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const fmtDate=s=>{const [y,m,d]=s.split('-').map(Number);const dt=new Date(y,m-1,d);return HARI[dt.getDay()]+', '+d+' '+BLN[m-1]+' '+y};
const fmtShort=s=>{const [y,m,d]=s.split('-').map(Number);return d+' '+BLN[m-1].slice(0,3)+' '+y};
const tm=t=>String(t||'').replace(':','.');
let D=null;
function seed(){
  const t=today();const a1=uid(),a2=uid(),a3=uid();
  const V=[];const add=(ag,n,r,c,vt,nd)=>V.push({id:uid(),agendaId:ag,name:n,role:r,company:c,vt,nd,demo:true});
  [['Hendra Wijaya','Direktur'],['Sari Lestari','Manager'],['Bambang Hartono','GM'],['Dewi Anggraini','Staff']].forEach(p=>add(a1,p[0],p[1],'PT Mitra Industri',true,true));
  [['Satoki Oya','Chief Engineer'],['Budi Santoso','Manager'],['Rina Kartika','Supervisor'],['Agus Pratama','Staff'],['Maya Putri','Staff'],['Doni Saputra','Staff']].forEach((p,i)=>add(a2,p[0],p[1],'PT Sinar Komponen',true,i<4));
  [['Takeshi Mori','Auditor'],['Lina Marlina','Analyst']].forEach(p=>add(a3,p[0],p[1],'Tim Benchmark',true,true));
  return {user:{name:'Pengguna',dept:'PGA & SHE Dept',named:false},
   agendas:[
    {id:a1,date:t,time:'09:00',end:'11:00',company:'PT Mitra Industri',type:'Meeting Mitra',pic:'Endang',location:'Meeting Room A',status:'Selesai',roomOk:true,demo:true},
    {id:a2,date:t,time:'10:30',end:'12:00',company:'PT Sinar Komponen',type:'Kunjungan Supplier',pic:'Indra',location:'Meeting Room B',status:'Persiapan',roomOk:true,demo:true},
    {id:a3,date:t,time:'14:00',end:'16:00',company:'Tim Benchmark',type:'Benchmark',pic:'Ganda',location:'Meeting Room A',status:'Terjadwal',roomOk:true,demo:true}],
   visitors:V};
}
function sanitize(){
  let fixed=0;
  if(!D||typeof D!=='object')D=seed();
  if(!D.user||typeof D.user!=='object')D.user={name:'Pengguna',dept:''};
  D.user.name=String(D.user.name||'Pengguna').slice(0,60);D.user.dept=String(D.user.dept||'').slice(0,60);D.user.named=!!D.user.named;
  const S=(v,n)=>String(v==null?'':v).slice(0,n);
  D.agendas=(Array.isArray(D.agendas)?D.agendas:[]).filter(a=>a&&typeof a==='object'&&/^\d{4}-\d{2}-\d{2}$/.test(a.date||'')&&a.id).map(a=>({id:S(a.id,30),date:a.date,time:/^\d{1,2}:\d{2}$/.test(a.time||'')?a.time:'',end:/^\d{1,2}:\d{2}$/.test(a.end||'')?a.end:'',title:S(a.title,300),company:S(a.company,120),type:S(a.type,80),pic:S(a.pic,80),location:S(a.location,80),status:['Terjadwal','Persiapan','Selesai'].includes(a.status)?a.status:'Terjadwal',roomOk:!!a.roomOk,mp:+a.mp>0?Math.min(+a.mp,9999):0,timing:S(a.timing,40),demo:!!a.demo}));
  const ids=new Set(D.agendas.map(a=>a.id));
  D.visitors=(Array.isArray(D.visitors)?D.visitors:[]).filter(v=>v&&typeof v==='object'&&v.name&&ids.has(v.agendaId)).map(v=>({id:S(v.id||uid(),30),agendaId:v.agendaId,name:S(v.name,100),role:S(v.role,100),company:S(v.company,120),vt:!!v.vt,nd:!!v.nd,demo:!!v.demo}));
}
function load(){let raw=null;try{raw=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){raw=null}
  const n0=raw&&raw.agendas?raw.agendas.length+(raw.visitors||[]).length:0;
  D=raw&&raw.agendas?raw:seed();sanitize();
  if(raw&&raw.agendas&&n0!==D.agendas.length+D.visitors.length)setTimeout(()=>secAdd('warn','Data tersimpan tidak valid dibersihkan',(n0-D.agendas.length-D.visitors.length)+' entri rusak dibuang. Jika bukan Anda yang mengubah data, periksa keamanan perangkat.','GuestHub','data-fix'),500);
  save()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){toast('Penyimpanan penuh / diblokir browser')}}
const agVis=id=>D.visitors.filter(v=>v.agendaId===id);
const agById=id=>D.agendas.find(a=>a.id===id);
const hasDemo=()=>D.agendas.some(a=>a.demo)||D.visitors.some(v=>v.demo);
const effStatus=a=>a.date<today()?'Selesai':a.status;
const agTitle=a=>a.title||a.company;
const nGuests=a=>Math.max(agVis(a.id).length,a.mp||0);
/* ---------- ui helpers ---------- */
let tt;function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),3000)}
function modal(html,onMount,wide){$('mbox').style.maxWidth=wide?'760px':'480px';$('mbox').innerHTML=html;$('mdl').classList.add('on');onMount&&onMount($('mbox'))}
function closeModal(){$('mdl').classList.remove('on')}
$('mdl').addEventListener('mousedown',e=>{if(e.target.id==='mdl')closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
function confirmBox(msg,ok,label){modal('<h2>Konfirmasi</h2><p>'+esc(msg)+'</p><div class="mact"><button class="btn g" data-x>Batal</button><button class="btn" data-ok>'+esc(label||'Ya, lanjut')+'</button></div>',m=>{m.querySelector('[data-x]').onclick=closeModal;m.querySelector('[data-ok]').onclick=()=>{closeModal();ok()}})}
function dl(name,text,mime){const b=new Blob([text],{type:mime||'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
/* ---------- nav ---------- */
const NAV=[['dashboard','Dashboard','dash'],['videotron','Welcome Videotron','tv'],['namedesk','Name Desk','desk'],['jadwal','Jadwal Visitor','cal']];
const NAV2=[['pengaturan','Pengaturan','set'],['bantuan','Bantuan','help']];
const TITLE={};NAV.concat(NAV2).forEach(n=>TITLE[n[0]]=n[1]);
let cur='dashboard',jq='',jf='depan';
function drawNav(){const h=l=>l.map(n=>'<button class="nv'+(n[0]===cur?' on':'')+'" data-v="'+n[0]+'">'+ico(n[2])+n[1]+'</button>').join('');$('nav').innerHTML=h(NAV);$('nav2').innerHTML=h(NAV2)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){go(b.dataset.v);document.body.classList.remove('nav')}});
$('burger').onclick=()=>document.body.classList.toggle('nav');$('scrim').onclick=()=>document.body.classList.remove('nav');
/* ---------- modul (iframe) ---------- */
const MODSRC={videotron:'welcome.html?embed=1',namedesk:'namedesk.html?embed=1'};
const frames={};let pending=null;
function setHandoff(target,extra){const h=Object.assign({target,ts:Date.now()},extra||{});try{localStorage.setItem('ghub_handoff',JSON.stringify(h))}catch(e){}}
function openModule(kind,handoff,mark){pending=mark||null;if(handoff)setHandoff(kind,handoff);go(kind,!!handoff)}
function todayGuests(){const ids=new Set(todayAgs().map(a=>a.id));return D.visitors.filter(v=>ids.has(v.agendaId))}
function viewModule(kind,fresh){
  const v=$('view');v.className='mod';const n=todayGuests().length;
  v.innerHTML='<div class="modbar"><button class="btn g sm" data-v="dashboard">← Dashboard</button><b>'+esc(TITLE[kind])+'</b><span class="sp"></span>'+(n?'<button class="btn o sm" data-act="'+(kind==='videotron'?'newvt':'newnd')+'">'+ico('users')+' Isi dari tamu hari ini ('+n+')</button>':'')+'</div>';
  let f=frames[kind];
  if(!f||fresh){f=document.createElement('iframe');f.dataset.ghub='1';f.title=TITLE[kind];f.addEventListener('load',()=>postTheme(f));f.allow='fullscreen; clipboard-write';f.src=MODSRC[kind]+'&t='+Date.now();frames[kind]=f}
  v.appendChild(f);
}
window.addEventListener('message',e=>{
  const d=e.data;if(!d||typeof d!=='object'||!d.ghub||e.origin!==location.origin)return;
  if(d.ghub==='security'){secAdd(d.level==='danger'?'danger':'warn',String(d.title||'Peringatan').slice(0,120),String(d.detail||'').slice(0,240),String(d.src||'Modul').slice(0,40));return}
  if(pending&&pending.ids){
    if(d.ghub==='videotron-done'&&pending.kind==='vt'||d.ghub==='namedesk-done'&&pending.kind==='nd'){
      D.visitors.forEach(v=>{if(pending.ids.includes(v.id))v[pending.kind]=true});save();toast('Tamu ditandai siap ('+pending.ids.length+')');
    }
  }
});
/* ---------- pilih tamu (otomatis dari jadwal, bisa diedit) ---------- */
function pickGuests(kind,agIds){
  const L=agIds?D.visitors.filter(v=>agIds.includes(v.agendaId)):todayGuests();
  const mod=kind==='vt'?'videotron':'namedesk',label=kind==='vt'?'Welcome Videotron':'Name Desk';
  if(!L.length){openModule(mod,null,null);toast('Belum ada tamu di jadwal hari ini — mulai dari kosong');return}
  const allDone=L.every(v=>v[kind]);
  modal('<h2>'+label+' — tamu hari ini</h2><div class="sub">Nama terisi otomatis dari jadwal. Anda bisa mengubah, mencentang, atau menambah nama di langkah berikutnya.</div>'+
   '<div class="pk">'+L.map(v=>'<div class="pkr" data-id="'+v.id+'"><input type="checkbox" class="chk" '+((!v[kind]||allDone)?'checked':'')+'><div class="pkf"><input class="in" data-f="name" value="'+esc(v.name)+'" aria-label="Nama"><input class="in" data-f="company" value="'+esc(v.company)+'" placeholder="Perusahaan" aria-label="Perusahaan"><input class="in" data-f="role" value="'+esc(v.role)+'" placeholder="Jabatan" aria-label="Jabatan"></div>'+(v[kind]?'<span class="tag y">sudah dibuat</span>':'')+'</div>').join('')+'</div>'+
   '<div class="mact"><button class="btn g" data-blank>Mulai kosong</button><button class="btn" data-go>Lanjut ke '+label+' →</button></div>',m=>{
    m.querySelector('[data-blank]').onclick=()=>{closeModal();openModule(mod,null,null)};
    m.querySelector('[data-go]').onclick=()=>{
      const ids=[],g=[];
      m.querySelectorAll('.pkr').forEach(r=>{const v=D.visitors.find(x=>x.id===r.dataset.id);if(!v)return;
        const nm=r.querySelector('[data-f=name]').value.trim(),co=r.querySelector('[data-f=company]').value.trim(),ro=r.querySelector('[data-f=role]').value.trim();
        if(nm){v.name=nm.slice(0,100);v.company=co.slice(0,120);v.role=ro.slice(0,100)}
        if(r.querySelector('.chk').checked&&nm){ids.push(v.id);g.push({name:v.name,company:v.company,role:v.role})}});
      save();if(!g.length){toast('Centang minimal satu tamu');return}
      closeModal();
      if(kind==='vt')openModule('videotron',{mode:'flag',guests:g},{kind:'vt',ids});else openModule('namedesk',{guests:g,template:'large'},{kind:'nd',ids});
    };
  },true);
}
/* ---------- go ---------- */
function go(v,fresh){
  cur=v;drawNav();$('crumb').textContent=TITLE[v]||'Dashboard';
  const view=$('view');
  if(v==='videotron'||v==='namedesk'){viewModule(v,fresh)}
  else{view.className='';view.innerHTML='';({dashboard:vDash,jadwal:vJadwal,pengaturan:vSet,bantuan:vHelp})[v]();}
  window.scrollTo(0,0);bellUpdate();
}
/* ---------- dashboard ---------- */
function todayAgs(){return D.agendas.filter(a=>a.date===today()).sort((a,b)=>(a.time||'').localeCompare(b.time||''))}
function nextAg(ags){return ags.find(a=>effStatus(a)!=='Selesai')||null}
function chips(a){let L=agVis(a.id);if(a.title)L=L.filter(v=>!a.title.includes(v.name));if(!L.length)return a.title?'':(a.mp?'<span class="s">'+a.mp+' orang</span>':'<span class="s">belum ada nama tamu</span>');return L.slice(0,3).map(v=>'<span class="gchip">'+esc(v.name)+'</span>').join('')+(L.length>3?'<span class="gchip m">+'+(L.length-3)+'</span>':'')}
function vDash(){
  const ags=todayAgs();const vis=todayGuests();
  const vtN=vis.filter(v=>v.vt).length,ndN=vis.filter(v=>v.nd).length;const nxt=nextAg(ags);
  const h=new Date().getHours();const gr=h<11?'Selamat pagi':h<15?'Selamat siang':h<18?'Selamat sore':'Selamat malam';
  const first=(D.user.name||'').split(' ')[0]||'';
  const rows=ags.length?ags.map(a=>'<tr><td><b>'+tm(a.time||'--')+'</b>'+(a.end?'<span class="s">s/d '+tm(a.end)+'</span>':'')+'</td><td><b>'+esc(agTitle(a))+'</b><span class="s">'+esc([a.title?a.company:'',a.type,a.pic?'PIC '+a.pic:''].filter(x=>x&&x!=='-').join(' • '))+'</span></td><td>'+chips(a)+'</td><td><span class="st '+effStatus(a)+'">'+effStatus(a)+'</span></td></tr>').join(''):'<tr><td colspan="4" class="empty">Belum ada jadwal hari ini.<br><button class="btn sm" data-act="paste" style="margin-top:10px">Tempel jadwal dari Excel</button></td></tr>';
  $('view').innerHTML=
  '<div class="hello"><div><h1>'+gr+', '+esc(first)+' 👋</h1><p>Siapkan sambutan terbaik untuk setiap kunjungan.</p></div><div class="sp"></div><div><div class="pill">'+ico('cal')+fmtDate(today())+'</div>'+(hasDemo()?'<div class="ilus">Data ilustrasi</div>':'')+'</div></div>'+
  '<div class="grid4 g3">'+
  kpi('r','users','Tamu Hari Ini',vis.length,ags.length+' agenda kunjungan')+
  kpi('g','tv','Videotron Siap',vtN+' <em>/ '+vis.length+'</em>',(vis.length-vtN)+' perlu dibuat')+
  kpi('b','desk','Name Desk Siap',ndN+' <em>/ '+vis.length+'</em>',(vis.length-ndN)+' perlu dibuat')+'</div>'+
  '<div class="two">'+
  '<div class="card start sv"><div class="tx"><h3>Buat Welcome Videotron</h3><p>Nama tamu hari ini terisi otomatis, bisa diedit.</p><button class="btn" data-act="newvt">'+ico('plus')+' Buat Videotron</button></div><div class="mk vtw"><div class="vt"><div class="a">WELCOME TO<br>TOYOTA MOTOR<br>MANUFACTURING INDONESIA</div><div class="b"><b>MR. SATOKI OYA</b><i>TMC IMV - CE</i></div></div></div></div>'+
  '<div class="card start sn"><div class="tx"><h3>Buat Name Desk</h3><p>Name tent card siap cetak, otomatis jadi PDF.</p><button class="btn o" data-act="newnd">'+ico('plus')+' Buat Name Desk</button></div><div class="mk"><div class="td"><div class="t"><div><b>BUDI SANTOSO</b><i>Guest</i></div></div></div></div></div></div>'+
  '<div class="card" id="todayCard"><div class="rowh"><h2>Jadwal Kunjungan Hari Ini</h2><button class="btn o sm" data-act="paste">'+ico('up')+' Tempel dari Excel</button><button class="btn o sm" data-act="addag">'+ico('plus')+' Tambah</button></div><div class="tw"><table><thead><tr><th>Waktu</th><th>Perusahaan</th><th>Tamu</th><th>Status</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="foot"><button class="link" data-v="jadwal">Lihat semua jadwal →</button></div></div>';
}
function kpi(c,i,l,n,s){return '<div class="card kpi"><div class="kic '+c+'">'+ico(i)+'</div><div><small>'+l+'</small><div class="n">'+n+'</div><div class="s">'+s+'</div></div></div>'}
/* ---------- jadwal ---------- */
function vJadwal(){
  const t=today(),q=jq.trim().toLowerCase();let L=D.agendas.slice();
  if(jf==='hari')L=L.filter(a=>a.date===t);else if(jf==='depan')L=L.filter(a=>a.date>=t);
  if(q)L=L.filter(a=>((a.title||'')+' '+a.company+' '+(a.type||'')+' '+(a.pic||'')+' '+agVis(a.id).map(v=>v.name).join(' ')).toLowerCase().includes(q));
  L.sort((a,b)=>(a.date+(a.time||'99')).localeCompare(b.date+(b.time||'99')));
  const days={};L.forEach(a=>(days[a.date]||(days[a.date]=[])).push(a));
  const out=Object.keys(days).map(d=>{
    const A=days[d],st=A.map(a=>a.time).filter(Boolean).sort()[0],en=A.map(a=>a.end||a.time).filter(Boolean).sort().pop();
    return '<div class="dayh"><b>'+fmtDate(d)+(d===t?' <span class="tag y">Hari ini</span>':'')+'</b><span>'+(st?'Jam '+tm(st)+(en&&en!==st?' – '+tm(en):'')+' • ':'')+A.length+' jadwal • '+A.reduce((s,a)=>s+nGuests(a),0)+' tamu</span></div>'+
    A.map(a=>'<div class="ag card"><div class="agt"><b>'+tm(a.time||'--')+'</b><span>'+(a.end?'– '+tm(a.end):'')+'</span></div><div class="agm"><b>'+esc(agTitle(a))+'</b>'+(a.type?' <span class="tag n">'+esc(a.type)+'</span>':'')+'<span class="s">'+esc([a.title?a.company:'',a.pic?'PIC '+a.pic:'',a.location,a.mp?a.mp+' orang':'',a.timing&&!a.end?a.timing:''].filter(x=>x&&x!=='-').join(' • '))+'</span><div class="gl">'+chips(a)+'</div></div>'+
      '<div class="aga"><select class="in sm" data-st="'+a.id+'">'+['Terjadwal','Persiapan','Selesai'].map(s=>'<option'+(effStatus(a)===s?' selected':'')+'>'+s+'</option>').join('')+'</select>'+
      '<button class="btn sm" data-act="agvt" data-id="'+a.id+'">Videotron</button><button class="btn o sm" data-act="agnd" data-id="'+a.id+'">Name Desk</button><button class="btn g sm" data-act="agvis" data-id="'+a.id+'">Tamu</button><button class="btn g sm" data-act="editag" data-id="'+a.id+'">Ubah</button><button class="btn dg sm" data-act="delag" data-id="'+a.id+'">Hapus</button></div></div>').join('')}).join('');
  $('view').innerHTML='<div class="pg"><h1>Jadwal Visitor</h1><p class="lead">Tempel jadwal dari Excel, lalu buat Welcome Videotron dan Name Desk langsung dari setiap jadwal.</p>'+
  '<div class="bar"><input class="in" id="jqi" placeholder="Cari tamu / perusahaan…" value="'+esc(jq)+'"><select class="in" id="jf"><option value="depan">Hari ini & mendatang</option><option value="hari">Hari ini saja</option><option value="semua">Semua</option></select><span class="sp"></span><button class="btn g" data-act="importfile">Impor file</button><button class="btn" data-act="paste">'+ico('up')+' Tempel dari Excel</button><button class="btn o" data-act="addag">'+ico('plus')+' Tambah</button></div>'+
  (out||'<div class="card empty">Belum ada jadwal. Klik <b>Tempel dari Excel</b> atau <b>Tambah</b>.</div>')+'</div>';
  $('jf').value=jf;$('jf').onchange=e=>{jf=e.target.value;vJadwal()};
  $('jqi').oninput=e=>{jq=e.target.value;const p=e.target.selectionStart;vJadwal();const i=$('jqi');i.focus();i.setSelectionRange(p,p)};
}
document.addEventListener('change',e=>{const id=e.target.dataset&&e.target.dataset.st;if(id){const a=agById(id);if(a){a.status=e.target.value;save();bellUpdate();toast('Status diperbarui')}}});
function agForm(a){
  a=a||{date:today(),time:'09:00',end:'',title:'',company:'',type:'',pic:'',location:'',status:'Terjadwal',roomOk:false,mp:0};
  modal('<h2>'+(a.id?'Ubah Jadwal':'Tambah Jadwal')+'</h2>'+
  '<label class="fld">Nama tamu / event<input class="in" id="f_title" value="'+esc(a.title||'')+'" placeholder="Shibayama EVP / SMK 56 Jakarta"></label>'+
  '<label class="fld">Perusahaan<input class="in" id="f_company" value="'+esc(a.company)+'" placeholder="PT Sinar Komponen"></label>'+
  '<label class="fld">Jenis kunjungan<input class="in" id="f_type" value="'+esc(a.type||'')+'" placeholder="Kunjungan Supplier"></label>'+
  '<div class="g3f"><label class="fld">Tanggal<input class="in" type="date" id="f_date" value="'+a.date+'"></label><label class="fld">Mulai<input class="in" type="time" id="f_time" value="'+(a.time||'')+'"></label><label class="fld">Selesai<input class="in" type="time" id="f_end" value="'+(a.end||'')+'"></label></div>'+
  '<div class="g3f"><label class="fld">PIC<input class="in" id="f_pic" value="'+esc(a.pic||'')+'"></label><label class="fld">Lokasi<input class="in" id="f_loc" value="'+esc(a.location||'')+'"></label><label class="fld">Jumlah orang<input class="in" type="number" min="0" id="f_mp" value="'+(a.mp||'')+'"></label></div>'+
  '<div class="mact"><button class="btn g" data-x>Batal</button><button class="btn" data-ok>Simpan</button></div>',m=>{
    m.querySelector('[data-x]').onclick=closeModal;
    m.querySelector('[data-ok]').onclick=()=>{
      const ti=m.querySelector('#f_title').value.trim(),c=m.querySelector('#f_company').value.trim();if(!c&&!ti){toast('Isi nama tamu / event atau perusahaan');return}
      const o={title:ti.slice(0,300),company:(c||ti).slice(0,120),type:m.querySelector('#f_type').value.trim().slice(0,80),date:m.querySelector('#f_date').value||today(),time:m.querySelector('#f_time').value||'',end:m.querySelector('#f_end').value||'',pic:m.querySelector('#f_pic').value.trim().slice(0,80),location:m.querySelector('#f_loc').value.trim().slice(0,80),mp:Math.max(0,parseInt(m.querySelector('#f_mp').value,10)||0)};
      if(a.id)Object.assign(agById(a.id),o);else D.agendas.push(Object.assign({id:uid(),status:'Terjadwal',roomOk:false},o));
      save();closeModal();toast('Jadwal disimpan');go(cur);
    };
  });
}
function agVisModal(id){
  const a=agById(id);if(!a)return;const L=agVis(id);
  modal('<h2>Tamu — '+esc(agTitle(a))+'</h2><div class="sub">'+fmtDate(a.date)+' • '+tm(a.time||'')+'</div>'+
  (L.length?'<div class="tw"><table style="min-width:0"><tbody>'+L.map(v=>'<tr><td><b>'+esc(v.name)+'</b><span class="s">'+esc(v.role||'')+'</span></td><td>'+tags(v)+'</td><td style="white-space:nowrap"><button class="btn g sm" data-ev="'+v.id+'">Ubah</button> <button class="btn dg sm" data-dv="'+v.id+'">Hapus</button></td></tr>').join('')+'</tbody></table></div>':'<div class="empty">Belum ada nama tamu di jadwal ini.</div>')+
  '<div class="mact"><button class="btn g" data-x>Tutup</button><button class="btn o" data-add>'+ico('plus')+' Tambah Tamu</button></div>',m=>{
    m.querySelector('[data-x]').onclick=closeModal;
    m.querySelector('[data-add]').onclick=()=>visForm(null,id);
    m.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>visForm(D.visitors.find(v=>v.id===b.dataset.ev),id));
    m.querySelectorAll('[data-dv]').forEach(b=>b.onclick=()=>{D.visitors=D.visitors.filter(v=>v.id!==b.dataset.dv);save();agVisModal(id);if(cur==='jadwal'||cur==='dashboard')go(cur)});
  });
}
const tags=v=>'<span class="tag '+(v.vt?'y':'n')+'">Videotron '+(v.vt?'✓':'–')+'</span> <span class="tag '+(v.nd?'y':'n')+'">Name Desk '+(v.nd?'✓':'–')+'</span>';
function visForm(v,agId){
  v=v||{name:'',role:'',company:(agById(agId)||{}).company||'',agendaId:agId};
  modal('<h2>'+(v.id?'Ubah Tamu':'Tambah Tamu')+'</h2>'+
  '<label class="fld">Nama tamu<input class="in" id="v_n" value="'+esc(v.name)+'"></label>'+
  '<label class="fld">Jabatan<input class="in" id="v_r" value="'+esc(v.role||'')+'"></label>'+
  '<label class="fld">Perusahaan / event<input class="in" id="v_c" value="'+esc(v.company||'')+'"></label>'+
  '<div class="mact"><button class="btn g" data-x>Batal</button><button class="btn" data-ok>Simpan</button></div>',m=>{
    m.querySelector('[data-x]').onclick=()=>agVisModal(v.agendaId);
    m.querySelector('[data-ok]').onclick=()=>{
      const n=m.querySelector('#v_n').value.trim();if(!n){toast('Isi nama tamu');return}
      const o={name:n.slice(0,100),role:m.querySelector('#v_r').value.trim().slice(0,100),company:m.querySelector('#v_c').value.trim().slice(0,120),agendaId:v.agendaId};
      if(v.id)Object.assign(D.visitors.find(x=>x.id===v.id),o);else D.visitors.push(Object.assign({id:uid(),vt:false,nd:false},o));
      save();toast('Tamu disimpan');agVisModal(v.agendaId);if(cur==='jadwal'||cur==='dashboard')go(cur);
    };
  });
}
/* ---------- tempel jadwal dari Excel ---------- */
const MON={jan:1,feb:2,mar:3,apr:4,mei:5,may:5,jun:6,jul:7,agu:8,aug:8,ags:8,agt:8,sep:9,sept:9,okt:10,oct:10,nov:11,nop:11,des:12,dec:12};
const mkDate=(y,m,d)=>{if(y<100)y+=2000;if(m<1||m>12||d<1||d>31||y<2000||y>2100)return null;const t=new Date(y,m-1,d);return t.getMonth()===m-1?ymd(t):null};
function parseDate(s){
  s=String(s==null?'':s).trim();if(!s)return null;let m;
  if(m=/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/.exec(s))return mkDate(+m[1],+m[2],+m[3]);
  if(/^\d{5}(\.\d+)?$/.test(s)){const n=+s;if(n>30000&&n<80000){const d=new Date(Date.UTC(1899,11,30)+Math.floor(n)*864e5);return mkDate(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate())}}
  s=s.replace(/^(senin|selasa|rabu|kamis|jumat|jum'at|sabtu|minggu|ahad|mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun)[a-z]*[,\s]+/i,'');
  if(m=/^(\d{1,2})[\s\-\/.]+([A-Za-z]+)[\s\-\/.,]+(\d{2,4})/.exec(s)){const mo=MON[m[2].toLowerCase().slice(0,m[2].length>=4&&/^sept/i.test(m[2])?4:3)];if(mo)return mkDate(+m[3],mo,+m[1])}
  if(m=/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/.exec(s))return mkDate(+m[3],+m[2],+m[1]);
  if(m=/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/.exec(s)){const mo=MON[m[1].toLowerCase().slice(0,3)];if(mo)return mkDate(+m[3],mo,+m[2])}
  return null;
}
const hm=(h,mi)=>{h=+h;mi=+(mi||0);if(h>24||mi>59)return null;return pad(h)+':'+pad(mi)};
function parseTiming(s){
  s=String(s==null?'':s).trim();if(!s)return null;let m;
  if(m=/(\d{1,2})[.:](\d{2})\s*(?:-|–|—|~|s\/d|sd|to)\s*(\d{1,2})[.:](\d{2})/i.exec(s))return {start:hm(m[1],m[2]),end:hm(m[3],m[4])};
  if(m=/\b(AM|PM)\b\s*(\d{1,2})(?:[.:](\d{2}))?\s*(?:-|–|—|~|s\/d|to)\s*(\d{1,2})(?:[.:](\d{2}))?/i.exec(s)){let a=+m[2],b=+m[4];const pm=/pm/i.test(m[1]);if(pm){if(a<12)a+=12;if(b<12)b+=12}return {start:hm(a,m[3]),end:hm(b,m[5])}}
  if(m=/^(\d{1,2})(?:[.:](\d{2}))?\s*(?:-|–|—|~|s\/d|to)\s*(\d{1,2})(?:[.:](\d{2}))?$/i.exec(s))return {start:hm(m[1],m[2]),end:hm(m[3],m[4])};
  if(/full\s*day|seharian|\bFD\b/i.test(s))return {start:'08:00',end:'17:00'};
  if(/\bAM\b/i.test(s))return {start:'08:00',end:'12:00'};
  if(/\bPM\b/i.test(s))return {start:'13:00',end:'17:00'};
  if(m=/^(\d{1,2})[.:](\d{2})$/.exec(s))return {start:hm(m[1],m[2]),end:null};
  return null;
}
const nk=s=>String(s==null?'':s).toLowerCase().replace(/[^a-z0-9]/g,'');
const ALI={date:['tanggal','date','tgl'],day:['hari','day'],cat:['cat','category','kategori','kode','code','jenis'],guest:['guestname','guest','namatamu','tamu','nama','namaevent','event','visitor','guestnameeventname','guesteventname'],loc:['holdingroom','room','lokasi','ruang','location','ruangan'],company:['company','perusahaan','instansi','asal','companyname'],pic:['pic','penanggungjawab'],mp:['totalmp','mp','jumlah','total','jumlahtamu','pax','jumlahorang'],timing:['timing','waktu','jam'],start:['mulai','start','jammulai'],end:['selesai','end','jamselesai']};
function parseSchedule(rows){
  rows=rows.filter(r=>r&&r.some(x=>String(x).trim()!==''));
  const out={items:[],skipped:0,bad:[],cols:''};if(!rows.length)return out;
  let map=null,hi=-1;
  for(let i=0;i<Math.min(3,rows.length);i++){
    const c={};rows[i].forEach((h,j)=>{const k=nk(h);if(!k)return;let hit=false;for(const f in ALI){if(!(f in c)&&ALI[f].includes(k)){c[f]=j;hit=true}}
      if(!hit){if(!('guest' in c)&&(k.includes('guest')||k.includes('event')))c.guest=j;else if(!('loc' in c)&&(k.includes('holding')||k.includes('room')))c.loc=j}});
    if(Object.keys(c).length>=2&&('date' in c)){map=c;hi=i;break}
  }
  if(!map){const n=Math.max(...rows.map(r=>r.length));
    if(n<=2)map={date:0,cat:1};
    else if(n===4&&parseTiming(rows[0][2])&&parseTiming(rows[0][3]))map={date:0,guest:1,start:2,end:3};
    else map={date:0,day:1,cat:2,guest:3,company:4,pic:5,mp:6,timing:7}}
  out.cols=Object.keys(map).join(' | ');
  let last=null;
  rows.slice(hi+1).forEach((r,ri)=>{
    const g=f=>f in map?String(r[map[f]]==null?'':r[map[f]]).trim():'';
    let d=parseDate(g('date'));const rawD=g('date');
    if(!d&&!rawD)d=last;else if(!d&&rawD){out.bad.push('Tanggal tidak dikenali: "'+rawD+'"');return}
    if(!d){out.bad.push('Baris tanpa tanggal di awal tabel');return}
    last=d;
    const guestRaw=g('guest'),cat=g('cat');const companyRaw=g('company');let company=nc(companyRaw.split(/\r?\n/)[0]);
    if(!guestRaw&&!company&&!cat){out.skipped++;return}
    if(/^(total|jumlah|grand)/i.test(guestRaw||cat)&&!company){out.skipped++;return}
    let start=null,end=null,timing=g('timing');
    if('start' in map){start=(parseTiming(g('start'))||{}).start||null;end=(parseTiming(g('end'))||{}).start||(parseTiming(g('end'))||{}).end||null;timing=[g('start'),g('end')].filter(Boolean).join(' - ')}
    else{const t=parseTiming(timing);if(t){start=t.start;end=t.end}}
    const mp=parseInt(g('mp'),10)||0;
    out.items.push({date:d,start,end,cat,guestRaw,companyRaw,company,pic:g('pic'),mp,timing,loc:g('loc')});
  });
  return out;
}
const nc=v=>{v=String(v||'').trim();return /^(-|–|—|n\/a|na|tbc|tba)?$/i.test(v)?'':v};
function splitPerson(line){const i=line.indexOf(',');return i>0?{name:line.slice(0,i).trim(),role:line.slice(i+1).trim()}:{name:line.trim(),role:''}}
function buildFromParsed(P){
  // satu baris Excel = satu jadwal. Sel multi-baris dianggap "satu orang per baris" bila: jumlah baris Company sama,
  // semua baris berformat "Nama, Jabatan", atau jumlah baris = Total MP. Selain itu dianggap satu nama event yang terpotong baris.
  return P.items.map(it=>{
    const gl=it.guestRaw.split(/\r?\n/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);
    const cl=it.companyRaw.split(/\r?\n/).map(x=>nc(x.trim()));
    const persons=gl.length>1&&(cl.length===gl.length||gl.every(l=>l.includes(','))||(it.cat&&it.mp===gl.length));
    let title,guests;
    if(persons){title=gl.join(' • ');guests=gl.map((l,i)=>Object.assign(splitPerson(l),{company:cl.length===gl.length?cl[i]:cl[0]||''}))}
    else{title=gl.join(' ');guests=title?[(gl.length===1&&title.includes(',')&&(cl[0]||it.cat))?Object.assign(splitPerson(title),{company:cl[0]||''}):{name:title,role:'',company:cl[0]||''}]:[]}
    const comps=[...new Set(cl.filter(Boolean))];
    return {date:it.date,time:it.start||'',end:it.end||'',title,company:comps.join(', ')||(title?'':it.cat)||'',type:it.cat||'',pic:it.pic||'',mp:it.mp,timing:it.timing||'',loc:it.loc||'',guests};
  });
}
function pasteDialog(prefill){
  modal('<h2>Tempel jadwal dari Excel</h2>'+
  '<p class="sub" style="line-height:1.55">Blok tabel jadwal visitor di Excel (boleh beserta judul kolomnya: <b>Date | Day | CAT. | Guest Name / Event Name | Company | PIC | Total MP | Timing | Holding Room</b>), salin, lalu tempel di sini.<br>Baris dengan tanggal kosong ikut tanggal di atasnya. Timing yang terbaca: <code>09.00 - 13.00</code>, <code>PM</code>, <code>AM</code>, <code>PM 16-17</code>.<br>Format sederhana juga bisa: <code>Tanggal | Nama event | Mulai | Selesai</code> atau <code>Tanggal | Kode</code>.<br>Satu sel Guest Name boleh berisi beberapa orang (satu orang per baris, format <code>Nama, Jabatan</code>). Kalau satu tanggal ada beberapa event, jam mulai paling awal dan jam selesai paling akhir dipakai sebagai rentang hari itu.</p>'+
  '<textarea class="in" id="pasteTa" rows="8" placeholder="Tempel (Ctrl+V) di sini…" style="width:100%;font-family:ui-monospace,Consolas,monospace;font-size:13px;white-space:pre"></textarea>'+
  '<div class="mact"><button class="btn g" data-x>Batal</button><button class="btn g" data-tpl>Unduh contoh</button><button class="btn" data-ok>Baca jadwal →</button></div>',m=>{
    const ta=m.querySelector('#pasteTa');if(prefill)ta.value=prefill;setTimeout(()=>ta.focus(),50);
    m.querySelector('[data-x]').onclick=closeModal;
    m.querySelector('[data-tpl]').onclick=()=>dl('Contoh_Jadwal_Visitor.tsv','Date\tDay\tCAT.\t"Guest Name /\nEvent Name"\tCompany\tPIC\tTotal MP\tTiming\tHolding Room\n16-Dec-26\tWed\tVIP\t"K. Ikeda, TA\nSomsuk, GM (act.)\nPiyaphong, Mgr"\tSTM-QA\tAdhi, QD-SH\t3\t09.00 - 11.00\tGuest Room\n\t\t\tShibayama EVP\tTMA\tKataoka SPL\t7\t\t\n\t\tNVIP\tSMK 56 Jakarta\t-\tA. Danny, EAD-H\ttbc\t09.00 - 12.00\tConf Room\n','text/tab-separated-values');
    m.querySelector('[data-ok]').onclick=()=>{
      const txt=ta.value;if(!txt.trim()){toast('Tempel dulu tabel dari Excel');return}
      importRows(XLSX.parseCSV(txt));
    };
  },true);
}
function importRows(rows){
  const P=parseSchedule(rows),A=buildFromParsed(P);
  if(!A.length){modal('<h2>Tidak ada jadwal terbaca</h2><p class="sub">'+(P.bad.length?esc(P.bad.slice(0,5).join('; ')):'Pastikan ada kolom tanggal dan nama tamu / perusahaan.')+'</p><div class="mact"><button class="btn g" data-x>Tutup</button><button class="btn" data-b>← Coba lagi</button></div>',m=>{m.querySelector('[data-x]').onclick=closeModal;m.querySelector('[data-b]').onclick=()=>pasteDialog()});return}
  const nz=t=>String(t||'').toLowerCase().replace(/[\s•]+/g,' ').trim();
  const dup=a=>D.agendas.some(x=>x.date===a.date&&(x.time||'')===(a.time||'')&&nz(agTitle(x))===nz(a.title||a.company));
  const nNew=A.filter(a=>!dup(a)).length,nGst=A.reduce((s,a)=>s+a.guests.length,0);
  modal('<h2>Pratinjau jadwal</h2><div class="sub">Kolom terdeteksi: <b>'+esc(P.cols)+'</b></div>'+
   '<div class="okbox">'+A.length+' jadwal • '+nGst+' nama tamu'+(nNew<A.length?' • '+(A.length-nNew)+' sudah ada':'')+(P.bad.length?' • '+P.bad.length+' baris dilewati':'')+'</div>'+
   '<div class="tw" style="max-height:260px;overflow:auto"><table style="min-width:560px"><thead><tr><th>Tanggal</th><th>Jam</th><th>Tamu / Event</th><th>PIC</th><th>Ruang</th></tr></thead><tbody>'+A.slice(0,60).map(a=>'<tr><td>'+fmtShort(a.date)+'</td><td>'+(a.time?tm(a.time)+(a.end?'–'+tm(a.end):''):'–')+'</td><td><b>'+esc(a.title||a.company)+'</b><span class="s">'+esc([a.title?a.company:'',a.type,a.mp?a.mp+' orang':''].filter(Boolean).join(' • '))+'</span></td><td>'+esc(a.pic||'–')+'</td><td>'+esc(a.loc||'–')+'</td></tr>').join('')+'</tbody></table></div>'+
   (P.bad.length?'<div class="sub" style="margin-top:8px;color:var(--red)">'+esc(P.bad.slice(0,3).join(' • '))+'</div>':'')+
   '<label class="fld" style="margin-top:12px">Jika tanggal sudah punya jadwal<select class="in" id="imode"><option value="add">Tambahkan (lewati yang sama persis)</option><option value="rep">Ganti semua jadwal pada tanggal tersebut</option></select></label>'+
   '<div class="mact"><button class="btn g" data-b>← Kembali</button><button class="btn" data-ok>Impor '+A.length+' jadwal</button></div>',m=>{
    m.querySelector('[data-b]').onclick=()=>pasteDialog();
    m.querySelector('[data-ok]').onclick=()=>{
      const mode=m.querySelector('#imode').value;
      if(mode==='rep'){const ds=new Set(A.map(a=>a.date));const rm=new Set(D.agendas.filter(a=>ds.has(a.date)).map(a=>a.id));D.agendas=D.agendas.filter(a=>!rm.has(a.id));D.visitors=D.visitors.filter(v=>!rm.has(v.agendaId))}
      let added=0,gs=0;
      A.forEach(a=>{if(mode==='add'&&dup(a))return;const id=uid();
        D.agendas.push({id,date:a.date,time:a.time,end:a.end,title:a.title.slice(0,300),company:a.company.slice(0,120),type:a.type.slice(0,80),pic:a.pic.slice(0,80),location:a.loc.slice(0,80),status:'Terjadwal',roomOk:false,mp:a.mp,timing:a.timing.slice(0,40)});added++;
        a.guests.forEach(g=>{D.visitors.push({id:uid(),agendaId:id,name:g.name.slice(0,100),role:g.role.slice(0,100),company:(g.company||a.company).slice(0,120),vt:false,nd:false});gs++})});
      save();closeModal();toast(added+' jadwal & '+gs+' tamu ditambahkan');go('jadwal');
    };
  },true);
}
$('file').addEventListener('change',async e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  try{const wb=await XLSX.readAsync(await f.arrayBuffer());const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''});importRows(rows)}
  catch(err){toast(err&&err.message?err.message:'Gagal membaca file. Simpan sebagai .xlsx atau .csv.')}
});
/* ---------- pengaturan ---------- */
function vSet(){
  $('view').innerHTML='<div class="pg"><h1>Pengaturan</h1><p class="lead">Data tersimpan di browser perangkat ini (tidak dikirim ke server mana pun).</p><div class="two">'+
  '<div class="card"><h2>Profil</h2><label class="fld">Nama<input class="in" id="s_n" value="'+esc(D.user.name)+'"></label><label class="fld">Bagian<input class="in" id="s_d" value="'+esc(D.user.dept)+'"></label><button class="btn" data-act="saveprof">Simpan</button></div>'+
  '<div class="card"><h2>Tampilan</h2><label class="fld">Mode warna<select class="in" id="s_th"><option value="auto">Otomatis (ikuti perangkat)</option><option value="light">Terang</option><option value="dark">Gelap</option></select></label><button class="btn g" data-act="tour">Ulangi panduan</button></div></div>'+
  '<div class="card" style="margin-top:16px"><h2>Data</h2><p class="sub">'+D.agendas.length+' jadwal • '+D.visitors.length+' tamu</p><div style="display:flex;flex-wrap:wrap;gap:8px">'+
  '<button class="btn g" data-act="backup">'+ico('dl')+' Cadangkan (JSON)</button><button class="btn g" data-act="restore">'+ico('up')+' Pulihkan</button>'+
  (hasDemo()?'<button class="btn o" data-act="rmdemo">Hapus data ilustrasi</button>':'')+'<button class="btn dg" data-act="wipe">Hapus semua data</button></div></div>'+secCard();
  $('s_th').value=prefTheme();$('s_th').onchange=e=>setTheme(e.target.value);
}
function secCard(){
  const st=integ.state,box=st==='ok'?'<div class="okbox">✓ Semua '+integ.n+' file sesuai aslinya</div>':st==='bad'?'<div class="okbox bad">⚠ Ada file yang berubah: '+esc(integ.bad.join(', '))+'</div>':st==='run'?'<div class="sub">Memeriksa…</div>':st==='na'?'<div class="sub">Pemeriksaan integritas aktif bila dibuka lewat alamat https / localhost.</div>':st==='err'?'<div class="sub">Pemeriksaan gagal dibaca (integrity.json).</div>':'<div class="sub">Belum diperiksa.</div>';
  return '<div class="card" style="margin-top:16px"><h2>Keamanan</h2>'+box+(integ.t?'<div class="sub">Terakhir diperiksa: '+tFmt(integ.t)+'</div>':'')+'<div class="bar" style="margin-top:8px"><button class="btn g sm" data-act="chk">Periksa sekarang</button><button class="btn g sm" data-act="secread">Tandai dibaca</button><button class="btn dg sm" data-act="secclear">Hapus riwayat</button></div>'+
  '<div class="seclist">'+(SEC.length?SEC.map(x=>'<div class="row"><b>'+(x.level==='danger'?'🔴 ':x.level==='warn'?'🟠 ':'🔵 ')+esc(x.title)+'</b><span>'+esc(x.detail)+'</span><span>'+esc(x.src)+' • '+tFmt(x.time)+(x.n>1?' • '+x.n+'×':'')+'</span></div>').join(''):'<div class="sub">Belum ada peringatan keamanan.</div>')+'</div></div>';
}
const MEDIA=[['panduan-input-visitor','Memasukkan data visitor dari Excel','Salin jadwal dari Excel, tempel di GuestHub.'],['panduan-name-desk','Membuat Name Desk','Dari jadwal sampai PDF siap cetak.'],['panduan-videotron','Membuat Welcome Videotron','Dari jadwal sampai video siap dimasukkan ke flashdisk.']];
function vHelp(){
  $('view').innerHTML='<div class="pg faq"><h1>Bantuan</h1><p class="lead">Panduan singkat GuestHub — by Indra Setiawan, PGA &amp; SHE Dept.</p>'+
  '<div class="card vgd"><h2>Panduan video &amp; PDF</h2><p class="sub">Ukuran kecil (sekitar 0,5 MB per file). Klik putar untuk menonton, atau buka PDF-nya.</p><div class="vgrid">'+MEDIA.map(m=>'<div class="vitem"><video controls preload="metadata" playsinline src="'+m[0]+'.mp4#t=3"></video><b>'+m[1]+'</b><span>'+m[2]+'</span><a class="btn o sm" href="'+m[0]+'.pdf" target="_blank" rel="noopener">Buka PDF</a></div>').join('')+'</div><button class="btn g sm" data-act="medoff">Simpan semua untuk offline</button></div>'+
  '<details open><summary>Alur kerja harian (3 langkah)</summary><ol><li><b>Jadwal Visitor</b> → Tempel dari Excel (atau Tambah manual).</li><li>Di Dashboard klik <b>Buat Videotron</b> / <b>Buat Name Desk</b> — nama tamu hari ini terisi otomatis dan bisa Anda ubah.</li><li>Setelah video / PDF jadi, tamu otomatis ditandai ✓.</li></ol></details>'+
  '<details><summary>Format tempel jadwal dari Excel</summary><p>Salin blok tabel (boleh beserta judul kolom): <b>Date | Day | CAT. | Guest Name | Company | PIC | Total MP | Timing</b>. Tanggal kosong ikut baris di atasnya. Timing: <code>09.00 - 13.00</code>, <code>AM</code>, <code>PM</code>, <code>PM 16-17</code>. Format sederhana: <code>Tanggal | Nama event | Mulai | Selesai</code> atau <code>Tanggal | Kode</code>.</p></details>'+
  '<details><summary>SOP menampilkan video di videotron outdoor KRW 1,2</summary><ol><li>Buat video di Welcome Videotron.</li><li>Pindahkan ke USB (HP: USB OTG).</li><li>Colokkan USB ke port USB pada kontroler di belakang videotron.</li><li>Pilih video di pemutar kontroler, putar layar penuh.</li></ol></details>'+
  '<details><summary>Memasang ikon & memakai offline (GitHub Pages)</summary><ol><li>Unggah seluruh isi folder ke repo GitHub, aktifkan Pages.</li><li>Buka alamat https-nya di Chrome → menu ⋮ → “Instal aplikasi”.</li><li>Setelah dibuka sekali saat online, semua file tersimpan dan aplikasi jalan tanpa internet.</li></ol></details>'+
  '<details><summary>Bagaimana keamanan aplikasi ini bekerja?</summary><p>GuestHub membandingkan sidik jari (SHA-256) tiap file dengan daftar aslinya setiap dibuka. Skrip atau elemen asing yang disisipkan ke halaman diblokir dan dicatat. Peringatan muncul di <b>lonceng</b> dan Pengaturan → Keamanan. Ini mendeteksi perubahan, bukan pengganti antivirus.</p></details>'+
  '<details><summary>Mode gelap / terang</summary><p>Klik ikon bulan/matahari di atas, atau Pengaturan → Tampilan (Otomatis mengikuti perangkat).</p></details>'+
  '<details><summary>Apakah datanya aman?</summary><p>Semua data disimpan hanya di browser perangkat ini. Gunakan Pengaturan → Cadangkan sebelum membersihkan data browser.</p></details>'+
  '<details><summary>Video tidak pas di videotron</summary><p>Di Welcome Videotron pilih preset 1440×240 (pemutar 1:1) atau 1920×1080 (pemutar 16:9), lalu pakai “Video uji layar”.</p></details>'+
  '<div style="margin-top:14px"><button class="btn" data-act="tour">Ulangi panduan</button></div></div>';
}
/* ---------- keamanan ---------- */
const SECKEY='ghub_sec';let SEC=[];
try{SEC=JSON.parse(localStorage.getItem(SECKEY)||'[]');if(!Array.isArray(SEC))SEC=[]}catch(e){SEC=[]}
const secSave=()=>{try{localStorage.setItem(SECKEY,JSON.stringify(SEC.slice(0,50)))}catch(e){}};
function secAdd(level,title,detail,src,key){
  key=key||(level+'|'+title+'|'+(detail||'').slice(0,60));
  const ex=SEC.find(x=>x.key===key);const now=Date.now();
  if(ex){ex.time=now;ex.n=(ex.n||1)+1;ex.read=false;ex.level=level}
  else SEC.unshift({id:uid(),key,level,title,detail:detail||'',src:src||'GuestHub',time:now,read:false,n:1});
  SEC=SEC.slice(0,50);secSave();bellUpdate();if(cur==='pengaturan')vSet();
  if(level==='danger')toast('⚠ '+title);
}
const secUnread=()=>SEC.filter(x=>!x.read);
const tFmt=t=>{const d=new Date(t);return pad(d.getDate())+'/'+pad(d.getMonth()+1)+' '+pad(d.getHours())+':'+pad(d.getMinutes())};
/* --- pengawas DOM: skrip / iframe / objek yang tidak dikenal --- */
(function(){
  const CDN=/^https:\/\/(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)\//;
  const mo=new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{
    if(n.nodeType!==1||n.dataset&&n.dataset.ghub)return;const t=n.tagName;
    if(t==='SCRIPT'){ if(n.src&&CDN.test(n.src))return;
      secAdd('danger','Skrip tidak dikenal disisipkan ke halaman',(n.src||'Skrip inline')+' — telah dihapus. Bisa berasal dari ekstensi browser atau pihak lain.','GuestHub');n.remove()}
    else if(/^(IFRAME|OBJECT|EMBED|FRAME)$/.test(t)){secAdd('danger','Elemen asing disisipkan: '+t.toLowerCase(),'Telah dihapus dari halaman.','GuestHub');n.remove()}
    else if(t==='LINK'&&/stylesheet|import|modulepreload/i.test(n.rel||'')&&n.href&&!n.href.startsWith(location.origin)){secAdd('warn','Stylesheet eksternal ditambahkan',n.href,'GuestHub');n.remove()}
    else if(t==='FORM'&&n.getAttribute('action')){secAdd('warn','Formulir dengan tujuan luar ditambahkan',n.getAttribute('action'),'GuestHub');n.remove()}
  })));
  mo.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('securitypolicyviolation',e=>secAdd('warn','Pemblokiran keamanan oleh browser',(e.violatedDirective||'')+' → '+(e.blockedURI||'inline'),'CSP'));
})();
/* --- pemeriksaan lingkungan --- */
function envCheck(){
  try{if(window.top!==window.self)secAdd('warn','Dibuka di dalam halaman lain','GuestHub tampil di dalam frame/pratinjau. Untuk keamanan, buka langsung lewat Chrome atau ikon aplikasi.','GuestHub','env-frame')}catch(e){secAdd('danger','Disisipkan oleh halaman tidak dikenal','Browser memblokir akses ke halaman induk.','GuestHub','env-frame')}
  const p=location.protocol,h=location.hostname;
  if(p==='http:'&&h!=='localhost'&&h!=='127.0.0.1')secAdd('warn','Koneksi tidak terenkripsi (http)','Gunakan alamat https agar isi file tidak bisa diubah di perjalanan.','GuestHub','env-http');
  if(p==='file:')secAdd('info','Mode file lokal','Pemeriksaan integritas dan pemasangan aplikasi hanya aktif bila dibuka lewat alamat https.','GuestHub','env-file');
}
/* --- pemeriksaan integritas file (SHA-256 vs integrity.json) --- */
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
let integ={t:0,state:'idle',n:0,bad:[]};
async function sha(url){const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error(url+' '+r.status);return hex(await crypto.subtle.digest('SHA-256',await r.arrayBuffer()))}
async function runIntegrity(manual){
  integ.state='run';if(cur==='pengaturan')vSet();
  try{
    if(!(window.crypto&&crypto.subtle)||!/^https?:$/.test(location.protocol)){integ={t:Date.now(),state:'na',n:0,bad:[]};return}
    const man=await (await fetch('integrity.json',{cache:'no-store'})).json();
    const names=Object.keys(man.files||{});let bad=[];
    for(const f of names){let h;try{h=await sha(f)}catch(e){h='ERR'}if(h!==man.files[f])bad.push(f)}
    if(bad.length){ // cek ulang langsung ke server (lewati cache) agar tidak salah alarm saat pembaruan
      let still=[];
      try{const m2=await (await fetch('integrity.json?chk='+Date.now(),{cache:'no-store'})).json();
        for(const f of bad){let h;try{h=await sha(f+'?chk='+Date.now())}catch(e){h='ERR'}if(h!==m2.files[f])still.push(f)}
      }catch(e){still=bad}
      bad=still;
    }
    integ={t:Date.now(),state:bad.length?'bad':'ok',n:names.length,bad};
    if(bad.length)secAdd('danger','File aplikasi berbeda dari aslinya','Terdeteksi perubahan pada: '+bad.join(', ')+'. Kemungkinan kode diubah/ditambah pihak lain atau file rusak. Jangan masukkan data penting; unduh ulang paket resmi.','Integritas','integ-bad');
    else if(manual)toast('Semua '+names.length+' file asli ✓');
  }catch(e){integ={t:Date.now(),state:'err',n:0,bad:[]};if(manual)toast('Pemeriksaan gagal: integrity.json tidak terbaca')}
  if(cur==='pengaturan')vSet();bellUpdate();
}
/* ---------- bell ---------- */
function bellItems(){
  const L=[];const ags=todayAgs();const n=nextAg(ags);
  if(n)L.push([tm(n.time)+' — '+agTitle(n),'Agenda berikutnya • '+(n.location||'')]);
  ags.forEach(a=>{const c=agVis(a.id).filter(v=>!v.nd).length;if(c&&a.status!=='Selesai')L.push([c+' name desk belum dibuat','Agenda '+agTitle(a)]);const w=agVis(a.id).filter(v=>!v.vt).length;if(w&&a.status!=='Selesai')L.push([w+' video belum dibuat','Agenda '+agTitle(a)]);if(!a.roomOk&&a.status!=='Selesai')L.push(['Ruang belum dikonfirmasi','Agenda '+agTitle(a)])});
  return L;
}
function bellUpdate(){
  const L=bellItems(),un=secUnread(),dg=un.some(x=>x.level==='danger');
  const dot=$('bdot');dot.style.display=(L.length||un.length)?'':'none';dot.style.background=dg?'#E60012':'var(--red)';
  const secs=SEC.slice(0,8).map(x=>'<div class="secrow"><div class="sec '+x.level+'"><i class="d"></i><div><b>'+(x.read?'':'● ')+esc(x.title)+'</b><span>'+esc(x.detail)+'</span><span>'+esc(x.src)+' • '+tFmt(x.time)+(x.n>1?' • '+x.n+'×':'')+'</span></div></div></div>').join('');
  $('bell').innerHTML='<h4>Notifikasi</h4>'+
   '<div class="sh">KEAMANAN</div>'+(SEC.length?secs+'<div class="bact"><button class="btn g sm" data-act="secread">Tandai dibaca</button><button class="btn g sm" data-act="secclear">Hapus</button></div>':'<div class="sub">'+(integ.state==='ok'?'✓ Tidak ada ancaman. Integritas '+integ.n+' file terverifikasi.':'Tidak ada peringatan keamanan.')+'</div>')+
   '<div class="sh">AGENDA</div>'+(L.length?'<ul>'+L.map(i=>'<li>'+esc(i[0])+'<span>'+esc(i[1])+'</span></li>').join('')+'</ul>':'<div class="sub">Tidak ada pengingat.</div>');
}
$('bellBtn').onclick=e=>{e.stopPropagation();$('bell').classList.toggle('on')};
document.addEventListener('click',e=>{if(!e.target.closest('#bell')&&!e.target.closest('#bellBtn'))$('bell').classList.remove('on')});
/* ---------- tema ---------- */
const prefTheme=()=>{try{return localStorage.getItem('ghub_theme')||'auto'}catch(e){return 'auto'}};
const effTheme=()=>{const p=prefTheme();return p==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p};
function postTheme(f){try{f.contentWindow.postMessage({ghub:'theme',v:effTheme()},location.origin)}catch(e){}}
function applyTheme(){
  const e=effTheme();document.documentElement.setAttribute('data-theme',e);
  try{localStorage.setItem('ghub_theme_eff',e)}catch(x){}
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=e==='dark'?'#0E1424':'#D71920';
  $('themeBtn').innerHTML=e==='dark'?'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>':'<svg class="i" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>';
  Object.values(frames).forEach(postTheme);
}
function setTheme(p){try{localStorage.setItem('ghub_theme',p)}catch(e){}applyTheme();if(cur==='pengaturan')vSet()}
$('themeBtn').onclick=()=>setTheme(effTheme()==='dark'?'light':'dark');
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(prefTheme()==='auto')applyTheme()})}catch(e){}
/* ---------- panduan (bisa dilewati) ---------- */
const TKEY='ghub_tour_v1';const tourSeen=()=>{try{return localStorage.getItem(TKEY)==='1'}catch(e){return false}};
const T={i:0,on:false,el:null,steps:[]};
const mob=()=>innerWidth<=860;
function tSteps(){return [
 {t:'Selamat datang di GuestHub 👋',d:'Panduan singkat ini menunjukkan 3 hal utama: Jadwal Visitor, Welcome Videotron, dan Name Desk. Anda boleh melewatinya kapan saja, dan membukanya lagi lewat tombol ? di atas.'},
 {sel:'#nav',nav:true,t:'Menu utama',d:'Dashboard, Welcome Videotron, Name Desk, dan Jadwal Visitor. Pengaturan dan Bantuan ada di bagian bawah.'},
 {sel:'#todayCard',t:'Jadwal hari ini',d:'Tamu yang datang hari ini tampil di sini. Klik “Tempel dari Excel” untuk memasukkan jadwal sekaligus, atau “Tambah” untuk satu per satu.'},
 {sel:'.grid4',t:'Ringkasan',d:'Jumlah tamu hari ini serta berapa yang videotron dan name desk-nya sudah siap. Angka ini otomatis.'},
 {sel:'.two',t:'Buat langsung',d:'Klik Buat Videotron atau Buat Name Desk. Nama tamu hari ini terisi otomatis dan masih bisa Anda ubah, centang, atau hapus sebelum lanjut.'},
 {sel:'#themeBtn',t:'Mode gelap atau terang',d:'Klik tombol ini untuk berganti tema. Di Pengaturan Anda juga bisa memilih “Otomatis”.'},
 {sel:'#bellBtn',t:'Lonceng keamanan & agenda',d:'Jika ada skrip asing, perubahan kode, atau file yang tidak sesuai aslinya, peringatannya muncul di sini dengan titik merah.'},
 {t:'Siap digunakan ✅',d:'Mulai dengan menempel jadwal dari Excel. Data ilustrasi bisa dihapus di Pengaturan.'}]}
function tPlace(el){
  const pop=$('tPop'),sp=$('tSpot');T.el=el;const vw=innerWidth,vh=innerHeight,pw=pop.offsetWidth,ph=pop.offsetHeight,m=14;
  if(!el){sp.classList.add('c');Object.assign(sp.style,{left:'50%',top:'50%',width:'0px',height:'0px'});pop.style.left=Math.max(8,(vw-pw)/2)+'px';pop.style.top=Math.max(8,(vh-ph)/2)+'px';return}
  sp.classList.remove('c');const r=el.getBoundingClientRect(),pad=6;
  Object.assign(sp.style,{left:r.left-pad+'px',top:r.top-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'});
  let top;if(r.bottom+pad+m+ph<vh)top=r.bottom+pad+m;else if(r.top-pad-m-ph>0)top=r.top-pad-m-ph;else top=vh-ph-m;
  let left=r.left+r.width/2-pw/2;if(r.width>vw*.4&&false)left=m;
  if(r.right+pad+m+pw<vw&&r.left<vw*.3&&r.width<vw*.4){left=r.right+pad+m;top=Math.max(8,Math.min(r.top,vh-ph-m))}
  pop.style.left=Math.min(Math.max(m,left),vw-pw-m)+'px';pop.style.top=Math.max(8,top)+'px';
}
function tShow(i){
  T.i=i;const s=T.steps[i],n=T.steps.length;
  document.body.classList.toggle('nav',!!(s.nav&&mob()));
  let el=s.sel?document.querySelector(s.sel):null;if(s.nav&&mob())el=$('side');
  const ok=el&&el.getBoundingClientRect().width>0;
  $('tStep').textContent='LANGKAH '+(i+1)+' DARI '+n;$('tTitle').textContent=s.t;$('tText').textContent=s.d;
  $('tDots').innerHTML=T.steps.map((_,k)=>'<i class="'+(k===i?'on':'')+'"></i>').join('');
  $('tBack').style.visibility=i?'visible':'hidden';$('tNext').textContent=i===n-1?'Mulai ✓':'Lanjut →';$('tSkip').style.display=i===n-1?'none':'';
  if(ok&&!(s.nav&&mob()))el.scrollIntoView({block:'center',behavior:'auto'});
  requestAnimationFrame(()=>setTimeout(()=>tPlace(ok?el:null),s.nav&&mob()?260:0));
}
function tStart(){go('dashboard');document.body.classList.remove('nav');$('bell').classList.remove('on');T.steps=tSteps();T.on=true;$('tourRoot').classList.add('on');setTimeout(()=>tShow(0),50)}
function tEnd(){T.on=false;$('tourRoot').classList.remove('on');document.body.classList.remove('nav');try{localStorage.setItem(TKEY,'1')}catch(e){}window.scrollTo(0,0)}
$('tNext').onclick=()=>T.i>=T.steps.length-1?tEnd():tShow(T.i+1);
$('tBack').onclick=()=>{if(T.i>0)tShow(T.i-1)};$('tSkip').onclick=tEnd;$('tourBtn').onclick=tStart;
document.addEventListener('keydown',e=>{if(!T.on)return;if(e.key==='Escape')tEnd();else if(e.key==='ArrowRight'||e.key==='Enter'){e.preventDefault();$('tNext').click()}else if(e.key==='ArrowLeft')$('tBack').click()});
addEventListener('resize',()=>{if(T.on)tShow(T.i)});
/* search */
$('q').addEventListener('keydown',e=>{if(e.key==='Enter'){vq=e.target.value;selV.clear();go('visitor');e.target.blur()}});
/* ---------- actions ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
  switch(a){
   case 'newvt':pickGuests('vt');break;
   case 'newnd':pickGuests('nd');break;
   case 'agvt':pickGuests('vt',[id]);break;
   case 'agnd':pickGuests('nd',[id]);break;
   case 'paste':pasteDialog();break;
   case 'importfile':$('file').value='';$('file').click();break;
   case 'addag':agForm();break;
   case 'editag':agForm(agById(id));break;
   case 'agvis':agVisModal(id);break;
   case 'delag':confirmBox('Hapus jadwal ini beserta nama tamunya?',()=>{D.agendas=D.agendas.filter(x=>x.id!==id);D.visitors=D.visitors.filter(v=>v.agendaId!==id);save();toast('Jadwal dihapus');go(cur)},'Hapus');break;
   case 'secread':SEC.forEach(x=>x.read=true);secSave();bellUpdate();if(cur==='pengaturan')vSet();break;
   case 'secclear':SEC=[];secSave();bellUpdate();if(cur==='pengaturan')vSet();break;
   case 'chk':runIntegrity(true);break;
   case 'tour':tStart();break;
   case 'medoff':{toast('Menyimpan panduan untuk offline…');Promise.all(MEDIA.flatMap(m=>[m[0]+'.mp4',m[0]+'.pdf']).map(u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}))).then(()=>toast('Panduan tersimpan, bisa dibuka tanpa internet'),()=>toast('Gagal menyimpan. Periksa koneksi internet.'));break}
   case 'saveprof':D.user.name=$('s_n').value.trim().slice(0,60)||'Pengguna';D.user.named=true;D.user.dept=$('s_d').value.trim().slice(0,60);save();drawUser();toast('Profil disimpan');break;
   case 'backup':dl('GuestHub_backup_'+today()+'.json',JSON.stringify(D),'application/json');break;
   case 'restore':{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const j=JSON.parse(await i.files[0].text());if(!j.agendas||!j.visitors)throw 0;confirmBox('Ganti seluruh data dengan file cadangan ini?',()=>{D=j;sanitize();save();drawUser();toast('Data dipulihkan');go('pengaturan')},'Pulihkan')}catch(x){toast('File cadangan tidak valid')}};i.click();break}
   case 'rmdemo':confirmBox('Hapus semua data ilustrasi? Data yang Anda buat sendiri tetap aman.',()=>{D.agendas=D.agendas.filter(x=>!x.demo);D.visitors=D.visitors.filter(v=>!v.demo&&agById(v.agendaId));save();toast('Data ilustrasi dihapus');go('pengaturan')},'Hapus');break;
   case 'wipe':confirmBox('Hapus SEMUA jadwal dan tamu? Tindakan ini tidak bisa dibatalkan.',()=>{D.agendas=[];D.visitors=[];save();toast('Semua data dihapus');go('pengaturan')},'Hapus semua');break;
  }
});
const initials=n=>String(n||'').split(/\s+/).filter(Boolean).slice(0,2).map(w=>Array.from(w)[0].toUpperCase()).join('')||'?';
function drawUser(){const n=D.user.name||'';$('uname').textContent=n;$('uav').textContent=initials(n);if(typeof cur!=='undefined'&&cur==='dashboard'&&$('view').querySelector('.hello'))vDash()}
function nameDialog(first,after){
  const nm=D.user.name&&D.user.name!=='Pengguna'?D.user.name:'';
  modal('<h2>'+(first?'Selamat datang di GuestHub 👋':'Ganti nama')+'</h2><p class="sub">'+(first?'Siapa nama Anda? Nama ini tampil di sapaan Dashboard, dan inisialnya menjadi ikon profil di pojok kanan atas.':'Nama dan inisial profil akan ikut berubah.')+'</p>'+
  '<div style="display:flex;align-items:center;gap:14px;margin:10px 0 4px"><div class="av" id="nd_av" style="width:54px;height:54px;font-size:18px">'+esc(initials(nm))+'</div><div style="flex:1"><label class="fld">Nama<input class="in" id="nd_n" maxlength="60" placeholder="Contoh: Budi Santoso" value="'+esc(nm)+'"></label></div></div>'+
  '<label class="fld">Bagian<input class="in" id="nd_d" maxlength="60" placeholder="Contoh: PGA &amp; SHE Dept" value="'+esc(D.user.dept||'')+'"></label>'+
  '<div class="mact">'+(first?'':'<button class="btn g" data-x>Batal</button>')+'<button class="btn" data-ok>Simpan</button></div>',m=>{
    const i=m.querySelector('#nd_n');i.focus();i.oninput=()=>{m.querySelector('#nd_av').textContent=initials(i.value)};
    const x=m.querySelector('[data-x]');if(x)x.onclick=closeModal;
    const ok=()=>{const v=i.value.trim();if(!v){i.focus();toast('Isi nama dulu');return}D.user.name=v.slice(0,60);D.user.dept=m.querySelector('#nd_d').value.trim().slice(0,60);D.user.named=true;save();closeModal();drawUser();toast('Halo, '+D.user.name.split(' ')[0]+'!');after&&after()};
    m.querySelector('[data-ok]').onclick=ok;m.querySelectorAll('input').forEach(e=>e.onkeydown=ev=>{if(ev.key==='Enter')ok()});
  })
}
const uchip=document.querySelector('.user');if(uchip){uchip.style.cursor='pointer';uchip.tabIndex=0;uchip.setAttribute('role','button');uchip.title='Klik untuk ganti nama';uchip.onclick=()=>nameDialog(false);uchip.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();nameDialog(false)}}}
/* ---------- PWA ---------- */
let dp=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;try{if(sessionStorage.getItem('ghub_ix'))return}catch(x){}$('ibar').classList.add('on')});
$('ibtn').onclick=async()=>{if(dp){dp.prompt();await dp.userChoice;dp=null}$('ibar').classList.remove('on')};
$('ix').onclick=()=>{$('ibar').classList.remove('on');try{sessionStorage.setItem('ghub_ix','1')}catch(e){}};
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
/* ---------- init ---------- */
load();drawUser();applyTheme();envCheck();
$('q').placeholder='Cari tamu atau perusahaan…';
$('q').addEventListener('keydown',e=>{if(e.key==='Enter'){jq=e.target.value;jf='semua';go('jadwal');e.target.blur()}});
const hv=(location.hash||'').slice(1);go(TITLE[hv]?hv:'dashboard');
setTimeout(()=>runIntegrity(false),600);setInterval(()=>runIntegrity(false),30*60*1000);
if(!D.user.named)setTimeout(()=>nameDialog(true,()=>{if(!tourSeen())setTimeout(()=>{if(!T.on)tStart()},500)}),500);
else if(!tourSeen())setTimeout(()=>{if(!T.on&&!document.querySelector('#mdl.on'))tStart()},1200);
setInterval(()=>{if(cur==='dashboard')vDash();bellUpdate()},60000);
})();
