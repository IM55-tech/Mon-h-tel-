const KEY='mon_hotel_data_v2',$=id=>document.getElementById(id);
const IC={
house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
key:'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
ckc:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
uck:'<path d="m16 11 2 2 4-4"/><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',
clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
spark:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
plusc:'<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
timer:'<path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
hist:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
back:'<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/>',
pen:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>'};
const ic=(n,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const icons=root=>root.querySelectorAll('[data-i]').forEach(e=>{e.outerHTML=ic(e.dataset.i,+e.dataset.s||20)});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TYPES={'Chambre Standard':'CH','Chambre VIP':'CH','Appartement':'APT','Studio':'STU','Suite':'SUITE','Bungalow':'BUNG'};
const CATS=['Maintenance / Plomberie','Climatisation / Élec','Équipement Manquant','Ménage urgent','Autre'];
const URG={Basse:{e:'🔵',c:'bs'},Moyenne:{e:'🟠',c:'md'},Haute:{e:'🔴',c:'hg'}};

/* ---------- données ---------- */
let mem=null;
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||mem}catch(e){return mem}};
const persist=()=>{mem=state;try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}};
function seed(){const n=Date.now(),H=36e5,M=6e4,S=(g,t,e)=>({guest:g,phone:'',total:t,end:e});
 return{cur:'FCFA',set:{pin:false,hash:'',total:8},
 rooms:[
 {id:'CH-101',name:'Chambre Confort Jardin',type:'Chambre Standard',night:25000,hour:5000,st:'free'},
 {id:'SUITE-A',name:'Suite Royale Panoramique',type:'Suite',night:75000,hour:15000,st:'occ',stay:S('Alexandre Kouam',30000,n+65*M)},
 {id:'APT-01',name:'Appartement Résidence Azur',type:'Appartement',night:80000,hour:16000,st:'occ',stay:S('Famille Ndongo',165000,n+47*H+48*M)},
 {id:'CH-102',name:'Chambre Prestige Balcon',type:'Chambre Standard',night:30000,hour:6000,st:'occ',stay:S('Sarah Etoa',30000,n+83*M)},
 {id:'STU-04',name:'Studio Cosy Business',type:'Studio',night:35000,hour:7000,st:'free'},
 {id:'APT-02',name:'Appartement Duplex VIP',type:'Appartement',night:60000,hour:12000,st:'clean'},
 {id:'BUNG-01',name:'Bungalow Piscine Privée',type:'Bungalow',night:65000,hour:13000,st:'occ',stay:S('Marc-Antoine Bella',65000,n+18*H+48*M)},
 {id:'SUITE-B',name:'Suite Ambassadeur',type:'Suite',night:70000,hour:14000,st:'free'}],
 incidents:[
 {id:'i1',room:'CH-102',cat:'Équipement Manquant',urg:'Basse',desc:'Prévoir un jeu de serviettes supplémentaire dès le départ de la cliente.',ts:n-60*M,done:false},
 {id:'i2',room:'APT-02',cat:'Climatisation / Élec',urg:'Haute',desc:'Le split du salon affiche une erreur E4 et ne refroidit plus.',ts:n-190*M,done:false}],
 history:[
 {ts:n-5*H,a:'Check-in',room:'APT-01 — Appartement Résidence Azur',guest:'Famille Ndongo',dur:'3 nuit(s)',amt:165000},
 {ts:n-4*H,a:'Check-in',room:'BUNG-01 — Bungalow Piscine Privée',guest:'Marc-Antoine Bella',dur:'1 nuit(s)',amt:65000},
 {ts:n-3*H,a:'Check-in',room:'SUITE-A — Suite Royale Panoramique',guest:'Alexandre Kouam',dur:'6 heure(s)',amt:30000}]}}
let state=load()||seed();
state.set=state.set||{pin:false,hash:'',total:state.rooms.length};

/* ---------- outils ---------- */
const rm=id=>state.rooms.find(r=>r.id===id),act=()=>state.incidents.filter(i=>!i.done);
const stat=r=>r.st==='occ'?(r.stay.end-Date.now()<=72e5?'soon':'occ'):r.st;
const money=v=>Number(v||0).toLocaleString('fr-FR')+' '+state.cur;
const dfmt=t=>{const d=new Date(t);return d.toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' à '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})};
function rem(ms){if(ms<=0){const m=Math.floor(-ms/6e4);return'Dépassé de '+Math.floor(m/60)+'h '+m%60+'m'}
 const s=Math.floor(ms/1e3),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),c=s%60,p=x=>String(x).padStart(2,'0');
 return(d?d+'j ':'')+h+'h '+p(m)+'m'+(d?'':' '+p(c)+'s')}
const op=id=>$(id).classList.add('open'),cl=id=>$(id).classList.remove('open');
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}
let cf;function ask(t,p,ok,fn){$('cT').textContent=t;$('cP').textContent=p;$('cOk').textContent=ok;cf=fn;op('mC')}
$('cOk').onclick=()=>{cl('mC');cf&&cf()};
document.addEventListener('click',e=>{const c=e.target.closest('[data-x]');if(c)cl(c.dataset.x)});
const locDT=t=>new Date(t-new Date(t).getTimezoneOffset()*6e4).toISOString().slice(0,16);
const done=m=>{persist();renderAll();if(m)toast(m)};

/* ---------- rendu ---------- */
let filt='all',tab='places',sig='';
function renderKpi(){const c={free:0,occ:0,soon:0,clean:0};state.rooms.forEach(r=>c[stat(r)]++);
 const rev=state.history.reduce((s,h)=>s+(h.a==='Check-out'?0:h.amt),0);
 const k=(cls,l,i,n,s)=>`<div class="k ${cls}"><div class="t"><span>${l}</span><i class="ic">${ic(i,22)}</i></div><div><b>${n}</b><small>${s}</small></div></div>`;
 $('kp').innerHTML=k('free','Libres','ckc',c.free,'prêtes')+k('occ','Occupées','uck',c.occ,'en cours')+k('soon','Finit bientôt','clock',c.soon,'départ proche')+k('clean','Ménage / Maint.','spark',c.clean,'indisponibles')
 +`<div class="rev"><div><div class="l">Revenus séjours</div><b>${money(rev)}</b></div><div class="ic">${ic('wallet',24)}</div></div>`}
function card(r){const s=stat(r),n=act().filter(i=>i.room===r.id).length,id=esc(r.id),L={free:'Libre',occ:'Occupé',soon:'Finit bientôt',clean:'Ménage / Maint.'}[s];
 const tar=`<div>Tarif Nuit : <b>${money(r.night)}</b><br>Tarif Heure : <b>${money(r.hour)}</b></div>`;
 const w=`<button class="ico" data-a="warn" data-id="${id}" title="Signaler un problème">${ic('alert')}</button>`;
 let b,a;
 if(s==='free'){b=`<div class="tb">${tar}<span class="pr">Prête</span></div>`;a=`<button class="main navy" data-a="rent" data-id="${id}">${ic('key')}Louer cette place</button><button class="ico" data-a="clean" data-id="${id}" title="Passer en ménage / maintenance">${ic('spark')}</button>${w}`}
 else if(s==='clean'){b=`<div class="tb vi">${tar}<span class="pr vi">Indisponible</span></div>`;a=`<button class="main ok" data-a="ready" data-id="${id}">${ic('check')}Marquer Prête / Libre</button>${w}`}
 else{const t=r.stay;b=`<div class="sb ${s}"><div class="sr"><span class="gu">${ic('user')}${esc(t.guest)}</span><span class="mu" style="font-weight:600">${money(t.total)}</span></div><div class="mu" style="margin-top:4px">Fin : <b style="color:var(--navy)">${dfmt(t.end)}</b></div><div class="ts ${s}"><span>${ic('timer',16)}TEMPS RESTANT</span><b class="cd" data-end="${t.end}">${rem(t.end-Date.now())}</b></div></div>`;
  a=`<button class="pro" data-a="ext" data-id="${id}">${ic('clock',18)}Prolonger</button><button class="lib" data-a="rel" data-id="${id}">${ic('out',18)}Libérer</button>${w}`}
 const strip=n?`<div class="is"><span>${ic('alert',18)}${n} signalement(s) actif(s)</span><a data-a="voir">Voir</a></div>`:'';
 return`<div class="rc ${s}"><div class="rb"><div class="rt"><div><span class="id">${id}</span> <span class="mu">${esc(r.type)}</span></div><span class="pl ${s}">${L}</span></div><h3 class="nm">${esc(r.name)}</h3>${b}${strip}<div class="ac">${a}</div></div></div>`}
function renderGrid(){const q=$('fSearch').value.toLowerCase(),ty=$('fType').value;
 const l=state.rooms.filter(r=>(filt==='all'||stat(r)===filt)&&(ty==='all'||r.type===ty)&&(!q||(r.id+' '+r.name+' '+r.type+' '+(r.stay?r.stay.guest:'')).toLowerCase().includes(q)));
 $('grid').innerHTML=l.length?l.map(card).join(''):'<p class="empty" style="grid-column:1/-1">Aucune place ne correspond.</p>'}
function renderInc(){const l=state.incidents;
 $('incList').innerHTML=l.length?l.map(i=>{const r=rm(i.room),u=URG[i.urg];
 return`<div class="inc${i.done?' dn':''}"><div class="ir"><span class="id">${esc(i.room)}${r?' — '+esc(r.name):''}</span><span class="mu">${esc(i.cat)}</span></div><span class="up ${u.c}">${u.e} Urgence ${i.urg}</span><p class="ds">${esc(i.desc)}</p><div class="mu sm">Signalé le ${dfmt(i.ts)}</div><div class="ib">${i.done?'<span class="dn-t">✔ Résolu</span>':`<button class="rs2" data-a="res" data-id="${i.id}">${ic('ckc',18)}Marquer comme résolu</button>`}<button class="dl" data-a="del" data-id="${i.id}">Supprimer</button></div></div>`}).join(''):'<p class="empty">Aucun signalement enregistré.</p>'}
function renderHist(){$('histList').innerHTML=state.history.length?state.history.map(h=>`<div class="hi"><div><span class="pl ${{'Check-in':'occ','Prolongation':'soon','Check-out':'free'}[h.a]}">${h.a}</span><div><b>${esc(h.room)}</b></div><div class="mu sm">${esc(h.guest)} · ${esc(h.dur)} · ${dfmt(h.ts)}</div></div>${h.a==='Check-out'?'':`<b class="am">${money(h.amt)}</b>`}</div>`).join(''):'<p class="empty">Aucun mouvement enregistré.</p>'}
function renderSet(){const S=state.set,n=state.rooms.length;
 $('pinTg').checked=S.pin;$('pinAct').hidden=!S.pin;if(document.activeElement!==$('tot'))$('tot').value=S.total||'';
 $('cnt').textContent=S.total?n+' / '+S.total+' logement(s) défini(s)':n+' logement(s) défini(s)';$('bar').style.width=S.total?Math.min(100,n/S.total*100)+'%':'0%';
 $('rest').textContent=!S.total?'— indiquez le nombre total ci-dessus.':n<S.total?'— il en reste '+(S.total-n)+' à définir.':'— tous les logements sont définis.';
 $('setList').innerHTML=state.rooms.map(r=>`<div class="li"><span class="id">${esc(r.id)}</span><div class="lt"><b>${esc(r.name)}</b><span class="mu sm">${esc(r.type)} · ${money(r.night)}/nuit · ${money(r.hour)}/h</span></div><button class="s ico" data-a="edit" data-id="${esc(r.id)}" title="Modifier">${ic('pen',18)}</button><button class="s ico" data-a="rm" data-id="${esc(r.id)}" title="Supprimer">${ic('trash',18)}</button></div>`).join('')}
function renderAll(){renderKpi();renderGrid();renderInc();renderHist();renderSet();$('nPl').textContent=state.rooms.length;
 const n=act().length;$('nInc').textContent=n;$('nInc').hidden=!n;sig=state.rooms.map(stat).join()}
function go(t){tab=t;document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.t===t));['places','inc','hist','set'].forEach(x=>$('t-'+x).hidden=x!==t);$('kp').hidden=t==='set';scrollTo(0,0)}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>go(b.dataset.t));
$('chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;filt=b.dataset.f;document.querySelectorAll('#chips button').forEach(x=>x.classList.toggle('on',x===b));renderGrid()};
$('fSearch').oninput=renderGrid;$('fType').onchange=renderGrid;
$('fType').innerHTML='<option value="all">Tous les types</option>'+Object.keys(TYPES).map(t=>`<option>${t}</option>`).join('');
$('gType').innerHTML=Object.keys(TYPES).map(t=>`<option>${t}</option>`).join('');
$('iCat').innerHTML=CATS.map(c=>`<option>${c}</option>`).join('');
$('cur').value=state.cur;$('cur').onchange=e=>{state.cur=e.target.value;done()};

/* ---------- actions sur les places ---------- */
$('grid').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.dataset.id,r=rm(id);
 switch(b.dataset.a){
 case'rent':openRent(id);break;case'ext':openExt(id);break;case'warn':openInc(id);break;case'voir':go('inc');break;
 case'clean':r.st='clean';done(id+' passée en ménage / maintenance.');break;
 case'ready':r.st='free';done(id+' est prête et libre.');break;
 case'rel':ask('Libérer '+id+' ?','Le séjour de '+r.stay.guest+' sera clôturé et la place redeviendra libre.','Libérer',()=>{
  state.history.unshift({ts:Date.now(),a:'Check-out',room:r.id+' — '+r.name,guest:r.stay.guest,dur:'—',amt:r.stay.total});r.stay=null;r.st='free';done(id+' libérée.')});break}};

/* location */
function calcRent(){const r=rm($('rRoom').value);if(!r)return null;const a=new Date($('rArr').value||Date.now()).getTime(),d=Math.max(1,parseInt($('rDur').value)||1),u=$('rUnit').value;let end,tot;
 if(u==='n'){const e=new Date(a);e.setDate(e.getDate()+d);e.setHours(12,0,0,0);end=e.getTime();tot=r.night*d}else{end=a+d*36e5;tot=r.hour*d}
 $('rEnd').textContent=dfmt(end);$('rTot').textContent=money(tot);return{r,a,end,tot,d,u}}
function openRent(id){const f=state.rooms.filter(r=>r.st==='free');if(!f.length)return toast('Aucune place libre pour le moment.');
 $('rRoom').innerHTML=f.map(r=>`<option value="${esc(r.id)}">${esc(r.id)} — ${esc(r.name)} (${money(r.night)}/nuit)</option>`).join('');if(id&&rm(id)&&rm(id).st==='free')$('rRoom').value=id;
 $('rName').value='';$('rTel').value='';$('rArr').value=locDT(Date.now());$('rDur').value=1;$('rUnit').value='n';calcRent();op('mR')}
['rRoom','rArr','rDur','rUnit'].forEach(x=>{$(x).oninput=calcRent;$(x).onchange=calcRent});
$('hLouer').onclick=()=>openRent();
$('rOk').onclick=()=>{const g=$('rName').value.trim(),t=$('rTel').value.trim();if(!g||!t)return toast('Renseignez le nom et le téléphone / CNI du client.');
 const c=calcRent();c.r.st='occ';c.r.stay={guest:g,phone:t,total:c.tot,end:c.end,start:c.a};
 state.history.unshift({ts:Date.now(),a:'Check-in',room:c.r.id+' — '+c.r.name,guest:g,dur:c.d+(c.u==='n'?' nuit(s)':' heure(s)'),amt:c.tot});cl('mR');done('Location enregistrée : '+c.r.id)};

/* prolongation */
let exId='';
function calcExt(){const r=rm(exId),a=Math.max(1,parseInt($('eAmt').value)||1),n=$('eUnit').value==='n',add=a*(n?864e5:36e5),sup=a*(n?r.night:r.hour);
 $('eEnd').textContent=dfmt(r.stay.end+add);$('eSup').textContent=money(sup);return{r,a,n,add,sup}}
function openExt(id){exId=id;$('eAmt').value=1;$('eUnit').value='h';calcExt();op('mE')}
$('eAmt').oninput=$('eUnit').onchange=calcExt;
$('eOk').onclick=()=>{const c=calcExt();c.r.stay.end+=c.add;c.r.stay.total+=c.sup;
 state.history.unshift({ts:Date.now(),a:'Prolongation',room:c.r.id+' — '+c.r.name,guest:c.r.stay.guest,dur:'+'+c.a+(c.n?' nuit(s)':' heure(s)'),amt:c.sup});cl('mE');done('Séjour prolongé.')};

/* signalements */
function openInc(id){$('iRoom').innerHTML=state.rooms.map(r=>`<option value="${esc(r.id)}">${esc(r.id)} — ${esc(r.name)}</option>`).join('');if(id)$('iRoom').value=id;
 $('iCat').selectedIndex=0;$('iUrg').value='Moyenne';$('iDesc').value='';$('iChk').checked=false;op('mI')}
$('bInc').onclick=()=>openInc();
$('iOk').onclick=()=>{const d=$('iDesc').value.trim();if(!d)return toast('Décrivez le problème.');const r=rm($('iRoom').value);
 state.incidents.unshift({id:'i'+Date.now(),room:r.id,cat:$('iCat').value,urg:$('iUrg').value,desc:d,ts:Date.now(),done:false});
 if($('iChk').checked&&r.st==='free')r.st='clean';cl('mI');done('Signalement enregistré.')};
$('incList').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const x=state.incidents.find(i=>i.id===b.dataset.id);
 if(b.dataset.a==='res'){x.done=true;done('Signalement résolu.')}
 else ask('Supprimer ce signalement ?','Cette action est définitive.','Supprimer',()=>{state.incidents=state.incidents.filter(i=>i!==x);done('Signalement supprimé.')})};
$('bClr').onclick=()=>ask('Vider l’historique ?','Les revenus affichés seront remis à zéro.','Vider',()=>{state.history=[];done('Historique vidé.')});

/* ---------- paramètres : logements ---------- */
let idMan=false,editId='';
function autoId(t,skip){const p=TYPES[t],re=new RegExp('^'+p+'-(\\d+)$');let mx=0,len=2;
 state.rooms.forEach(r=>{const m=r.id.match(re);if(m&&r.id!==skip&&+m[1]>mx){mx=+m[1];len=m[1].length}});
 let id=mx?p+'-'+String(mx+1).padStart(len,'0'):(p==='CH'?'CH-101':p+'-01'),k=1;
 while(state.rooms.some(r=>r.id===id&&r.id!==skip)){const m=id.match(/^(.*-)(\d+)$/);id=m?m[1]+String(+m[2]+1).padStart(m[2].length,'0'):id+(k++)}
 return id}
function openRoom(id){const r=id&&rm(id);
 if(!r&&state.set.total>0&&state.rooms.length>=state.set.total)return toast('Nombre total atteint ('+state.set.total+'). Augmentez-le d’abord.');
 editId=id||'';$('gT').textContent=r?'Modifier le logement':'Définir un logement';
 $('gType').value=r?r.type:'Chambre Standard';$('gName').value=r?r.name:'';$('gNight').value=r?r.night:25000;$('gHour').value=r?r.hour:5000;
 idMan=!!r;$('gId').value=r?r.id:autoId($('gType').value);op('mG')}
$('gType').onchange=()=>{if(!idMan)$('gId').value=autoId($('gType').value,editId)};
$('gId').oninput=()=>idMan=true;
$('gAuto').onclick=()=>{idMan=false;$('gId').value=autoId($('gType').value,editId)};
$('bNew').onclick=()=>openRoom();
$('gOk').onclick=()=>{const id=$('gId').value.trim().toUpperCase().replace(/\s+/g,'-'),name=$('gName').value.trim(),type=$('gType').value,night=+$('gNight').value||0,hour=+$('gHour').value||0;
 if(!name||!id)return toast('Renseignez le nom et l’identifiant.');
 if(state.rooms.some(r=>r.id===id&&r.id!==editId))return toast('Cet identifiant existe déjà.');
 if(editId){const r=rm(editId);state.incidents.forEach(i=>{if(i.room===editId)i.room=id});Object.assign(r,{id,name,type,night,hour})}
 else state.rooms.push({id,name,type,night,hour,st:'free'});
 cl('mG');done('Logement '+id+' enregistré.')};
$('setList').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.dataset.id,r=rm(id);
 if(b.dataset.a==='edit')openRoom(id);
 else if(r.st==='occ')toast('Libérez d’abord '+id+' avant de la supprimer.');
 else ask('Supprimer '+id+' ?','Le logement et ses signalements seront supprimés.','Supprimer',()=>{state.rooms=state.rooms.filter(x=>x!==r);state.incidents=state.incidents.filter(i=>i.room!==id);done(id+' supprimé.')})};
$('bTot').onclick=()=>{const v=parseInt($('tot').value);if(!v||v<1)return toast('Indiquez un nombre valide.');
 if(v<state.rooms.length)return toast(state.rooms.length+' logements sont déjà définis : supprimez-en avant de réduire.');
 state.set.total=v;done('Nombre total enregistré : '+v)};

/* ---------- paramètres : code PIN ---------- */
const h53=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0,c;i<s.length;i++){c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
 a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const hp=v=>h53(v+'mh-pin');
let pm='';
function openPin(m){pm=m;['pO','pN','pN2'].forEach(x=>$(x).value='');$('fO').hidden=m==='on';$('fN').hidden=m==='off';
 $('pT').textContent={on:'Définir un code PIN',chg:'Modifier le code PIN',off:'Désactiver le code PIN'}[m];$('pOk').textContent={on:'Activer',chg:'Enregistrer',off:'Désactiver'}[m];op('mP')}
$('pinTg').onclick=e=>{e.preventDefault();openPin(state.set.pin?'off':'on')};
$('bChg').onclick=()=>openPin('chg');
$('pOk').onclick=()=>{const S=state.set;
 if(pm!=='on'&&hp($('pO').value)!==S.hash)return toast('Code actuel incorrect.');
 if(pm==='off'){S.pin=false;S.hash=''}
 else{const a=$('pN').value;if(!/^\d{4}$/.test(a))return toast('Le code doit comporter 4 chiffres.');if(a!==$('pN2').value)return toast('Les deux codes ne correspondent pas.');S.hash=hp(a);S.pin=true}
 cl('mP');setTimeout(()=>{$('pinTg').checked=S.pin},0);done(pm==='off'?'Code PIN désactivé.':'Code PIN enregistré.')};

/* verrou */
let buf='';
const dots=()=>document.querySelectorAll('#dots i').forEach((d,i)=>d.classList.toggle('f',i<buf.length));
function lock(){if(!state.set.pin)return;buf='';dots();$('lock').classList.add('on')}
function key(d){if(!$('lock').classList.contains('on'))return;if(d==='<')buf=buf.slice(0,-1);else if(buf.length<4)buf+=d;dots();
 if(buf.length===4){if(hp(buf)===state.set.hash){$('lock').classList.remove('on');buf='';dots()}
 else{$('dots').classList.add('sk');setTimeout(()=>{$('dots').classList.remove('sk');buf='';dots()},400)}}}
$('kpad').innerHTML=['1','2','3','4','5','6','7','8','9','','0','<'].map(k=>k===''?'<span></span>':`<button data-k="${k}">${k==='<'?ic('back',26):k}</button>`).join('');
$('kpad').onclick=e=>{const b=e.target.closest('[data-k]');if(b)key(b.dataset.k)};
document.addEventListener('keydown',e=>{if(/^\d$/.test(e.key))key(e.key);else if(e.key==='Backspace')key('<')});
$('bLock').onclick=lock;


/* ---------- installation (PWA) ---------- */
let dip=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;$('bInst').hidden=false});
$('bInst').onclick=async()=>{if(!dip)return;dip.prompt();await dip.userChoice;dip=null;$('bInst').hidden=true};
addEventListener('appinstalled',()=>{$('bInst').hidden=true;toast('Application installée.')});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));


/* vérification de l'installation */
async function diag(){const o=[],ok=(l,v)=>o.push((v?'✔ ':'✘ ')+esc(l));
 if(!document.querySelector('link[rel=manifest]')){$('diag').textContent='Aperçu : l’installation ne fonctionne qu’avec le dossier complet hébergé en HTTPS.';return}
 ok('HTTPS',location.protocol==='https:'||location.hostname==='localhost');
 let m=null;try{const r=await fetch('manifest.json',{cache:'no-store'});m=r.ok?await r.json():null}catch(e){}
 ok('manifest.json',!!m);
 if(m)for(const i of m.icons||[]){let g=false;try{g=(await fetch(i.src,{cache:'no-store'})).ok}catch(e){}ok(i.src,g)}
 let sw=false;try{const r=await fetch('sw.js',{cache:'no-store'});sw=r.ok&&!!(await navigator.serviceWorker.getRegistration())}catch(e){}
 ok('sw.js (hors-ligne)',sw);$('diag').innerHTML=o.join('<br>')}
$('bDiag').onclick=diag;

/* réinitialisation */
$('bReset').onclick=()=>ask('Réinitialiser toutes les données ?','Logements, locations, signalements, historique, devise et code PIN seront définitivement effacés. Cette action est irréversible.','Tout effacer',()=>{
 state={cur:'FCFA',set:{pin:false,hash:'',total:0},rooms:[],incidents:[],history:[]};$('cur').value='FCFA';filt='all';go('places');done('Toutes les données ont été réinitialisées.')});

/* ---------- démarrage ---------- */
icons(document);renderAll();go('places');lock();
setInterval(()=>{document.querySelectorAll('.cd').forEach(e=>e.textContent=rem(e.dataset.end-Date.now()));if(state.rooms.map(stat).join()!==sig)renderAll()},1000);
