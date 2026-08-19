/* ================= UTILITIES ================= */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2=n=>Math.round((+n+Number.EPSILON)*100)/100;
const peso=n=>'₱'+(+n||0).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
const pes0=n=>'₱'+Math.round(+n||0).toLocaleString('en-PH');
const num=n=>(+n||0).toLocaleString('en-PH');
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const todayISO=()=>iso(new Date());
const parseD=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fmtD=s=>{if(!s)return'—';const d=parseD(s);return MS[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear()};
const fmtDL=s=>{const d=parseD(s);return DW[d.getDay()]+', '+MN[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear()};
const uid=p=>(p||'id')+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const initials=n=>n.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
const clampN=(n,a,b)=>Math.min(b,Math.max(a,n));
const daysBetween=(a,b)=>Math.round((parseD(b)-parseD(a))/864e5)+1;
const timeAgo=t=>{const s=(Date.now()-t)/1e3;if(s<60)return'just now';if(s<3600)return Math.floor(s/60)+'m ago';if(s<86400)return Math.floor(s/3600)+'h ago';return Math.floor(s/86400)+'d ago'};
const hhmm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
/* Minutes as a duration. Accumulated tardiness over a period routinely passes 24 hours,
   so anything that long rolls into days rather than printing an impossible clock time. */
const durm=m=>{m=Math.max(0,Math.round(m||0));if(m<=60)return m+'m';
  const d=Math.floor(m/1440),h=Math.floor((m%1440)/60);
  return (d?d+'d ':'')+h+':'+pad(m%60)+'h'};
const toMin=t=>{if(!t)return null;const[h,m]=t.split(':').map(Number);return h*60+m};
/* Tardiness and undertime are computed against the employee's own shift — see the
   schedule helpers next to the SHIFTS catalog further down. */
const t12=t=>{if(!t)return'—';let[h,m]=t.split(':').map(Number);const ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+pad(m)+' '+ap};
const debounce=(f,w)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>f(...a),w)}};
const ageOf=b=>{const d=parseD(b),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a};
const csvCell=v=>{v=String(v??'');return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
function download(name,content,mime){const b=new Blob([content],{type:mime||'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}
function hash32(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

/* ================= ICONS ================= */
const P={
grid:'M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z',
users:'M8.5 11a3.4 3.4 0 1 0 0-6.8A3.4 3.4 0 0 0 8.5 11zM2.5 20c.4-3.4 2.8-5.4 6-5.4s5.6 2 6 5.4M15.7 4.6a3.4 3.4 0 0 1 0 6M17.3 14.9c2.4.5 3.9 2.3 4.2 5.1',
clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5.2l3.4 2',
cash:'M2.5 7.5h19v11h-19zM2.5 7.5l2-3h15l2 3M12 15.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2zM5.8 10.6v.01M18.2 15.4v.01',
hist:'M4 12a8 8 0 1 1 2.3 5.6M4 12H2.2M4 12l-1.8-1.8M12 7.5V12l3 1.8',
cal:'M4 5.5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 17.5h2',
chart:'M4 20V4M4 20h16M8 16v-5M12.5 16V7.5M17 16v-3',
mega:'M4 9.5v5l3 .5 7 4V5l-7 4-3 .5zM17.5 9a4 4 0 0 1 0 6M7 15.5V19a1.7 1.7 0 0 0 3.4 0v-3',
shield:'M12 3l7.5 2.8v5.4c0 5-3.2 8.3-7.5 9.8-4.3-1.5-7.5-4.8-7.5-9.8V5.8zM9 12l2.2 2.2L15.2 10',
gear:'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM19.5 12a7.5 7.5 0 0 0-.14-1.4l2-1.55-1.9-3.3-2.36.95a7.6 7.6 0 0 0-2.4-1.4L14.3 2.9h-4.6l-.4 2.4a7.6 7.6 0 0 0-2.4 1.4l-2.36-.95-1.9 3.3 2 1.55A7.5 7.5 0 0 0 4.5 12c0 .48.05.94.14 1.4l-2 1.55 1.9 3.3 2.36-.95a7.6 7.6 0 0 0 2.4 1.4l.4 2.4h4.6l.4-2.4a7.6 7.6 0 0 0 2.4-1.4l2.36.95 1.9-3.3-2-1.55c.09-.46.14-.92.14-1.4z',
out:'M9 4H5v16h4M14 8l4 4-4 4M8.5 12H18',
sun:'M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
moon:'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z',
bell:'M6 16.5V11a6 6 0 1 1 12 0v5.5l1.8 2H4.2zM10 20.5a2.2 2.2 0 0 0 4 0',
search:'M10.8 17.6a6.8 6.8 0 1 0 0-13.6 6.8 6.8 0 0 0 0 13.6zM15.8 15.8 21 21',
plus:'M12 5v14M5 12h14',
edit:'M4 20h4.5L20 8.5 15.5 4 4 15.5zM13 6.5 17.5 11',
trash:'M4.5 6.5h15M9.5 6V4h5v2M6.5 6.5l1 13.5h9l1-13.5M10 10.5v6M14 10.5v6',
box:'M3.5 7.5h17v3h-17zM5 10.5V20h14v-9.5M10 14h4',
dl:'M12 3.5v11M7.5 10.5l4.5 4 4.5-4M4 20h16',
up:'M12 14.5v-11M7.5 7.5 12 3.5l4.5 4M4 20h16',
print:'M6.5 8.5V3.5h11v5M6.5 17H4V9h16v8h-2.5M6.5 13.5h11v7h-11z',
mail:'M3 5.5h18v13H3zM3.5 6.5 12 13l8.5-6.5',
qr:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5M14 20h1.5M20 14v1.5',
check:'M4.5 12.5 10 18 19.5 6.5',
x:'M6 6l12 12M18 6 6 18',
chevD:'M6 9.5l6 6 6-6',chevL:'M14.5 6 8.5 12l6 6',chevR:'M9.5 6l6 6-6 6',
eye:'M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12zM12 14.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z',
spark:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z',
wave:'M2.5 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0M2.5 17.5c2-3 4-3 6 0s4 3 6 0 4-3 6 0',
wallet:'M3.5 7a2 2 0 0 1 2-2h13v3M3.5 7v11a2 2 0 0 0 2 2h15V8h-17zM16 13.5h2.5',
id:'M3.5 5.5h17v13h-17zM7 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM4.5 16c.4-1.6 1.4-2.4 2.5-2.4s2.1.8 2.5 2.4M14 9.5h4M14 12.5h4M14 15.5h2.5',
doc:'M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12h6M9 15.5h6M9 8.5h2',
filt:'M4 5h16l-6 7.5V19l-4 1.5V12.5z',
lock:'M6.5 10.5h11V20h-11zM8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14v2.5',
send:'M20.5 3.5 3.5 10.5l6.5 2.5 2.5 6.5zM20.5 3.5 10 13',
alert:'M12 3 2.5 20h19zM12 9.5v4.5M12 17.5v.01',
info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 10.5V17M12 7v.01',
user:'M12 11.5a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4zM4.5 20.5c.5-4 3.4-6.2 7.5-6.2s7 2.2 7.5 6.2',
heart:'M12 20.5S3.5 15 3.5 9.2A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2.2C20.5 15 12 20.5 12 20.5z',
timer:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4.5l2.8 1.6M9.5 2.5h5',
plane:'M2.5 12l19-8-4.5 17-5.5-5.5zM11.5 15.5 21.5 4',
pin:'M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21zM12 12.7a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z',
cloud:'M6.5 18.5a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.7-1.2A4.3 4.3 0 0 1 17 18.5z',
trend:'M3.5 17.5 9 12l3.5 3.5 7.5-8M15 7.5h5v5',
copy:'M8.5 8.5h11v11h-11zM5 15.5h-1v-11h11v1',
menu:'M4 6.5h16M4 12h16M4 17.5h16',
refresh:'M4.5 12a7.5 7.5 0 0 1 13-5.1L20 9.5M20 4.5v5h-5M19.5 12a7.5 7.5 0 0 1-13 5.1L4 14.5M4 19.5v-5h5',
swap:'M3.5 8.5h13M13 5l3.5 3.5L13 12M20.5 15.5h-13M11 12l-3.5 3.5L11 19'
};
const I=(n,s)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'+(s?' style="'+s+'"':'')+'><path d="'+(P[n]||P.info)+'"/></svg>';
/* ================= STORAGE (window.storage → in-memory fallback) ================= */
const Store={
  mem:{}, live:false,
  async get(k){try{if(window.storage){const r=await window.storage.get(k);this.live=true;return r?r.value:null}}catch(e){}return this.mem[k]??null},
  async set(k,v){try{if(window.storage){await window.storage.set(k,v);this.live=true;return true}}catch(e){}this.mem[k]=v;return false}
};
let DB=null, SESSION=null;
const saveDB=debounce(()=>{DB.meta.updatedAt=Date.now();Store.set('payrollx-db',JSON.stringify(DB))},450);

/* ================= PH STATUTORY ENGINE (2025–2026 schedules, simplified) ================= */
const DEFAULT_GOV_RATES={
  sssEeRate:.05,sssErRate:.10,sssMscMin:5000,sssMscMax:35000,sssEcLow:10,sssEcHigh:30,sssEcThreshold:15000,
  phicRate:.05,phicFloor:10000,phicCeil:100000,
  hdmfEeLowRate:.01,hdmfEeHighRate:.02,hdmfErRate:.02,hdmfLowThreshold:1500,hdmfBaseCap:10000
};
const Gov={
  sss(sal){const r=DB.settings.govRates;const msc=clampN(Math.round(sal/500)*500,r.sssMscMin,r.sssMscMax);const ec=msc<r.sssEcThreshold?r.sssEcLow:r.sssEcHigh;
    return{msc,ee:r2(msc*r.sssEeRate),er:r2(msc*r.sssErRate)+ec,ec}},
  phic(sal){const r=DB.settings.govRates;const base=clampN(sal,r.phicFloor,r.phicCeil);const tot=r2(base*r.phicRate);const ee=r2(tot/2);return{ee,er:r2(tot-ee)}},
  hdmf(sal){const r=DB.settings.govRates;const base=Math.min(sal,r.hdmfBaseCap);const rate=sal<=r.hdmfLowThreshold?r.hdmfEeLowRate:r.hdmfEeHighRate;return{ee:r2(base*rate),er:r2(base*r.hdmfErRate)}},
  taxTable:{semi:[[0,0,0],[10417,0,.15],[16667,937.50,.20],[33333,4270.70,.25],[83333,16770.70,.30],[333333,91770.70,.35]],
            monthly:[[0,0,0],[20833,0,.15],[33333,1875,.20],[66667,8541.80,.25],[166667,33541.80,.30],[666667,183541.80,.35]]},
  tax(taxable,mode){const tb=this.taxTable[mode==='monthly'?'monthly':'semi'];let row=tb[0];
    for(const r of tb){if(taxable>=r[0])row=r}return r2(Math.max(0,row[1]+(taxable-row[0])*row[2]))}
};
const RATES={ot:1.25,restPrem:.30,regHolPrem:1.0,spcHolPrem:.30,nd:.10,regHolDaily:2.0,spcHolDaily:1.3,restDaily:1.3};

/* ================= SEED DATA ================= */
const HOLIDAYS_2026=[
 ['2026-01-01','New Year’s Day','regular'],['2026-02-25','EDSA Revolution Anniv.','special'],
 ['2026-03-20','Eid’l Fitr *','regular'],['2026-04-02','Maundy Thursday','regular'],
 ['2026-04-03','Good Friday','regular'],['2026-04-04','Black Saturday','special'],
 ['2026-04-09','Araw ng Kagitingan','regular'],['2026-05-01','Labor Day','regular'],
 ['2026-05-27','Eid’l Adha *','regular'],['2026-06-12','Independence Day','regular'],
 ['2026-08-21','Ninoy Aquino Day','special'],['2026-08-31','National Heroes Day','regular'],
 ['2026-11-01','All Saints’ Day','special'],['2026-11-30','Bonifacio Day','regular'],
 ['2026-12-08','Immaculate Conception','special'],['2026-12-25','Christmas Day','regular'],
 ['2026-12-30','Rizal Day','regular'],['2026-12-31','Last Day of the Year','special']
].map(h=>({date:h[0],name:h[1],type:h[2]}));

function seedEmployees(){
  let _i=0;
  const mk=o=>{_i++;return Object.assign({id:'e'+_i,empNo:'OMSC-2026-'+pad(_i).padStart(3,'0'),status:'Regular',
    nationality:'Filipino',pass:'omsc123',archived:false,hue:[168,205,32,268,140,12,225,300][(_i-1)%8],
    allowances:{meal:0},docs:[],sigStyle:1},o)};
  return [
   mk({first:'Juan Miguel',last:'Santos',pos:'Training Director',dept:'Administration',salaryType:'Monthly',monthly:85000,
     allowances:{meal:2000},tin:'412-885-101-000',sss:'34-7716842-1',phic:'08-025514210-9',hdmf:'1211-0834-7716',
     bday:'1979-03-14',gender:'Male',civil:'Married',address:'Basak, Lapu-Lapu City, Cebu',email:'jm.santos@oceanwide.ph',phone:'0917 442 8810',
     emerg:{name:'Liza Santos',phone:'0917 442 8811'},supervisor:'—',dateHired:'2015-06-01',bank:{method:'Bank',acct:'BDO ···· 4471'}}),
   mk({first:'Maria Clara',last:'Reyes',pos:'HR Manager',dept:'Human Resources',salaryType:'Monthly',monthly:55000,
     allowances:{meal:1500},tin:'420-133-882-000',sss:'34-9021455-7',phic:'08-051122334-5',hdmf:'1211-9921-0034',
     bday:'1986-07-24',gender:'Female',civil:'Married',address:'Pusok, Lapu-Lapu City, Cebu',email:'mc.reyes@oceanwide.ph',phone:'0918 220 4471',
     emerg:{name:'Antonio Reyes',phone:'0918 220 4472'},supervisor:'Juan Miguel Santos',dateHired:'2017-02-13',bank:{method:'Bank',acct:'BPI ···· 8802'}}),
   mk({first:'Jose Andres',last:'Dela Cruz',pos:'Payroll Officer',dept:'Finance',salaryType:'Monthly',monthly:38000,
     allowances:{meal:1500},tin:'433-902-441-000',sss:'34-8812903-4',phic:'08-062233445-6',hdmf:'1211-4410-8823',
     bday:'1991-11-02',gender:'Male',civil:'Single',address:'Gun-ob, Lapu-Lapu City, Cebu',email:'ja.delacruz@oceanwide.ph',phone:'0906 133 7789',
     emerg:{name:'Rosa Dela Cruz',phone:'0906 133 7790'},supervisor:'Juan Miguel Santos',dateHired:'2019-08-05',bank:{method:'GCash',acct:'0906 133 7789'}}),
   mk({first:'Angela Marie',last:'Bautista',pos:'Registrar',dept:'Operations',salaryType:'Monthly',monthly:28000,
     allowances:{meal:1500},tin:'441-220-903-000',sss:'34-9930211-8',phic:'08-071144556-7',hdmf:'1211-7788-2201',
     bday:'1995-07-27',gender:'Female',civil:'Single',address:'Mactan, Lapu-Lapu City, Cebu',email:'am.bautista@oceanwide.ph',phone:'0927 884 1102',
     emerg:{name:'Carmen Bautista',phone:'0927 884 1103'},supervisor:'Maria Clara Reyes',dateHired:'2021-01-18',bank:{method:'Maya',acct:'0927 884 1102'}}),
   mk({first:'Ramon Vicente',last:'Aquino',pos:'Simulator Instructor',dept:'Training',salaryType:'Monthly',monthly:45000,
     allowances:{meal:1500},tin:'428-441-220-000',sss:'34-7145098-2',phic:'08-083355667-8',hdmf:'1211-3302-9917',
     bday:'1984-12-09',gender:'Male',civil:'Married',address:'Marigondon, Lapu-Lapu City, Cebu',email:'rv.aquino@oceanwide.ph',phone:'0915 660 2231',
     emerg:{name:'Teresa Aquino',phone:'0915 660 2232'},supervisor:'Juan Miguel Santos',dateHired:'2018-04-09',bank:{method:'Bank',acct:'Metrobank ···· 5540'}}),
   mk({first:'Katrina Louise',last:'Villanueva',pos:'Marketing Officer',dept:'Marketing',salaryType:'Monthly',monthly:32000,
     allowances:{meal:1500},tin:'450-118-334-000',sss:'34-9988120-5',phic:'08-094466778-9',hdmf:'1211-6644-0912',
     bday:'1997-02-18',gender:'Female',civil:'Single',address:'Agus, Lapu-Lapu City, Cebu',email:'kl.villanueva@oceanwide.ph',phone:'0949 302 8814',
     emerg:{name:'Marites Villanueva',phone:'0949 302 8815'},supervisor:'Maria Clara Reyes',dateHired:'2022-06-20',bank:{method:'GCash',acct:'0949 302 8814'}}),
   mk({first:'Christian Paul',last:'Mercado',pos:'IT Support Specialist',dept:'Information Technology',salaryType:'Daily',daily:1100,
     allowances:{meal:1200},tin:'455-909-121-000',sss:'34-9120677-3',phic:'08-105577889-0',hdmf:'1211-2210-4456',
     bday:'1998-09-30',gender:'Male',civil:'Single',address:'Babag, Lapu-Lapu City, Cebu',email:'cp.mercado@oceanwide.ph',phone:'0935 441 9920',
     emerg:{name:'Pablo Mercado',phone:'0935 441 9921'},supervisor:'Jose Andres Dela Cruz',dateHired:'2023-03-06',bank:{method:'GCash',acct:'0935 441 9920'}}),
   mk({first:'Sofia Isabel',last:'Navarro',pos:'Administrative Assistant',dept:'Administration',salaryType:'Daily',daily:750,
     allowances:{meal:1200},tin:'461-337-880-000',sss:'34-9345810-6',phic:'08-116688990-1',hdmf:'1211-9083-3341',
     bday:'2000-05-11',gender:'Female',civil:'Single',address:'Pajo, Lapu-Lapu City, Cebu',email:'si.navarro@oceanwide.ph',phone:'0926 077 3345',
     emerg:{name:'Elena Navarro',phone:'0926 077 3346'},supervisor:'Juan Miguel Santos',dateHired:'2024-10-14',bank:{method:'Maya',acct:'0926 077 3345'}})
  ];
}
function empName(e){return e.first+' '+e.last}
const holOf=d=>DB.settings.holidays.find(h=>h.date===d)||null;
function rnd(seed){let x=hash32(seed);return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}}

/* attendance generation (Jun 1 → today) */
function genAttendance(){
  const att={}; const today=parseD(todayISO());
  for(const e of DB.employees){
    att[e.id]={};
    let d=new Date(2026,5,1);
    while(d<today){
      const ds=iso(d), dow=d.getDay(), R=rnd(e.id+ds), hol=holOf(ds);
      const rec={in:null,out:null,status:'',otHrs:0,ndHrs:0,lateMins:0,utMins:0,hol:hol?hol.type:null,workedHol:false,workedRest:false};
      const isRamonNight=e.id==='e5'&&(dow===2||dow===4);
      if(hol){ rec.status='holiday';
        if(e.id==='e5'&&hol.type==='regular'&&ds==='2026-06-12'){rec.status='present';rec.workedHol=true;rec.in='08:00';rec.out='17:00'}
      } else if(dow===0||dow===6){ rec.status='restday';
        if(e.id==='e7'&&dow===6&&R()<.3){rec.status='present';rec.workedRest=true;rec.in='09:00';rec.out='16:00'}
      } else {
        const absentP=({e4:.05,e7:.06,e8:.05}[e.id]||.02);
        if(R()<absentP&&ds!==todayISO()){rec.status='absent'}
        else{
          rec.status='present';
          if(isRamonNight){rec.in='13:00';rec.out='23:00';rec.ndHrs=1}
          else{
            // Punches are generated around this employee's own shift, not a fixed 08:00.
            const w=shiftWindow(shiftOn(e.id,ds));
            const inm=w.start-15+Math.floor(R()*40);      // 15m early … 25m late
            rec.in=hhmm(inm); rec.lateMins=lateFrom(inm,e.id,ds);
            let outm=w.end-10+Math.floor(R()*35);
            if(R()<.22){const ot=[1,1.5,2,2.5][Math.floor(R()*4)];rec.otHrs=ot;outm=w.end+ot*60}
            rec.utMins=undertimeFrom(Math.round(outm),e.id,ds);
            rec.out=hhmm(Math.round(outm));
          }
        }
      }
      att[e.id][ds]=rec;
      d.setDate(d.getDate()+1);
    }
  }
  // approved leave overlay: Angela SL Jun 18–19
  ['2026-06-18','2026-06-19'].forEach(ds=>{if(att.e4[ds]){att.e4[ds]={...att.e4[ds],status:'leave',in:null,out:null,otHrs:0,lateMins:0,utMins:0}}});
  return att;
}

/* summarize attendance for a period */
function summarize(empId,from,to){
  const s={present:0,absent:0,leave:0,lateMins:0,utMins:0,otHrs:0,ndHrs:0,regW:0,spcW:0,restW:0,regHolUnworked:0,workdays:0};
  const a=DB.attendance[empId]||{};let d=parseD(from);const end=parseD(to);
  while(d<=end){const ds=iso(d);const r=a[ds];
    if(r){
      const dow=d.getDay();
      if(r.status==='present'){
        if(r.workedHol){r.hol==='regular'?s.regW++:s.spcW++}
        else if(r.workedRest){s.restW++}
        else s.present++;
        // Clamped defensively here too: records written before the per-day ceiling
        // existed can still hold more tardiness than a day's pay.
        const pen=dayPenalty(r,empId,ds);
        s.lateMins+=pen.late;s.utMins+=pen.ut;s.otHrs+=r.otHrs||0;s.ndHrs+=r.ndHrs||0;
      }
      else if(r.status==='absent')s.absent++;
      else if(r.status==='leave')s.leave++;
      else if(r.status==='holiday'&&r.hol==='regular')s.regHolUnworked++;
      if(dow>0&&dow<6&&r.status!=='holiday')s.workdays++;
    }
    d.setDate(d.getDate()+1)}
  return s;
}

/* period helpers */
function periodDef(monthISO,type){
  const[y,m]=monthISO.split('-').map(Number);const last=new Date(y,m,0).getDate();
  if(type==='semi1')return{type,month:monthISO,from:monthISO+'-01',to:monthISO+'-15',label:MS[m-1]+' 1–15, '+y,payDate:monthISO+'-15'};
  if(type==='semi2')return{type,month:monthISO,from:monthISO+'-16',to:monthISO+'-'+pad(last),label:MS[m-1]+' 16–'+last+', '+y,payDate:monthISO+'-'+pad(last)};
  return{type:'monthly',month:monthISO,from:monthISO+'-01',to:monthISO+'-'+pad(last),label:MN[m-1]+' '+y+' (Monthly)',payDate:monthISO+'-'+pad(last)};
}
const monthBase=e=>e.salaryType==='Monthly'?e.monthly:(e.salaryType==='Daily'?e.daily*26:e.hourly*8*26);
const dailyOf=e=>e.salaryType==='Monthly'?e.monthly/(DB.settings.divisor||26):(e.salaryType==='Daily'?e.daily:e.hourly*8);
const hourlyOf=e=>dailyOf(e)/8;

/* core computation for one employee, one period */
function computeItem(emp,pd,sum){
  const half=pd.type!=='monthly';const daily=dailyOf(emp),hourly=hourlyOf(emp),mb=monthBase(emp);
  const earn={},ded={};let notes=[];
  if(emp.salaryType==='Monthly'){
    earn.basic=r2(emp.monthly/(half?2:1));
    if(sum.absent)ded.absent=r2(daily*sum.absent);
  }else{
    const payDays=sum.present+sum.leave; // approved leaves w/ pay
    earn.basic=r2(daily*payDays+daily*sum.regHolUnworked);
    if(sum.regHolUnworked)notes.push('Incl. paid regular holiday ×'+sum.regHolUnworked);
  }
  if(sum.lateMins)ded.late=r2(hourly*sum.lateMins/60);
  if(sum.utMins)ded.undertime=r2(hourly*sum.utMins/60);
  if(sum.otHrs)earn.overtime=r2(hourly*RATES.ot*sum.otHrs);
  if(sum.ndHrs)earn.nightDiff=r2(hourly*RATES.nd*sum.ndHrs);
  const spcUnits=sum.spcW+sum.restW; // special non-working holiday and rest-day-worked share the same 130% premium
  if(emp.salaryType==='Monthly'){
    if(sum.regW)earn.regHoliday=r2(daily*sum.regW*RATES.regHolPrem);
    if(spcUnits)earn.specHoliday=r2(daily*spcUnits*RATES.spcHolPrem);
  }else{
    if(sum.regW)earn.regHoliday=r2(daily*sum.regW*RATES.regHolDaily);
    if(spcUnits)earn.specHoliday=r2(daily*spcUnits*RATES.spcHolDaily);
  }
  const alw=emp.allowances||{};const f=half?2:1;
  const aMeal=r2((alw.meal||0)/f);
  const allowNT=aMeal;
  if(aMeal)earn.mealAllow=aMeal;
  const gross=r2(Object.values(earn).reduce((a,b)=>a+b,0));
  // government (monthly amounts) per schedule
  const sched=DB.settings.govSched||'second';
  const s3=Gov.sss(mb),ph=Gov.phic(mb),pg=Gov.hdmf(mb);
  let gf=0; if(pd.type==='monthly')gf=1; else if(sched==='split')gf=.5; else if(pd.type==='semi2')gf=1;
  if(gf){ded.sss=r2(s3.ee*gf);ded.philhealth=r2(ph.ee*gf);ded.pagibig=r2(pg.ee*gf)}
  // withholding tax (per-period table, simplified)
  const taxable=r2(Math.max(0,(earn.basic||0)+(earn.overtime||0)+(earn.regHoliday||0)+(earn.specHoliday||0)+(earn.nightDiff||0)
      -(ded.absent||0)-(ded.late||0)-(ded.undertime||0)-((ded.sss||0)+(ded.philhealth||0)+(ded.pagibig||0))));
  const tax=Gov.tax(taxable,pd.type==='monthly'?'monthly':'semi');
  if(tax)ded.tax=tax;
  // loans & cash advances
  const loans=[];
  for(const l of DB.loans.filter(l=>l.empId===emp.id&&l.balance>0.004)){
    const amt=r2(Math.min(l.balance,l.perCutoff*(pd.type==='monthly'?2:1)));loans.push({id:l.id,name:l.type,amt})}
  const loanTot=r2(loans.reduce((a,b)=>a+b.amt,0));if(loanTot)ded.loans=loanTot;
  const totalDed=r2(Object.values(ded).reduce((a,b)=>a+b,0));
  return{empId:emp.id,snap:{name:empName(emp),empNo:emp.empNo,dept:emp.dept,pos:emp.pos,tin:emp.tin,sss:emp.sss,phic:emp.phic,hdmf:emp.hdmf,bank:emp.bank,salaryType:emp.salaryType,hue:emp.hue},
    earn,ded,loans,allowNT,gross,taxable,totalDed,net:r2(gross-totalDed),
    gov:{sssEE:ded.sss||0,sssER:r2(s3.er*gf),phicEE:ded.philhealth||0,phicER:r2(ph.er*gf),hdmfEE:ded.pagibig||0,hdmfER:r2(pg.er*gf)},
    days:{present:sum.present,absent:sum.absent,leave:sum.leave,lateMins:sum.lateMins,otHrs:sum.otHrs,ndHrs:sum.ndHrs,holW:sum.regW+sum.spcW,restW:sum.restW},notes};
}
function makeRun(pd,empIds,status){
  const items=empIds.map(id=>{const e=DB.employees.find(x=>x.id===id);
    return computeItem(e,pd,summarize(id,pd.from,pd.to))});
  const T=k=>r2(items.reduce((a,i)=>a+(i[k]||0),0));
  return{id:uid('run'),period:pd,status:status||'Draft',createdAt:Date.now(),createdBy:'System',approvedBy:null,payrollNo:'PR-'+pd.month.replace('-','')+'-'+(pd.type==='semi1'?'A':pd.type==='semi2'?'B':'M'),
    items,totals:{gross:T('gross'),ded:T('totalDed'),net:T('net'),
      sss:r2(items.reduce((a,i)=>a+i.gov.sssEE,0)),phic:r2(items.reduce((a,i)=>a+i.gov.phicEE,0)),
      hdmf:r2(items.reduce((a,i)=>a+i.gov.hdmfEE,0)),tax:r2(items.reduce((a,i)=>a+(i.ded.tax||0),0))}};
}
/* ================= 13TH MONTH PAY ================= */
function th13EligibleIds(year){
  const ids=new Set();
  for(const r of DB.payrollRuns)if(r.status!=='Draft'&&r.period.month.slice(0,4)===year)for(const i of r.items)ids.add(i.empId);
  return[...ids];
}
function makeTh13Run(year,empIds,status){
  const items=empIds.map(id=>{
    const e=empById(id);
    const ytdBasic=r2(DB.payrollRuns.filter(r=>r.status!=='Draft'&&r.period.month.slice(0,4)===year)
      .reduce((a,r)=>a+(r.items.find(i=>i.empId===id)?.earn.basic||0),0));
    const amt=r2(ytdBasic/12);
    return{empId:id,snap:{name:empName(e),empNo:e.empNo,dept:e.dept,pos:e.pos,tin:e.tin,sss:e.sss,phic:e.phic,hdmf:e.hdmf,bank:e.bank,salaryType:e.salaryType,hue:e.hue},
      earn:{th13:amt},ded:{},loans:[],allowNT:0,gross:amt,taxable:0,totalDed:0,net:amt,
      gov:{sssEE:0,sssER:0,phicEE:0,phicER:0,hdmfEE:0,hdmfER:0},
      days:{present:0,absent:0,leave:0,lateMins:0,otHrs:0,ndHrs:0,holW:0,restW:0},notes:['YTD basic pay: '+peso(ytdBasic)]}});
  const T=k=>r2(items.reduce((a,i)=>a+(i[k]||0),0));
  return{id:uid('th13'),year,status:status||'Draft',createdAt:Date.now(),createdBy:'System',approvedBy:null,
    runNo:'TH13-'+year,payrollNo:'TH13-'+year,period:{type:'th13',month:year,label:'13th Month Pay — '+year,payDate:year+'-12-24'},
    items,totals:{gross:T('gross'),net:T('net')}};
}
function migrateTh13(){
  for(const r of DB.th13Runs){
    if(!r.period)r.period={type:'th13',month:String(r.year),label:'13th Month Pay — '+r.year,payDate:r.year+'-12-24'};
    if(!r.payrollNo)r.payrollNo=r.runNo||'TH13-'+r.year;
  }
}
/* synthetic history Jan–May 2026 */
function seedHistory(){
  const runs=[];const ids=DB.employees.map(e=>e.id);
  for(let m=1;m<=5;m++){const mi='2026-'+pad(m);
    for(const t of['semi1','semi2']){
      const pd=periodDef(mi,t);
      const items=DB.employees.map(e=>{const R=rnd(e.id+mi+t);
        const wd=t==='semi1'?11:10;
        const sum={present:wd-(R()<.25?1:0),absent:R()<.25?1:0,leave:0,lateMins:Math.floor(R()*70),utMins:0,
          otHrs:[0,0,1.5,3,4.5][Math.floor(R()*5)],ndHrs:e.id==='e5'?4:0,regW:0,spcW:0,restW:0,regHolUnworked:(mi==='2026-01'&&t==='semi1')||(mi==='2026-04'&&t==='semi1')||(mi==='2026-05'&&t==='semi1')?1:0,workdays:wd};
        return computeItem(e,pd,sum)});
      const T=k=>r2(items.reduce((a,i)=>a+(i[k]||0),0));
      runs.push({id:uid('run'),period:pd,status:'Released',createdAt:parseD(pd.payDate).getTime(),createdBy:'Jose Andres Dela Cruz',approvedBy:'Juan Miguel Santos',
        payrollNo:'PR-'+mi.replace('-','')+'-'+(t==='semi1'?'A':'B'),items,
        totals:{gross:T('gross'),ded:T('totalDed'),net:T('net'),sss:r2(items.reduce((a,i)=>a+i.gov.sssEE,0)),
          phic:r2(items.reduce((a,i)=>a+i.gov.phicEE,0)),hdmf:r2(items.reduce((a,i)=>a+i.gov.hdmfEE,0)),tax:r2(items.reduce((a,i)=>a+(i.ded.tax||0),0))}});
    }}
  return runs;
}
function seedDB(){
  DB={meta:{v:1,createdAt:Date.now()},
    settings:{company:{name:'Oceanwide Maritime Services Corp.',short:'Oceanwide',addr:'M.L. Quezon National Highway, Lapu-Lapu City, Cebu 6015',tin:'009-441-286-000',phone:'(032) 340 7712',email:'payroll@oceanwide.ph',
      payrollOfficerName:'Jose Andres Dela Cruz',payrollOfficerTitle:'Payroll Officer'},
      theme:'dark',divisor:26,govSched:'second',
      leaveCredits:{'Vacation Leave':15,'Sick Leave':15},
      holidays:HOLIDAYS_2026,govRates:{...DEFAULT_GOV_RATES}},
    users:[{id:'u1',role:'Administrator',username:'admin',pass:'admin123',name:'System Administrator'},
           {id:'u2',role:'HR',username:'hr',pass:'hr123',name:'Maria Clara Reyes'}],
    employees:seedEmployees(),attendance:{},leaves:[],shiftRequests:[],loans:[],payrollRuns:[],th13Runs:[],announcements:[],notifications:[],audit:[],loginHist:[]};
  DB.attendance=genAttendance();
  DB.loans=[{id:uid('ln'),empId:'e3',type:'Cash Advance',principal:5000,balance:2500,perCutoff:1250,started:'2026-06-15'},
            {id:uid('ln'),empId:'e5',type:'SSS Salary Loan',principal:20000,balance:9600,perCutoff:800,started:'2025-11-30'}];
  DB.leaves=[
    {id:uid('lv'),empId:'e4',type:'Sick Leave',start:'2026-06-18',end:'2026-06-19',days:2,reason:'Flu, with medical certificate.',attach:'medcert_ambautista.pdf',status:'Approved',filedAt:parseD('2026-06-17').getTime(),
      history:[{by:'Jose Andres Dela Cruz',action:'Approved',at:parseD('2026-06-17').getTime()}]},
    {id:uid('lv'),empId:'e6',type:'Vacation Leave',start:'2026-08-03',end:'2026-08-05',days:3,reason:'Family trip to Bohol.',attach:null,status:'Pending',filedAt:parseD('2026-07-15').getTime(),history:[]},
    {id:uid('lv'),empId:'e7',type:'Sick Leave',start:'2026-07-22',end:'2026-07-22',days:1,reason:'Fever, clinic slip to follow.',attach:null,status:'Pending',filedAt:parseD('2026-07-17').getTime(),history:[]},
    {id:uid('lv'),empId:'e8',type:'Vacation Leave',start:'2026-06-29',end:'2026-06-30',days:2,reason:'Personal matters.',attach:null,status:'Rejected',filedAt:parseD('2026-06-25').getTime(),
      history:[{by:'Juan Miguel Santos',action:'Rejected — month-end coverage needed',at:parseD('2026-06-26').getTime(),comment:'Month-end coverage needed'}]}
  ];
  /* Derived from the live roster helpers rather than hard-coded, so the seeds always
     agree with whatever shift and Saturday plan the fallback derivation produces. */
  DB.shiftRequests=(()=>{
    const other=k=>(SHIFTS.find(s=>s.key!==k)||SHIFTS[0]).key;
    const onDuty=ds=>active().filter(e=>worksOn(e.id,ds)&&!onLeaveOn(e.id,ds));
    const out=[];
    const d1='2026-08-18',a=onDuty(d1)[0];                    // Tuesday
    if(a)out.push({id:uid('sr'),empId:a.id,mode:'reassign',date:d1,
      fromShift:shiftOn(a.id,d1),toShift:other(shiftOn(a.id,d1)),withEmpId:null,
      reason:'Client hand-over with the late desk before the intake week.',
      status:'Pending',filedAt:parseD('2026-08-13').getTime(),history:[]});
    const d2='2026-08-20',crew=onDuty(d2);                    // Thursday
    const p=crew[0],q=crew.find(e=>e!==p&&shiftOn(e.id,d2)!==shiftOn(p.id,d2));
    if(p&&q)out.push({id:uid('sr'),empId:p.id,mode:'swap',date:d2,
      fromShift:shiftOn(p.id,d2),toShift:shiftOn(q.id,d2),withEmpId:q.id,
      reason:'Enrolled for an evening class this term.',
      status:'Awaiting partner',filedAt:parseD('2026-08-12').getTime(),history:[]});
    return out})();
  DB.payrollRuns=seedHistory();
  DB.payrollRuns.push(makeRun(periodDef('2026-06','semi1'),DB.employees.map(e=>e.id),'Released'));
  DB.payrollRuns.push(makeRun(periodDef('2026-06','semi2'),DB.employees.map(e=>e.id),'Released'));
  const jul=makeRun(periodDef('2026-07','semi1'),DB.employees.map(e=>e.id),'Approved');jul.approvedBy='Juan Miguel Santos';
  DB.payrollRuns.push(jul);
  DB.payrollRuns.forEach(r=>{if(r.status==='Released'&&!r.approvedBy)r.approvedBy='Juan Miguel Santos'});
  DB.announcements=[
    {id:uid('an'),title:'July 16–31 payroll cutoff',body:'Timekeeping cutoff for the 2nd half of July is on July 26. Please file OT and leave corrections before the cutoff.',date:'2026-07-14',by:'HR Department'},
    {id:uid('an'),title:'Annual medical check-up',body:'Company APE is scheduled on Aug 10–12 at the Mactan clinic. Schedules per department to follow.',date:'2026-07-08',by:'Admin Office'}];
  DB.notifications=[
    {id:uid('nt'),to:'all',icon:'cash',title:'Payroll approved',body:'Jul 1–15, 2026 payroll has been approved and is ready for release.',at:parseD('2026-07-15').getTime(),read:false},
    {id:uid('nt'),to:'admin',icon:'plane',title:'Leave request pending',body:'Katrina Villanueva filed Vacation Leave (Aug 3–5).',at:parseD('2026-07-15').getTime(),read:false},
    {id:uid('nt'),to:'all',icon:'mega',title:'New announcement',body:'July 16–31 payroll cutoff reminders posted.',at:parseD('2026-07-14').getTime(),read:true}];
  DB.audit=[{at:parseD('2026-07-15').getTime(),who:'admin',role:'Administrator',action:'Payroll approved',detail:'Run PR-202607-A (Jul 1–15) approved'},
            {at:parseD('2026-06-30').getTime(),who:'admin',role:'Administrator',action:'Payroll released',detail:'Run PR-202606-B released to 8 employees'},
            {at:parseD('2026-06-17').getTime(),who:'hr',role:'HR',action:'Leave approved',detail:'Sick Leave for Angela Bautista (Jun 18–19)'}];
  saveDB();
}
/* leave balances */
/* Credits default to the company-wide policy, but an employee can carry an
   override (e.g. a mid-year hire granted fewer days). Only overridden types
   are stored on the employee; the rest fall back to the policy. */
function creditsFor(empId){
  const cr=DB.settings.leaveCredits,ov=empById(empId)?.leaveCredits||{},out={};
  for(const k in cr)out[k]=(ov[k]===undefined||ov[k]===null)?cr[k]:+ov[k];
  return out;
}
function leaveBalance(empId){
  const cr=creditsFor(empId),ov=empById(empId)?.leaveCredits||{},out={};
  for(const k in cr){const used=DB.leaves.filter(l=>l.empId===empId&&l.type===k&&l.status==='Approved').reduce((a,b)=>a+b.days,0);
    out[k]={earned:cr[k],used,left:Math.max(0,cr[k]-used),custom:ov[k]!==undefined&&ov[k]!==null}}
  return out;
}
function audit(action,detail){DB.audit.unshift({at:Date.now(),who:SESSION?.username||SESSION?.empNo||'system',role:SESSION?.role||'—',action,detail});DB.audit=DB.audit.slice(0,400);saveDB()}
function notify(to,icon,title,body){DB.notifications.unshift({id:uid('nt'),to,icon,title,body,at:Date.now(),read:false});DB.notifications=DB.notifications.slice(0,120);saveDB();UI.renderBell()}

/* ================= MINI CHART LIB (SVG, animated) ================= */
const Charts={
  spark(vals,color,w=86,h=30){if(!vals.length)return'';const mx=Math.max(...vals,1),mn=Math.min(...vals,0);
    const pts=vals.map((v,i)=>[(i/(vals.length-1||1))*(w-4)+2,h-3-((v-mn)/(mx-mn||1))*(h-8)]);
    const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L ');
    return `<svg class="chart" width="${w}" height="${h}"><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" opacity=".9"/><path d="${d} L ${w-2} ${h-1} L 2 ${h-1} Z" fill="${color}" opacity=".1"/></svg>`},
  bar(el,labels,vals,{color='url(#gTeal)',h=210,fmt=pes0}={}){
    const W=el.clientWidth||560,padL=8,padB=22,padT=14;const bw=Math.min(46,(W-padL*2)/vals.length*.56);
    const mx=Math.max(...vals,1);let s=`<svg class="chart" width="100%" height="${h}" viewBox="0 0 ${W} ${h}" preserveAspectRatio="none">`;
    for(let g=1;g<=3;g++){const y=padT+(h-padB-padT)*g/3;s+=`<line class="gl" x1="0" x2="${W}" y1="${y}" y2="${y}"/>`}
    vals.forEach((v,i)=>{const x=padL+(W-padL*2)*(i+.5)/vals.length;const bh=(v/mx)*(h-padB-padT);
      s+=`<rect class="bar" x="${x-bw/2}" y="${h-padB}" width="${bw}" height="0" rx="7" fill="${color}" data-y="${h-padB-bh}" data-h="${bh}"><title>${labels[i]}: ${fmt(v)}</title></rect>`;
      s+=`<text x="${x}" y="${h-6}" text-anchor="middle">${labels[i]}</text>`;
      if(v>0&&vals.length<=8)s+=`<text x="${x}" y="${h-padB-bh-6}" text-anchor="middle" style="font-weight:700;fill:var(--ink);font-size:9.5px">${fmt(v)}</text>`});
    s+='</svg>';el.innerHTML=s;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{el.querySelectorAll('rect.bar').forEach(r=>{r.setAttribute('y',r.dataset.y);r.setAttribute('height',r.dataset.h)})}))},
  donut(el,segs,{size=172,stroke=24,total=null,center=''}={}){
    const tot=(total??segs.reduce((a,b)=>a+b.value,0))||1;const r=(size-stroke)/2,C=2*Math.PI*r;let off=0;
    let s=`<svg class="chart" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="margin:auto">`;
    s+=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${stroke}" opacity=".5"/>`;
    segs.forEach(g=>{const len=C*(g.value/tot);
      s+=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${g.color}" stroke-width="${stroke}" stroke-linecap="round"
        stroke-dasharray="0 ${C}" data-d="${len} ${C-len}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size/2} ${size/2})" style="transition:stroke-dasharray 1s cubic-bezier(.2,.8,.3,1)"><title>${g.label}: ${peso(g.value)}</title></circle>`;off+=len});
    s+=`<text x="50%" y="47%" text-anchor="middle" style="font-size:15px;font-weight:800;fill:var(--ink);font-family:var(--font-d)">${center}</text>`;
    s+=`<text x="50%" y="60%" text-anchor="middle">total</text></svg>`;el.innerHTML=s;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{el.querySelectorAll('circle[data-d]').forEach(c=>c.setAttribute('stroke-dasharray',c.dataset.d))}))},
  line(el,labels,vals,{h=200,color='#2dd4bf',fmt=pes0}={}){
    const W=el.clientWidth||560,pL=10,pR=10,pB=22,pT=14;const mx=Math.max(...vals,1),mn=Math.min(...vals)*.96;
    const X=i=>pL+(W-pL-pR)*(i/(vals.length-1||1)),Y=v=>pT+(h-pB-pT)*(1-(v-mn)/(mx-mn||1));
    const pts=vals.map((v,i)=>[X(i),Y(v)]);const d='M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L ');
    let s=`<svg class="chart" width="100%" height="${h}" viewBox="0 0 ${W} ${h}" preserveAspectRatio="none">`;
    for(let g=1;g<=3;g++){const y=pT+(h-pB-pT)*g/3;s+=`<line class="gl" x1="0" x2="${W}" y1="${y}" y2="${y}"/>`}
    s+=`<path d="${d} L ${X(vals.length-1)} ${h-pB} L ${X(0)} ${h-pB} Z" fill="${color}" opacity=".08"/>`;
    s+=`<path d="${d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" style="stroke-dasharray:1800;stroke-dashoffset:1800;transition:stroke-dashoffset 1.2s ease"/>`;
    pts.forEach((p,i)=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.4" fill="${color}"><title>${labels[i]}: ${fmt(vals[i])}</title></circle>`;
      s+=`<text x="${p[0]}" y="${h-6}" text-anchor="middle">${labels[i]}</text>`});
    s+='</svg>';el.innerHTML=s;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{const p=el.querySelector('path[style*="dashoffset"]');if(p)p.style.strokeDashoffset='0'}))}
};

/* ================= UI CORE ================= */
const avHTML=(name,hue,cls='',photo)=>photo
  ?`<span class="av ${cls}" style="padding:0;overflow:hidden"><img src="${photo}" alt="${esc(name)}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit"></span>`
  :`<span class="av ${cls}" style="--av1:hsl(${hue},65%,58%);--av2:hsl(${(hue+45)%360},75%,60%)">${initials(name)}</span>`;
function readPhotoToDataURL(file,cb){
  if(!file||!file.type.startsWith('image/'))return;
  const fr=new FileReader();
  fr.onload=()=>{const img=new Image();
    img.onload=()=>{const size=240,cv=document.createElement('canvas');cv.width=cv.height=size;
      const s=Math.min(img.width,img.height),sx=(img.width-s)/2,sy=(img.height-s)/2;
      cv.getContext('2d').drawImage(img,sx,sy,s,s,0,0,size,size);
      cb(cv.toDataURL('image/jpeg',.85))};
    img.src=fr.result};
  fr.readAsDataURL(file);
}
const UI={
  theme:'dark',authMode:'admin',cap:{a:0,b:0},
  init(){
    $('#srchIc').innerHTML=I('search');$('#clkIc').innerHTML=I('clock');
    $('#bellIc').innerHTML=I('bell');$('#hamIc').innerHTML=I('menu');
    $$('.fld .eye').forEach(b=>b.innerHTML=I('eye'));
    this.setTheme(DB?.settings?.theme||'dark');this.newCaptcha();this.renderFooter();
    setInterval(()=>this.tickClock(),1000);this.tickClock();this.weather();this.plank();
    document.addEventListener('click',e=>{
      if(!e.target.closest('.pop')&&!e.target.closest('.icobtn')&&!e.target.closest('#topAv'))this.closePops();
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){this.tryDismissModal();this.closePops();this.toggleDrawer(false)}});
    addEventListener('resize',debounce(()=>{if(innerWidth>760)this.toggleDrawer(false)},150));
    // Close on backdrop click. Left button only (right/middle must not dismiss), and
    // requires BOTH press and release outside the modal so drag-selecting text from
    // inside the form and releasing outside doesn't dismiss it.
    const mask=$('#mask');let pressedOutside=false;
    mask.addEventListener('mousedown',e=>{pressedOutside=e.button===0&&!e.target.closest('#modalBox')});
    mask.addEventListener('mouseup',e=>{
      if(e.button!==0){pressedOutside=false;return}
      const releasedOutside=!e.target.closest('#modalBox');
      if(pressedOutside&&releasedOutside)this.tryDismissModal();
      pressedOutside=false});
  },
  renderFooter(){const el=$('#appFtr');if(!el)return;const co=DB.settings.company;
    el.innerHTML=`<div class="fc-left">© ${new Date().getFullYear()} ${esc(co.name)}. All Rights Reserved.<br>
      <a href="https://www.oceanwidemaritime.ph/" target="_blank" rel="noopener">www.oceanwidemaritimes.ph</a></div>
      <div class="fc-right">Powered Design by: <span class="fc-credit">Dee Jie C. Mones</span></div>`},
  toggleDrawer(force){const open=force??!$('#sb').classList.contains('open');
    $('#sb').classList.toggle('open',open);$('#sbBackdrop').classList.toggle('show',open);
    document.body.classList.toggle('sb-lock',open)},
  tickClock(){try{const now=new Date();
    const t=new Intl.DateTimeFormat('en-PH',{timeZone:'Asia/Manila',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(now);
    const d=new Intl.DateTimeFormat('en-PH',{timeZone:'Asia/Manila',weekday:'short',month:'short',day:'numeric'}).format(now);
    $('#liveClock').textContent=t;$('#liveDate').textContent='· '+d+' · PHT';}catch(e){}},
  weather(){const opts=[['☀️','Sunny',33],['⛅','Partly cloudy',31],['🌧️','Rain showers',28],['🌥️','Cloudy',30],['⛈️','Thunderstorms',27]];
    const p=opts[hash32(todayISO())%opts.length];
    $('#wxChip').innerHTML=`<span style="font-size:14px">${p[0]}</span><b>${p[2]}°C</b> ${p[1]} · Lapu-Lapu`},
  setTheme(t){this.theme=t;document.documentElement.setAttribute('data-theme',t);
    $('#themeBtn').innerHTML=I(t==='dark'?'sun':'moon');if(DB){DB.settings.theme=t;saveDB()}},
  toggleTheme(ev){
    const next=this.theme==='dark'?'light':'dark';
    if(!document.startViewTransition||(ev&&matchMedia('(prefers-reduced-motion: reduce)').matches)){this.setTheme(next);return}
    const x=ev?.clientX??innerWidth/2,y=ev?.clientY??innerHeight/2;
    const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    const t=document.startViewTransition(()=>this.setTheme(next));
    t.ready.then(()=>document.documentElement.animate(
      {clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},
      {duration:620,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'}
    ));
  },
  newCaptcha(){this.cap={a:2+Math.floor(Math.random()*7),b:2+Math.floor(Math.random()*7)};
    const q=$('#capQ');if(q)q.textContent=this.cap.a+' + '+this.cap.b;const i=$('#capA');if(i)i.value=''},
  authTab(m){this.authMode=m;$('#tabAdmin').classList.toggle('on',m==='admin');$('#tabEmp').classList.toggle('on',m==='emp');
    $('#lbUser').textContent=m==='admin'?'Username':'Employee number';
    $('#inUser').placeholder=m==='admin'?'admin':'OMSC-2026-004';
    $('#capWrap').style.display=m==='admin'?'':'none';
    this.newCaptcha()},
  peek(btn){const inp=btn.parentElement.querySelector('input');inp.type=inp.type==='password'?'text':'password';btn.style.color=inp.type==='text'?'var(--teal)':''},
  togglePop(id){const el=$('#'+id);const open=el.style.display!=='none';this.closePops();
    if(!open){if(id==='notifPop')this.renderBell(true);if(id==='userPop')this.renderUserPop();el.style.display='block'}},
  closePops(){$$('.pop').forEach(p=>p.style.display='none')},
  notifFor(){if(!SESSION)return[];return DB.notifications.filter(n=>n.to==='all'||(SESSION.role!=='Employee'?n.to==='admin':n.to===SESSION.empId))},
  renderBell(fill){const list=this.notifFor();const unread=list.some(n=>!n.read);
    $('#bellDot').style.display=unread?'':'none';
    if(!fill)return;
    $('#notifPop').innerHTML=`<div class="ph">Notifications <a href="#" onclick="UI.markRead();return false">Mark all read</a></div>`+
      (list.length?list.slice(0,14).map(n=>`<div class="nitem ${n.read?'':'unread'}"><div class="nic">${I(n.icon||'info')}</div>
        <div><div class="nt">${esc(n.title)}</div><div class="nb">${esc(n.body)}</div><div class="na">${timeAgo(n.at)}</div></div></div>`).join('')
      :'<div class="empty">No notifications yet</div>')},
  markRead(){this.notifFor().forEach(n=>n.read=true);saveDB();this.renderBell(true)},
  renderUserPop(){const s=SESSION;$('#userPop').innerHTML=`
    <div class="fx" style="padding:10px">${avHTML(s.name,s.hue??200,'lg',s.photo)}<div><div class="b7">${esc(s.name)}</div><div class="xs2 mut">${esc(s.role)}${s.empNo?' · '+s.empNo:''}</div></div></div>
    <div class="hr" style="margin:6px 0"></div>
    <div class="nitem" style="cursor:pointer" onclick="UI.toggleTheme(event)"><div class="nic">${I('sun')}</div><div class="nt" style="align-self:center">Toggle theme</div></div>
    ${s.role==='Employee'?`<div class="nitem" style="cursor:pointer" onclick="UI.closePops();Router.go('eprof')"><div class="nic">${I('user')}</div><div class="nt" style="align-self:center">My profile</div></div>`:''}
    <div class="nitem" style="cursor:pointer" onclick="Auth.logout()"><div class="nic" style="background:rgba(255,107,122,.12);color:var(--bad)">${I('out')}</div><div class="nt" style="align-self:center">Sign out</div></div>`},
  renderChrome(){const s=SESSION;
    $('#sbUser').innerHTML=`${avHTML(s.name,s.hue??200,'',s.photo)}<div class="meta"><div class="n">${esc(s.name)}</div><div class="r">${esc(s.role)}</div></div>
      <button class="icobtn lo" style="width:30px;height:30px" onclick="Auth.logout()" title="Sign out">${I('out')}</button>`;
    $('#topAv').innerHTML=avHTML(s.name,s.hue??200,'',s.photo);
    $('#globalSearch').parentElement.style.display=s.role==='Employee'?'none':'';
    this.renderBell()},
  toast(type,title,body,ms=3600){const t=document.createElement('div');t.className='toast '+type;
    t.innerHTML=`<div class="tic">${I(type==='ok'?'check':type==='err'?'alert':'info')}</div><div><div class="tt2">${esc(title)}</div>${body?`<div class="tb">${esc(body)}</div>`:''}</div>`;
    $('#toasts').appendChild(t);setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),300)},ms)},
  modal(html,wide){$('#modalBox').className='modal card'+(wide?' wide':'');$('#modalBox').innerHTML=html;$('#mask').classList.add('show');
    this._modalSnapshot=this.modalFields()},
  modalFields(){return [...$('#modalBox').querySelectorAll('input,select,textarea')]
    .map(el=>el.type==='checkbox'||el.type==='radio'?(el.checked?'1':'0'):el.value).join('␟')},
  modalDirty(){return this._modalSnapshot!==undefined&&this.modalFields()!==this._modalSnapshot},
  // Dismissing by backdrop/Escape is implicit — don't let it silently discard typed data.
  tryDismissModal(){
    if(this.modalDirty())return UI.toast('info','Unsaved changes','Use Cancel or ✕ to discard this form.');
    this.closeModal()},
  closeModal(){$('#mask').classList.remove('show');$('#modalBox').innerHTML='';this._modalSnapshot=undefined},
  confirm(title,body,okLabel,fn,danger){this.modal(`<div class="mhead"><h3>${esc(title)}</h3><button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
    <div class="mbody"><p class="mut">${body}</p></div>
    <div class="mfoot"><button class="btn ghost sm" onclick="UI.closeModal()">Cancel</button><button class="btn sm ${danger?'danger':''}" id="cfOk">${esc(okLabel||'Confirm')}</button></div>`);
    $('#cfOk').onclick=()=>{UI.closeModal();fn()}},
  faceModal(title,statusMsg,footHTML,onCloseFn){
    this.modal(`<div class="mhead"><h3>${esc(title)}</h3><button class="icobtn" style="width:32px;height:32px" onclick="${onCloseFn}()">${I('x')}</button></div>
    <div class="mbody" style="text-align:center">
      <video id="faceVid" autoplay muted playsinline style="width:100%;max-width:340px;border-radius:14px;background:#000;transform:scaleX(-1)"></video>
      <div id="faceStatus" class="xs2 mut mt10">${esc(statusMsg)}</div>
    </div>
    <div class="mfoot">${footHTML}</div>`)},
  async enrollFace(){
    UI.faceModal('Enroll Face ID','Starting camera…',
      `<button class="btn ghost sm" onclick="UI.closeFaceModal()">Cancel</button>
       <button class="btn sm" id="faceCapBtn" disabled onclick="UI.captureEnroll()">${I('check')} Capture</button>`,
      'UI.closeFaceModal');
    try{
      await FaceAuth.loadModels();
      UI._faceStream=await FaceAuth.startCamera($('#faceVid'));
      $('#faceStatus').textContent='Center your face and click Capture';
      $('#faceCapBtn').disabled=false;
    }catch(e){$('#faceStatus').textContent='Camera/model error: '+e.message}},
  async captureEnroll(){
    $('#faceStatus').textContent='Reading face…';
    const desc=await FaceAuth.descriptorFromVideo($('#faceVid'));
    if(!desc){$('#faceStatus').textContent='No face detected — try again';return}
    const rec=SESSION.role==='Employee'?empById(SESSION.empId):DB.users.find(u=>u.username===SESSION.username);
    rec.faceDescriptor=desc;rec.faceEnrolledAt=Date.now();saveDB();
    audit('Face ID enrolled',SESSION.name);
    UI.closeFaceModal();
    UI.toast('ok','Face ID enrolled','You can now use Face sign-in on the login screen');
    Router.go(SESSION.role==='Employee'?'eprof':'set')},
  closeFaceModal(){FaceAuth.stopCamera(UI._faceStream);UI._faceStream=null;UI.closeModal()},
  applyFX(root){
    root.querySelectorAll('[data-cnt]').forEach(el=>{const v=+el.dataset.cnt,f=el.dataset.fmt;const t0=performance.now(),dur=750;
      const step=t=>{const p=Math.min(1,(t-t0)/dur),k=1-Math.pow(1-p,3),val=v*k;
        el.textContent=f==='peso'?pes0(val):f==='p2'?peso(val):Math.round(val).toLocaleString();if(p<1)requestAnimationFrame(step)};
      requestAnimationFrame(step)});
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    root.querySelectorAll('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();
        const rx=((e.clientY-r.top)/r.height-.5)*-5,ry=((e.clientX-r.left)/r.width-.5)*5;
        c.style.transform=`rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`});
      c.addEventListener('pointerleave',()=>c.style.transform='')})},
  replaySlip(root){const slip=root.querySelector('.slip');if(!slip)return;
    slip.classList.remove('anim');void slip.offsetWidth;slip.classList.add('anim');
    this.applyFX(slip)},
  globalSearch:debounce(v=>{if(!SESSION||SESSION.role==='Employee')return;if(Router.cur!=='emp')Router.go('emp');
    const inp=$('#empQ');if(inp){inp.value=v;Pages.empFilter()}},300),
  plank(){const cv=$('#plank');if(!cv)return;const ctx=cv.getContext('2d');let W,H,pts=[];
    const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:38},()=>({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.7,s:.08+Math.random()*.22,o:.12+Math.random()*.3}))};
    rs();addEventListener('resize',rs);
    (function loop(){ctx.clearRect(0,0,W,H);
      for(const p of pts){p.y-=p.s;p.x+=Math.sin(p.y/70)*.12;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=`rgba(120,200,230,${p.o})`;ctx.fill()}
      requestAnimationFrame(loop)})()}
};

/* ================= ROUTER ================= */
const Router={
  cur:null,
  navAdmin:[['dash','Dashboard','grid'],['emp','Employees','users'],['att','Attendance','clock'],['pay','Payroll','cash'],
    ['hist','Payroll History','hist'],['th13','13th Month Pay','wallet'],['leave','Leaves','plane'],['shift','Shift Change','swap'],['rep','Reports','chart'],['ann','Announcements','mega'],
    ['aud','Audit Logs','shield'],['set','Settings','gear']],
  navEmp:[['edash','Dashboard','grid'],['eatt','My Attendance','clock'],['eslips','My Payslips','cash'],
    ['eth13','13th Month Pay','wallet'],['eleave','My Leaves','plane'],['eshift','Shift Change','swap'],['eann','Announcements','mega'],['eprof','My Profile','user']],
  titles:{dash:['Dashboard','Overview & insights'],emp:['Employees','Manage employee 201 files'],att:['Attendance','Daily time records'],
    pay:['Payroll','Generate & release payroll'],hist:['Payroll History','Monthly records & trends'],
    th13:['13th Month Pay','Generate & release the statutory year-end benefit'],leave:['Leave Management','Requests, balances & calendar'],
    shift:['Shift Change','Shift roster, swaps & reassignments'],
    rep:['Reports','Government & payroll reports'],ann:['Announcements','Company bulletins'],aud:['Audit Logs','System activity trail'],set:['Settings','System configuration'],
    edash:['My Dashboard','Welcome aboard'],eatt:['My Attendance','Daily time records'],eslips:['My Payslips','Payroll history & trends'],
    eth13:['13th Month Pay','Your statutory year-end benefit'],
    eleave:['My Leaves','File & track leave requests'],eshift:['Shift Change','Request a different shift or swap'],
    eann:['Announcements','Company bulletins'],eprof:['My Profile','Personal information']},
  renderNav(){const items=SESSION.role==='Employee'?this.navEmp:this.navAdmin;
    const pend=DB.leaves.filter(l=>l.status==='Pending').length;
    // Employees see the count of swaps waiting on *them*; Admin/HR see the approval queue.
    const shiftPend=SESSION.role==='Employee'
      ?(DB.shiftRequests||[]).filter(r=>r.status==='Awaiting partner'&&r.withEmpId===SESSION.empId).length
      :(DB.shiftRequests||[]).filter(r=>r.status==='Pending').length;
    const bdg=k=>(k==='leave'&&pend)?pend:((k==='shift'||k==='eshift')&&shiftPend)?shiftPend:0;
    $('#nav').innerHTML='<div class="sec">Menu</div>'+items.map(([k,l,ic])=>
      `<a href="#" data-k="${k}" class="${k===this.cur?'on':''}" onclick="Router.go('${k}');return false">${I(ic)}<span>${l}</span>${bdg(k)?`<span class="bdg">${bdg(k)}</span>`:''}</a>`).join('')},
  go(k){this.cur=k;this.renderNav();const[t,c]=this.titles[k]||[k,''];
    $('#topTitle').textContent=t;$('#topCrumb').textContent='PayrollX · '+c;UI.closePops();UI.toggleDrawer(false);
    const host=$('#page');host.innerHTML=`<div class="pg">${Pages[k]?Pages[k]():'<div class="empty">Page not found</div>'}</div>`;
    const root=host.firstElementChild;UI.applyFX(root);Pages[k+'_after']&&Pages[k+'_after'](root);
    host.scrollTop=0;window.scrollTo({top:0})}
};
const Pages={};

/* ================= QR CODE + helpers =================
   Real QR (ISO/IEC 18004) — byte mode, error correction level M, versions 1–6.
   Version 6 holds 106 bytes, far more than any code we emit, and staying under 7
   means no version-information block is needed. Payloads are ASCII-prefixed so a
   handheld scanner types something the Verify Code page can parse unambiguously. */
const QR_EMP='PAYROLLX:EMP:',QR_SLIP='PAYROLLX:SLIP:';
const QRC=(()=>{
  const VER={1:[26,10,1],2:[44,16,1],3:[70,26,1],4:[100,18,2],5:[134,24,2],6:[172,16,4]};/* [total codewords, EC per block, blocks] */
  const ALIGN={1:[],2:[6,18],3:[6,22],4:[6,26],5:[6,30],6:[6,34]};
  /* GF(256) tables, primitive polynomial x^8+x^4+x^3+x^2+1 */
  const EXP=new Uint8Array(512),LOG=new Uint8Array(256);
  for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}
  for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
  const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0;
  const gen=n=>{let g=[1];for(let i=0;i<n;i++){const t=new Array(g.length+1).fill(0);
    for(let j=0;j<g.length;j++){t[j]^=g[j];t[j+1]^=mul(g[j],EXP[i])}g=t}return g};
  const ecOf=(blk,n)=>{const g=gen(n),r=new Array(n).fill(0);
    for(const b of blk){const f=b^r[0];r.shift();r.push(0);
      if(f)for(let i=0;i<n;i++)r[i]^=mul(g[i+1],f)}
    return r};
  const MASK=[(i,j)=>(i+j)%2===0,(i,j)=>i%2===0,(i,j)=>j%3===0,(i,j)=>(i+j)%3===0,
    (i,j)=>(((i/2)|0)+((j/3)|0))%2===0,(i,j)=>(i*j)%2+(i*j)%3===0,
    (i,j)=>((i*j)%2+(i*j)%3)%2===0,(i,j)=>((i+j)%2+(i*j)%3)%2===0];
  /* Data + EC codewords, interleaved. Every block is equal length at level M v1–6. */
  function codewords(bytes,v){
    const[tot,ecn,nb]=VER[v],dataCW=tot-ecn*nb,per=dataCW/nb,bits=[];
    const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>i)&1)};
    put(4,4);put(bytes.length,8);for(const b of bytes)put(b,8);
    for(let i=0;i<4&&bits.length<dataCW*8;i++)bits.push(0);
    while(bits.length%8)bits.push(0);
    const dc=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=(b<<1)|bits[i+j];dc.push(b)}
    for(let i=0;dc.length<dataCW;i++)dc.push(i%2?0x11:0xec);
    const db=[],eb=[];
    for(let b=0;b<nb;b++){const blk=dc.slice(b*per,(b+1)*per);db.push(blk);eb.push(ecOf(blk,ecn))}
    const out=[];
    for(let i=0;i<per;i++)for(let b=0;b<nb;b++)out.push(db[b][i]);
    for(let i=0;i<ecn;i++)for(let b=0;b<nb;b++)out.push(eb[b][i]);
    return out}
  function build(v,mask,data){
    const n=v*4+17,m=Array.from({length:n},()=>new Array(n).fill(null));
    const finder=(r,c)=>{for(let dr=-1;dr<=7;dr++)for(let dc=-1;dc<=7;dc++){
      const y=r+dr,x=c+dc;if(y<0||y>=n||x<0||x>=n)continue;
      m[y][x]=(dr>=0&&dr<=6&&(dc===0||dc===6))||(dc>=0&&dc<=6&&(dr===0||dr===6))||(dr>=2&&dr<=4&&dc>=2&&dc<=4)}};
    finder(0,0);finder(n-7,0);finder(0,n-7);
    const ap=ALIGN[v];
    for(const r of ap)for(const c of ap){if(m[r][c]!==null)continue;
      for(let dr=-2;dr<=2;dr++)for(let dc=-2;dc<=2;dc++)
        m[r+dr][c+dc]=Math.abs(dr)===2||Math.abs(dc)===2||(dr===0&&dc===0)}
    for(let i=8;i<n-8;i++){if(m[i][6]===null)m[i][6]=i%2===0;if(m[6][i]===null)m[6][i]=i%2===0}
    /* 15-bit BCH format info — level M is 00, so the value is just the mask */
    const f=mask;let d=f<<10;
    for(let i=4;i>=0;i--)if(d&(1<<(i+10)))d^=0x537<<i;
    const fb=((f<<10)|d)^0x5412;
    for(let i=0;i<15;i++){const on=((fb>>i)&1)===1;
      m[i<6?i:i<8?i+1:n-15+i][8]=on;
      m[8][i<8?n-1-i:i<9?15-i:14-i]=on}
    m[n-8][8]=true;
    /* Zig-zag data placement, two columns at a time, skipping the vertical timing line */
    let dir=-1,row=n-1,bi=0;
    for(let col=n-1;col>0;col-=2){if(col===6)col--;
      for(;;){
        for(let c=0;c<2;c++){const cc=col-c;if(m[row][cc]!==null)continue;
          let on=bi<data.length*8&&((data[bi>>3]>>(7-(bi&7)))&1)===1;
          if(MASK[mask](row,cc))on=!on;
          m[row][cc]=on;bi++}
        row+=dir;if(row<0||row>=n){row-=dir;dir=-dir;break}}}
    return m}
  /* Standard four penalty rules — the lowest-scoring mask scans most reliably */
  function penalty(m){
    const n=m.length;let p=0,dark=0;const rows=[],cols=[];
    for(let i=0;i<n;i++){const r=[],c=[];
      for(let j=0;j<n;j++){r.push(m[i][j]?1:0);c.push(m[j][i]?1:0);if(m[i][j])dark++}
      rows.push(r);cols.push(c)}
    const lines=rows.concat(cols);
    for(const l of lines){let run=1;
      for(let k=1;k<=l.length;k++){
        if(k<l.length&&l[k]===l[k-1])run++;else{if(run>=5)p+=run-2;run=1}}}
    for(let i=0;i<n-1;i++)for(let j=0;j<n-1;j++){const a=m[i][j];
      if(a===m[i][j+1]&&a===m[i+1][j]&&a===m[i+1][j+1])p+=3}
    for(const l of lines){const s=l.join('');
      for(const pat of['10111010000','00001011101']){
        let k=s.indexOf(pat);while(k>=0){p+=40;k=s.indexOf(pat,k+1)}}}
    p+=Math.floor(Math.abs(dark*100/(n*n)-50)/5)*10;
    return p}
  function matrix(text){
    const bytes=Array.from(new TextEncoder().encode(String(text??'')));
    let v=0;for(const k of[1,2,3,4,5,6]){const[t,e,b]=VER[k];if(t-e*b-2>=bytes.length){v=k;break}}
    if(!v)return null;
    const data=codewords(bytes,v);
    let best=null,bp=Infinity;
    for(let k=0;k<8;k++){const m=build(v,k,data),s=penalty(m);if(s<bp){bp=s;best=m}}
    return best}
  return{matrix};
})();
/* Draws onto a canvas at `scale` CSS px per module, supersampled so print stays sharp. */
function drawQR(cv,text,scale=3,quiet=4){
  const m=QRC.matrix(text);if(!m)return;
  const n=m.length,ss=4,side=(n+quiet*2)*scale,u=scale*ss;
  cv.width=cv.height=side*ss;cv.style.width=cv.style.height=side+'px';
  const c=cv.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#0d1b2e';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])c.fillRect((x+quiet)*u,(y+quiet)*u,u,u)}
/* Same code as a PNG data URL, for QRs that live inside generated HTML (payslips, print, email). */
function qrPNG(text,scale=6,quiet=4){
  const m=QRC.matrix(text);if(!m)return'';
  const n=m.length,side=(n+quiet*2)*scale,cv=document.createElement('canvas');
  cv.width=cv.height=side;const c=cv.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,side,side);c.fillStyle='#000';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y][x])c.fillRect((x+quiet)*scale,(y+quiet)*scale,scale,scale);
  return cv.toDataURL('image/png')}
const active=()=>DB.employees.filter(e=>!e.archived);
const empById=id=>DB.employees.find(e=>e.id===id)||{first:'(removed)',last:'',empNo:'—',dept:'—',pos:'—',hue:220,allowances:{}};
const monthRunsOf=(mi,inclDraft)=>DB.payrollRuns.filter(r=>r.period.month===mi&&(inclDraft||r.status!=='Draft'));

/* ================= FACE ID (face-api.js, lazy-loaded from CDN) ================= */
function loadScript(src){return new Promise((res,rej)=>{
  if(document.querySelector('script[src="'+src+'"]'))return res();
  const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('Failed to load '+src));
  document.head.appendChild(s)})}
const FaceAuth={
  FACE_CDN:'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/dist/face-api.min.js',
  MODEL_URL:'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model',
  modelsPromise:null,
  loadModels(){
    if(!this.modelsPromise)this.modelsPromise=(async()=>{
      await loadScript(this.FACE_CDN);
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(this.MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(this.MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(this.MODEL_URL)]);
    })();
    return this.modelsPromise},
  async startCamera(videoEl){
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}});
    videoEl.srcObject=stream;await videoEl.play();return stream},
  stopCamera(stream){stream?.getTracks().forEach(t=>t.stop())},
  async descriptorFromVideo(videoEl){
    const det=await faceapi.detectSingleFace(videoEl,new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceDescriptor();
    return det?Array.from(det.descriptor):null},
  distance(a,b){return faceapi.euclideanDistance(a,b)},
  allEnrolled(){
    const arr=[];
    DB.users.forEach(u=>u.faceDescriptor&&arr.push({kind:'user',ref:u,descriptor:u.faceDescriptor}));
    DB.employees.forEach(e=>!e.archived&&e.faceDescriptor&&arr.push({kind:'employee',ref:e,descriptor:e.faceDescriptor}));
    return arr}
};

/* ================= ADMIN · DASHBOARD ================= */
Pages.dash=()=>{
  const emps=active(),today=todayISO(),mi=today.slice(0,7);
  const rec=id=>DB.attendance[id]?.[today];
  const presentT=emps.filter(e=>rec(e.id)?.status==='present').length;
  const leaveT=emps.filter(e=>rec(e.id)?.status==='leave').length;
  const absentT=emps.filter(e=>rec(e.id)?.status==='absent').length;
  const pend=DB.leaves.filter(l=>l.status==='Pending');
  const nets={};for(let m=1;m<=7;m++){const k='2026-'+pad(m);nets[k]=r2(monthRunsOf(k).reduce((a,r)=>a+r.totals.net,0))}
  const netThis=nets[mi]||0,netPrev=nets['2026-'+pad(+mi.slice(5)-1)]||0;
  const dNet=netPrev?((netThis-netPrev)/netPrev*100):0;
  let otM=0,lateM=0;for(const e of emps){const a=DB.attendance[e.id]||{};
    for(const d in a){if(d.slice(0,7)===mi){otM+=a[d].otHrs||0;if(a[d].lateMins>0)lateM++}}}
  const mr=monthRunsOf(mi);
  const govM=r2(mr.reduce((a,r)=>a+r.totals.sss+r.totals.phic+r.totals.hdmf,0));
  const taxM=r2(mr.reduce((a,r)=>a+r.totals.tax,0));
  const loansM=r2(mr.reduce((a,r)=>a+r.items.reduce((x,i)=>x+(i.ded.loans||0),0),0));
  const th13=r2(DB.payrollRuns.filter(r=>r.status!=='Draft'&&r.period.month<=mi).reduce((a,r)=>a+r.items.reduce((x,i)=>x+(i.earn.basic||0),0),0)/12);
  const upHol=DB.settings.holidays.filter(h=>h.date>=today).slice(0,3);
  const bdays=emps.filter(e=>e.bday&&e.bday.slice(5,7)===mi.slice(5)).sort((a,b)=>a.bday.slice(8)-b.bday.slice(8));
  const anns=DB.announcements.slice(0,3),aud=DB.audit.slice(0,6);
  const sparkNet=Object.values(nets);
  return `
  <div class="phead"><div><h2>Good day, ${esc(SESSION.name.split(' ')[0])} ⚓</h2><div class="sub">${fmtDL(today)} · ${DB.settings.company.name}</div></div>
    <div class="acts"><button class="btn ghost sm" onclick="Pages.empForm()">${I('plus')} Add employee</button>
    <button class="btn sm" onclick="Router.go('pay')">${I('cash')} Run payroll</button></div></div>
  <div class="g g4 tiltwrap">
    <div class="card stat hov tilt"><div class="ic">${I('users')}</div><div class="lb">Active employees</div>
      <div class="vl num" data-cnt="${emps.length}">0</div><div class="ft">${presentT} present today</div></div>
    <div class="card stat hov tilt"><div class="ic blue">${I('clock')}</div><div class="lb">Present today</div>
      <div class="vl num" data-cnt="${presentT}">0</div><div class="ft"><span class="delta ${absentT?'dn':'up'}">${absentT} absent</span> ${leaveT} on leave</div></div>
    <div class="card stat hov tilt"><div class="ic brass">${I('cash')}</div><div class="lb">Net payroll · ${MS[+mi.slice(5)-1]}</div>
      <div class="vl num" data-cnt="${netThis}" data-fmt="peso">0</div>
      <div class="ft"><span class="delta ${dNet>=0?'up':'dn'}">${dNet>=0?'▲':'▼'} ${Math.abs(dNet).toFixed(1)}%</span> vs last month</div>
      <div class="spark">${Charts.spark(sparkNet,'#f0b64a')}</div></div>
    <div class="card stat hov tilt"><div class="ic vio">${I('plane')}</div><div class="lb">Pending leaves</div>
      <div class="vl num" data-cnt="${pend.length}">0</div><div class="ft">${pend[0]?esc(empName(empById(pend[0].empId)))+' · '+pend[0].type:'All caught up'}</div></div>
  </div>
  <div class="g g4 mt14">
    <div class="card stat hov"><div class="ic">${I('timer')}</div><div class="lb">OT hours · month</div><div class="vl num" data-cnt="${r2(otM)}">0</div><div class="ft">approved overtime</div></div>
    <div class="card stat hov"><div class="ic bad">${I('alert')}</div><div class="lb">Late instances</div><div class="vl num" data-cnt="${lateM}">0</div><div class="ft">this month</div></div>
    <div class="card stat hov"><div class="ic blue">${I('shield')}</div><div class="lb">Gov. EE remitted</div><div class="vl num" data-cnt="${govM}" data-fmt="peso">0</div><div class="ft">SSS + PhilHealth + Pag-IBIG</div></div>
    <div class="card stat hov"><div class="ic brass">${I('wallet')}</div><div class="lb">13th-month accrual</div><div class="vl num" data-cnt="${th13}" data-fmt="peso">0</div><div class="ft">estimated YTD ÷ 12</div></div>
  </div>
  <div class="g g23 mt14">
    <div class="card pad hov"><div class="chead"><div><div class="ct">Monthly payroll expenses</div><div class="cs">Net pay released · Jan–Jul 2026</div></div>
      <span class="chip brass">${pes0(sparkNet.reduce((a,b)=>a+b,0))} YTD</span></div><div id="chMonthly"></div></div>
    <div class="card pad hov"><div class="chead"><div><div class="ct">Deduction mix</div><div class="cs">${MN[+mi.slice(5)-1]} 2026</div></div></div>
      <div id="chDonut"></div>
      <div class="legend" id="chDonutLg"></div></div>
  </div>
  <div class="g g32 mt14">
    <div class="card pad hov"><div class="chead"><div><div class="ct">Upcoming</div><div class="cs">Holidays & celebrants</div></div></div>
      ${upHol.map(h=>`<div class="kv"><span class="k">${I('cal','width:14px;height:14px;display:inline-block;vertical-align:-2px')} ${esc(h.name)}</span><span class="v">${fmtD(h.date)} <span class="chip ${h.type==='regular'?'info':'vio'}" style="margin-left:6px">${h.type}</span></span></div>`).join('')}
      ${bdays.length?'<div class="hr"></div>'+bdays.map(b=>`<div class="kv"><span class="k">${I('heart','width:14px;height:14px;display:inline-block;vertical-align:-2px;color:var(--vio)')} ${esc(empName(b))}</span><span class="v">${MS[+b.bday.slice(5,7)-1]} ${+b.bday.slice(8)} 🎂</span></div>`).join(''):''}
    </div>
    <div class="card pad hov"><div class="chead"><div><div class="ct">Attendance pulse</div><div class="cs">Headcount present · last 10 working days</div></div></div><div id="chAtt"></div></div>
  </div>
  <div class="g g2 mt14">
    <div class="card pad hov"><div class="chead"><div><div class="ct">Announcements</div><div class="cs">Latest bulletins</div></div>
      <button class="btn xs ghost" onclick="Router.go('ann')">View all</button></div>
      ${anns.map(a=>`<div class="nitem"><div class="nic" style="background:rgba(240,182,74,.13);color:var(--brass)">${I('mega')}</div>
        <div><div class="nt">${esc(a.title)}</div><div class="nb">${esc(a.body)}</div><div class="na">${fmtD(a.date)} · ${esc(a.by)}</div></div></div>`).join('')||'<div class="empty">No announcements</div>'}
    </div>
    <div class="card pad hov"><div class="chead"><div><div class="ct">Recent activity</div><div class="cs">Audit trail</div></div>
      <button class="btn xs ghost" onclick="Router.go('aud')">Open log</button></div>
      ${aud.map(a=>`<div class="nitem"><div class="nic">${I('shield')}</div><div><div class="nt">${esc(a.action)}</div><div class="nb">${esc(a.detail)}</div><div class="na">${esc(a.who)} · ${timeAgo(a.at)}</div></div></div>`).join('')}
    </div>
  </div>`;
};
Pages.dash_after=root=>{
  const mi=todayISO().slice(0,7);
  const labels=[],vals=[];for(let m=1;m<=7;m++){labels.push(MS[m-1]);vals.push(r2(monthRunsOf('2026-'+pad(m)).reduce((a,r)=>a+r.totals.net,0)))}
  Charts.bar($('#chMonthly'),labels,vals,{});
  const mr=monthRunsOf(mi);
  const segs=[['SSS','#2dd4bf',mr.reduce((a,r)=>a+r.totals.sss,0)],['PhilHealth','#5ea3ff',mr.reduce((a,r)=>a+r.totals.phic,0)],
    ['Pag-IBIG','#a78bfa',mr.reduce((a,r)=>a+r.totals.hdmf,0)],['Tax','#f0b64a',mr.reduce((a,r)=>a+r.totals.tax,0)],
    ['Loans/CA','#ff6b7a',mr.reduce((a,r)=>a+r.items.reduce((x,i)=>x+(i.ded.loans||0),0),0)]]
    .map(([label,color,value])=>({label,color,value:r2(value)})).filter(s=>s.value>0);
  Charts.donut($('#chDonut'),segs,{center:pes0(segs.reduce((a,b)=>a+b.value,0))});
  $('#chDonutLg').innerHTML=segs.map(s=>`<span><i style="background:${s.color}"></i>${s.label} · ${pes0(s.value)}</span>`).join('');
  const days=[],counts=[];let d=parseD(todayISO());
  while(days.length<10){const ds=iso(d),dw=d.getDay();
    if(dw>0&&dw<6&&!holOf(ds)){days.unshift(MS[d.getMonth()]+' '+d.getDate());
      counts.unshift(active().filter(e=>DB.attendance[e.id]?.[ds]?.status==='present').length)}
    d.setDate(d.getDate()-1)}
  Charts.line($('#chAtt'),days.map(s=>s.split(' ')[1]),counts,{color:'#5ea3ff',fmt:v=>v+' present',h:190});
};

/* ================= ADMIN · EMPLOYEES ================= */
Pages.emp=()=>{
  const depts=[...new Set(DB.employees.map(e=>e.dept))].sort();
  return `
  <div class="phead"><div><h2>Employees</h2><div class="sub">${active().length} active · ${DB.employees.filter(e=>e.archived).length} archived</div></div>
    <div class="acts">
      <label class="btn ghost sm" style="cursor:pointer">${I('up')} Import CSV<input type="file" accept=".csv" style="display:none" onchange="Pages.empImport(this)"></label>
      <button class="btn ghost sm" onclick="Pages.empExport()">${I('dl')} Export CSV</button>
      <button class="btn sm" onclick="Pages.empForm()">${I('plus')} Add employee</button></div></div>
  <div class="card pad mb14"><div class="fx wrap">
    <div class="srch" style="min-width:240px;flex:1">${I('search')}<input id="empQ" placeholder="Search name, employee no., position…" oninput="Pages.empFilter()"></div>
    <select id="empDept" class="fldsel" onchange="Pages.empFilter()" style="padding:9px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel)"><option value="">All departments</option>${depts.map(d=>`<option>${esc(d)}</option>`).join('')}</select>
    <select id="empStat" onchange="Pages.empFilter()" style="padding:9px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel)"><option value="">All statuses</option><option>Regular</option><option>Probationary</option><option>Contractual</option><option>Intern</option><option>Resigned</option><option>Archived</option></select>
  </div></div>
  <div class="card tblwrap"><table class="tbl"><thead><tr><th>Employee</th><th>Position / Dept</th><th>Type</th><th class="right">Base pay</th><th>Status</th><th>Gov. IDs</th><th class="right">Actions</th></tr></thead>
  <tbody id="empRows"></tbody></table></div>`;
};
Pages.emp_after=()=>Pages.empFilter();
Pages.empFilter=()=>{
  const q=($('#empQ')?.value||'').toLowerCase(),dp=$('#empDept')?.value||'',st=$('#empStat')?.value||'';
  let list=DB.employees.filter(e=>st==='Archived'?e.archived:!e.archived);
  if(dp)list=list.filter(e=>e.dept===dp);
  if(st&&st!=='Archived')list=list.filter(e=>e.status===st);
  if(q)list=list.filter(e=>(empName(e)+' '+e.empNo+' '+e.pos+' '+e.dept).toLowerCase().includes(q));
  const chipOf=s=>({Regular:'ok',Probationary:'warn',Contractual:'info',Intern:'vio',Resigned:'mut'}[s]||'mut');
  $('#empRows').innerHTML=list.map(e=>`<tr>
    <td><div class="who">${avHTML(empName(e),e.hue,'',e.photo)}<div><div class="nm">${esc(empName(e))}</div><div class="sb2">${e.empNo}</div></div></div></td>
    <td><div class="b7" style="font-size:12.8px">${esc(e.pos)}</div><div class="xs2 mut">${esc(e.dept)}</div></td>
    <td><span class="chip ${e.salaryType==='Monthly'?'info':'brass'}">${e.salaryType}</span></td>
    <td class="money">${e.salaryType==='Monthly'?peso(e.monthly)+'<div class="xs2 mut" style="font-weight:400">per month</div>':peso(e.daily||e.hourly)+'<div class="xs2 mut" style="font-weight:400">per '+(e.salaryType==='Daily'?'day':'hour')+'</div>'}</td>
    <td><span class="chip ${e.archived?'mut':chipOf(e.status)}">${e.archived?'Archived':e.status}</span></td>
    <td class="xs2 mut" style="font-family:ui-monospace,monospace">TIN ${esc(e.tin||'—')}<br>SSS ${esc(e.sss||'—')}</td>
    <td><div class="rowacts">
      <button class="icobtn" title="Digital ID" onclick="Pages.empID('${e.id}')">${I('id')}</button>
      <button class="icobtn" title="Edit" onclick="Pages.empForm('${e.id}')">${I('edit')}</button>
      ${e.archived
        ?`<button class="btn xs soft" title="Restore this employee" onclick="Pages.empArchive('${e.id}')">${I('refresh')} Restore</button>`
        :`<button class="icobtn" title="Archive" onclick="Pages.empArchive('${e.id}')">${I('box')}</button>`}
      <button class="icobtn" title="Delete" style="color:var(--bad)" onclick="Pages.empDelete('${e.id}')">${I('trash')}</button>
    </div></td></tr>`).join('')||'<tr><td colspan="7"><div class="empty"><div class="big">🌊</div>No employees match your filters</div></td></tr>';
};
const GOV_LEN={tin:9,sss:10,phic:12,hdmf:12};
const GOV_LB={tin:'TIN',sss:'SSS',phic:'PhilHealth',hdmf:'Pag-IBIG'};
function govNumError(vals){
  for(const k of Object.keys(GOV_LEN)){
    const digits=(vals[k]||'').replace(/\D/g,'');
    if(digits&&digits.length!==GOV_LEN[k])
      return GOV_LB[k]+' must be exactly '+GOV_LEN[k]+' digits (currently '+digits.length+').';
  }
  return null;
}
Pages.empForm=id=>{
  const e=id?DB.employees.find(x=>x.id===id):null;
  const v=k=>esc(e?.[k]??'');const a=k=>e?.allowances?.[k]??0;
  const F=(lab,inner,full)=>`<div class="fld ${full?'full':''}"><label>${lab}</label><div class="in">${inner}</div></div>`;
  const inp=(k,ph,type,val)=>`<input id="f_${k}" type="${type||'text'}" placeholder="${ph||''}" value="${val!==undefined?val:v(k)}">`;
  const sel=(k,opts,cur)=>`<select id="f_${k}">${opts.map(o=>`<option ${o===(cur??e?.[k])?'selected':''}>${o}</option>`).join('')}</select>`;
  Pages._empPhoto=e?.photo||null;Pages._empPhotoName=e?empName(e):'New Employee';Pages._empPhotoHue=e?.hue??200;
  UI.modal(`<div class="mhead"><div><h3>${e?'Edit employee':'New employee'}</h3><div class="cs">${e?e.empNo:'A new employee number will be assigned'}</div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody"><div class="fx mb14" style="gap:16px">
    <div id="empPhotoWrap" style="position:relative;flex:0 0 auto">${Pages.empPhotoWrapHTML(Pages._empPhotoName,Pages._empPhotoHue,Pages._empPhoto)}</div>
    <div class="xs2 mut">Profile picture<br>Square photo recommended · JPG/PNG</div>
  </div>
  <div class="frm">
    ${F('First name',inp('first','Juan'))}${F('Last name',inp('last','Dela Cruz'))}
    ${F('Position',inp('pos','e.g. Instructor'))}${F('Department',inp('dept','e.g. Training'))}
    ${F('Employment status',sel('status',['Regular','Probationary','Contractual','Intern','Resigned']))}
    ${F('Salary type',`<select id="f_salaryType" onchange="Pages.empRateVis()">${['Monthly','Daily','Hourly'].map(o=>`<option ${o===(e?.salaryType||'Monthly')?'selected':''}>${o}</option>`).join('')}</select>`)}
    ${F('Monthly rate (₱)',inp('monthly','',' number',e?.monthly??''))}
    ${F('Daily rate (₱)',inp('daily','','number',e?.daily??''))}
    ${F('Hourly rate (₱)',inp('hourly','','number',e?.hourly??''))}
    <div class="full"><div class="hr" style="margin:2px 0"></div><div class="xs2 mut b7" style="letter-spacing:.08em;text-transform:uppercase">Monthly allowances</div></div>
    ${F('Meal (₱)',inp('al_meal','','number',a('meal')))}
    <div class="full"><div class="hr" style="margin:2px 0"></div><div class="xs2 mut b7" style="letter-spacing:.08em;text-transform:uppercase">Government numbers</div></div>
    ${F('TIN',inp('tin','000-000-000'))}${F('SSS No.',inp('sss','00-0000000-0'))}
    ${F('PhilHealth No.',inp('phic','00-000000000-0'))}${F('Pag-IBIG MID',inp('hdmf','0000-0000-0000'))}
    <div class="full"><div class="hr" style="margin:2px 0"></div><div class="xs2 mut b7" style="letter-spacing:.08em;text-transform:uppercase">Personal & contact</div></div>
    ${F('Birthday',inp('bday','','date'))}${F('Gender',sel('gender',['Male','Female','Prefer not to say']))}
    ${F('Civil status',sel('civil',['Single','Married','Widowed','Separated']))}${F('Date hired',inp('dateHired','','date'))}
    ${F('Email',inp('email','name@oceanwide.ph'))}${F('Phone',inp('phone','09xx xxx xxxx'))}
    ${F('Address',inp('address','Street, City'),1)}
    ${F('Emergency contact',`<input id="f_emname" placeholder="Name" value="${esc(e?.emerg?.name||'')}">`)}
    ${F('Emergency phone',`<input id="f_emphone" placeholder="09xx" value="${esc(e?.emerg?.phone||'')}">`)}
    ${F('Payout method',sel('bankm',['Bank','GCash','Maya','Cash'],e?.bank?.method))}
    ${F('Account no. / details',`<input id="f_bankacct" placeholder="Acct / mobile no." value="${esc(e?.bank?.acct||'')}">`)}
    ${F('Portal password',`<input id="f_pass" value="${esc(e?.pass||'omsc123')}">`)}${F('Supervisor',inp('supervisor','Name'))}
  </div></div>
  <div class="mfoot"><button class="btn ghost sm" onclick="UI.closeModal()">Cancel</button>
    <button class="btn sm" onclick="Pages.empSave('${id||''}')">${I('check')} ${e?'Save changes':'Add employee'}</button></div>`,true);
  Pages.empRateVis();
};
Pages.empPhotoWrapHTML=(name,hue,photo)=>`${avHTML(name,hue,'xl',photo)}
  <label class="icobtn" style="position:absolute;right:-4px;bottom:-4px;width:26px;height:26px;background:var(--teal);color:#03141c;cursor:pointer" title="Upload photo">${I('edit')}<input type="file" accept="image/*" style="display:none" onchange="Pages.empPhotoPick(this)"></label>`;
Pages.empPhotoPick=input=>{const f=input.files[0];if(!f)return;
  readPhotoToDataURL(f,dataURL=>{Pages._empPhoto=dataURL;
    $('#empPhotoWrap').innerHTML=Pages.empPhotoWrapHTML(Pages._empPhotoName,Pages._empPhotoHue,dataURL)})};
Pages.empRateVis=()=>{const t=$('#f_salaryType').value;
  const show=(k,on)=>{$('#f_'+k).closest('.fld').style.display=on?'':'none'};
  show('monthly',t==='Monthly');show('daily',t==='Daily');show('hourly',t==='Hourly')};
Pages.empSave=id=>{
  const g=k=>$('#f_'+k)?.value.trim();const n=k=>+($('#f_'+k)?.value||0);
  if(!g('first')||!g('last')||!g('pos')||!g('dept'))return UI.toast('err','Missing details','First name, last name, position and department are required.');
  const t=g('salaryType');const rate=t==='Monthly'?n('monthly'):t==='Daily'?n('daily'):n('hourly');
  if(!(rate>0))return UI.toast('err','Rate required','Enter a valid '+t.toLowerCase()+' rate.');
  const govErr=govNumError({tin:g('tin'),sss:g('sss'),phic:g('phic'),hdmf:g('hdmf')});
  if(govErr)return UI.toast('err','Invalid government number',govErr);
  let e,isNew=false;
  if(id){e=DB.employees.find(x=>x.id===id)}
  else{const nums=DB.employees.map(x=>+x.empNo.slice(-3)).filter(Number.isFinite);
    e={id:uid('e'),empNo:'OMSC-2026-'+pad(Math.max(0,...nums)+1).padStart(3,'0'),hue:Math.floor(Math.random()*360),archived:false,docs:[]};
    DB.employees.push(e);DB.attendance[e.id]={};isNew=true}
  Object.assign(e,{first:g('first'),last:g('last'),pos:g('pos'),dept:g('dept'),status:g('status'),salaryType:t,
    monthly:n('monthly')||undefined,daily:n('daily')||undefined,hourly:n('hourly')||undefined,
    allowances:{meal:n('al_meal')},
    tin:g('tin'),sss:g('sss'),phic:g('phic'),hdmf:g('hdmf'),bday:g('bday'),gender:g('gender'),civil:g('civil'),
    dateHired:g('dateHired'),email:g('email'),phone:g('phone'),address:g('address'),
    emerg:{name:$('#f_emname').value.trim(),phone:$('#f_emphone').value.trim()},
    bank:{method:g('bankm'),acct:$('#f_bankacct').value.trim()},pass:$('#f_pass').value||'omsc123',supervisor:g('supervisor')});
  if(Pages._empPhoto)e.photo=Pages._empPhoto;
  if(SESSION.empId===e.id)SESSION.photo=e.photo;
  saveDB();audit(id?'Employee updated':'Employee added',empName(e)+' ('+e.empNo+')');
  UI.toast('ok',id?'Employee updated':'Employee added',empName(e)+' · '+e.empNo);UI.closeModal();Router.go('emp');UI.renderChrome();
};
Pages.empArchive=id=>{const e=empById(id);e.archived=!e.archived;saveDB();
  audit(e.archived?'Employee archived':'Employee restored',empName(e));UI.toast('info',e.archived?'Archived':'Restored',empName(e));Pages.empFilter()};
Pages.empDelete=id=>{const e=empById(id);
  UI.confirm('Delete employee?','This permanently removes <b>'+esc(empName(e))+'</b> and their attendance records. Released payslips are kept for compliance.','Delete',()=>{
    DB.employees=DB.employees.filter(x=>x.id!==id);delete DB.attendance[id];
    DB.leaves=DB.leaves.filter(l=>l.empId!==id);DB.loans=DB.loans.filter(l=>l.empId!==id);
    saveDB();audit('Employee deleted',empName(e)+' ('+e.empNo+')');UI.toast('ok','Employee deleted',empName(e));Pages.empFilter()},true)};
Pages.empID=id=>{const e=empById(id);
  UI.modal(`<div class="mhead"><h3>Digital company ID</h3><button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody" style="display:flex;justify-content:center">
    <div style="width:330px;border-radius:20px;overflow:hidden;background:linear-gradient(150deg,#0a1830,#123054 55%,#0d5a66);border:1px solid rgba(255,255,255,.14);box-shadow:0 26px 60px -22px rgba(0,0,0,.7)">
      <div style="padding:16px 18px;display:flex;align-items:center;gap:10px;border-bottom:1px solid rgba(255,255,255,.12)">
        <img src="images/LOGO.png" alt="${esc(DB.settings.company.short||DB.settings.company.name)}" style="width:34px;height:34px;border-radius:50%;object-fit:contain;background:#fff">
        <div><div style="color:#eaf3ff;font-weight:700;font-size:13px">${esc(DB.settings.company.name)}</div><div style="color:#9db6d6;font-size:9.5px;letter-spacing:.2em">EMPLOYEE IDENTIFICATION</div></div></div>
      <div style="padding:18px;display:flex;gap:14px;align-items:center">
        ${avHTML(empName(e),e.hue,'xl',e.photo)}
        <div style="min-width:0"><div style="color:#fff;font-family:var(--font-d);font-weight:800;font-size:16.5px;line-height:1.2">${esc(empName(e))}</div>
        <div style="color:#8fd9d2;font-size:11.5px;font-weight:600;margin-top:3px">${esc(e.pos)}</div>
        <div style="color:#9db6d6;font-size:10.5px">${esc(e.dept)}</div>
        <div style="margin-top:7px;color:#f0b64a;font-family:ui-monospace,monospace;font-size:11.5px;letter-spacing:.06em">${e.empNo}</div></div></div>
      <div style="padding:0 18px 18px;display:flex;gap:14px;align-items:flex-end;justify-content:space-between">
        <div style="color:#9db6d6;font-size:9.6px;line-height:1.8">TIN&nbsp;&nbsp;${esc(e.tin||'—')}<br>SSS&nbsp;&nbsp;${esc(e.sss||'—')}<br>Valid thru 12·2026</div>
        <div style="background:#fff;padding:4px;border-radius:9px"><canvas id="idqr" style="display:block"></canvas></div></div>
    </div></div>
  <div class="mfoot"><span class="xs2 mut" style="margin-right:auto">Scan QR to verify: ${e.empNo}</span><button class="btn ghost sm" onclick="UI.closeModal()">Close</button></div>`);
  drawQR($('#idqr'),QR_EMP+e.empNo,3);
};
Pages.empExport=()=>{
  const cols=['empNo','first','last','pos','dept','status','salaryType','monthly','daily','hourly','tin','sss','phic','hdmf','bday','gender','civil','email','phone','address','dateHired','supervisor'];
  const rows=[cols.join(',')].concat(DB.employees.map(e=>cols.map(c=>csvCell(e[c]??'')).join(',')));
  download('oceanwide-employees.csv',rows.join('\n'),'text/csv');
  audit('Employees exported',DB.employees.length+' records → CSV');UI.toast('ok','Export ready','oceanwide-employees.csv downloaded')};
Pages.empImport=inp=>{const f=inp.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=()=>{try{
    const lines=String(rd.result).split(/\r?\n/).filter(l=>l.trim());const head=lines[0].split(',').map(s=>s.trim());
    const idx=k=>head.indexOf(k);let added=0;
    for(const ln of lines.slice(1)){const c=ln.split(',');const first=c[idx('first')],last=c[idx('last')];if(!first||!last)continue;
      const nums=DB.employees.map(x=>+x.empNo.slice(-3)).filter(Number.isFinite);
      DB.employees.push({id:uid('e'),empNo:'OMSC-2026-'+pad(Math.max(0,...nums)+1).padStart(3,'0'),first,last,
        pos:c[idx('pos')]||'Staff',dept:c[idx('dept')]||'Operations',status:c[idx('status')]||'Probationary',
        salaryType:c[idx('salaryType')]||'Monthly',monthly:+c[idx('monthly')]||undefined,daily:+c[idx('daily')]||undefined,hourly:+c[idx('hourly')]||undefined,
        tin:c[idx('tin')]||'',sss:c[idx('sss')]||'',phic:c[idx('phic')]||'',hdmf:c[idx('hdmf')]||'',
        allowances:{meal:0},pass:'omsc123',hue:Math.floor(Math.random()*360),archived:false,docs:[],
        emerg:{name:'',phone:''},bank:{method:'GCash',acct:''}});
      DB.attendance[DB.employees.at(-1).id]={};added++}
    saveDB();audit('Employees imported',added+' records from CSV');
    UI.toast(added?'ok':'err','Import finished',added+' employee(s) added');Router.go('emp');
  }catch(e){UI.toast('err','Import failed','Please use the exported CSV format.')}};
  rd.readAsText(f);inp.value=''};

/* ================= ADMIN · ATTENDANCE ================= */
Pages._att={m:todayISO().slice(0,7),emp:''};
Pages.att=()=>{
  return `<div class="phead"><div><h2>Attendance</h2><div class="sub">Daily time records, tardiness, OT & night differential</div></div>
    <div class="acts"><input type="month" id="attM" value="${Pages._att.m}" min="2026-06" max="2026-12" onchange="Pages._att.m=this.value;Pages.attRender()" style="padding:9px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel);color:var(--ink)">
    <select id="attE" onchange="Pages._att.emp=this.value;Pages.attRender()" style="padding:9px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel)">
      <option value="">All — monthly summary</option>${active().map(e=>`<option value="${e.id}" ${Pages._att.emp===e.id?'selected':''}>${esc(empName(e))}</option>`).join('')}</select></div></div>
  <div id="attBody"></div>`;
};
Pages.att_after=()=>Pages.attRender();
const locPin=loc=>loc?` <a href="https://www.google.com/maps?q=${loc.lat},${loc.lng}" target="_blank" rel="noopener" title="View location on map (±${loc.accuracy}m accuracy)" style="color:var(--teal);vertical-align:-2px">${I('pin','width:13px;height:13px')}</a>`:'';
Pages.attRender=()=>{
  const {m,emp}=Pages._att;const [y,mm]=m.split('-').map(Number);const last=new Date(y,mm,0).getDate();
  const from=m+'-01',to=m+'-'+pad(last);
  if(!emp){
    const rows=active().map(e=>{const s=summarize(e.id,from,to);
      return `<tr><td><div class="who">${avHTML(empName(e),e.hue,'',e.photo)}<div><div class="nm">${esc(empName(e))}</div><div class="sb2">${esc(e.pos)}</div></div></div></td>
      <td class="center num b7">${s.present}</td><td class="center num" style="color:${s.absent?'var(--bad)':'var(--mut)'}">${s.absent}</td>
      <td class="center num" style="color:${s.leave?'var(--blue)':'var(--mut)'}">${s.leave}</td>
      <td class="center num" style="color:${s.lateMins?'var(--warn)':'var(--mut)'}">${durm(s.lateMins)}</td>
      <td class="center num">${s.otHrs}h</td><td class="center num">${s.ndHrs}h</td>
      <td class="center num">${s.regW+s.spcW+s.restW}</td>
      <td><div class="rowacts"><button class="btn xs ghost" onclick="Pages._att.emp='${e.id}';$('#attE').value='${e.id}';Pages.attRender()">${I('eye')} Open DTR</button></div></td></tr>`}).join('');
    $('#attBody').innerHTML=`<div class="card tblwrap"><table class="tbl"><thead><tr><th>Employee</th><th class="center">Present</th><th class="center">Absent</th><th class="center">Leave</th><th class="center">Late</th><th class="center">OT</th><th class="center">Night diff</th><th class="center">Hol/Rest wkd</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
    return;
  }
  const e=empById(emp);const a=DB.attendance[emp]||{};let rows='';
  for(let d=1;d<=last;d++){const ds=m+'-'+pad(d);const dt=parseD(ds);if(dt>new Date()&&ds!==todayISO())continue;
    const r=a[ds];if(!r)continue;const hol=holOf(ds);
    const stChip=r.status==='present'?(r.workedHol?'<span class="chip brass">Worked holiday</span>':r.workedRest?'<span class="chip vio">Rest-day work</span>':'<span class="chip ok">Present</span>')
      :r.status==='absent'?'<span class="chip bad">Absent</span>':r.status==='leave'?'<span class="chip info">On leave</span>'
      :r.status==='holiday'?`<span class="chip brass">${hol?esc(hol.name):'Holiday'}</span>`:'<span class="chip mut">Rest day</span>';
    rows+=`<tr><td><div class="b7">${MS[dt.getMonth()]} ${d}</div><div class="xs2 mut">${DW[dt.getDay()]}</div></td>
      <td>${stChip}</td><td class="right num">${t12(r.in)}${SESSION.role!=='Employee'?locPin(r.inLoc):''}</td><td class="right num">${t12(r.out)}${SESSION.role!=='Employee'?locPin(r.outLoc):''}</td>
      <td class="right num" style="color:${r.lateMins?'var(--warn)':'var(--mut)'}">${durm(r.lateMins||0)}</td>
      <td class="right num" style="color:${r.utMins?'var(--warn)':'var(--mut)'}">${durm(r.utMins||0)}</td>
      <td class="right num">${r.otHrs||0}h</td><td class="right num">${r.ndHrs||0}h</td>
      <td><div class="rowacts">${SESSION.role!=='Employee'?`<button class="icobtn" onclick="Pages.attEdit('${emp}','${ds}')" title="Edit">${I('edit')}</button>`:''}</div></td></tr>`;
  }
  const s=summarize(emp,from,to);
  $('#attBody').innerHTML=`
  <div class="g g4 mb14">
    <div class="card stat"><div class="lb">Present</div><div class="vl num">${s.present}</div><div class="ft">of ${s.workdays} workdays</div></div>
    <div class="card stat"><div class="lb">Absent / Leave</div><div class="vl num">${s.absent} / ${s.leave}</div><div class="ft">this month</div></div>
    <div class="card stat"><div class="lb">Tardiness / UT</div><div class="vl num">${durm(s.lateMins)} / ${durm(s.utMins)}</div><div class="ft">accumulated</div></div>
    <div class="card stat"><div class="lb">OT / Night diff</div><div class="vl num">${s.otHrs}h / ${s.ndHrs}h</div><div class="ft">approved hours</div></div>
  </div>
  <div class="card tblwrap"><div class="chead" style="padding:15px 16px 0"><div><div class="ct">${esc(empName(e))} — DTR · ${MN[mm-1]} ${y}</div><div class="cs">${e.empNo} · ${esc(e.pos)}</div></div></div>
  <table class="tbl"><thead><tr><th>Date</th><th>Status</th><th class="right">Time in</th><th class="right">Time out</th><th class="right">Late</th><th class="right">UT</th><th class="right">OT</th><th class="right">ND</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
};
Pages.attEdit=(empId,ds)=>{
  const sk=shiftOn(empId,ds),sd=shiftDef(sk);
  const r=DB.attendance[empId]?.[ds]||{status:'present',in:sd.start,out:sd.end,otHrs:0,ndHrs:0,lateMins:0,utMins:0};
  UI.modal(`<div class="mhead"><div><h3>Edit record</h3><div class="cs">${esc(empName(empById(empId)))} · ${fmtDL(ds)}</div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody"><div class="frm">
    <div class="fld full"><label>Status</label><div class="in"><select id="ae_st">${['present','absent','leave','restday','holiday'].map(s=>`<option ${s===r.status?'selected':''}>${s}</option>`).join('')}</select></div></div>
    <div class="fld"><label>Time in</label><div class="in"><input id="ae_in" type="time" value="${r.in||''}"></div></div>
    <div class="fld"><label>Time out</label><div class="in"><input id="ae_out" type="time" value="${r.out||''}"></div></div>
    <div class="fld"><label>OT hours</label><div class="in"><input id="ae_ot" type="number" step="0.5" min="0" value="${r.otHrs||0}"></div></div>
    <div class="fld"><label>Night diff hours</label><div class="in"><input id="ae_nd" type="number" step="0.5" min="0" value="${r.ndHrs||0}"></div></div>
  </div><p class="xs2 mut mt10">Late and undertime are auto-computed against this employee's
    <b>${esc(sd.label)}</b> (${shiftHours(sk)}) when status is Present. The 12:00–1:00 PM lunch break is unpaid
    and never counted as late or undertime. Neither figure can exceed one day's paid hours (${durm(paidMins(sk))}).</p></div>
  <div class="mfoot"><button class="btn ghost sm" onclick="UI.closeModal()">Cancel</button>
    <button class="btn sm" onclick="Pages.attSave('${empId}','${ds}')">${I('check')} Save record</button></div>`);
};
Pages.attSave=(empId,ds)=>{
  const st=$('#ae_st').value,tin=$('#ae_in').value,tout=$('#ae_out').value;
  const rec={status:st,in:st==='present'?tin||null:null,out:st==='present'?tout||null:null,
    otHrs:+$('#ae_ot').value||0,ndHrs:+$('#ae_nd').value||0,lateMins:0,utMins:0,
    hol:holOf(ds)?.type||null,workedHol:st==='present'&&!!holOf(ds),workedRest:st==='present'&&[0,6].includes(parseD(ds).getDay())&&!holOf(ds)};
  if(st==='present'&&tin)rec.lateMins=lateFrom(toMin(tin),empId,ds);
  if(st==='present'&&tout&&!rec.otHrs)rec.utMins=undertimeFrom(toMin(tout),empId,ds);
  ({late:rec.lateMins,ut:rec.utMins}=dayPenalty(rec,empId,ds));
  DB.attendance[empId]=DB.attendance[empId]||{};DB.attendance[empId][ds]=rec;saveDB();
  audit('Attendance edited',empName(empById(empId))+' · '+ds+' → '+st);
  UI.toast('ok','Record saved',fmtD(ds)+' updated');UI.closeModal();Pages.attRender();
};

/* ================= ADMIN · PAYROLL ================= */
Pages.pay=()=>{
  const dm=todayISO().slice(0,7),dpd=periodDef(dm,'semi2');
  return `<div class="phead"><div><h2>Payroll</h2><div class="sub">Generate, approve and release pay runs</div></div></div>
  <div class="card pad mb14"><div class="chead"><div><div class="ct">Generate payroll</div><div class="cs">PH statutory tables auto-apply — SSS 15% · PhilHealth 5% · Pag-IBIG · BIR TRAIN withholding</div></div></div>
    <div class="fx wrap">
      <input type="month" id="pgM" value="${dm}" min="2026-01" max="2026-12" onchange="Pages.payDatesSync()" style="padding:10px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel);color:var(--ink)">
      <select id="pgT" onchange="Pages.payDatesSync()" style="padding:10px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel)">
        <option value="semi1">1st half (1–15)</option><option value="semi2" selected>2nd half (16–30/31)</option><option value="monthly">Monthly</option></select>
      <select id="pgD" style="padding:10px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel)">
        <option value="">All active employees</option>${[...new Set(active().map(e=>e.dept))].sort().map(d=>`<option>${esc(d)}</option>`).join('')}</select>
      <button class="btn sm" onclick="Pages.payGen()">${I('spark')} Generate run</button>
    </div>
    <div class="fx wrap mt10">
      <label class="xs2 mut">From <input type="date" id="pgFrom" value="${dpd.from}" style="padding:9px 11px;border-radius:11px;border:1px solid var(--line);background:var(--panel);color:var(--ink);margin-left:6px"></label>
      <label class="xs2 mut">To <input type="date" id="pgTo" value="${dpd.to}" style="padding:9px 11px;border-radius:11px;border:1px solid var(--line);background:var(--panel);color:var(--ink);margin-left:6px"></label>
      <label class="xs2 mut">Pay date <input type="date" id="pgPay" value="${dpd.payDate}" style="padding:9px 11px;border-radius:11px;border:1px solid var(--line);background:var(--panel);color:var(--ink);margin-left:6px"></label>
      <span class="xs2 mut">Dates auto-fill from month/half above, but are editable — override for short months, holiday-shifted pay dates, etc. · Gov. contributions are deducted on the ${DB.settings.govSched==='split'?'both halves (50/50)':'2nd cutoff'} · change in Settings</span>
    </div></div>
  <div class="card tblwrap"><table class="tbl"><thead><tr><th>Payroll No.</th><th>Period</th><th class="center">Emp.</th>
    <th class="right">Gross</th><th class="right">Deductions</th><th class="right">Net pay</th><th>Status</th><th class="right">Actions</th></tr></thead>
    <tbody>${DB.payrollRuns.slice().sort((a,b)=>b.createdAt-a.createdAt).map(r=>`<tr>
      <td class="b7" style="font-family:ui-monospace,monospace;font-size:12px">${r.payrollNo}</td>
      <td><div class="b7" style="font-size:12.8px">${r.period.label}</div><div class="xs2 mut">Pay date ${fmtD(r.period.payDate)}</div></td>
      <td class="center num">${r.items.length}</td>
      <td class="money">${peso(r.totals.gross)}</td><td class="money" style="color:var(--bad)">−${peso(r.totals.ded)}</td>
      <td class="money" style="color:var(--brass)">${peso(r.totals.net)}</td>
      <td>${(rel=>`<span class="chip ${r.status==='Released'?'ok':rel?'brass':r.status==='Approved'?'info':'warn'}">${
        r.status==='Released'?'Released · locked':rel?'Released '+rel+'/'+r.items.length:r.status}</span>`)(r.status==='Approved'?releasedCount(r):0)}</td>
      <td><div class="rowacts">
        <button class="btn xs ghost" onclick="Pages.payView('${r.id}')">${I('eye')} View</button>
        ${r.status==='Draft'?`<button class="btn xs soft" onclick="Pages.payApprove('${r.id}')">${I('check')} Approve</button>
          <button class="icobtn" style="color:var(--bad)" title="Delete draft" onclick="Pages.payDelete('${r.id}')">${I('trash')}</button>`:''}
        ${r.status==='Approved'?`<button class="btn xs brass" onclick="Pages.payView('${r.id}')">${I('send')} Review & release</button>`:''}
      </div></td></tr>`).join('')}</tbody></table></div>`;
};
Pages.payDatesSync=()=>{
  const m=$('#pgM').value,t=$('#pgT').value,pd=periodDef(m,t);
  $('#pgFrom').value=pd.from;$('#pgTo').value=pd.to;$('#pgPay').value=pd.payDate;
};
Pages.payGen=()=>{
  const m=$('#pgM').value,t=$('#pgT').value,dep=$('#pgD').value;
  const from=$('#pgFrom').value,to=$('#pgTo').value,payDate=$('#pgPay').value;
  if(!from||!to||!payDate)return UI.toast('err','Missing dates','From, To and Pay date are all required.');
  if(from>to)return UI.toast('err','Invalid range','From date must be on or before the To date.');
  const pd=periodDef(m,t);
  pd.from=from;pd.to=to;pd.payDate=payDate;
  pd.label=t==='monthly'?pd.label:fmtD(from)+' – '+fmtD(to);
  const ids=active().filter(e=>!dep||e.dept===dep).map(e=>e.id);
  if(!ids.length)return UI.toast('err','No employees','No active employees match that scope.');
  const dupe=DB.payrollRuns.find(r=>r.period.month===m&&r.period.type===t);
  const doGen=()=>{if(dupe&&dupe.status==='Draft')DB.payrollRuns=DB.payrollRuns.filter(r=>r.id!==dupe.id);
    const run=makeRun(pd,ids,'Draft');run.createdBy=SESSION.name;DB.payrollRuns.push(run);saveDB();
    audit('Payroll generated',run.payrollNo+' · '+pd.label+' · '+ids.length+' employees');
    UI.toast('ok','Draft generated',pd.label+' · net '+pes0(run.totals.net));Router.go('pay');
    setTimeout(()=>Pages.payView(run.id),150)};
  if(dupe&&dupe.status!=='Draft')return UI.toast('err','Period already processed',dupe.payrollNo+' is '+dupe.status+'.');
  if(dupe)UI.confirm('Replace existing draft?',dupe.payrollNo+' already exists as a draft. Generate a fresh computation?','Replace draft',doGen);
  else doGen();
};
Pages.payView=id=>{
  const r=DB.payrollRuns.find(x=>x.id===id);if(!r)return;
  const relN=releasedCount(r),partial=r.status==='Approved'&&relN>0;
  UI.modal(`<div class="mhead"><div><h3>${r.period.label}</h3><div class="cs">${r.payrollNo} · ${r.items.length} employees · <span class="chip ${r.status==='Released'?'ok':partial?'brass':r.status==='Approved'?'info':'warn'}" style="vertical-align:1px">${partial?'Partially released '+relN+'/'+r.items.length:r.status}</span></div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody" style="max-height:62vh;overflow:auto">
    <div class="g g3 mb14">
      <div class="card stat" style="padding:13px 15px"><div class="lb">Gross</div><div class="vl" style="font-size:19px">${peso(r.totals.gross)}</div></div>
      <div class="card stat" style="padding:13px 15px"><div class="lb">Deductions</div><div class="vl" style="font-size:19px;color:var(--bad)">−${peso(r.totals.ded)}</div></div>
      <div class="card stat" style="padding:13px 15px"><div class="lb">Net payout</div><div class="vl" style="font-size:19px;color:var(--brass)">${peso(r.totals.net)}</div></div>
    </div>
    <div class="tblwrap" style="border:1px solid var(--line);border-radius:14px"><table class="tbl"><thead><tr><th>Employee</th><th class="center">Days</th><th class="right">Gross</th><th class="right">Gov (EE)</th><th class="right">Tax</th><th class="right">Loans</th><th class="right">Net</th><th></th></tr></thead>
    <tbody>${r.items.map(i=>`<tr>
      <td><div class="who">${avHTML(i.snap.name,i.snap.hue)}<div><div class="nm">${esc(i.snap.name)}${i._adjusted?' <span class="chip warn" style="font-size:9px">Adjusted</span>':''}</div><div class="sb2">${i.snap.empNo}</div></div></div></td>
      <td class="center num">${i.days.present}P${i.days.absent?' · <span style="color:var(--bad)">'+i.days.absent+'A</span>':''}</td>
      <td class="money">${peso(i.gross)}</td>
      <td class="money">${peso(r2(i.gov.sssEE+i.gov.phicEE+i.gov.hdmfEE))}</td>
      <td class="money">${peso(i.ded.tax||0)}</td><td class="money">${peso(i.ded.loans||0)}</td>
      <td class="money" style="color:${i.net<0?'var(--bad)':'var(--brass)'}">${peso(i.net)}</td>
      <td><div class="rowacts">${r.status==='Draft'?`<button class="btn xs ghost" onclick="Pages.dedEdit('${r.id}','${i.empId}')">${I('edit')} Edit</button>`:''}
        <button class="btn xs soft" onclick="Pages.viewSlip('${r.id}','${i.empId}','pay')">${I('doc')} Payslip</button>
        ${itemReleased(r,i)
          ?`<span class="chip ok" title="${i.releasedAt?'Released '+new Date(i.releasedAt).toLocaleString('en-PH')+(i.releasedBy?' by '+esc(i.releasedBy):''):'Released with the run'}">Released</span>`
          :r.status==='Approved'
            ?`<button class="btn xs brass" onclick="Pages.payReleaseOne('${r.id}','${i.empId}')">${I('send')} Release</button>`
            :''}</div></td></tr>`).join('')}</tbody></table></div>
  </div>
  <div class="mfoot" style="flex-wrap:wrap"><span class="xs2 mut" style="margin-right:auto">Created by ${esc(r.createdBy||'System')}${r.approvedBy?' · approved by '+esc(r.approvedBy):''}${
      partial?' · <b style="color:var(--brass)">'+relN+' of '+r.items.length+' released</b>':''}</span>
    <button class="btn ghost sm" onclick="Pages.payCSV('${r.id}')">${I('dl')} CSV</button>
    <button class="btn ghost sm" onclick="Pages.printSlips('${r.id}')">${I('print')} Print all payslips</button>
    ${r.status==='Draft'?`<button class="btn sm" onclick="Pages.payApprove('${r.id}')">${I('check')} Approve</button>`:''}
    ${r.status==='Approved'?`<button class="btn brass sm" onclick="Pages.payRelease('${r.id}')">${I('send')} Release ${
      partial?'remaining ('+pendingItems(r).length+')':'all ('+r.items.length+')'}</button>`:''}
  </div>`,true);
};
Pages.payApprove=id=>{const r=DB.payrollRuns.find(x=>x.id===id);if(!r||r.status!=='Draft')return;
  r.status='Approved';r.approvedBy=SESSION.name;saveDB();
  audit('Payroll approved',r.payrollNo+' · '+r.period.label);notify('admin','check','Payroll approved',r.period.label+' approved by '+SESSION.name);
  UI.toast('ok','Payroll approved',r.payrollNo);UI.closeModal();Router.go('pay')};

/* ---- Release, per employee ----
   A run can be released one employee at a time so each payslip is checked before the
   money and the loan deduction become real. `it.released` is the source of truth;
   r.status only flips to 'Released' once the last item is out. Runs released before
   this existed have no per-item flags, so itemReleased() falls back to the run status —
   that keeps every historical payslip visible. */
const itemReleased=(r,i)=>!!(i&&(i.released||r.status==='Released'));
const releasedFor=(r,empId)=>{const i=r.items.find(x=>x.empId===empId);return itemReleased(r,i)};
const releasedCount=r=>r.status==='Released'?r.items.length:r.items.filter(i=>i.released).length;
const pendingItems=r=>r.status==='Released'?[]:r.items.filter(i=>!i.released);

/* Anything here means the figures are not payable. Negative net is a hard stop — you
   cannot pay someone a negative amount. Zero days present is only a warning, because a
   new hire or someone on unpaid leave for a whole cutoff is legitimately zero. */
function releaseIssues(items){
  const neg=items.filter(i=>i.net<0);
  const zero=items.filter(i=>(i.days?.present||0)===0);
  return{neg,zero,blocked:neg.length>0}}
function releaseIssueHTML(r,items){
  const{neg,zero}=releaseIssues(items);
  const names=list=>list.slice(0,6).map(i=>esc(i.snap.name)).join(', ')+(list.length>6?` and ${list.length-6} more`:'');
  let h='';
  if(neg.length)h+=`<div class="shc-v bad" style="margin-bottom:8px">${I('alert')}<div>
    <b>${neg.length} employee${neg.length>1?'s have':' has'} negative net pay</b>
    <span>${names(neg)}</span>
    <span>Deductions exceed gross — this cannot be released.</span></div></div>`;
  if(zero.length)h+=`<div class="shc-v warn" style="margin-bottom:8px">${I('info')}<div>
    <b>${zero.length} employee${zero.length>1?'s have':' has'} no days present</b>
    <span>${names(zero)}</span>
    <span>Usually means attendance for ${esc(r.period.label)} was never recorded.</span></div></div>`;
  return h}

/* Moves one item from approved to released: loans applied once, employee notified. */
function releaseItems(r,items,label){
  for(const it of items){
    if(it.released)continue;                       // never apply a loan deduction twice
    it.released=true;it.releasedAt=Date.now();it.releasedBy=SESSION.name;
    for(const l of it.loans||[]){const ln=DB.loans.find(x=>x.id===l.id);
      if(ln)ln.balance=r2(Math.max(0,ln.balance-l.amt))}
    notify(it.empId,'cash','Payslip available','Your payslip for '+r.period.label+' is ready · net '+pes0(it.net));
  }
  if(!r.items.some(i=>!i.released))r.status='Released';   // last one out locks the run
  saveDB();
  audit('Payroll released',r.payrollNo+' · '+label);
}
Pages.payReleaseOne=(id,empId)=>{
  const r=DB.payrollRuns.find(x=>x.id===id);if(!r||r.status!=='Approved')return;
  const it=r.items.find(x=>x.empId===empId);if(!it||it.released)return;
  const{blocked}=releaseIssues([it]);
  const issues=releaseIssueHTML(r,[it]);
  if(blocked)return UI.modal(`<div class="mhead"><h3>Cannot release</h3>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
    <div class="mbody">${issues}<p class="xs2 mut">Fix the attendance or deductions for ${esc(it.snap.name)}, then recompute the run.</p></div>
    <div class="mfoot"><button class="btn ghost sm" onclick="Pages.payView('${r.id}')">Back to run</button></div>`);
  UI.confirm('Release this payslip?',
    issues+'Release <b>'+esc(it.snap.name)+'</b> — net <b>'+peso(it.net)+'</b>. Their payslip becomes visible and any loan deduction is applied. Other employees in this run are unaffected.',
    'Release',()=>{
      releaseItems(r,[it],it.snap.empNo+' · '+esc(it.snap.name)+' · '+pes0(it.net));
      UI.toast('ok','Payslip released',it.snap.name+' · '+pes0(it.net));
      Pages.payView(r.id);
    });
};
Pages.payRelease=id=>{
  const r=DB.payrollRuns.find(x=>x.id===id);if(!r||r.status!=='Approved')return;
  const rest=pendingItems(r);if(!rest.length)return;
  const{blocked}=releaseIssues(rest);
  const issues=releaseIssueHTML(r,rest);
  if(blocked)return UI.modal(`<div class="mhead"><h3>Cannot release</h3>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
    <div class="mbody">${issues}
      <p class="xs2 mut">Record attendance for ${esc(r.period.label)} and recompute the run, or release only the employees whose figures are correct.</p></div>
    <div class="mfoot"><button class="btn ghost sm" onclick="Pages.payView('${r.id}')">Review one by one</button></div>`);
  const net=rest.reduce((a,b)=>a+b.net,0);
  UI.confirm('Release '+rest.length+' payslip'+(rest.length>1?'s':'')+'?',
    issues+'Release the remaining <b>'+rest.length+'</b> employee(s) of <b>'+esc(r.period.label)+'</b> — net <b>'+peso(net)+'</b>. Payslips become visible and loan balances are updated. This locks the run.',
    'Release now',()=>{
      releaseItems(r,rest,peso(net)+' to '+rest.length+' employee(s)');
      UI.toast('ok','Payroll released',r.period.label+' · '+pes0(net));UI.closeModal();Router.go('pay')});
};
Pages.payDelete=id=>{const r=DB.payrollRuns.find(x=>x.id===id);if(!r||r.status!=='Draft')return;
  UI.confirm('Delete draft run?',r.payrollNo+' · '+r.period.label+' will be removed.','Delete',()=>{
    DB.payrollRuns=DB.payrollRuns.filter(x=>x.id!==id);saveDB();audit('Draft deleted',r.payrollNo);
    UI.toast('info','Draft deleted',r.payrollNo);Router.go('pay')},true)};
Pages.payCSV=id=>{const r=DB.payrollRuns.find(x=>x.id===id);if(!r)return;
  const head=['EmpNo','Name','Basic','OT','RegHoliday','SpecHoliday','ND','Allowances','Gross','SSS','PhilHealth','PagIBIG','Tax','Late','Absent','Loans','TotalDed','Net'];
  const rows=[head.join(',')].concat(r.items.map(i=>[i.snap.empNo,csvCell(i.snap.name),i.earn.basic||0,i.earn.overtime||0,i.earn.regHoliday||0,i.earn.specHoliday||0,i.earn.nightDiff||0,
    i.allowNT,i.gross,i.ded.sss||0,i.ded.philhealth||0,i.ded.pagibig||0,i.ded.tax||0,i.ded.late||0,i.ded.absent||0,i.ded.loans||0,i.totalDed,i.net].join(',')));
  download(r.payrollNo+'.csv',rows.join('\n'),'text/csv');UI.toast('ok','CSV exported',r.payrollNo+'.csv')};

/* ================= ADMIN · 13TH MONTH PAY ================= */
Pages.th13=()=>{
  const yr=Pages._th13y||todayISO().slice(0,4);Pages._th13y=yr;
  return `<div class="phead"><div><h2>13th Month Pay</h2><div class="sub">Statutory year-end benefit — total basic pay earned ÷ 12</div></div></div>
  <div class="card pad mb14"><div class="chead"><div><div class="ct">Generate 13th month pay</div><div class="cs">Computed from basic pay in processed payroll runs for the selected year · tax-exempt</div></div></div>
    <div class="fx wrap">
      <input type="number" id="t13Y" value="${yr}" min="2020" max="2100" style="width:100px;padding:10px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel);color:var(--ink)">
      <select id="t13D" style="padding:10px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel)">
        <option value="">All eligible employees</option>${[...new Set(DB.employees.map(e=>e.dept))].sort().map(d=>`<option>${esc(d)}</option>`).join('')}</select>
      <button class="btn sm" onclick="Pages.th13Gen()">${I('spark')} Generate run</button>
      <span class="xs2 mut">Includes employees separated during the year, prorated by actual basic pay earned</span>
    </div></div>
  <div class="card tblwrap"><table class="tbl"><thead><tr><th>Run No.</th><th>Year</th><th class="center">Emp.</th>
    <th class="right">Total payout</th><th>Status</th><th class="right">Actions</th></tr></thead>
    <tbody>${DB.th13Runs.slice().sort((a,b)=>b.createdAt-a.createdAt).map(r=>`<tr>
      <td class="b7" style="font-family:ui-monospace,monospace;font-size:12px">${r.runNo}</td>
      <td class="num">${r.year}</td>
      <td class="center num">${r.items.length}</td>
      <td class="money" style="color:var(--brass)">${peso(r.totals.net)}</td>
      <td><span class="chip ${r.status==='Released'?'ok':r.status==='Approved'?'info':'warn'}">${r.status==='Released'?'Released · locked':r.status}</span></td>
      <td><div class="rowacts">
        <button class="btn xs ghost" onclick="Pages.th13View('${r.id}')">${I('eye')} View</button>
        ${r.status==='Draft'?`<button class="btn xs soft" onclick="Pages.th13Approve('${r.id}')">${I('check')} Approve</button>
          <button class="icobtn" style="color:var(--bad)" title="Delete draft" onclick="Pages.th13Delete('${r.id}')">${I('trash')}</button>`:''}
        ${r.status==='Approved'?`<button class="btn xs brass" onclick="Pages.th13Release('${r.id}')">${I('send')} Release</button>`:''}
      </div></td></tr>`).join('')||'<tr><td colspan="6"><div class="empty">No 13th month runs yet</div></td></tr>'}</tbody></table></div>`;
};
Pages.th13Gen=()=>{
  const y=String($('#t13Y').value||todayISO().slice(0,4));Pages._th13y=y;
  const dep=$('#t13D').value;
  const ids=th13EligibleIds(y).filter(id=>!dep||empById(id).dept===dep);
  if(!ids.length)return UI.toast('err','No eligible employees','No processed payroll runs found for '+y+'.');
  const dupe=DB.th13Runs.find(r=>r.year===y);
  const doGen=()=>{if(dupe&&dupe.status==='Draft')DB.th13Runs=DB.th13Runs.filter(r=>r.id!==dupe.id);
    const run=makeTh13Run(y,ids,'Draft');run.createdBy=SESSION.name;DB.th13Runs.push(run);saveDB();
    audit('13th-month pay generated',run.runNo+' · '+ids.length+' employees');
    UI.toast('ok','Draft generated',run.runNo+' · '+pes0(run.totals.net));Router.go('th13');
    setTimeout(()=>Pages.th13View(run.id),150)};
  if(dupe&&dupe.status!=='Draft')return UI.toast('err','Year already processed',dupe.runNo+' is '+dupe.status+'.');
  if(dupe)UI.confirm('Replace existing draft?',dupe.runNo+' already exists as a draft. Generate a fresh computation?','Replace draft',doGen);
  else doGen();
};
Pages.th13View=id=>{
  const r=DB.th13Runs.find(x=>x.id===id);if(!r)return;
  UI.modal(`<div class="mhead"><div><h3>13th Month Pay — ${r.year}</h3><div class="cs">${r.runNo} · ${r.items.length} employees · <span class="chip ${r.status==='Released'?'ok':r.status==='Approved'?'info':'warn'}" style="vertical-align:1px">${r.status}</span></div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody" style="max-height:62vh;overflow:auto">
    <div class="g g2 mb14">
      <div class="card stat" style="padding:13px 15px"><div class="lb">Total payout</div><div class="vl" style="font-size:19px;color:var(--brass)">${peso(r.totals.net)}</div></div>
      <div class="card stat" style="padding:13px 15px"><div class="lb">Employees</div><div class="vl" style="font-size:19px">${r.items.length}</div></div>
    </div>
    <div class="tblwrap" style="border:1px solid var(--line);border-radius:14px"><table class="tbl"><thead><tr><th>Employee</th><th class="right">13th month pay</th><th></th></tr></thead>
    <tbody>${r.items.map(i=>`<tr>
      <td><div class="who">${avHTML(i.snap.name,i.snap.hue)}<div><div class="nm">${esc(i.snap.name)}${i._adjusted?' <span class="chip warn" style="font-size:9px">Adjusted</span>':''}</div><div class="sb2">${i.snap.empNo}</div></div></div></td>
      <td class="money" style="color:var(--brass)">${peso(i.net)}</td>
      <td><div class="rowacts">${r.status==='Draft'?`<button class="btn xs ghost" onclick="Pages.dedEdit('${r.id}','${i.empId}')">${I('edit')} Edit</button>`:''}
        <button class="btn xs soft" onclick="Pages.viewSlip('${r.id}','${i.empId}','th13')">${I('doc')} Payslip</button></div></td></tr>`).join('')}</tbody></table></div>
  </div>
  <div class="mfoot" style="flex-wrap:wrap"><span class="xs2 mut" style="margin-right:auto">Created by ${esc(r.createdBy||'System')}${r.approvedBy?' · approved by '+esc(r.approvedBy):''}</span>
    <button class="btn ghost sm" onclick="Pages.th13CSV('${r.id}')">${I('dl')} CSV</button>
    <button class="btn ghost sm" onclick="Pages.printSlips('${r.id}')">${I('print')} Print all payslips</button>
    ${r.status==='Draft'?`<button class="btn sm" onclick="Pages.th13Approve('${r.id}')">${I('check')} Approve</button>`:''}
    ${r.status==='Approved'?`<button class="btn brass sm" onclick="Pages.th13Release('${r.id}')">${I('send')} Release 13th month pay</button>`:''}
  </div>`,true);
};
Pages.th13Approve=id=>{const r=DB.th13Runs.find(x=>x.id===id);if(!r||r.status!=='Draft')return;
  r.status='Approved';r.approvedBy=SESSION.name;saveDB();
  audit('13th-month pay approved',r.runNo);notify('admin','check','13th month pay approved',r.runNo+' approved by '+SESSION.name);
  UI.toast('ok','13th month pay approved',r.runNo);UI.closeModal();Router.go('th13')};
Pages.th13Release=id=>{const r=DB.th13Runs.find(x=>x.id===id);if(!r||r.status!=='Approved')return;
  UI.confirm('Release 13th month pay?','Release <b>'+r.runNo+'</b> — payslips become available to employees. This locks the run.','Release now',()=>{
    r.status='Released';
    for(const it of r.items)notify(it.empId,'wallet','13th month pay released','Your 13th month pay for '+r.year+' is ready · '+pes0(it.net));
    saveDB();audit('13th-month pay released',r.runNo+' · '+peso(r.totals.net)+' to '+r.items.length+' employees');
    UI.toast('ok','13th month pay released',r.runNo+' · '+pes0(r.totals.net));UI.closeModal();Router.go('th13')})};
Pages.th13Delete=id=>{const r=DB.th13Runs.find(x=>x.id===id);if(!r||r.status!=='Draft')return;
  UI.confirm('Delete draft run?',r.runNo+' will be removed.','Delete',()=>{
    DB.th13Runs=DB.th13Runs.filter(x=>x.id!==id);saveDB();audit('13th-month draft deleted',r.runNo);
    UI.toast('info','Draft deleted',r.runNo);Router.go('th13')},true)};
Pages.th13CSV=id=>{const r=DB.th13Runs.find(x=>x.id===id);if(!r)return;
  const rows=[['EmpNo','Name','13th Month Pay'].join(',')].concat(r.items.map(i=>[i.snap.empNo,csvCell(i.snap.name),i.net].join(',')));
  download(r.runNo+'.csv',rows.join('\n'),'text/csv');UI.toast('ok','CSV exported',r.runNo+'.csv')};

/* ================= PAYSLIP DOCUMENT ================= */
const EARN_LB={basic:'Basic pay',overtime:'Overtime pay (125%)',regHoliday:'Regular holiday pay (200%)',specHoliday:'Special non-working holiday pay (130%)',nightDiff:'Night differential (10%)',
  mealAllow:'Meal allowance',th13:'13th month pay'};
const DED_LB={absent:'Absences',late:'Tardiness',undertime:'Undertime',sss:'SSS contribution (EE)',philhealth:'PhilHealth (EE)',pagibig:'Pag-IBIG / HDMF (EE)',tax:'Withholding tax (BIR)'};
function payslipVerify(r,i){
  const sig=String(hash32(r.id+i.empId)%1e6).padStart(6,'0');
  /* `code` is what a person reads and types; `scan` is the ASCII payload inside the QR */
  const code=r.payrollNo+'·'+i.snap.empNo+'·'+sig;
  const scan=QR_SLIP+r.payrollNo+':'+i.snap.empNo+':'+sig;
  return{code,scan,qr:qrPNG(scan,8)};
}
function slipHTML(r,i){
  const co=DB.settings.company;
  const earnRows=Object.keys(EARN_LB).filter(k=>i.earn[k]).map(k=>`<div class="srow"><span class="sl">${EARN_LB[k]}</span><span class="sv">${peso(i.earn[k])}</span></div>`).join('');
  let dedRows=Object.keys(DED_LB).filter(k=>i.ded[k]).map(k=>`<div class="srow"><span class="sl">${DED_LB[k]}</span><span class="sv">${peso(i.ded[k])}</span></div>`).join('');
  dedRows+=(i.loans||[]).map(l=>`<div class="srow"><span class="sl">${esc(l.name)}</span><span class="sv">${peso(l.amt)}</span></div>`).join('');
  dedRows+=(i.customDed||[]).map(c=>`<div class="srow"><span class="sl">${esc(c.label)}</span><span class="sv">${peso(c.amt)}</span></div>`).join('');
  const{code,qr}=payslipVerify(r,i);
  return `<div class="slip anim">
    <div class="shead">
      <div class="sco"><div class="slg"><img class="slgm" src="images/LOGO.png" alt="${esc(co.short||co.name)}">
        <div><div class="scn">${esc(co.name)}</div><div class="sca">${esc(co.addr)}<br>TIN ${esc(co.tin)} · ${esc(co.phone)}</div></div></div>
        <div class="stag"><div class="t">PAYSLIP</div><div class="p">${r.period.label} · Pay date ${fmtD(r.period.payDate)}</div><div class="pn">${r.payrollNo}</div></div></div>
      <svg class="swave" viewBox="0 0 800 40" preserveAspectRatio="none" height="34"><path d="M0 24 C 130 44 240 4 360 20 S 590 42 800 12 L 800 41 L 0 41 Z" fill="#fff"/></svg>
    </div>
    <div class="sbody">
      <div class="semp">${avHTML(i.snap.name,i.snap.hue??200,'lg')}
        <div><div class="en">${esc(i.snap.name)}</div><div class="ep">${i.snap.empNo} · ${esc(i.snap.pos)} · ${esc(i.snap.dept)}</div>
        <div class="ep">TIN ${esc(i.snap.tin||'—')} · SSS ${esc(i.snap.sss||'—')} · ${esc(i.snap.bank?.method||'')} ${esc(i.snap.bank?.acct||'')}</div></div></div>
      <div class="sgrid">
        <div><div class="sth"><span>Earnings</span><span>Amount</span></div>${earnRows}
          <div class="srow tot"><span class="sl">Gross pay</span><span class="sv">${peso(i.gross)}</span></div></div>
        <div><div class="sth ded"><span>Deductions${i._adjusted?' <span class="chip warn" style="font-size:8.5px;vertical-align:1px">Adjusted</span>':''}</span><span>Amount</span></div>${dedRows||'<div class="srow"><span class="sl">None</span><span class="sv">—</span></div>'}
          <div class="srow tot"><span class="sl">Total deductions</span><span class="sv">${peso(i.totalDed)}</span></div></div>
      </div>
      <div class="snet"><div><div class="nl">Net pay</div><div class="nv2" data-cnt="${i.net}" data-fmt="p2">${peso(i.net)}</div></div>
        <div class="seal"><div class="st2">OCEANWIDE<br>VERIFIED<br>NET PAY</div></div></div>
      <div class="ssum">
        <div class="sc2"><div class="k2">Days present</div><div class="v2">${i.days.present}</div></div>
        <div class="sc2"><div class="k2">OT hours</div><div class="v2">${i.days.otHrs}h</div></div>
        <div class="sc2"><div class="k2">Late</div><div class="v2">${durm(i.days.lateMins)}</div></div>
        <div class="sc2"><div class="k2">Night diff</div><div class="v2">${i.days.ndHrs}h</div></div></div>
      <div class="sfoot">
        <div class="sig"><div class="ln"><span class="scr">${esc((co.payrollOfficerName||'Jose Andres Dela Cruz').split(' ').map((w,ix,ar)=>ix<ar.length-1?w[0]+'.':w).join(' '))}</span></div><div class="nm2">${esc(co.payrollOfficerName||'Jose Andres Dela Cruz')}</div><div class="rl">Prepared by · ${esc(co.payrollOfficerTitle||'Payroll Officer')}</div></div>
        <div class="sig"><div class="ln"><span class="scr">${esc((r.approvedBy||'Juan Miguel Santos').split(' ').map((w,ix,ar)=>ix<ar.length-1?w[0]+'.':w).join(' '))}</span></div><div class="nm2">${esc(r.approvedBy||'Juan Miguel Santos')}</div><div class="rl">Approved by</div></div>
        <div class="sig"><div class="ln"></div><div class="nm2">${esc(i.snap.name)}</div><div class="rl">Received by · Employee</div></div></div>
      <div class="sbar"><div class="fine">Computer-generated payslip — valid without signature when verified via code <b>${code}</b>. Statutory amounts follow simplified 2025–2026 SSS, PhilHealth, Pag-IBIG and BIR TRAIN withholding tables; verify against official issuances. This document is confidential.</div>
        <div style="text-align:right">${qr?`<img class="sqr" src="${qr}" width="92" height="92" alt="Verification QR — ${code}">`:''}
          <div style="font-size:8px;letter-spacing:.18em;color:#8296ab!important;margin-top:3px">${code}</div>
          <div class="slip-credit">Powered Design by: <b>Dee Jie C. Mones</b></div></div></div>
    </div></div>`;
}
const findRun=runId=>DB.payrollRuns.find(x=>x.id===runId)||DB.th13Runs.find(x=>x.id===runId);
Pages.viewSlip=(runId,empId,backTo)=>{
  const r=findRun(runId);const i=r?.items.find(x=>x.empId===empId);if(!i)return;
  UI.modal(`<div class="mhead"><div><h3>Payslip</h3><div class="cs">${esc(i.snap.name)} · ${r.period.label}</div></div>
    <div class="fx" style="gap:8px">
    ${backTo?`<button class="icobtn" style="width:32px;height:32px" onclick="Pages.${backTo==='th13'?'th13View':'payView'}('${runId}')" title="Back to run">${I('chevL')}</button>`:''}
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.replaySlip($('#modalBox'))" title="Replay animation">${I('refresh')}</button>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div></div>
  <div class="mbody" style="max-height:66vh;overflow:auto;background:rgba(8,14,26,.35)">${slipHTML(r,i)}</div>
  <div class="mfoot"><span class="xs2 mut" style="margin-right:auto">${itemReleased(r,i)?'Official copy':'Preview — this payslip is not released yet'}</span>
    ${r.status==='Draft'?`<button class="btn ghost sm" onclick="Pages.dedEdit('${runId}','${empId}')">${I('edit')} Edit deductions</button>`:''}
    ${SESSION.role!=='Employee'?`<button class="btn ghost sm" onclick="Pages.emailSlip('${runId}','${empId}')">${I('mail')} Email</button>`:''}
    <button class="btn ghost sm" onclick="Pages.printSlips('${runId}','${empId}',true)">${I('dl')} Save as PDF</button>
    <button class="btn sm" onclick="Pages.printSlips('${runId}','${empId}')">${I('print')} Print</button></div>`,true);
};
Pages.printSlips=(runId,empId,pdfTip)=>{
  const r=findRun(runId);if(!r)return;
  const items=empId?r.items.filter(x=>x.empId===empId):r.items;
  $('#printArea').innerHTML=items.map(i=>slipHTML(r,i)).join('');
  if(pdfTip)UI.toast('info','Save as PDF','Choose “Save as PDF” as the destination in the print dialog.');
  audit('Payslip printed',r.payrollNo+(empId?' · '+items[0].snap.empNo:' · all employees'));
  setTimeout(()=>window.print(),120);
};
/* `qrCid` is a cid: reference, not a data URI — Gmail and Outlook strip inline
   data images, so the QR travels as an embedded attachment (see send_slip_email.php). */
function slipEmailHTML(r,i,co,qrCid){
  const earnRows=Object.keys(EARN_LB).filter(k=>i.earn[k]).map(k=>`<tr><td style="padding:4px 0;color:#44546b">${EARN_LB[k]}</td><td style="padding:4px 0;text-align:right;color:#16283c">${peso(i.earn[k])}</td></tr>`).join('');
  let dedRows=Object.keys(DED_LB).filter(k=>i.ded[k]).map(k=>`<tr><td style="padding:4px 0;color:#44546b">${DED_LB[k]}</td><td style="padding:4px 0;text-align:right;color:#b3261e">−${peso(i.ded[k])}</td></tr>`).join('');
  dedRows+=(i.loans||[]).map(l=>`<tr><td style="padding:4px 0;color:#44546b">${esc(l.name)}</td><td style="padding:4px 0;text-align:right;color:#b3261e">−${peso(l.amt)}</td></tr>`).join('');
  const{code}=payslipVerify(r,i);
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:480px;margin:0 auto;border:1px solid #dde3ea;border-radius:10px;overflow:hidden">
    <div style="background:#0b1c30;color:#fff;padding:18px 22px">
      <table style="width:100%;border-collapse:collapse"><tr>
        <td style="vertical-align:middle">
          <div style="font-size:15px;font-weight:bold">${esc(co.name)}</div>
          <div style="font-size:11px;color:#9fb7d4;margin-top:2px">${esc(co.addr)}</div>
          <div style="font-size:13px;color:#f0b64a;font-weight:bold;margin-top:10px;letter-spacing:.06em">PAYSLIP</div>
          <div style="font-size:11px;color:#cfe0f2">${esc(r.period.label)} · Pay date ${fmtD(r.period.payDate)}</div>
        </td>
        <td style="width:56px;vertical-align:middle;text-align:right"><img src="cid:payslip-logo" width="100" height="100" alt="${esc(co.short||co.name)}" style="border-radius:50%;display:block;margin-left:auto"></td>
      </tr></table>
    </div>
    <div style="padding:20px 22px">
      <p style="margin:0 0 14px;font-size:13.5px;color:#16283c">Hi ${esc(i.snap.name.split(' ')[0])}, your payslip for <b>${esc(r.period.label)}</b> is ready.</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <tr><td colspan="2" style="padding-bottom:4px;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#8a97a8;border-bottom:1px solid #e5e9ef">Earnings</td></tr>
        ${earnRows}
        <tr><td style="padding:6px 0 10px;font-weight:bold;color:#16283c">Gross pay</td><td style="padding:6px 0 10px;text-align:right;font-weight:bold;color:#16283c">${peso(i.gross)}</td></tr>
        <tr><td colspan="2" style="padding-bottom:4px;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#8a97a8;border-bottom:1px solid #e5e9ef">Deductions</td></tr>
        ${dedRows||'<tr><td style="padding:4px 0;color:#8a97a8">None</td><td></td></tr>'}
        <tr><td style="padding:6px 0 0;font-weight:bold;color:#16283c">Total deductions</td><td style="padding:6px 0 0;text-align:right;font-weight:bold;color:#b3261e">−${peso(i.totalDed)}</td></tr>
      </table>
      <div style="margin-top:16px;background:#0b1c30;border-radius:8px;padding:14px 18px;color:#fff">
        <div style="font-size:10.5px;letter-spacing:.1em;color:#9fb7d4;text-transform:uppercase">Net pay</div>
        <div style="font-size:22px;font-weight:800;margin-top:2px">${peso(i.net)}</div>
      </div>
      <table style="width:100%;border-collapse:separate;border-spacing:4px 0;margin-top:14px;table-layout:fixed">
        <tr>
          <td style="border:1px solid #e5e9ef;border-radius:8px;padding:8px 4px;text-align:center">
            <div style="font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:#8a97a8">Days present</div>
            <div style="font-size:14px;font-weight:bold;color:#16283c;margin-top:2px">${i.days.present}</div></td>
          <td style="border:1px solid #e5e9ef;border-radius:8px;padding:8px 4px;text-align:center">
            <div style="font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:#8a97a8">OT hours</div>
            <div style="font-size:14px;font-weight:bold;color:#16283c;margin-top:2px">${i.days.otHrs}h</div></td>
          <td style="border:1px solid #e5e9ef;border-radius:8px;padding:8px 4px;text-align:center">
            <div style="font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:#8a97a8">Late</div>
            <div style="font-size:14px;font-weight:bold;color:#16283c;margin-top:2px">${durm(i.days.lateMins)}</div></td>
          <td style="border:1px solid #e5e9ef;border-radius:8px;padding:8px 4px;text-align:center">
            <div style="font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:#8a97a8">Night diff</div>
            <div style="font-size:14px;font-weight:bold;color:#16283c;margin-top:2px">${i.days.ndHrs}h</div></td>
        </tr>
      </table>
      <table style="width:100%;border-collapse:collapse;margin-top:40px">
        <tr>
          <td style="width:33%;text-align:center;padding-top:16px;border-top:1px solid #16283c;font-size:11px;font-weight:bold;color:#16283c">${esc(co.payrollOfficerName||'Jose Andres Dela Cruz')}
            <div style="font-size:9px;font-weight:400;color:#8a97a8;text-transform:uppercase;letter-spacing:.05em;margin-top:2px">Prepared by · ${esc(co.payrollOfficerTitle||'Payroll Officer')}</div></td>
          <td style="width:2%"></td>
          <td style="width:33%;text-align:center;padding-top:16px;border-top:1px solid #16283c;font-size:11px;font-weight:bold;color:#16283c">${esc(r.approvedBy||'Juan Miguel Santos')}
            <div style="font-size:9px;font-weight:400;color:#8a97a8;text-transform:uppercase;letter-spacing:.05em;margin-top:2px">Approved by</div></td>
          <td style="width:2%"></td>
          <td style="width:33%;text-align:center;padding-top:16px;border-top:1px solid #16283c;font-size:11px;font-weight:bold;color:#16283c">${esc(i.snap.name)}
            <div style="font-size:9px;font-weight:400;color:#8a97a8;text-transform:uppercase;letter-spacing:.05em;margin-top:2px">Received by · Employee</div></td>
        </tr>
      </table>
      <div style="margin-top:18px;padding-top:14px;border-top:1px solid #e5e9ef">
        <p style="font-size:9px;color:#93a7bc;line-height:1.5;margin:0 0 10px">Computer-generated payslip — valid without signature when verified via code <b>${code}</b>. Statutory amounts follow simplified 2025–2026 SSS, PhilHealth, Pag-IBIG and BIR TRAIN withholding tables; verify against official issuances. This document is confidential.</p>
        <div style="text-align:right">
          ${qrCid?`<img src="${qrCid}" width="96" height="96" alt="Verification QR" style="display:block;margin-left:auto;border:1px solid #e5e9ef;border-radius:6px">`:''}
          <div style="font-size:8px;letter-spacing:.15em;color:#8296ab;margin-top:3px">${code}</div>
          <div style="font-size:8px;letter-spacing:.05em;color:#c8a55c;margin-top:4px">Powered Design by: <b style="color:#b8863a">Dee Jie C. Mones</b></div>
        </div>
      </div>
      <p style="font-size:11px;color:#8a97a8;margin-top:18px">This is an automated payslip notification from ${esc(co.name)}. Log in to the employee portal to view or print the full official copy.</p>
    </div>
  </div>`;
}
Pages.emailSlip=async(runId,empId)=>{
  if(SESSION.role==='Employee')return UI.toast('err','Not allowed','Only admin or HR can email payslips.');
  const r=findRun(runId);const i=r?.items.find(x=>x.empId===empId);if(!i)return;
  const e=empById(empId);
  if(!e.email)return UI.toast('err','No email on file','Add an email address to '+i.snap.name+'\'s profile first.');
  const qrPng=payslipVerify(r,i).qr;
  const html=slipEmailHTML(r,i,DB.settings.company,qrPng?'cid:payslip-qr':'');
  UI.toast('info','Sending…','Emailing payslip to '+i.snap.name);
  try{
    const res=await fetch('api/send_slip_email.php',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({to:e.email,subject:'Payslip — '+r.period.label,html,qrPng})});
    const data=await res.json().catch(()=>({}));
    if(!res.ok||data.error)throw new Error(data.error||'Send failed ('+res.status+')');
    audit('Payslip emailed',r.payrollNo+' · '+i.snap.empNo+' · '+e.email);
    UI.toast('ok','Payslip emailed','Sent to '+e.email);
  }catch(err){
    UI.toast('err','Email failed',err.message||'Could not send the email. Check SMTP settings.');
  }
};

Pages.dedEdit=(runId,empId)=>{
  const r=findRun(runId);const i=r?.items.find(x=>x.empId===empId);if(!r||r.status!=='Draft'||!i)return;
  Pages._ded={runId,empId,custom:(i.customDed||[]).map(c=>({...c}))};
  const stdRows=Object.keys(DED_LB).map(k=>`<div class="fld"><label>${DED_LB[k]}</label><div class="in"><input type="number" step="0.01" id="dd_${k}" value="${i.ded[k]||0}"></div></div>`).join('');
  const loanRows=(i.loans||[]).map(l=>`<div class="fld"><label>${esc(l.name)}</label><div class="in"><input type="number" step="0.01" id="dl_${l.id}" value="${l.amt}"></div></div>`).join('');
  UI.modal(`<div class="mhead"><div><h3>Edit deductions</h3><div class="cs">${esc(i.snap.name)} · ${r.period.label}</div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
    <div class="mbody" style="max-height:66vh;overflow:auto">
      <div class="frm">${stdRows}</div>
      ${loanRows?`<div class="hr"></div><div class="ct mb10">Loan deductions (this cutoff)</div><div class="frm">${loanRows}</div>`:''}
      <div class="hr"></div>
      <div class="fxb"><div class="ct">Custom deductions</div><button class="btn xs ghost" onclick="Pages.dedAddRow()">${I('plus')} Add row</button></div>
      <div id="dcRows" class="mt10"></div>
    </div>
    <div class="mfoot"><span class="xs2 mut" style="margin-right:auto">Draft only — earnings are not editable here</span>
      <button class="btn ghost sm" onclick="UI.closeModal()">Cancel</button>
      <button class="btn sm" onclick="Pages.dedSave()">${I('check')} Save changes</button></div>`,true);
  Pages.dedRenderRows();
};
Pages.dedRenderRows=()=>{
  const el=$('#dcRows');if(!el)return;
  el.innerHTML=Pages._ded.custom.map((c,idx)=>`<div class="fx" style="margin-bottom:8px" data-idx="${idx}">
    <input placeholder="Label (e.g. Uniform fee)" value="${esc(c.label)}" oninput="Pages._ded.custom[${idx}].label=this.value" style="flex:2;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink)">
    <input type="number" step="0.01" placeholder="0.00" value="${c.amt||0}" oninput="Pages._ded.custom[${idx}].amt=+this.value||0" style="flex:1;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink)">
    <button class="icobtn" style="color:var(--bad)" onclick="Pages.dedRemoveRow(${idx})">${I('trash')}</button>
  </div>`).join('')||'<div class="xs2 mut">No custom deductions</div>';
};
Pages.dedAddRow=()=>{Pages._ded.custom.push({label:'',amt:0});Pages.dedRenderRows()};
Pages.dedRemoveRow=idx=>{Pages._ded.custom.splice(idx,1);Pages.dedRenderRows()};
Pages.dedSave=()=>{
  const{runId,empId}=Pages._ded;
  const r=findRun(runId);const i=r?.items.find(x=>x.empId===empId);if(!r||r.status!=='Draft'||!i)return;
  for(const k of Object.keys(DED_LB)){const v=r2(+$('#dd_'+k).value||0);if(v)i.ded[k]=v;else delete i.ded[k]}
  for(const l of i.loans||[]){const inp=$('#dl_'+l.id);if(inp)l.amt=r2(+inp.value||0)}
  const loanSum=r2((i.loans||[]).reduce((a,l)=>a+l.amt,0));
  if(loanSum)i.ded.loans=loanSum;else delete i.ded.loans;
  i.customDed=Pages._ded.custom.filter(c=>c.label.trim()&&c.amt).map(c=>({label:c.label.trim(),amt:r2(c.amt)}));
  const customSum=r2(i.customDed.reduce((a,c)=>a+c.amt,0));
  i.gov.sssEE=i.ded.sss||0;i.gov.phicEE=i.ded.philhealth||0;i.gov.hdmfEE=i.ded.pagibig||0;
  i.totalDed=r2(Object.values(i.ded).reduce((a,b)=>a+(+b||0),0)+customSum);
  i.net=r2(i.gross-i.totalDed);
  i._adjusted=true;
  r.totals.ded=r2(r.items.reduce((a,it)=>a+it.totalDed,0));
  r.totals.net=r2(r.items.reduce((a,it)=>a+it.net,0));
  r.totals.sss=r2(r.items.reduce((a,it)=>a+it.gov.sssEE,0));
  r.totals.phic=r2(r.items.reduce((a,it)=>a+it.gov.phicEE,0));
  r.totals.hdmf=r2(r.items.reduce((a,it)=>a+it.gov.hdmfEE,0));
  r.totals.tax=r2(r.items.reduce((a,it)=>a+(it.ded.tax||0),0));
  saveDB();audit('Payslip deductions edited',r.payrollNo+' · '+i.snap.name+' · net now '+peso(i.net));
  UI.toast('ok','Deductions updated',i.snap.name+' · net '+pes0(i.net));UI.closeModal();
  if(DB.payrollRuns.includes(r))Pages.payView(r.id);else Pages.th13View(r.id);
};

/* ================= ADMIN · PAYROLL HISTORY ================= */
Pages._hist={m:todayISO().slice(0,7)};
function monthAgg(mi,empId){
  const runs=monthRunsOf(mi);let gross=0,ded=0,net=0;const list=[];
  for(const r of runs){const items=empId?r.items.filter(i=>i.empId===empId):r.items;
    for(const i of items){gross+=i.gross;ded+=i.totalDed;net+=i.net}
    if(!empId||items.length)list.push({run:r,item:empId?items[0]:null})}
  return{gross:r2(gross),ded:r2(ded),net:r2(net),list};
}
Pages.hist=()=>{
  const cur=Pages._hist.m;
  const cards=Array.from({length:12},(_,ix)=>{const mi='2026-'+pad(ix+1);const ag=monthAgg(mi);
    const on=mi===cur;return `<div class="card pad hov" style="cursor:pointer;${on?'border-color:var(--teal);box-shadow:0 0 0 2px rgba(45,212,191,.18) inset':''}" onclick="Pages._hist.m='${mi}';Router.go('hist')">
      <div class="fxb"><div class="b7">${MN[ix]}</div>${ag.list.length?`<span class="chip mut">${ag.list.length} run${ag.list.length>1?'s':''}</span>`:''}</div>
      <div class="num b7" style="font-size:17px;margin-top:6px;color:${ag.net?'var(--ink)':'var(--dim)'}">${ag.net?pes0(ag.net):'—'}</div>
      <div class="xs2 mut mt6">${ag.net?'net released':'no payroll yet'}</div></div>`}).join('');
  const ag=monthAgg(cur);const [y,m]=cur.split('-').map(Number);
  const prevMi=m>1?'2026-'+pad(m-1):null;const pv=prevMi?monthAgg(prevMi):{net:0,gross:0,ded:0};
  const dl=(a,b)=>b?((a-b)/b*100):0;
  return `<div class="phead"><div><h2>Payroll history · 2026</h2><div class="sub">Select a month to inspect runs, trends and comparisons</div></div></div>
  <div class="g histGrid mb14">${cards}</div>
  <div class="g g23">
    <div class="card pad"><div class="chead"><div><div class="ct">Salary trend</div><div class="cs">Monthly net payroll · Jan–Dec</div></div></div><div id="chTrend"></div></div>
    <div class="card pad"><div class="chead"><div><div class="ct">${MN[m-1]} vs ${prevMi?MN[m-2]:'—'}</div><div class="cs">Month-over-month comparison</div></div></div>
      ${['gross','ded','net'].map(k=>{const d=dl(ag[k],pv[k]);return `<div class="kv"><span class="k" style="text-transform:capitalize">${k==='ded'?'Deductions':k}</span>
        <span class="v">${peso(ag[k])} <span class="delta ${d>=0?'up':'dn'}" style="margin-left:6px">${pv[k]?(d>=0?'▲':'▼')+' '+Math.abs(d).toFixed(1)+'%':'new'}</span></span></div>`}).join('')}
      <div class="hr"></div>
      ${ag.list.length?ag.list.map(({run})=>`<div class="kv"><span class="k">${run.payrollNo} · ${run.period.label}</span>
        <span class="v">${pes0(run.totals.net)} <button class="btn xs ghost" style="margin-left:8px" onclick="Pages.payView('${run.id}')">${I('eye')} Open</button></span></div>`).join(''):'<div class="empty">No runs this month</div>'}
    </div>
  </div>`;
};
Pages.hist_after=()=>{
  const labels=[],vals=[];for(let m=1;m<=12;m++){const ag=monthAgg('2026-'+pad(m));labels.push(MS[m-1]);vals.push(ag.net)}
  const lastIdx=vals.map((v,i)=>v?i:0).reduce((a,b)=>Math.max(a,b),0);
  Charts.line($('#chTrend'),labels.slice(0,lastIdx+1),vals.slice(0,lastIdx+1),{color:'#f0b64a',h:230});
};

/* ================= LEAVES (requests · balances · calendar) ================= */
Pages._lv={tab:'req',cm:todayISO().slice(0,7),year:+todayISO().slice(0,4),selMonth:+todayISO().slice(5,7)};
const LV_TYPES=()=>Object.keys(DB.settings.leaveCredits).concat('Leave Without Pay');
function leaveDays(start,end){let d=parseD(start),n=0;const e2=parseD(end);
  while(d<=e2){const dw=d.getDay();if(dw>0&&dw<6&&!holOf(iso(d)))n++;d.setDate(d.getDate()+1)}return n}
/* Advance-notice rule: employees must file these leave types at least
   LEAVE_NOTICE_DAYS ahead, counting days from tomorrow and skipping Sundays.
   Sick Leave is exempt (it can't be foreseen); Admin/HR can override. */
const LEAVE_NOTICE_DAYS=3;
const NOTICE_EXEMPT_TYPES=['Sick Leave'];
const leaveNeedsNotice=type=>SESSION.role==='Employee'&&!NOTICE_EXEMPT_TYPES.includes(type);
/* One request may cover at most LEAVE_MAX_DAYS working days, all types.
   Longer absences are filed as separate requests. Admin/HR can override. */
const LEAVE_MAX_DAYS=3;
const leaveCapped=()=>SESSION.role==='Employee';
function noticeDaysUntil(startISO){
  let d=parseD(todayISO()),n=0;const end=parseD(startISO);
  while(d<end){d.setDate(d.getDate()+1);if(d.getDay()!==0)n++}
  return n}
function earliestNoticeDate(){
  let d=parseD(todayISO()),n=0;
  while(n<LEAVE_NOTICE_DAYS){d.setDate(d.getDate()+1);if(d.getDay()!==0)n++}
  return iso(d)}
Pages.leave=()=>{
  const t=Pages._lv.tab;
  return `<div class="phead"><div><h2>Leave management</h2><div class="sub">Requests, balances, calendar & yearly overview</div></div>
    <div class="acts"><button class="btn sm" onclick="Pages.leaveForm()">${I('plus')} File leave</button></div></div>
  <div class="tabs">
    <button class="${t==='req'?'on':''}" onclick="Pages._lv.tab='req';Router.go('leave')">Requests</button>
    <button class="${t==='bal'?'on':''}" onclick="Pages._lv.tab='bal';Router.go('leave')">Balances</button>
    <button class="${t==='cal'?'on':''}" onclick="Pages._lv.tab='cal';Router.go('leave')">Calendar</button>
    <button class="${t==='ovw'?'on':''}" onclick="Pages._lv.tab='ovw';Router.go('leave')">Overview</button></div>
  <div id="lvBody">${t==='req'?Pages.lvReq():t==='bal'?Pages.lvBal():t==='ovw'?Pages.lvOverview():Pages.lvCal()}</div>`;
};
Pages.lvReq=(mine)=>{
  const list=DB.leaves.filter(l=>!mine||l.empId===mine).slice().sort((a,b)=>b.filedAt-a.filedAt);
  return `<div class="card tblwrap"><table class="tbl"><thead><tr>${mine?'':'<th>Employee</th>'}<th>Type</th><th>Dates</th><th>Reason</th><th>Status</th><th class="right">Actions</th></tr></thead>
  <tbody>${list.map(l=>{const e=empById(l.empId);
    const st=l.status==='Approved'?'<span class="chip ok">Approved</span>':l.status==='Rejected'?'<span class="chip bad">Rejected</span>':
      '<span class="chip warn">Pending</span>';
    return `<tr>${mine?'':`<td><div class="who">${avHTML(empName(e),e.hue,'',e.photo)}<div><div class="nm">${esc(empName(e))}</div><div class="sb2">${esc(e.dept)}</div></div></div></td>`}
    <td class="b7" style="font-size:12.8px">${esc(l.type)}</td>
    <td><div class="b7" style="font-size:12.8px">${fmtD(l.start)}${l.end!==l.start?' – '+fmtD(l.end):''}</div><div class="xs2 mut">${l.days} working day${l.days>1?'s':''}</div></td>
    <td class="sm2 mut" style="max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(l.reason)}">${esc(l.reason)}${l.attach?' 📎':''}</td>
    <td>${st}</td>
    <td><div class="rowacts"><button class="btn xs ghost" onclick="Pages.lvView('${l.id}')">${I('eye')} ${l.status==='Pending'&&!mine?'Review':'View'}</button></div></td></tr>`}).join('')
    ||`<tr><td colspan="6"><div class="empty"><div class="big">🏖️</div>No leave requests${mine?' yet — file one above':''}</div></td></tr>`}</tbody></table></div>`;
};
Pages.lvBal=()=>{
  return `<div class="card tblwrap"><table class="tbl"><thead><tr><th>Employee</th>${Object.keys(DB.settings.leaveCredits).map(k=>`<th class="center">${k.replace(' Leave','')}</th>`).join('')}<th class="right">Actions</th></tr></thead>
  <tbody>${active().map(e=>{const b=leaveBalance(e.id);
    return `<tr><td><div class="who">${avHTML(empName(e),e.hue,'',e.photo)}<div><div class="nm">${esc(empName(e))}</div><div class="sb2">${e.empNo}</div></div></div></td>
    ${Object.keys(b).map(k=>`<td class="center" title="${b[k].custom?'Custom credit for this employee':'Company default'}">
      <span class="b7 num">${b[k].left}</span><span class="xs2 mut"> / ${b[k].earned}</span>${b[k].custom?'<span class="chip brass" style="font-size:8.5px;margin-left:5px;vertical-align:1px">custom</span>':''}</td>`).join('')}
    <td><div class="rowacts"><button class="btn xs ghost" onclick="Pages.lvCreditsForm('${e.id}')">${I('edit')} Credits</button></div></td></tr>`}).join('')}</tbody></table>
  <div class="pad xs2 mut" style="padding-top:0">Remaining / annual credits · used credits count only Approved leaves · “custom” means this employee has their own allowance</div></div>`;
};
Pages.lvCreditsForm=empId=>{
  const e=empById(empId),cr=DB.settings.leaveCredits,ov=e.leaveCredits||{},b=leaveBalance(empId);
  UI.modal(`<div class="mhead"><div><h3>Leave credits</h3><div class="cs">${esc(empName(e))} · ${e.empNo}</div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody"><div class="frm">
    ${Object.keys(cr).map(k=>`<div class="fld"><label>${esc(k)}</label>
      <div class="in"><input id="lc_${k.replace(/\W/g,'')}" type="number" min="0" step="0.5"
        placeholder="${cr[k]} (default)" value="${ov[k]!==undefined&&ov[k]!==null?ov[k]:''}"></div>
      <div class="xs2 mut" style="margin-top:4px">${b[k].used} day(s) already used · company default ${cr[k]}</div></div>`).join('')}
  </div>
  <p class="xs2 mut mt10">Leave a box empty to use the company default. Set a number to give this employee their own allowance — useful for mid-year hires who haven't earned the full entitlement yet.</p></div>
  <div class="mfoot"><button class="btn ghost sm" style="margin-right:auto" onclick="Pages.lvCreditsReset('${empId}')">${I('refresh')} Reset to default</button>
    <button class="btn ghost sm" onclick="UI.closeModal()">Cancel</button>
    <button class="btn sm" onclick="Pages.lvCreditsSave('${empId}')">${I('check')} Save credits</button></div>`);
};
Pages.lvCreditsSave=empId=>{
  const e=empById(empId),cr=DB.settings.leaveCredits,ov={};
  for(const k of Object.keys(cr)){
    const raw=$('#lc_'+k.replace(/\W/g,'')).value.trim();
    if(raw==='')continue;
    const v=+raw;
    if(!(v>=0))return UI.toast('err','Invalid number',k+' must be 0 or more.');
    if(v!==cr[k])ov[k]=v}
  if(Object.keys(ov).length)e.leaveCredits=ov;else delete e.leaveCredits;
  saveDB();audit('Leave credits updated',empName(e)+' · '+(Object.keys(ov).length?Object.entries(ov).map(([k,v])=>k+' '+v).join(', '):'reset to default'));
  UI.toast('ok','Credits saved',empName(e));UI.closeModal();Pages._lv.tab='bal';Router.go('leave')};
Pages.lvCreditsReset=empId=>{const e=empById(empId);delete e.leaveCredits;
  saveDB();audit('Leave credits updated',empName(e)+' · reset to company default');
  UI.toast('info','Reset to default',empName(e));UI.closeModal();Pages._lv.tab='bal';Router.go('leave')};
Pages.lvCal=(mine)=>{
  const cm=Pages._lv.cm;const[y,m]=cm.split('-').map(Number);
  const first=new Date(y,m-1,1),startDow=first.getDay(),days=new Date(y,m,0).getDate();
  let cells='';for(const d of DW)cells+=`<div class="dh">${d}</div>`;
  for(let i=0;i<startDow;i++)cells+='<div class="dc dim"></div>';
  for(let d=1;d<=days;d++){const ds=cm+'-'+pad(d);const hol=holOf(ds);
    let evs='';
    if(hol)evs+=`<div class="ev b" title="${esc(hol.name)}">${esc(hol.name)}</div>`;
    for(const e of active()){if(e.bday&&e.bday.slice(5)===ds.slice(5))evs+=`<div class="ev p" title="Birthday">🎂 ${esc(e.first.split(' ')[0])}</div>`}
    for(const l of DB.leaves){if(mine&&l.empId!==mine)continue;
      if(ds>=l.start&&ds<=l.end){const e=empById(l.empId);
        const cls=l.status==='Approved'?'g':l.status==='Rejected'?'r':'y';
        evs+=`<div class="ev ${cls}" title="${esc(l.type)} · ${l.status}">${esc(e.first.split(' ')[0])} · ${esc(l.type.split(' ')[0])}</div>`}}
    cells+=`<div class="dc ${ds===todayISO()?'today':''}"><div class="dn2">${d}</div>${evs}</div>`;
  }
  return `<div class="card pad">
    <div class="fxb mb14"><button class="icobtn" onclick="Pages.lvNav(-1${mine?`,'${mine}'`:''})">${I('chevL')}</button>
      <div class="ct">${MN[m-1]} ${y}</div><button class="icobtn" onclick="Pages.lvNav(1${mine?`,'${mine}'`:''})">${I('chevR')}</button></div>
    <div class="cal">${cells}</div>
    <div class="legend mt14"><span><i style="background:var(--ok)"></i>Approved leave</span><span><i style="background:var(--warn)"></i>Pending</span>
      <span><i style="background:var(--bad)"></i>Rejected</span><span><i style="background:var(--blue)"></i>Holiday</span><span><i style="background:var(--vio)"></i>Birthday</span></div></div>`;
};
/* ---- Leave Overview: a year at a glance, month by month ---- */
// Working days of `l` that fall inside month `mIdx` (1-12) of `year`.
function leaveDaysInMonth(l,year,mIdx){
  let d=parseD(l.start),n=0;const end=parseD(l.end);
  while(d<=end){const dw=d.getDay();
    if(d.getFullYear()===year&&d.getMonth()+1===mIdx&&dw>0&&dw<6&&!holOf(iso(d)))n++;
    d.setDate(d.getDate()+1)}
  return n}
function leaveMonthStats(year){
  const approved=DB.leaves.filter(l=>l.status==='Approved');
  return Array.from({length:12},(_,i)=>{
    const mIdx=i+1;const people=new Set();let days=0;const entries=[];
    for(const l of approved){const d=leaveDaysInMonth(l,year,mIdx);
      if(d>0){people.add(l.empId);days+=d;entries.push({leave:l,days:d})}}
    return{month:mIdx,people:people.size,days,entries}})}
Pages.lvOverview=()=>{
  const year=Pages._lv.year,stats=leaveMonthStats(year);
  const totalDays=stats.reduce((a,s)=>a+s.days,0);
  const peopleAll=new Set();for(const s of stats)for(const e of s.entries)peopleAll.add(e.leave.empId);
  const busiest=stats.reduce((a,b)=>b.days>a.days?b:a,stats[0]);
  const sel=Pages._lv.selMonth,selStats=stats[sel-1];
  return `<div class="g g3 mb14">
    <div class="card stat hov"><div class="ic">${I('users')}</div><div class="lb">Employees who took leave</div>
      <div class="vl num" data-cnt="${peopleAll.size}">0</div><div class="ft">in ${year}</div></div>
    <div class="card stat hov"><div class="ic brass">${I('plane')}</div><div class="lb">Total leave days</div>
      <div class="vl num" data-cnt="${totalDays}">0</div><div class="ft">approved working days</div></div>
    <div class="card stat hov"><div class="ic blue">${I('chart')}</div><div class="lb">Busiest month</div>
      <div class="vl num" style="font-size:20px">${totalDays?MN[busiest.month-1]:'—'}</div>
      <div class="ft">${totalDays?busiest.days+' day(s) · '+busiest.people+' people':'no approved leave yet'}</div></div>
  </div>
  <div class="card pad mb14">
    <div class="fxb mb14"><button class="icobtn" onclick="Pages.lvYear(-1)">${I('chevL')}</button>
      <div><div class="ct">Leave days per month · ${year}</div><div class="cs">Approved leave only — tap a month for the details</div></div>
      <button class="icobtn" onclick="Pages.lvYear(1)">${I('chevR')}</button></div>
    <div id="lvChart"></div>
    <div class="lvmonths mt14">${stats.map(s=>`
      <button class="lvm ${s.month===sel?'on':''} ${s.days?'':'empty'}" style="animation-delay:${s.month*38}ms"
        onclick="Pages.lvPickMonth(${s.month})" title="${MN[s.month-1]} ${year}">
        <span class="lvm-m">${MS[s.month-1]}</span>
        <span class="lvm-p">${s.people}</span>
        <span class="lvm-d">${s.days}d</span></button>`).join('')}</div>
    <div class="legend mt14"><span><i style="background:var(--teal)"></i>people on leave</span><span><i style="background:var(--brass)"></i>leave days</span></div>
  </div>
  <div class="card pad" id="lvDetail">${Pages.lvMonthDetail(selStats,year)}</div>`;
};
Pages.lvMonthDetail=(s,year)=>{
  if(!s||!s.entries.length)return `<div class="chead"><div><div class="ct">${MN[(s?.month||1)-1]} ${year}</div>
    <div class="cs">No approved leave this month</div></div></div>
    <div class="empty"><div class="big">🏝️</div>Everyone was in — no leave taken in ${MN[(s?.month||1)-1]}.</div>`;
  const rows=s.entries.slice().sort((a,b)=>a.leave.start<b.leave.start?-1:1).map((x,ix)=>{
    const e=empById(x.leave.empId);
    return `<div class="lvrow" style="animation-delay:${ix*55}ms">
      ${avHTML(empName(e),e.hue,'',e.photo)}
      <div style="flex:1;min-width:0">
        <div class="nm">${esc(empName(e))}</div>
        <div class="sb2">${esc(e.dept||'')} · ${esc(x.leave.type)}</div></div>
      <div style="text-align:right">
        <div class="b7" style="font-size:12.8px">${fmtD(x.leave.start)}${x.leave.end!==x.leave.start?' – '+fmtD(x.leave.end):''}</div>
        <div class="xs2 mut">${x.days} day${x.days>1?'s':''} in ${MS[s.month-1]}</div></div></div>`}).join('');
  return `<div class="chead"><div><div class="ct">${MN[s.month-1]} ${year}</div>
    <div class="cs"><b>${s.people}</b> employee${s.people>1?'s':''} took leave · <b>${s.days}</b> working day${s.days>1?'s':''} total</div></div></div>
    ${rows}`;
};
Pages.lvPickMonth=m=>{Pages._lv.selMonth=m;
  const stats=leaveMonthStats(Pages._lv.year);
  $('#lvDetail').innerHTML=Pages.lvMonthDetail(stats[m-1],Pages._lv.year);
  document.querySelectorAll('.lvm').forEach((b,i)=>b.classList.toggle('on',i+1===m))};
Pages.lvYear=dir=>{Pages._lv.year+=dir;Router.go('leave')};
// Router calls Pages.<route>_after, so the chart is drawn from the 'leave' hook.
Pages.leave_after=()=>{
  if(Pages._lv.tab!=='ovw'||!$('#lvChart'))return;
  const stats=leaveMonthStats(Pages._lv.year);
  Charts.bar($('#lvChart'),MS,stats.map(s=>s.days),{color:'url(#gBrass)',h:200,fmt:v=>v+'d'})};
Pages.lvNav=(dir,mine)=>{const[y,m]=Pages._lv.cm.split('-').map(Number);const d=new Date(y,m-1+dir,1);
  Pages._lv.cm=d.getFullYear()+'-'+pad(d.getMonth()+1);
  if(mine){$('#elvCal').innerHTML=Pages.lvCal(mine)}else Router.go('leave')};
Pages.leaveForm=fixedEmp=>{
  const emp=fixedEmp?empById(fixedEmp):null;
  UI.modal(`<div class="mhead"><div><h3>File leave request</h3><div class="cs">${emp?esc(empName(emp)):'Reviewed by Admin or HR'}</div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody"><div class="frm">
    ${fixedEmp?`<input type="hidden" id="lf_emp" value="${fixedEmp}">`:`<div class="fld full"><label>Employee</label><div class="in"><select id="lf_emp">${active().map(e=>`<option value="${e.id}">${esc(empName(e))} · ${e.empNo}</option>`).join('')}</select></div></div>`}
    <div class="fld full"><label>Leave type</label><div class="in"><select id="lf_type" onchange="Pages.lvHint(${fixedEmp?`'${fixedEmp}'`:'null'})">${LV_TYPES().map(t=>`<option>${t}</option>`).join('')}</select></div></div>
    <div class="fld"><label>Start date</label><div class="in"><input id="lf_start" type="date" value="${todayISO()}"></div></div>
    <div class="fld"><label>End date</label><div class="in"><input id="lf_end" type="date" value="${todayISO()}"></div></div>
    <div class="fld full"><label>Reason</label><div class="in"><textarea id="lf_reason" rows="3" placeholder="Short reason (attach medical certificate for SL when required)"></textarea></div></div>
  </div><p class="xs2 mut mt10" id="lf_hint"></p></div>
  <div class="mfoot"><button class="btn ghost sm" onclick="UI.closeModal()">Cancel</button>
    <button class="btn sm" onclick="Pages.lvSubmit(${fixedEmp?`'${fixedEmp}'`:'null'})">${I('send')} Submit request</button></div>`);
  Pages.lvHint(fixedEmp);
};
Pages.lvHint=fixed=>{const empId=fixed||$('#lf_emp')?.value;const t=$('#lf_type')?.value;
  if(!empId||!t)return;const b=leaveBalance(empId)[t];
  // Keep the date pickers in step with the advance-notice rule for this leave type.
  const minD=leaveNeedsNotice(t)?earliestNoticeDate():'';
  const sEl=$('#lf_start'),eEl=$('#lf_end');
  if(sEl){sEl.min=minD;if(minD&&sEl.value<minD)sEl.value=minD}
  if(eEl){eEl.min=minD;if(sEl&&eEl.value<sEl.value)eEl.value=sEl.value}
  const base=b?`Balance for <b>${esc(t)}</b>: <b>${b.left}</b> of ${b.earned} day(s) remaining.`
    :'Leave Without Pay — no credits consumed; unpaid days reflect on the payslip.';
  const notice=minD?`<br>Must be filed at least ${LEAVE_NOTICE_DAYS} days ahead (Sundays not counted) — earliest start is <b>${fmtD(minD)}</b>.`:'';
  const cap=leaveCapped()?`<br>Up to <b>${LEAVE_MAX_DAYS} working days</b> per request — file anything longer as separate requests.`:'';
  $('#lf_hint').innerHTML=base+notice+cap};
Pages.lvSubmit=fixed=>{
  const empId=fixed||$('#lf_emp').value,type=$('#lf_type').value,s=$('#lf_start').value,e2=$('#lf_end').value,reason=$('#lf_reason').value.trim();
  if(!s||!e2||e2<s)return UI.toast('err','Check dates','End date must be on or after the start date.');
  if(leaveNeedsNotice(type)&&noticeDaysUntil(s)<LEAVE_NOTICE_DAYS)
    return UI.toast('err',LEAVE_NOTICE_DAYS+'-day notice required',
      esc(type)+' must be filed at least '+LEAVE_NOTICE_DAYS+' days ahead (Sundays not counted). The earliest you can start is '+fmtD(earliestNoticeDate())+'.',5200);
  if(!reason)return UI.toast('err','Reason required','Please add a short reason.');
  const days=leaveDays(s,e2);if(!days)return UI.toast('err','No working days','The selected range has no working days.');
  if(leaveCapped()&&days>LEAVE_MAX_DAYS)
    return UI.toast('err','Maximum '+LEAVE_MAX_DAYS+' days per request',
      'You selected '+days+' working days. A leave request can cover at most '+LEAVE_MAX_DAYS+' — please shorten the dates, or file the remainder as a separate request.',5200);
  const bal=leaveBalance(empId)[type];
  if(bal&&days>bal.left)return UI.toast('err','Insufficient credits','Only '+bal.left+' '+type+' day(s) left — file the excess as Leave Without Pay.');
  const emp=empById(empId);
  DB.leaves.unshift({id:uid('lv'),empId,type,start:s,end:e2,days,reason,attach:null,status:'Pending',filedAt:Date.now(),history:[]});
  saveDB();audit('Leave filed',empName(emp)+' · '+type+' · '+s+(e2!==s?' – '+e2:''));
  notify('admin','plane','Leave request filed',empName(emp)+' — '+type+' ('+days+'d), awaiting approval.');
  UI.toast('ok','Request submitted','Awaiting Admin/HR approval');UI.closeModal();
  if(SESSION.role==='Employee')Router.go('eleave');else Router.go('leave');
};
Pages.lvView=id=>{
  const l=DB.leaves.find(x=>x.id===id);if(!l)return;const e=empById(l.empId);
  const admin=SESSION.role!=='Employee'&&l.status==='Pending';
  UI.modal(`<div class="mhead"><div><h3>${esc(l.type)}</h3><div class="cs">${esc(empName(e))} · filed ${timeAgo(l.filedAt)}</div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody">
    <div class="kv"><span class="k">Dates</span><span class="v">${fmtD(l.start)}${l.end!==l.start?' – '+fmtD(l.end):''} · ${l.days} working day(s)</span></div>
    <div class="kv"><span class="k">Status</span><span class="v">${l.status}</span></div>
    <div class="kv"><span class="k">Reason</span><span class="v" style="max-width:320px">${esc(l.reason)}</span></div>
    ${l.attach?`<div class="kv"><span class="k">Attachment</span><span class="v">📎 ${esc(l.attach)}</span></div>`:''}
    ${l.history.length?`<div class="hr"></div><div class="xs2 b7 mut" style="letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px">Approval trail</div>
      ${l.history.map(h=>`<div class="kv"><span class="k">${esc(h.action)}${h.comment?' — “'+esc(h.comment)+'”':''}</span><span class="v xs2 mut">${esc(h.by)} · ${timeAgo(h.at)}</span></div>`).join('')}`:''}
    ${admin?`<div class="hr"></div><div class="fld"><label>Comment (optional)</label><div class="in"><input id="lv_cmt" placeholder="Note for the approval trail"></div></div>`:''}
  </div>
  <div class="mfoot">${admin?`<button class="btn danger sm" onclick="Pages.lvReject('${l.id}')">${I('x')} Reject</button>
    <button class="btn sm" onclick="Pages.lvApprove('${l.id}')">${I('check')} Approve</button>`
    :`<button class="btn ghost sm" onclick="UI.closeModal()">Close</button>`}</div>`);
};
Pages.lvApprove=id=>{
  const l=DB.leaves.find(x=>x.id===id);if(!l||l.status!=='Pending')return;
  const cmt=$('#lv_cmt')?.value.trim();const e=empById(l.empId);
  l.status='Approved';
  l.history.push({by:SESSION.name,action:'Approved',at:Date.now(),comment:cmt||undefined});
  let d=parseD(l.start);const end=parseD(l.end);
  while(d<=end){const ds=iso(d),dw=d.getDay();
    if(dw>0&&dw<6&&!holOf(ds)){DB.attendance[l.empId]=DB.attendance[l.empId]||{};
      DB.attendance[l.empId][ds]={status:'leave',in:null,out:null,otHrs:0,ndHrs:0,lateMins:0,utMins:0,hol:null,workedHol:false,workedRest:false}}
    d.setDate(d.getDate()+1)}
  notify(l.empId,'check','Leave approved','Your '+l.type+' ('+fmtD(l.start)+(l.end!==l.start?' – '+fmtD(l.end):'')+') is fully approved.');
  saveDB();audit('Leave approved',empName(e)+' · '+l.type+(cmt?' — '+cmt:''));
  UI.toast('ok','Leave approved','Calendar & DTR updated');
  UI.closeModal();Router.go('leave');
};
Pages.lvReject=id=>{
  const l=DB.leaves.find(x=>x.id===id);if(!l||l.status!=='Pending')return;
  const cmt=$('#lv_cmt')?.value.trim();const e=empById(l.empId);
  l.status='Rejected';l.history.push({by:SESSION.name,action:'Rejected',at:Date.now(),comment:cmt||undefined});
  saveDB();audit('Leave rejected',empName(e)+' · '+l.type+(cmt?' — '+cmt:''));
  notify(l.empId,'x','Leave request rejected','Your '+l.type+' request was rejected'+(cmt?': '+cmt:'.'));
  UI.toast('info','Request rejected',empName(e)+' · '+l.type);UI.closeModal();Router.go('leave');
};

/* ================= SHIFT CHANGE =================
   Two overlapping day shifts, no night duty. The working week is day-aware:
     Sunday    — nobody works
     Saturday  — only the rostered rotation group, on whichever shift HR gave them
                 for Saturdays (which need not match their weekday shift)
     Mon–Fri   — everybody, on their weekday shift
   api/shift_request.php mirrors this table, its ORDER, and the fallback derivation —
   change both files together or the server will compute a different roster. */
/* `min` is the cover floor for that shift on a weekday. The Opening Shift is worked by
   specific individuals rather than a team, so one person on it is the norm, not a
   shortfall — raise it here if that changes. Saturdays use a floor of 1 throughout. */
const SHIFTS=[
  {key:'opening',label:'Opening Shift',start:'06:00',end:'16:00',from:6,hours:10,hex:'#a78bfa',css:'var(--vio)',min:1},
  {key:'early',  label:'Early Shift',  start:'08:00',end:'17:00',from:8,hours:9, hex:'#f0b64a',css:'var(--brass)',min:2,fallback:true},
  {key:'late',   label:'Late Shift',   start:'09:00',end:'18:00',from:9,hours:9, hex:'#2dd4bf',css:'var(--teal)', min:2,fallback:true}
];
/* Only the two standard shifts take part in the automatic fallback. The Opening Shift is
   an exception worked by specific people, so it is assigned in Settings › Shift plan and
   never handed out by the hash. Keep this list — and its order — identical in
   api/shift_request.php, or the two sides derive different rosters. */
const FALLBACK_SHIFTS=SHIFTS.filter(s=>s.fallback);
const SHIFT_BY=Object.fromEntries(SHIFTS.map(s=>[s.key,s]));
const shiftDef=k=>SHIFT_BY[k]||SHIFTS[0];
const SAT_GROUPS=['none','A','B'];
const SAT_LB={none:'No Saturday duty',A:'Group A',B:'Group B'};
/* ISO-8601 week number, matching PHP's date('W'). Saturday duty alternates on parity. */
function isoWeek(d){
  const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
  const day=t.getUTCDay()||7;                       // Mon=1 … Sun=7
  t.setUTCDate(t.getUTCDate()+4-day);               // step to the week's Thursday
  return Math.ceil(((t-Date.UTC(t.getUTCFullYear(),0,1))/864e5+1)/7)}
/* Which rotation group stands the Saturday of the week containing ds. */
const satGroupOn=ds=>isoWeek(parseD(ds))%2===0?'A':'B';
/* HR's assignment, falling back to a derived default so the roster is already populated
   before anyone opens Settings › Shift plan. The fallback is ported in shift_request.php. */
function shiftPlanFor(empId){
  const h=hash32('shift:'+empId),n=FALLBACK_SHIFTS.length;
  const def={wk:FALLBACK_SHIFTS[h%n].key,sat:SAT_GROUPS[(h>>>5)%SAT_GROUPS.length],
    satShift:FALLBACK_SHIFTS[(h>>>11)%n].key};
  return Object.assign(def,(DB.settings.shiftPlan||{})[empId]||{})}
/* Someone on approved leave that day isn't on the roster. */
const onLeaveOn=(empId,ds)=>DB.leaves.some(l=>l.status==='Approved'&&l.empId===empId&&ds>=l.start&&ds<=l.end);
/* Rostered per the shift plan alone, before any approved swap is applied. */
function baseDuty(empId,ds){
  const dow=parseD(ds).getDay();
  if(dow===0)return false;                                      // Sunday — rest day
  if(dow===6)return shiftPlanFor(empId).sat===satGroupOn(ds);   // Saturday — rostered group only
  return true}
/* Whether the employee is rostered at all on that date, before leave is considered.
   An approved swap exchanges the two people's rosters for that date, so duty travels
   with the shift: on a Saturday two colleagues on the *same* shift still have different
   duty (one is rostered, one is not), and that difference is what they trade. */
function worksOn(empId,ds){
  for(const r of DB.shiftRequests||[]){
    if(r.status!=='Approved'||r.mode!=='swap'||!srCoversDay(r,ds))continue;
    if(r.empId===empId)return baseDuty(r.withEmpId,ds);
    if(r.withEmpId===empId)return baseDuty(r.empId,ds)}
  return baseDuty(empId,ds)}
/* A request covers either a single date or a period. Records written before periods
   existed carry only `date`, so every reader goes through these two accessors. */
const srStart=r=>r.start||r.date;
const srEnd=r=>r.end||r.start||r.date;
const srIsRange=r=>srEnd(r)!==srStart(r);
/* Which days a request actually changes. A period covers weekdays only — Saturday
   staffing is a separate rotation, so Saturdays keep the shift HR assigned. A
   single-day request filed *on* a Saturday still applies to it. */
function srCoversDay(r,ds){
  if(ds<srStart(r)||ds>srEnd(r))return false;
  const dow=parseD(ds).getDay();
  if(dow===0)return false;                       // Sunday — nobody works
  if(dow===6&&srIsRange(r))return false;         // Saturdays excluded from periods
  return true}
/* Days inside the range this employee is actually rostered for, i.e. what the change
   will really affect. */
function srWorkdays(empId,a,b){
  if(!a||!b||b<a)return 0;
  const probe={start:a,end:b},end=parseD(b);let d=parseD(a),n=0;
  while(d<=end){const ds=iso(d);
    if(srCoversDay(probe,ds)&&worksOn(empId,ds)&&!onLeaveOn(empId,ds))n++;
    d.setDate(d.getDate()+1)}
  return n}
/* An approved request overrides the assigned shift on the days it covers. */
function shiftOn(empId,ds){
  for(const r of DB.shiftRequests||[]){
    if(r.status!=='Approved'||!srCoversDay(r,ds))continue;
    if(r.empId===empId)return r.toShift;
    if(r.mode==='swap'&&r.withEmpId===empId)return r.fromShift}
  const p=shiftPlanFor(empId);
  return parseD(ds).getDay()===6?p.satShift:p.wk}
/* Two requests clash when they touch the same employee on an overlapping period. */
const srOverlaps=(r,a,b)=>srStart(r)<=b&&srEnd(r)>=a;
/* Human-readable period, collapsing a one-day range to a single date. */
const srSpan=r=>{const a=srStart(r),b=srEnd(r);return a===b?fmtD(a):fmtD(a)+' – '+fmtD(b)};
/* Only people actually on duty that day — not resting, not on leave. */
function rosterOn(ds){
  const out={};SHIFTS.forEach(s=>out[s.key]=[]);
  for(const e of active()){
    if(!worksOn(e.id,ds)||onLeaveOn(e.id,ds))continue;
    const k=shiftOn(e.id,ds);(out[k]||out[SHIFTS[0].key]).push(e)}
  return out}
/* Saturdays run a skeleton crew by design, so they get a lower floor throughout. */
const minCover=(ds,key)=>parseD(ds).getDay()===6?1:(shiftDef(key).min??2);
/* Two people can trade only if something actually differs — the shift, the duty, or
   both. On a weekday two Early-shift colleagues are identical, so there is nothing to
   swap; on a Saturday the same pair differ in duty, which is the usual same-shift swap. */
const sameAssignment=(a,b,ds)=>worksOn(a,ds)===worksOn(b,ds)&&shiftOn(a,ds)===shiftOn(b,ds);
function canSwapWith(meId,themId,ds){
  if(!themId||themId===meId)return false;
  if(onLeaveOn(themId,ds))return false;
  if(parseD(ds).getDay()===6){
    // Saturday work stays inside the rota, so the partner must belong to a group even
    // though they are off that particular week — being off is the point of the trade.
    if(shiftPlanFor(themId).sat==='none')return false;
  }else if(!worksOn(themId,ds))return false;
  return !sameAssignment(meId,themId,ds)}

/* ---------- schedule: tardiness & undertime ----------
   Every shift takes the same unpaid 12:00–1:00 PM lunch, which is never counted as late
   or undertime. Both figures are measured against the employee's own shift for that
   date — shiftOn() already resolves the Saturday rotation and any approved shift change,
   so a Late-shift employee arriving at 09:00 is on time, not an hour late. */
const LUNCH_START=720,LUNCH_END=780;
const lunchOverlap=(a,b)=>Math.max(0,Math.min(b,LUNCH_END)-Math.max(a,LUNCH_START));
const shiftWindow=key=>{const s=shiftDef(key);return{start:s.from*60,end:(s.from+s.hours)*60}};
/* Paid minutes in a shift — Opening 540, Early 480, Late 480. This is the ceiling for a
   single day: you cannot lose more than one day's pay to one day's lateness. */
function paidMins(key){const w=shiftWindow(key);return w.end-w.start-lunchOverlap(w.start,w.end)}
const shiftOfRec=(empId,ds)=>(empId&&ds)?shiftOn(empId,ds):SHIFTS[0].key;
function lateFrom(inMin,empId,ds){
  if(inMin==null)return 0;
  const k=shiftOfRec(empId,ds),w=shiftWindow(k);
  return Math.min(paidMins(k),Math.max(0,inMin-w.start-lunchOverlap(w.start,inMin)))}
function undertimeFrom(outMin,empId,ds){
  if(outMin==null)return 0;
  const k=shiftOfRec(empId,ds),w=shiftWindow(k);
  return Math.min(paidMins(k),Math.max(0,w.end-outMin-lunchOverlap(outMin,w.end)))}
/* Late and undertime together still cannot exceed one day's pay, so the pair is clamped
   as well as each part. Returns the values actually chargeable for that day. */
function dayPenalty(rec,empId,ds){
  let late=Math.max(0,rec?.lateMins||0),ut=Math.max(0,rec?.utMins||0);
  const cap=paidMins(shiftOfRec(empId,ds));
  late=Math.min(late,cap);ut=Math.min(ut,cap);
  if(late+ut>cap)ut=cap-late;
  return{late,ut}}
/* "08:00 AM – 05:00 PM" for the schedule captions. */
const shiftHours=key=>{const s=shiftDef(key);return t12(s.start)+' – '+t12(s.end)};
const SR_TONE={'Pending':'warn','Awaiting partner':'vio','Approved':'ok','Rejected':'bad','Cancelled':'mut'};
const srOf=id=>(DB.shiftRequests||[]).find(r=>r.id===id);
const srMine=empId=>(DB.shiftRequests||[]).filter(r=>r.empId===empId||r.withEmpId===empId);
function srSummary(r){
  const a=shiftDef(r.fromShift).label,b=shiftDef(r.toShift).label;
  if(r.mode!=='swap')return a+' → '+b;
  // Same shift on both sides means the shift never moves — what is being traded is duty.
  return a===b?a+' · duty swap':a+' ⇄ '+b}

/* ---------- The immersive console ----------
   three.js draws the 24-hour dial with a band per shift, GSAP choreographs the step
   transitions, anime.js handles the small staggered detail work. All three are
   lazy-loaded from CDN and every one of them is optional: if a library fails to load,
   or the viewer prefers reduced motion, the console falls back to a flat CSS dial that
   is still completely usable. */
const SHIFT_CDN={
  three:'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js',
  gsap:'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js',
  anime:'https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js'
};
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

const ShiftConsole={
  st:null, view:null, _libs:null, _anime:null,

  /* The console works in two spans: a single day, or a period. Everything downstream
     reads the range through these, so the rest of the flow is span-agnostic. */
  from(){const s=this.st;return s.span==='period'?s.start:s.date},
  to(){const s=this.st;return s.span==='period'?s.end:s.date},
  hasWhen(){const a=this.from(),b=this.to();return !!(a&&b&&b>=a)},
  /* The day used to resolve "which shift am I on" — the first day the change bites. */
  anchor(){
    const a=this.from(),b=this.to();if(!a)return '';
    if(this.st.span!=='period')return a;
    const probe={start:a,end:b},end=parseD(b);let d=parseD(a);
    while(d<=end){const ds=iso(d);if(srCoversDay(probe,ds))return ds;d.setDate(d.getDate()+1)}
    return a},
  spanLabel(){const a=this.from(),b=this.to();
    if(!a)return '';
    return a===b?fmtD(a):fmtD(a)+' – '+fmtD(b)},

  /* anime.js on its own — the shift pages want it for card entrances without paying
     for three.js, which only the console needs. */
  loadAnime(){
    if(!this._anime)this._anime=loadScript(SHIFT_CDN.anime).then(()=>window.anime||null).catch(()=>null);
    return this._anime},
  loadLibs(){
    if(this._libs)return this._libs;
    // Each library resolves independently — one CDN failure must not sink the others.
    this._libs=(async()=>{
      const out={three:null,gsap:null,anime:null};
      await Promise.all([
        reducedMotion()?null:import(SHIFT_CDN.three).then(m=>out.three=m).catch(()=>{}),
        loadScript(SHIFT_CDN.gsap).then(()=>out.gsap=window.gsap).catch(()=>{}),
        this.loadAnime().then(a=>out.anime=a)
      ]);
      return out})();
    return this._libs},

  open(empId){
    const who=empId||SESSION.empId||active()[0]?.id;
    if(!who)return UI.toast('err','No employees','Add an employee first.');
    this.st={empId:who,step:0,span:'day',date:'',start:'',end:'',
      mode:'reassign',toShift:'',withEmpId:'',reason:'',verdict:null,checking:false};
    UI.modal(`<div class="mhead">
      <div><h3>Shift Change Console</h3><div class="cs">Pick a date, choose a shift, confirm the change</div></div>
      <button class="icobtn" style="width:32px;height:32px" onclick="ShiftConsole.close()">${I('x')}</button></div>
    <div class="mbody shc-body">
      <div class="shc">
        <div class="shc-stage" id="shcStage">
          <div class="shc-dial" id="shcDial"></div>
          <div class="shc-hud" id="shcHud"></div>
        </div>
        <div class="shc-panel">
          <div class="shc-steps" id="shcSteps"></div>
          <div class="shc-scroll" id="shcBody"></div>
        </div>
      </div>
    </div>
    <div class="mfoot" id="shcFoot"></div>`,true);
    $('#modalBox').classList.add('shc-modal');
    this.render();
    this.syncStage();     // HUD is readable straight away, before the CDNs land
    this.mount();
  },

  close(){this.teardown();UI.closeModal()},
  teardown(){try{this.view&&this.view.dispose()}catch(e){}this.view=null},

  /* ---------- 3D stage ---------- */
  async mount(){
    const libs=await this.loadLibs();
    const host=$('#shcDial');
    if(!host)return;                       // modal already dismissed
    this.libs=libs;
    if(libs.three)  {try{this.view=this.buildScene(libs,host)}catch(e){this.view=null}}
    if(!this.view)  host.classList.add('flat');   // CSS conic-gradient fallback dial
    this.syncStage();
    this.animateIn();
  },

  buildScene(libs,host){
    const T=libs.three,gsap=libs.gsap;
    const w=host.clientWidth||520,h=host.clientHeight||360;
    const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
    renderer.setSize(w,h);
    host.appendChild(renderer.domElement);

    const scene=new T.Scene();
    const camera=new T.PerspectiveCamera(42,w/h,.1,120);
    camera.position.set(0,3.3,7.7);camera.lookAt(0,0,0);

    scene.add(new T.AmbientLight(0x8fb8ff,.55));
    const key=new T.DirectionalLight(0xffffff,.7);key.position.set(3,6,5);scene.add(key);
    const core=new T.PointLight(0xf0b64a,2.4,26);scene.add(core);

    // Ring lies flat in XZ so a plain Y-rotation spins it; the group tilt gives perspective.
    const group=new T.Group();group.rotation.x=-.34;scene.add(group);

    /* The two shifts overlap for eight of their nine hours, so colouring hours by owner
       would be meaningless. Instead each shift is its own band at its own radius, and
       selection lifts a band clear of the other. A neutral 24-hour tick ring underneath
       keeps the clock readable. */
    const RT=3.52,bandR=i=>3.04-i*.5,bands={};   // one concentric band per shift
    const ticks=[];
    for(let hr=0;hr<24;hr++){
      const a=(hr/24)*Math.PI*2,major=hr%6===0;
      const geo=new T.BoxGeometry(.055,major?.30:.16,major?.30:.16);
      const mat=new T.MeshBasicMaterial({color:major?0xbcd4f0:0x6f8fb8,transparent:true,opacity:major?.75:.4});
      const m=new T.Mesh(geo,mat);
      m.position.set(Math.cos(a)*RT,0,Math.sin(a)*RT);m.rotation.y=-a;
      group.add(m);ticks.push(m);
    }
    const track=new T.Mesh(new T.TorusGeometry(RT,.014,8,160),
      new T.MeshBasicMaterial({color:0x7fa8d8,transparent:true,opacity:.22}));
    track.rotation.x=Math.PI/2;group.add(track);

    const segs=[];
    for(const [si,sh] of SHIFTS.entries()){
      const holder=new T.Group();group.add(holder);
      const R=bandR(si);
      // One block per worked hour, so a nine-hour shift reads as nine steps on the dial.
      for(let i=0;i<sh.hours;i++){
        const a=((sh.from+i)/24)*Math.PI*2;
        const mat=new T.MeshStandardMaterial({color:new T.Color(sh.hex),emissive:new T.Color(sh.hex),
          emissiveIntensity:.14,roughness:.3,metalness:.55,transparent:true,opacity:.85});
        const m=new T.Mesh(new T.BoxGeometry(.26,.5,.66),mat);
        m.position.set(Math.cos(a)*R,0,Math.sin(a)*R);m.rotation.y=-a;
        holder.add(m);segs.push(m);
      }
      bands[sh.key]=holder;
    }

    // Core sphere — takes the colour of the selected shift.
    const orb=new T.Mesh(new T.SphereGeometry(.62,40,28),
      new T.MeshStandardMaterial({color:0x0d1b2e,emissive:new T.Color('#f0b64a'),
        emissiveIntensity:.85,roughness:.25,metalness:.4}));
    scene.add(orb);
    const halo=new T.Mesh(new T.SphereGeometry(.95,32,24),
      new T.MeshBasicMaterial({color:new T.Color('#f0b64a'),transparent:true,opacity:.1,side:T.BackSide}));
    scene.add(halo);

    // Drifting plankton, echoing the app's background canvas.
    const N=220,pos=new Float32Array(N*3),spd=new Float32Array(N);
    for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*16;pos[i*3+1]=(Math.random()-.5)*9;
      pos[i*3+2]=(Math.random()-.5)*12;spd[i]=.004+Math.random()*.012}
    const pgeo=new T.BufferGeometry();pgeo.setAttribute('position',new T.BufferAttribute(pos,3));
    const pts=new T.Points(pgeo,new T.PointsMaterial({size:.045,color:0x9fd8ff,
      transparent:true,opacity:.5,depthWrite:false}));
    scene.add(pts);

    const state={spin:0,glow:new T.Color('#f0b64a')};
    const onResize=()=>{const W=host.clientWidth,H=host.clientHeight;if(!W||!H)return;
      camera.aspect=W/H;camera.updateProjectionMatrix();renderer.setSize(W,H)};
    addEventListener('resize',onResize);

    const clock=new T.Clock();let raf=0,dead=false;
    const tick=()=>{
      // Self-clean on any dismissal path (backdrop, Escape, route change).
      if(dead)return;
      if(!renderer.domElement.isConnected){view.dispose();return}
      raf=requestAnimationFrame(tick);
      const t=clock.getElapsedTime();
      group.rotation.y=state.spin;
      camera.position.x=Math.sin(t*.11)*1.15;
      camera.position.y=3.25+Math.sin(t*.17)*.28;
      camera.lookAt(0,0,0);
      orb.rotation.y=t*.25;
      halo.scale.setScalar(1+Math.sin(t*1.6)*.035);
      const p=pgeo.attributes.position.array;
      for(let i=0;i<N;i++){p[i*3+1]+=spd[i];if(p[i*3+1]>4.6)p[i*3+1]=-4.6}
      pgeo.attributes.position.needsUpdate=true;
      renderer.render(scene,camera);
    };
    raf=requestAnimationFrame(tick);

    const view={
      T,gsap,scene,camera,renderer,group,segs,orb,halo,core,state,
      /* Lift the selected shift's band clear of the other and recolour the light. The
         two bands overlap in time, so height — not rotation — is what distinguishes them. */
      focus(fromKey,toKey,animate=true){
        const selKey=toKey||fromKey,s=shiftDef(selKey);
        const centre=((s.from+s.hours/2)%24)/24*Math.PI*2;
        // World angle of a segment is (local - rotation.y); +Z (facing camera) is PI/2.
        let target=centre-Math.PI/2;
        const cur=state.spin;
        target=cur+((target-cur+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;  // shortest way round
        const col=new T.Color(s.hex);
        for(const sh of SHIFTS){
          const holder=bands[sh.key];if(!holder)continue;
          const on=sh.key===selKey,isFrom=sh.key===fromKey&&!on;
          const y=on?.42:isFrom?.06:-.2, sc=on?1.16:1;
          const ei=on?.85:isFrom?.4:.1, op=on?1:isFrom?.9:.45;
          if(gsap&&animate){
            gsap.to(holder.position,{y,duration:.75,ease:'power3.out'});
            gsap.to(holder.scale,{x:sc,y:sc,z:sc,duration:.75,ease:'power3.out'});
          }else{holder.position.y=y;holder.scale.setScalar(sc)}
          for(const m of holder.children){
            if(gsap&&animate)gsap.to(m.material,{emissiveIntensity:ei,opacity:op,duration:.7,ease:'power2.out'});
            else{m.material.emissiveIntensity=ei;m.material.opacity=op}
          }
        }
        if(gsap&&animate){
          gsap.to(state,{spin:target,duration:1.05,ease:'power3.inOut'});
          gsap.to(orb.material.emissive,{r:col.r,g:col.g,b:col.b,duration:.8});
          gsap.to(halo.material.color,{r:col.r,g:col.g,b:col.b,duration:.8});
          gsap.to(core.color,{r:col.r,g:col.g,b:col.b,duration:.8});
        }else{state.spin=target;orb.material.emissive.copy(col);
          halo.material.color.copy(col);core.color.copy(col)}
      },
      /* Celebration spin on a successful submit. */
      celebrate(){if(!gsap)return;
        gsap.to(state,{spin:state.spin+Math.PI*2,duration:1.4,ease:'power2.inOut'});
        gsap.fromTo(halo.scale,{x:1,y:1,z:1},{x:1.5,y:1.5,z:1.5,duration:.5,yoyo:true,repeat:1,ease:'power2.out'});
      },
      intro(){if(!gsap)return;
        gsap.from(camera.position,{y:9,z:12,duration:1.15,ease:'power3.out'});
        gsap.from(ticks.map(m=>m.scale),{x:0,y:0,z:0,duration:.6,stagger:{each:.012},ease:'back.out(2)'});
        gsap.from(segs.map(m=>m.scale),{y:0,duration:.75,stagger:{each:.03,from:'start'},ease:'back.out(1.9)'});
        gsap.from([orb.scale,halo.scale],{x:.01,y:.01,z:.01,duration:.8,ease:'back.out(2)'});
      },
      dispose(){
        if(dead)return;dead=true;
        cancelAnimationFrame(raf);
        removeEventListener('resize',onResize);
        if(gsap){
          gsap.killTweensOf(state);
          segs.concat(ticks).forEach(m=>{gsap.killTweensOf(m.scale);gsap.killTweensOf(m.material)});
          Object.values(bands).forEach(b=>{gsap.killTweensOf(b.position);gsap.killTweensOf(b.scale)});
        }
        scene.traverse(o=>{if(o.geometry)o.geometry.dispose();
          if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())});
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
    return view},

  /* Push the current selection into the 3D ring + the HUD above it. */
  syncStage(){
    const s=this.st;if(!s)return;
    const at=this.anchor();
    const from=at?shiftOn(s.empId,at):shiftPlanFor(s.empId).wk;
    const to=s.mode==='swap'
      ?(s.withEmpId&&at?shiftOn(s.withEmpId,at):'')
      :s.toShift;
    this.view&&this.view.focus(from,to||from);
    const dial=$('#shcDial');
    if(dial&&dial.classList.contains('flat')){
      // Fallback dial: the selected shift's nine hours drawn as one arc on a 24h face.
      // Both shifts sit inside a single day, so no wrap handling is needed.
      const sel=shiftDef(to||from);
      const a=sel.from/24*360,b=(sel.from+sel.hours)/24*360;
      dial.style.setProperty('--shc-cone',
        `transparent 0deg ${a}deg, ${sel.css} ${a}deg ${b}deg, transparent ${b}deg 360deg`);
      dial.style.setProperty('--shc-hi',sel.css);
    }
    const hud=$('#shcHud');if(!hud)return;
    const f=shiftDef(from),t=to?shiftDef(to):null;
    const e=empById(s.empId);
    hud.innerHTML=`<div class="shc-hud-row">
        <div class="shc-badge" style="--c:${f.css}"><b>${esc(f.label)}</b><span>${f.start}–${f.end}</span></div>
        ${t?`<div class="shc-arrow">${I(s.mode==='swap'?'swap':'chevR')}</div>
        <div class="shc-badge on" style="--c:${t.css}"><b>${esc(t.label)}</b><span>${t.start}–${t.end}</span></div>`:''}
      </div>
      <div class="shc-hud-sub">${esc(empName(e))}${this.hasWhen()?' · '+this.spanLabel():''}${
        s.span==='period'&&this.hasWhen()?' · '+srWorkdays(s.empId,s.start,s.end)+' working day(s) · weekdays only':''}${
        s.span==='day'&&s.date&&parseD(s.date).getDay()===6?' · Saturday duty · '+SAT_LB[shiftPlanFor(s.empId).sat]:''}${
        s.mode==='swap'&&s.withEmpId?' · with '+esc(empName(empById(s.withEmpId))):''}</div>`;
  },

  animateIn(){
    const a=this.libs?.anime;if(!a||reducedMotion())return;
    a({targets:'#shcBody .shc-pop',opacity:[0,1],translateY:[14,0],delay:a.stagger(26),duration:460,easing:'easeOutCubic'});
  },

  /* ---------- steps ---------- */
  STEPS:[['When','Pick the date'],['Shift','Choose the change'],['Confirm','Reason & pre-flight']],
  go(n){const s=this.st;if(!s)return;
    if(n>s.step&&!this.canLeave(s.step))return;
    s.step=Math.max(0,Math.min(2,n));
    this.render();this.syncStage();this.animateIn();
    if(this.libs?.gsap&&!reducedMotion())
      this.libs.gsap.fromTo('#shcBody',{opacity:0,x:18},{opacity:1,x:0,duration:.42,ease:'power2.out'});
    if(s.step===2)this.check();   // renders itself, twice: busy state then verdict
  },
  canLeave(step){
    const s=this.st;
    if(step===0){
      if(!this.hasWhen())return UI.toast('err','Pick the dates',
        s.span==='period'?'Choose a month, or set a start and end date.':'Choose the date you want changed.'),false;
      if(s.span==='period'&&!srWorkdays(s.empId,s.start,s.end))
        return UI.toast('err','No working days','That range has no days you are rostered for.'),false;
    }
    if(step===1){
      if(s.mode==='reassign'&&!s.toShift)return UI.toast('err','Pick a shift','Choose the shift to move to.'),false;
      if(s.mode==='swap'&&!s.withEmpId)return UI.toast('err','Pick a colleague','Choose who to swap with.'),false;
    }
    return true},

  render(){
    const s=this.st;if(!s)return;
    $('#shcSteps').innerHTML=this.STEPS.map(([t,sub],i)=>
      `<button class="shc-step ${i===s.step?'on':''} ${i<s.step?'done':''}" onclick="ShiftConsole.go(${i})">
        <i>${i<s.step?I('check'):i+1}</i><span><b>${t}</b><em>${sub}</em></span></button>`).join('');
    $('#shcBody').innerHTML=[this.stepWhen,this.stepWatch,this.stepConfirm][s.step].call(this);
    $('#shcFoot').innerHTML=`
      ${s.step>0?`<button class="btn ghost sm" onclick="ShiftConsole.go(${s.step-1})">${I('chevL')} Back</button>`:
        `<button class="btn ghost sm" onclick="ShiftConsole.close()">Cancel</button>`}
      <span class="xs2 mut" style="margin-right:auto;margin-left:10px">${this.footHint()}</span>
      ${s.step<2?`<button class="btn sm" onclick="ShiftConsole.go(${s.step+1})">Continue ${I('chevR')}</button>`
        :`<button class="btn sm" id="shcSend" ${s.verdict&&s.verdict.ok?'':'disabled'} onclick="ShiftConsole.submit()">${I('send')} File request</button>`}`;
  },
  footHint(){const s=this.st;
    if(s.step===0)return this.hasWhen()
      ?this.spanLabel()+(s.span==='period'?' · '+srWorkdays(s.empId,s.start,s.end)+' working day(s)':'')
      :(s.span==='period'?'Pick a start and end date':'Next 30 days · Sundays excluded');
    if(s.step===1)return s.mode==='swap'?'Swaps keep both shifts at full strength':'Reassignment moves you to the other shift';
    return s.checking?'Running pre-flight check…':s.verdict?(s.verdict.ok?'Cleared to file':'Resolve the blockers above'):'';
  },

  stepWhen(){
    const s=this.st,admin=SESSION.role!=='Employee';
    const days=[];const d=parseD(todayISO());
    for(let i=0;i<30;i++){const ds=iso(d),dow=d.getDay();
      days.push({ds,dow:DW[dow],dnum:d.getDate(),mon:MS[d.getMonth()],
        sun:dow===0,sat:dow===6,offDuty:!worksOn(s.empId,ds),
        hol:holOf(ds),leave:onLeaveOn(s.empId,ds),
        busy:(DB.shiftRequests||[]).some(r=>['Pending','Awaiting partner'].includes(r.status)&&srOverlaps(r,ds,ds)&&(r.empId===s.empId||r.withEmpId===s.empId)),
        sh:shiftOn(s.empId,ds)});
      d.setDate(d.getDate()+1)}
    return `${admin?`<div class="fld full shc-pop"><label>Filing on behalf of</label><div class="in">
      <select onchange="ShiftConsole.setEmp(this.value)">${active().map(e=>
        `<option value="${e.id}" ${e.id===s.empId?'selected':''}>${esc(empName(e))} · ${e.empNo}</option>`).join('')}</select></div></div>`:''}
      <div class="shc-modes shc-pop">
        <button class="${s.span==='day'?'on':''}" onclick="ShiftConsole.setSpan('day')">${I('cal')} One day</button>
        <button class="${s.span==='period'?'on':''}" onclick="ShiftConsole.setSpan('period')">${I('hist')} Period</button>
      </div>
      ${s.span==='period'?this.periodPicker():this.dayPicker(days)}`;
  },
  /* Whole-month shortcuts for the next few months, plus a free start/end range. */
  periodPicker(){
    const s=this.st,months=[];const now=parseD(todayISO());
    for(let i=0;i<4;i++){const d=new Date(now.getFullYear(),now.getMonth()+i,1);
      const first=iso(d),last=iso(new Date(d.getFullYear(),d.getMonth()+1,0));
      months.push({first,last,label:MN[d.getMonth()]+' '+d.getFullYear(),
        on:s.start===first&&s.end===last})}
    const n=this.hasWhen()?srWorkdays(s.empId,s.start,s.end):0;
    const bad=s.start&&s.end&&s.end<s.start;
    return `<div class="shc-pop"><div class="shc-lb">Whole month</div>
      <div class="shc-months">${months.map(m=>
        `<button class="shc-month ${m.on?'on':''}" onclick="ShiftConsole.setMonth('${m.first}','${m.last}')">${m.label}</button>`).join('')}</div>
      <div class="shc-lb mt14">Or a custom range</div>
      <div class="frm">
        <div class="fld"><label>From</label><div class="in">
          <input type="date" value="${s.start}" min="${todayISO()}" onchange="ShiftConsole.setRange(this.value,null)"></div></div>
        <div class="fld"><label>To</label><div class="in">
          <input type="date" value="${s.end}" min="${s.start||todayISO()}" onchange="ShiftConsole.setRange(null,this.value)"></div></div>
      </div>
      ${bad?`<div class="shc-v bad mt10">${I('alert')}<div><b>End date is before the start date</b></div></div>`
        :this.hasWhen()?`<div class="shc-v good mt10">${I('check')}<div>
          <b>${n} working day${n===1?'':'s'} affected</b>
          <span>${esc(this.spanLabel())} · weekdays only — Saturdays keep your assigned shift${
            onLeaveOn(s.empId,s.start)||n===0?'':''}</span></div></div>`
        :`<div class="shc-check mt10">${I('info')}<span>Pick a month above, or set both dates.</span></div>`}
      <div class="shc-legend mt10">${SHIFTS.map(x=>`<span><i style="background:${x.css}"></i>${x.label} · ${x.start}–${x.end}</span>`).join('')}</div></div>`;
  },
  dayPicker(days){
    const s=this.st;
    return `<div class="shc-pop"><div class="shc-lb">Next 30 days</div>
      <div class="shc-days">${days.map(x=>{
        // Only rostered days are selectable. Sundays are rest days; a Saturday counts
        // only when this employee's rotation group stands that week. The server
        // re-checks all of it — this just stops the click.
        const blocked=x.offDuty||x.leave||x.busy;
        const tip=x.sun?'Sunday rest day — no shift changes'
          :x.offDuty?'Not on Saturday duty this week ('+SAT_LB[shiftPlanFor(s.empId).sat]+')'
          :x.leave?'On approved leave'
          :x.busy?'A request for this date is already queued'
          :(x.sat?'Saturday duty · ':'')+shiftDef(x.sh).label+(x.hol?' · '+x.hol.name:'');
        return `<button class="shc-day ${x.ds===s.date?'on':''} ${blocked?'off':''} ${x.sun?'sun':''} ${x.sat&&!blocked?'sat':''}"
          ${blocked?'disabled':''} title="${esc(tip)}" onclick="ShiftConsole.setDate('${x.ds}')">
          <em>${x.dow}</em><b>${x.dnum}</b><span>${x.mon}</span>
          <i style="background:${blocked?'transparent':shiftDef(x.sh).css}"></i>${x.hol?'<u>•</u>':''}</button>`}).join('')}</div>
      <div class="shc-legend">${SHIFTS.map(x=>`<span><i style="background:${x.css}"></i>${x.label} · ${x.start}–${x.end}</span>`).join('')}
        <span class="shc-rest">Sundays rest · Saturdays only when your group is rostered</span></div></div>`;
  },
  setEmp(id){const s=this.st;s.empId=id;s.date='';s.start='';s.end='';s.toShift='';s.withEmpId='';s.verdict=null;
    this.render();this.syncStage();this.animateIn()},
  setSpan(v){const s=this.st;if(s.span===v)return;
    s.span=v;s.verdict=null;s.withEmpId='';s.toShift='';
    this.render();this.syncStage();this.animateIn()},
  setMonth(a,b){const s=this.st;s.start=a;s.end=b;s.verdict=null;this.afterWhen()},
  setRange(a,b){const s=this.st;
    if(a!==null)s.start=a;
    if(b!==null)s.end=b;
    if(s.start&&(!s.end||s.end<s.start))s.end=s.start;
    s.verdict=null;this.afterWhen()},
  setDate(ds){this.st.date=ds;this.st.verdict=null;this.afterWhen()},
  /* A partner picked earlier may no longer have anything to trade once the dates move. */
  afterWhen(){
    const s=this.st,at=this.anchor();
    if(s.withEmpId&&at&&!canSwapWith(s.empId,s.withEmpId,at))s.withEmpId='';
    this.render();this.syncStage()},

  stepWatch(){
    const s=this.st,at=this.anchor(),from=shiftOn(s.empId,at);
    /* A swap needs a partner whose assignment differs — a different shift, or on a
       Saturday, different duty. For a period the partner must also share working days;
       periods never cover Saturdays, so there it always comes down to the shift. */
    const mates=active().filter(e=>{
      if(!canSwapWith(s.empId,e.id,at))return false;
      return s.span!=='period'||srWorkdays(e.id,s.start,s.end)>0});
    return `<div class="shc-modes shc-pop">
        <button class="${s.mode==='reassign'?'on':''}" onclick="ShiftConsole.setMode('reassign')">${I('clock')} Move me</button>
        <button class="${s.mode==='swap'?'on':''}" onclick="ShiftConsole.setMode('swap')">${I('swap')} Swap</button>
      </div>
      ${s.mode==='reassign'
        ?`<div class="shc-lb shc-pop">Move to</div><div class="shc-watches">${
          (ro=>SHIFTS.filter(x=>x.key!==from).map(x=>{
            const n=ro[x.key].length;
            return `<button class="shc-watch shc-pop ${s.toShift===x.key?'on':''}" style="--c:${x.css}"
              onclick="ShiftConsole.setShift('${x.key}')">
              <b>${x.label}</b><span>${x.start} – ${x.end}</span><em>${n} on duty</em></button>`}).join(''))(rosterOn(at))}</div>`
        :`<div class="shc-lb shc-pop">Swap with</div>${
          parseD(at).getDay()===6?`<p class="xs2 mut shc-pop" style="margin:-4px 0 9px">Saturday — colleagues
            in the other rotation group are off that day and can take your duty, whatever shift they are on.</p>`:''}
          ${mates.length?`<div class="shc-mates">${
          mates.map(e=>{const w=shiftDef(shiftOn(e.id,at));
            const dz=s.span==='period'?srWorkdays(e.id,s.start,s.end):0;
            const off=!worksOn(e.id,at);
            return `<button class="shc-mate shc-pop ${s.withEmpId===e.id?'on':''}" style="--c:${w.css}"
              onclick="ShiftConsole.setMate('${e.id}')">${avHTML(empName(e),e.hue??200,'sm',e.photo)}
              <div><b>${esc(empName(e))}</b><span>${esc(e.dept||'')} · ${w.label}${
                off?' · off this Saturday ('+SAT_LB[shiftPlanFor(e.id).sat]+')':''}${
                s.span==='period'?' · '+dz+' day(s) in range':''}</span></div>
              <i>${off?'takes your duty':w.start+'–'+w.end}</i></button>`}).join('')}</div>`
          :`<div class="empty shc-pop">Nobody has a different assignment${s.span==='period'?' across that period':' that day'} to trade with.</div>`}`}`;
  },
  setMode(m){this.st.mode=m;this.st.verdict=null;this.render();this.syncStage();this.animateIn()},
  setShift(k){this.st.toShift=k;this.st.verdict=null;this.render();this.syncStage()},
  setMate(id){this.st.withEmpId=id;this.st.verdict=null;this.render();this.syncStage()},

  stepConfirm(){
    const s=this.st,at=this.anchor();
    const from=shiftOn(s.empId,at);
    const to=s.mode==='swap'?shiftOn(s.withEmpId,at):s.toShift;
    const n=s.span==='period'?srWorkdays(s.empId,s.start,s.end):1;
    return `<div class="shc-pop"><div class="shc-recap">
        <div><span>${s.span==='period'?'Period':'Date'}</span><b>${esc(this.spanLabel())}</b></div>
        <div><span>${s.span==='period'?'Working days':'Type'}</span><b>${
          s.span==='period'?n+' day'+(n===1?'':'s')+' · weekdays':(s.mode==='swap'?'Swap':'Reassignment')}</b></div>
        ${from===to&&s.mode==='swap'
          ?`<div><span>Shift</span><b style="color:${shiftDef(from).css}">${shiftDef(from).label}</b></div>
            <div><span>Trading</span><b>Duty — you come off, they come on</b></div>`
          :`<div><span>From</span><b style="color:${shiftDef(from).css}">${shiftDef(from).label}</b></div>
            <div><span>To</span><b style="color:${shiftDef(to).css}">${shiftDef(to).label}</b></div>`}
        ${s.span==='period'?`<div><span>Type</span><b>${s.mode==='swap'?'Swap':'Reassignment'}</b></div>`:''}
        ${s.mode==='swap'?`<div><span>With</span><b>${esc(empName(empById(s.withEmpId)))}</b></div>`:''}
      </div>
      ${s.mode==='swap'&&from===to?`<p class="xs2 mut mt10">Same shift on both sides — the hours do not
        change. ${esc(empName(empById(s.withEmpId)))} takes your duty on ${esc(this.spanLabel())} and you are off.</p>`:''}
      ${s.span==='period'?`<p class="xs2 mut mt10">Saturdays inside this period keep your assigned shift —
        Saturday staffing follows the rotation groups, not this request.</p>`:''}</div>
      <div class="fld full shc-pop"><label>Reason</label><div class="in">
        <textarea id="shcReason" rows="3" placeholder="Why is the change needed?"
          oninput="ShiftConsole.st.reason=this.value">${esc(s.reason)}</textarea></div></div>
      <div class="shc-pop" id="shcVerdict">${this.verdictHTML()}</div>`;
  },
  verdictHTML(){
    const s=this.st,v=s.verdict;
    if(s.checking)return `<div class="shc-check busy">${I('refresh')} Checking the roster…</div>`;
    if(!v)return `<div class="shc-check">${I('info')} <span>Pre-flight check unavailable — the request can still be filed.</span>
      <button class="btn ghost xs" onclick="ShiftConsole.check()">Retry</button></div>`;
    const row=(t,x)=>`<div class="shc-v ${t}">${I(t==='bad'?'alert':t==='warn'?'info':'check')}
      <div><b>${esc(x.msg)}</b>${x.detail?`<span>${esc(x.detail)}</span>`:''}</div></div>`;
    const cov=Object.entries(v.coverage||{}).map(([k,c])=>{
      const d=shiftDef(k),pct=Math.min(100,(c.after/Math.max(1,c.min*2))*100);
      return `<div class="shc-cov ${c.short?'short':''}">
        <span>${esc(c.label)}</span>
        <div class="shc-bar"><i style="background:${d.css}" data-w="${pct}"></i></div>
        <b>${c.before}${c.after!==c.before?' → '+c.after:''}</b></div>`}).join('');
    return `<div class="shc-lb">Pre-flight check <em class="mut xs2">· verified on the server</em></div>
      ${(v.blockers||[]).map(x=>row('bad',x)).join('')}
      ${(v.warnings||[]).map(x=>row('warn',x)).join('')}
      ${v.ok&&!(v.warnings||[]).length?row('good',{msg:'No conflicts found.',detail:'Shift coverage holds.'}):''}
      <div class="shc-lb mt10">Coverage${v.worstDate?' on '+fmtD(v.worstDate)+' (thinnest day)':' on '+esc(this.spanLabel())}</div>${cov}
      <button class="btn ghost xs mt10" onclick="ShiftConsole.check()">${I('refresh')} Re-check</button>`;
  },
  async check(){
    const s=this.st;if(!s||!this.hasWhen())return;
    s.checking=true;s.verdict=null;
    this.render();                      // busy state + disabled File button
    try{
      const res=await fetch('api/shift_request.php',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({empId:s.empId,mode:s.mode,start:this.from(),end:this.to(),
          toShift:s.toShift,withEmpId:s.withEmpId})});
      const data=await res.json();
      if(!res.ok||data.error)throw new Error(data.error||'Check failed');
      s.verdict=data;
    }catch(err){
      s.verdict=null;   // offline or no DB — verdictHTML() explains and offers a retry
    }
    s.checking=false;
    if(!this.st)return;
    this.render();
    const a=this.libs?.anime;
    if(a&&!reducedMotion()){
      a({targets:'#shcVerdict .shc-v',opacity:[0,1],translateX:[-12,0],delay:a.stagger(60),duration:420,easing:'easeOutCubic'});
      a({targets:'#shcVerdict .shc-bar i',width:el=>el.dataset.w+'%',duration:900,delay:a.stagger(70),easing:'easeOutExpo'});
    }else{document.querySelectorAll('#shcVerdict .shc-bar i').forEach(el=>el.style.width=el.dataset.w+'%')}
  },

  submit(){
    const s=this.st;if(!s)return;
    if(!s.reason.trim())return UI.toast('err','Reason required','Add a short reason for the change.');
    const a=this.from(),b=this.to();
    if(!a||!b||b<a)return UI.toast('err','Check the dates','The end date must be on or after the start date.');
    // Re-checked here because the pre-flight verdict is null when the server is unreachable.
    if(!srWorkdays(s.empId,a,b))
      return UI.toast('err','No working days',a===b
        ?'That date is a rest day for you.'
        :'That period has no weekdays you are rostered for.');
    if(s.verdict&&!s.verdict.ok)return UI.toast('err','Blocked','Resolve the blockers before filing.');
    const at=this.anchor();
    const from=shiftOn(s.empId,at);
    const to=s.mode==='swap'?shiftOn(s.withEmpId,at):s.toShift;
    const emp=empById(s.empId),span=this.spanLabel();
    // A swap needs the other person's consent first; a reassignment goes straight to HR.
    const status=s.mode==='swap'?'Awaiting partner':'Pending';
    const rec={id:uid('sr'),empId:s.empId,mode:s.mode,start:a,end:b,date:a,fromShift:from,toShift:to,
      withEmpId:s.mode==='swap'?s.withEmpId:null,reason:s.reason.trim(),status,filedAt:Date.now(),history:[]};
    DB.shiftRequests.unshift(rec);
    saveDB();
    audit('Shift change filed',empName(emp)+' · '+span+' · '+srSummary(rec));
    if(s.mode==='swap')
      notify(s.withEmpId,'swap','Shift swap proposed',empName(emp)+' wants to trade shifts · '+span+'.');
    else
      notify('admin','swap','Shift change filed',empName(emp)+' — '+srSummary(rec)+' · '+span+'.');
    this.view&&this.view.celebrate();
    UI.toast('ok','Request filed',s.mode==='swap'?'Waiting for your colleague to accept':'Awaiting Admin/HR approval');
    const done=()=>{this.close();Router.go(SESSION.role==='Employee'?'eshift':'shift')};
    if(this.libs?.gsap&&!reducedMotion())this.libs.gsap.delayedCall(.9,done);else done();
  }
};

/* ---------- request lifecycle ---------- */
function srPush(r,action,comment){
  r.history.push({by:SESSION.name,action,at:Date.now(),comment:comment||undefined})}
Pages.srView=id=>{
  const r=srOf(id);if(!r)return;
  const e=empById(r.empId),mate=r.withEmpId?empById(r.withEmpId):null;
  const isAdmin=SESSION.role!=='Employee';
  const meIsPartner=SESSION.role==='Employee'&&r.withEmpId===SESSION.empId;
  const meIsOwner=SESSION.role==='Employee'&&r.empId===SESSION.empId;
  const canDecide=isAdmin&&r.status==='Pending';
  const canRespond=meIsPartner&&r.status==='Awaiting partner';
  const canCancel=(meIsOwner||isAdmin)&&['Pending','Awaiting partner'].includes(r.status);
  UI.modal(`<div class="mhead"><div><h3>Shift change</h3>
      <div class="cs">${esc(empName(e))} · filed ${timeAgo(r.filedAt)}</div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody">
    <div class="kv"><span class="k">${srIsRange(r)?'Period':'Date'}</span><span class="v">${srSpan(r)}${srIsRange(r)?' · weekdays only':''}</span></div>
    <div class="kv"><span class="k">Change</span><span class="v">${esc(srSummary(r))}</span></div>
    ${mate?`<div class="kv"><span class="k">Swap with</span><span class="v">${esc(empName(mate))}</span></div>`:''}
    <div class="kv"><span class="k">Status</span><span class="v">${esc(r.status)}</span></div>
    <div class="kv"><span class="k">Reason</span><span class="v" style="max-width:320px">${esc(r.reason)}</span></div>
    ${r.history.length?`<div class="hr"></div><div class="xs2 b7 mut" style="letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px">Trail</div>
      ${r.history.map(h=>`<div class="kv"><span class="k">${esc(h.action)}${h.comment?' — “'+esc(h.comment)+'”':''}</span>
        <span class="v xs2 mut">${esc(h.by)} · ${timeAgo(h.at)}</span></div>`).join('')}`:''}
    ${canDecide?`<div class="hr"></div><div class="fld"><label>Comment (optional)</label>
      <div class="in"><input id="sr_cmt" placeholder="Note for the trail"></div></div>`:''}
  </div>
  <div class="mfoot">
    ${canCancel?`<button class="btn ghost sm" onclick="Pages.srCancel('${r.id}')">Withdraw</button>`:''}
    ${canRespond?`<button class="btn danger sm" onclick="Pages.srRespond('${r.id}',false)">${I('x')} Decline</button>
      <button class="btn sm" onclick="Pages.srRespond('${r.id}',true)">${I('check')} Accept swap</button>`:''}
    ${canDecide?`<button class="btn danger sm" onclick="Pages.srDecide('${r.id}',false)">${I('x')} Reject</button>
      <button class="btn sm" onclick="Pages.srDecide('${r.id}',true)">${I('check')} Approve</button>`:''}
    ${!canRespond&&!canDecide?`<button class="btn ghost sm" onclick="UI.closeModal()">Close</button>`:''}
  </div>`);
};
Pages.srRespond=(id,accept)=>{
  const r=srOf(id);if(!r||r.status!=='Awaiting partner')return;
  const owner=empById(r.empId);
  if(accept){r.status='Pending';srPush(r,'Swap accepted by partner');
    notify(r.empId,'check','Swap accepted',SESSION.name+' accepted the swap — now with Admin/HR.');
    notify('admin','swap','Shift swap ready for approval',empName(owner)+' ⇄ '+SESSION.name+' · '+srSpan(r)+'.');
    UI.toast('ok','Swap accepted','Sent to Admin/HR for approval');
  }else{r.status='Rejected';srPush(r,'Swap declined by partner');
    notify(r.empId,'x','Swap declined',SESSION.name+' declined the swap for '+srSpan(r)+'.');
    UI.toast('info','Swap declined',empName(owner));
  }
  saveDB();audit('Shift swap '+(accept?'accepted':'declined'),empName(owner)+' · '+srSpan(r));
  UI.closeModal();Router.go(SESSION.role==='Employee'?'eshift':'shift');
};
Pages.srDecide=(id,ok)=>{
  const r=srOf(id);if(!r||r.status!=='Pending')return;
  const cmt=$('#sr_cmt')?.value.trim();const e=empById(r.empId);
  r.status=ok?'Approved':'Rejected';
  srPush(r,ok?'Approved':'Rejected',cmt);
  notify(r.empId,ok?'check':'x','Shift change '+(ok?'approved':'rejected'),
    srSummary(r)+' · '+srSpan(r)+(cmt?' — '+cmt:'.'));
  if(r.withEmpId)notify(r.withEmpId,ok?'check':'x','Shift swap '+(ok?'approved':'rejected'),
    'Your swap with '+empName(e)+' · '+srSpan(r)+' was '+(ok?'approved':'rejected')+'.');
  saveDB();audit('Shift change '+(ok?'approved':'rejected'),empName(e)+' · '+srSpan(r)+' · '+srSummary(r)+(cmt?' — '+cmt:''));
  UI.toast(ok?'ok':'info','Request '+(ok?'approved':'rejected'),empName(e)+' · '+srSpan(r));
  UI.closeModal();Router.go(SESSION.role==='Employee'?'eshift':'shift');
};
Pages.srCancel=id=>{
  const r=srOf(id);if(!r||!['Pending','Awaiting partner'].includes(r.status))return;
  r.status='Cancelled';srPush(r,'Withdrawn');
  saveDB();audit('Shift change withdrawn',empName(empById(r.empId))+' · '+srSpan(r));
  UI.toast('info','Request withdrawn',srSpan(r));
  UI.closeModal();Router.go(SESSION.role==='Employee'?'eshift':'shift');
};

/* ---------- shared bits ---------- */
function srCard(r,ctx){
  const e=empById(r.empId),mate=r.withEmpId?empById(r.withEmpId):null;
  const f=shiftDef(r.fromShift),t=shiftDef(r.toShift);
  const d=parseD(srStart(r)),d2=parseD(srEnd(r)),range=srIsRange(r);
  return `<button class="srq" onclick="Pages.srView('${r.id}')">
    <div class="srq-when ${range?'span':''}">${range
      ?`<b>${d.getDate()}<i>–</i>${d2.getDate()}</b><span>${MS[d.getMonth()]}${
        d.getMonth()!==d2.getMonth()?'–'+MS[d2.getMonth()]:''}</span>`
      :`<b>${d.getDate()}</b><span>${MS[d.getMonth()]}</span>`}</div>
    <div class="srq-mid">
      <div class="srq-who">${ctx==='mine'?esc(srSummary(r)):esc(empName(e))}</div>
      <div class="srq-sub">${ctx==='mine'
        ?(mate?'with '+esc(empName(mate)):'Reassignment')
        :esc(srSummary(r))+(mate?' · with '+esc(empName(mate)):'')}${
        range?' · '+srSpan(r):''}</div>
    </div>
    <div class="srq-bars"><i style="background:${f.css}"></i><i style="background:${t.css}"></i></div>
    <span class="chip ${SR_TONE[r.status]||''}">${esc(r.status)}</span></button>`;
}
function rosterBoard(ds){
  const d=parseD(ds),dow=d.getDay();
  if(dow===0)return '<div class="empty"><div class="big">🛌</div>Sunday rest day — nobody is rostered</div>';
  const ro=rosterOn(ds);
  const resting=dow===6?active().filter(e=>!worksOn(e.id,ds)).length:0;
  return `${dow===6?`<div class="shc-satnote">Saturday duty — <b>${SAT_LB[satGroupOn(ds)]}</b> is rostered
      <span>ISO week ${isoWeek(d)}${resting?` · ${resting} off duty`:''}</span></div>`:''}
    <div class="shc-board">${SHIFTS.map(x=>{
      const list=ro[x.key],min=minCover(ds,x.key);
      return `<div class="shc-col" style="--c:${x.css}">
        <div class="shc-col-h"><b>${x.label}</b><span>${x.start} – ${x.end}</span>
          <em class="${list.length&&list.length<min?'thin':''}">${list.length} on duty</em></div>
        ${list.map(e=>`<div class="shc-p">${avHTML(empName(e),e.hue??200,'sm',e.photo)}
          <div><b>${esc(empName(e))}</b><span>${esc(e.dept||'')}</span></div></div>`).join('')
          ||'<div class="shc-empty">Nobody on duty</div>'}
      </div>`}).join('')}</div>`;
}

/* ---------- admin page ---------- */
Pages._sh={date:todayISO(),tab:'queue'};
Pages.shift=()=>{
  const all=DB.shiftRequests||[];
  const pend=all.filter(r=>r.status==='Pending');
  const wait=all.filter(r=>r.status==='Awaiting partner');
  const done=all.filter(r=>['Approved','Rejected','Cancelled'].includes(r.status));
  const t=Pages._sh.tab;
  return `<div class="phead"><div><h2>Shift change</h2>
      <div class="sub">Shift roster, swaps & reassignments · ${SHIFTS.map(x=>x.start+'–'+x.end).join(' or ')} · minimum cover 2 (Saturdays 1)</div></div>
    <button class="btn sm" onclick="ShiftConsole.open()">${I('plus')} File on behalf</button></div>
  <div class="g g4 mb14">
    <div class="card stat hov"><div class="ic">${I('swap')}</div><div class="lb">Awaiting approval</div>
      <div class="vl num" data-cnt="${pend.length}">0</div><div class="ft">Needs Admin/HR</div></div>
    <div class="card stat hov"><div class="ic vio">${I('users')}</div><div class="lb">Awaiting partner</div>
      <div class="vl num" data-cnt="${wait.length}">0</div><div class="ft">Swap consent pending</div></div>
    <div class="card stat hov"><div class="ic blue">${I('check')}</div><div class="lb">Approved</div>
      <div class="vl num" data-cnt="${all.filter(r=>r.status==='Approved').length}">0</div><div class="ft">All time</div></div>
    <div class="card stat hov"><div class="ic brass">${I('clock')}</div><div class="lb">On Saturday duty</div>
      <div class="vl num" data-cnt="${active().filter(e=>shiftPlanFor(e.id).sat!=='none').length}">0</div>
      <div class="ft">alternating groups A / B</div></div>
  </div>
  <div class="seg mb14" style="max-width:420px">
    <button class="${t==='queue'?'on':''}" onclick="Pages.shTab('queue')">Queue</button>
    <button class="${t==='roster'?'on':''}" onclick="Pages.shTab('roster')">Roster</button>
    <button class="${t==='hist'?'on':''}" onclick="Pages.shTab('hist')">History</button>
  </div>
  ${t==='queue'?`<div class="card pad">
      <div class="chead"><div><div class="ct">Approval queue</div>
        <div class="cs">${pend.length} awaiting decision · ${wait.length} awaiting a shipmate</div></div></div>
      ${pend.concat(wait).map(r=>srCard(r,'admin')).join('')
        ||'<div class="empty"><div class="big">⚓</div>Nothing in the queue</div>'}</div>`
   :t==='roster'?`<div class="card pad">
      <div class="chead"><div><div class="ct">Shift roster</div>
          <div class="cs">Who is on which shift that day — read-only, assignments live in Settings</div></div>
        <div class="fx" style="gap:8px">
          <button class="btn ghost sm" onclick="Pages.gotoShiftPlan()">${I('gear')} Assign shifts</button>
          <div class="in" style="max-width:172px"><input type="date" value="${Pages._sh.date}"
            onchange="Pages.shDate(this.value)"></div></div></div>
      ${rosterBoard(Pages._sh.date)}</div>`
   :`<div class="card pad"><div class="chead"><div><div class="ct">Decided</div>
        <div class="cs">${done.length} closed request(s)</div></div></div>
      ${done.map(r=>srCard(r,'admin')).join('')||'<div class="empty">Nothing decided yet</div>'}</div>`}`;
};
Pages.shTab=t=>{Pages._sh.tab=t;Router.go('shift')};
/* The roster only displays assignments — jump to where they are actually edited.
   Router.go() renders synchronously, so the card exists by the time we scroll. */
Pages.gotoShiftPlan=()=>{
  if(SESSION.role==='Employee')return UI.toast('err','Admin only','Ask HR to change shift assignments.');
  Router.go('set');
  const el=$('#shiftPlanCard');if(!el)return;
  el.scrollIntoView({behavior:reducedMotion()?'auto':'smooth',block:'start'});
  el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1500);
};
Pages.shDate=d=>{Pages._sh.date=d||todayISO();Router.go('shift')};
Pages.shift_after=root=>{srAnimate(root)};

/* ---------- employee page ---------- */
Pages.eshift=()=>{
  const me=SESSION.empId,ds=todayISO();
  const mine=srMine(me);
  const inbox=mine.filter(r=>r.status==='Awaiting partner'&&r.withEmpId===me);
  const open=mine.filter(r=>['Pending','Awaiting partner'].includes(r.status)&&!inbox.includes(r));
  const past=mine.filter(r=>['Approved','Rejected','Cancelled'].includes(r.status));
  const plan=shiftPlanFor(me),wk=shiftDef(plan.wk),sat=shiftDef(plan.satShift);
  const today=shiftDef(shiftOn(me,ds));
  const dow=parseD(ds).getDay();
  const line=dow===0?'<b>Sunday rest day</b> — nobody is rostered'
    :!worksOn(me,ds)?`<b>Not on Saturday duty</b> this week — you are ${SAT_LB[plan.sat]}`
    :`Today you are on <b style="color:${today.css}">${today.label}</b> · ${today.start} – ${today.end}`;
  return `<div class="phead"><div><h2>Shift change</h2>
      <div class="sub">${line}</div>
      <div class="sub" style="margin-top:2px">Weekdays <b style="color:${wk.css}">${wk.label}</b> · Saturdays ${
        plan.sat==='none'?'<b>none</b>':`<b style="color:${sat.css}">${sat.label}</b> as <b>${SAT_LB[plan.sat]}</b>`}</div></div>
    <button class="btn sm" onclick="ShiftConsole.open('${me}')">${I('swap')} Open console</button></div>
  ${inbox.length?`<div class="card pad mb14 srq-inbox">
    <div class="chead"><div><div class="ct">Waiting on you</div>
      <div class="cs">${inbox.length} colleague(s) want to trade shifts</div></div></div>
    ${inbox.map(r=>srCard(r,'admin')).join('')}</div>`:''}
  <div class="g g2">
    <div class="card pad"><div class="chead"><div><div class="ct">Open requests</div>
      <div class="cs">Filed by you, not yet decided</div></div></div>
      ${open.map(r=>srCard(r,'mine')).join('')
        ||`<div class="empty"><div class="big">🧭</div>No open requests<br><button class="btn soft sm mt14" onclick="ShiftConsole.open('${me}')">File a shift change</button></div>`}</div>
    <div class="card pad"><div class="chead"><div><div class="ct">History</div>
      <div class="cs">Decided requests</div></div></div>
      ${past.map(r=>srCard(r,'mine')).join('')||'<div class="empty">Nothing yet</div>'}</div>
  </div>
  <div class="card pad mt14"><div class="chead"><div><div class="ct">Today's roster</div>
    <div class="cs">${fmtD(ds)}</div></div></div>${rosterBoard(ds)}</div>`;
};
Pages.eshift_after=root=>{srAnimate(root)};
/* Cards drift in on page enter. anime.js is fetched lazily and cached, so the first
   visit may render flat before the stagger kicks in — `isConnected` guards against the
   user routing away while the script is still in flight. */
function srAnimate(root){
  if(reducedMotion())return;
  ShiftConsole.loadAnime().then(a=>{
    if(!a||!root.isConnected)return;
    a({targets:root.querySelectorAll('.srq'),opacity:[0,1],translateY:[10,0],
      delay:a.stagger(38),duration:420,easing:'easeOutCubic'});
    a({targets:root.querySelectorAll('.shc-col'),opacity:[0,1],translateY:[16,0],
      delay:a.stagger(70),duration:520,easing:'easeOutCubic'});
  });
}

/* ================= REPORTS ================= */
Pages._rep={m:todayISO().slice(0,7)};
function printDoc(title,inner){
  $('#printArea').innerHTML=`<div style="font-family:Arial,Helvetica,sans-serif;color:#122032;padding:6px">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2.5px solid #0d5a66;padding-bottom:10px;margin-bottom:14px">
      <div><div style="font-weight:800;font-size:17px">${esc(DB.settings.company.name)}</div>
      <div style="font-size:10.5px;color:#5c7189">${esc(DB.settings.company.addr)} · TIN ${esc(DB.settings.company.tin)}</div></div>
      <div style="text-align:right;font-weight:800;font-size:13px;color:#0d5a66">${esc(title)}</div></div>${inner}
    <div style="margin-top:14px;font-size:9px;color:#8296ab">Generated by PayrollX Pro PH · ${new Date().toLocaleString('en-PH')} · Simplified statutory estimates — verify with official tables.</div></div>`;
  setTimeout(()=>window.print(),100);
}
function repTable(heads,rows){
  return `<table style="width:100%;border-collapse:collapse;font-size:10.6px">
    <thead><tr>${heads.map((h,ix)=>`<th style="text-align:${ix?'right':'left'};border-bottom:1.5px solid #345;padding:6px 6px;font-size:9.5px;letter-spacing:.06em;text-transform:uppercase">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r=>`<tr>${r.map((c,ix)=>`<td style="text-align:${ix?'right':'left'};padding:5.5px 6px;border-bottom:1px solid #e4ecf5">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function govAgg(mi){
  const map={};
  for(const r of monthRunsOf(mi))for(const i of r.items){
    const m2=map[i.empId]=map[i.empId]||{name:i.snap.name,empNo:i.snap.empNo,sssEE:0,sssER:0,phicEE:0,phicER:0,hdmfEE:0,hdmfER:0,tax:0,taxable:0};
    m2.sssEE+=i.gov.sssEE;m2.sssER+=i.gov.sssER;m2.phicEE+=i.gov.phicEE;m2.phicER+=i.gov.phicER;
    m2.hdmfEE+=i.gov.hdmfEE;m2.hdmfER+=i.gov.hdmfER;m2.tax+=i.ded.tax||0;m2.taxable+=i.taxable;}
  return Object.values(map).map(m2=>{for(const k in m2)if(typeof m2[k]==='number')m2[k]=r2(m2[k]);return m2});
}
Pages.rep=()=>{
  const mi=Pages._rep.m;const rows=govAgg(mi);
  const S=k=>r2(rows.reduce((a,b)=>a+b[k],0));
  const ytdBasic={};for(const r of DB.payrollRuns.filter(r=>r.status!=='Draft'))for(const i of r.items){ytdBasic[i.empId]=r2((ytdBasic[i.empId]||0)+(i.earn.basic||0))}
  return `<div class="phead"><div><h2>Reports</h2><div class="sub">Government remittances, BIR withholding, attendance & 13th month</div></div>
    <div class="acts"><input type="month" value="${mi}" min="2026-01" max="2026-12" onchange="Pages._rep.m=this.value;Router.go('rep')" style="padding:9px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel);color:var(--ink)"></div></div>
  <div class="card pad mb14"><div class="chead"><div><div class="ct">Government remittance — ${MN[+mi.slice(5)-1]} 2026</div><div class="cs">Employee + employer shares (EE / ER) from processed runs</div></div>
    <div class="fx"><button class="btn xs ghost" onclick="Pages.repGovCSV()">${I('dl')} CSV</button><button class="btn xs ghost" onclick="Pages.repGovPrint()">${I('print')} Print</button></div></div>
    <div class="tblwrap"><table class="tbl"><thead><tr><th>Employee</th><th class="right">SSS EE</th><th class="right">SSS ER</th><th class="right">PhilHealth EE</th><th class="right">PhilHealth ER</th><th class="right">Pag-IBIG EE</th><th class="right">Pag-IBIG ER</th></tr></thead>
    <tbody>${rows.map(x=>`<tr><td><div class="b7" style="font-size:12.8px">${esc(x.name)}</div><div class="xs2 mut">${x.empNo}</div></td>
      <td class="money">${peso(x.sssEE)}</td><td class="money mut">${peso(x.sssER)}</td><td class="money">${peso(x.phicEE)}</td><td class="money mut">${peso(x.phicER)}</td>
      <td class="money">${peso(x.hdmfEE)}</td><td class="money mut">${peso(x.hdmfER)}</td></tr>`).join('')||'<tr><td colspan="7"><div class="empty">No processed runs this month</div></td></tr>'}
    ${rows.length?`<tr style="background:rgba(45,212,191,.05)"><td class="b7">TOTAL — remit</td><td class="money b7">${peso(S('sssEE'))}</td><td class="money b7">${peso(S('sssER'))}</td>
      <td class="money b7">${peso(S('phicEE'))}</td><td class="money b7">${peso(S('phicER'))}</td><td class="money b7">${peso(S('hdmfEE'))}</td><td class="money b7">${peso(S('hdmfER'))}</td></tr>`:''}</tbody></table></div></div>
  <div class="g g2">
    <div class="card pad"><div class="chead"><div><div class="ct">BIR withholding tax</div><div class="cs">${MN[+mi.slice(5)-1]} taxable income & tax withheld</div></div>
      <button class="btn xs ghost" onclick="Pages.repTaxPrint()">${I('print')} Print</button></div>
      ${rows.map(x=>`<div class="kv"><span class="k">${esc(x.name)}</span><span class="v">${peso(x.tax)} <span class="xs2 mut">on ${pes0(x.taxable)}</span></span></div>`).join('')||'<div class="empty">No data</div>'}
      ${rows.length?`<div class="kv" style="border-top:1.5px solid var(--line)"><span class="k b7">Total tax withheld</span><span class="v b7" style="color:var(--brass)">${peso(S('tax'))}</span></div>`:''}</div>
    <div class="card pad"><div class="chead"><div><div class="ct">13th-month accrual</div><div class="cs">Estimated — YTD basic pay ÷ 12</div></div></div>
      ${active().map(e=>`<div class="kv"><span class="k">${esc(empName(e))}</span><span class="v">${peso(r2((ytdBasic[e.id]||0)/12))} <span class="xs2 mut">of ${pes0(ytdBasic[e.id]||0)} YTD</span></span></div>`).join('')}
      <p class="xs2 mut mt10">Statutory 13th-month = total basic salary earned within the calendar year ÷ 12, payable on or before Dec 24.</p></div>
  </div>
  <div class="card pad mt14"><div class="chead"><div><div class="ct">Attendance & leave summary — ${MN[+mi.slice(5)-1]}</div></div>
    <div class="fx" style="gap:8px"><button class="btn xs ghost" onclick="Pages.repAttPrint()">${I('print')} Print</button>
    <button class="btn xs ghost" onclick="Pages.repAttCSV()">${I('dl')} CSV</button></div></div>
    <div class="tblwrap"><table class="tbl"><thead><tr><th>Employee</th><th class="center">Present</th><th class="center">Absent</th><th class="center">Leave</th><th class="center">Late (h)</th><th class="center">OT (h)</th><th class="center">ND (h)</th></tr></thead>
    <tbody>${active().map(e=>{const s=summarize(e.id,mi+'-01',mi+'-'+pad(new Date(+mi.slice(0,4),+mi.slice(5),0).getDate()));
      return `<tr><td class="b7" style="font-size:12.8px">${esc(empName(e))}</td><td class="center num">${s.present}</td><td class="center num">${s.absent}</td>
      <td class="center num">${s.leave}</td><td class="center num">${durm(s.lateMins)}</td><td class="center num">${s.otHrs}</td><td class="center num">${s.ndHrs}</td></tr>`}).join('')}</tbody></table></div></div>`;
};
Pages.repGovCSV=()=>{const mi=Pages._rep.m,rows=govAgg(mi);
  const out=[['EmpNo','Name','SSS_EE','SSS_ER','PHIC_EE','PHIC_ER','HDMF_EE','HDMF_ER','Tax'].join(',')]
    .concat(rows.map(x=>[x.empNo,csvCell(x.name),x.sssEE,x.sssER,x.phicEE,x.phicER,x.hdmfEE,x.hdmfER,x.tax].join(',')));
  download('gov-remittance-'+mi+'.csv',out.join('\n'),'text/csv');UI.toast('ok','CSV exported','gov-remittance-'+mi+'.csv')};
Pages.repGovPrint=()=>{const mi=Pages._rep.m,rows=govAgg(mi);
  printDoc('Government Remittance — '+MN[+mi.slice(5)-1]+' 2026',
    repTable(['Employee','SSS EE','SSS ER','PhilHealth EE','PhilHealth ER','Pag-IBIG EE','Pag-IBIG ER'],
      rows.map(x=>[esc(x.name)+' · '+x.empNo,peso(x.sssEE),peso(x.sssER),peso(x.phicEE),peso(x.phicER),peso(x.hdmfEE),peso(x.hdmfER)])))};
Pages.repTaxPrint=()=>{const mi=Pages._rep.m,rows=govAgg(mi);
  printDoc('BIR Withholding Tax — '+MN[+mi.slice(5)-1]+' 2026',
    repTable(['Employee','Taxable income','Tax withheld'],rows.map(x=>[esc(x.name)+' · '+x.empNo,peso(x.taxable),peso(x.tax)])))};
Pages.repAttPrint=()=>{const mi=Pages._rep.m;
  printDoc('Attendance & Leave Summary — '+MN[+mi.slice(5)-1]+' 2026',
    repTable(['Employee','Present','Absent','Leave','Late','OT (h)','ND (h)'],active().map(e=>{
      const s=summarize(e.id,mi+'-01',mi+'-'+pad(new Date(+mi.slice(0,4),+mi.slice(5),0).getDate()));
      return[esc(empName(e))+' · '+e.empNo,s.present,s.absent,s.leave,durm(s.lateMins),s.otHrs,s.ndHrs]})))};
Pages.repAttCSV=()=>{const mi=Pages._rep.m;
  const out=[['EmpNo','Name','Present','Absent','Leave','LateMins','OTHrs','NDHrs'].join(',')].concat(active().map(e=>{
    const s=summarize(e.id,mi+'-01',mi+'-'+pad(new Date(+mi.slice(0,4),+mi.slice(5),0).getDate()));
    return [e.empNo,csvCell(empName(e)),s.present,s.absent,s.leave,s.lateMins,s.otHrs,s.ndHrs].join(',')}));
  download('attendance-'+mi+'.csv',out.join('\n'),'text/csv');UI.toast('ok','CSV exported','attendance-'+mi+'.csv')};

/* ================= ANNOUNCEMENTS · AUDIT ================= */
Pages.ann=()=>{
  const admin=SESSION.role!=='Employee';
  return `<div class="phead"><div><h2>Announcements</h2><div class="sub">Company bulletins & reminders</div></div>
    ${admin?`<div class="acts"><button class="btn sm" onclick="Pages.annForm()">${I('plus')} New announcement</button></div>`:''}</div>
  <div class="g g2">${DB.announcements.map(a=>`<div class="card pad hov" style="cursor:pointer" onclick="Pages.annView('${a.id}')">
    <div class="fxb"><div class="fx"><div class="nic" style="width:36px;height:36px;border-radius:11px;display:grid;place-items:center;background:rgba(240,182,74,.13);color:var(--brass)">${I('mega')}</div>
      <div><div class="ct" style="font-size:14px">${esc(a.title)}</div><div class="xs2 mut">${fmtD(a.date)} · ${esc(a.by)}</div></div></div>
      ${admin?`<div class="rowacts"><button class="icobtn" onclick="event.stopPropagation();Pages.annForm('${a.id}')">${I('edit')}</button>
      <button class="icobtn" style="color:var(--bad)" onclick="event.stopPropagation();Pages.annDel('${a.id}')">${I('trash')}</button></div>`:''}</div>
    <p class="sm2 mut mt10" style="line-height:1.65">${esc(a.body)}</p></div>`).join('')||'<div class="card pad empty"><div class="big">📣</div>No announcements yet</div>'}</div>`;
};
Pages.annView=id=>{
  const a=DB.announcements.find(x=>x.id===id);if(!a)return;
  UI.modal(`<div class="mhead"><div><h3>${esc(a.title)}</h3><div class="cs">${fmtD(a.date)} · ${esc(a.by)}</div></div>
    <button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody"><div class="fx" style="align-items:flex-start;gap:14px">
    <div class="nic" style="width:40px;height:40px;flex:none;border-radius:12px;display:grid;place-items:center;background:rgba(240,182,74,.13);color:var(--brass)">${I('mega')}</div>
    <p class="sm2" style="line-height:1.7;white-space:pre-wrap">${esc(a.body)}</p>
  </div></div>
  <div class="mfoot"><button class="btn ghost sm" onclick="UI.closeModal()">Close</button></div>`);
};
Pages.annForm=id=>{
  const a=id?DB.announcements.find(x=>x.id===id):null;
  UI.modal(`<div class="mhead"><h3>${a?'Edit':'New'} announcement</h3><button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
  <div class="mbody"><div class="frm">
    <div class="fld full"><label>Title</label><div class="in"><input id="an_t" value="${esc(a?.title||'')}" placeholder="e.g. Payroll cutoff reminder"></div></div>
    <div class="fld full"><label>Message</label><div class="in"><textarea id="an_b" rows="4">${esc(a?.body||'')}</textarea></div></div>
  </div></div>
  <div class="mfoot"><button class="btn ghost sm" onclick="UI.closeModal()">Cancel</button>
    <button class="btn sm" onclick="Pages.annSave('${id||''}')">${I('send')} ${a?'Save':'Publish'}</button></div>`);
};
Pages.annSave=id=>{
  const t=$('#an_t').value.trim(),b=$('#an_b').value.trim();
  if(!t||!b)return UI.toast('err','Incomplete','Title and message are required.');
  if(id){const a=DB.announcements.find(x=>x.id===id);Object.assign(a,{title:t,body:b})}
  else{DB.announcements.unshift({id:uid('an'),title:t,body:b,date:todayISO(),by:SESSION.name});
    notify('all','mega',t,b.slice(0,90)+(b.length>90?'…':''))}
  saveDB();audit(id?'Announcement edited':'Announcement published',t);
  UI.toast('ok',id?'Announcement updated':'Published to everyone',t);UI.closeModal();Router.go('ann');
};
Pages.annDel=id=>{const a=DB.announcements.find(x=>x.id===id);
  UI.confirm('Delete announcement?','“'+esc(a.title)+'” will be removed.','Delete',()=>{
    DB.announcements=DB.announcements.filter(x=>x.id!==id);saveDB();audit('Announcement deleted',a.title);
    UI.toast('info','Deleted',a.title);Router.go('ann')},true)};
Pages.aud=()=>{
  return `<div class="phead"><div><h2>Audit logs</h2><div class="sub">Every sensitive action, timestamped</div></div>
    <div class="acts"><div class="srch" style="min-width:220px">${I('search')}<input id="audQ" placeholder="Filter actions…" oninput="Pages.audFilter()"></div>
    <button class="btn ghost sm" onclick="Pages.audCSV()">${I('dl')} Export</button></div></div>
  <div class="card tblwrap"><table class="tbl"><thead><tr><th>When</th><th>User</th><th>Action</th><th>Detail</th></tr></thead><tbody id="audRows"></tbody></table></div>`;
};
Pages.aud_after=()=>Pages.audFilter();
Pages.audFilter=()=>{
  const q=($('#audQ')?.value||'').toLowerCase();
  const list=DB.audit.filter(a=>!q||(a.action+' '+a.detail+' '+a.who).toLowerCase().includes(q));
  $('#audRows').innerHTML=list.slice(0,160).map(a=>`<tr>
    <td class="xs2 mut" style="white-space:nowrap">${new Date(a.at).toLocaleString('en-PH',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}</td>
    <td><span class="b7" style="font-size:12.6px">${esc(a.who)}</span><div class="xs2 mut">${esc(a.role)}</div></td>
    <td><span class="chip info">${esc(a.action)}</span></td><td class="sm2 mut">${esc(a.detail)}</td></tr>`).join('')
    ||'<tr><td colspan="4"><div class="empty">No matching entries</div></td></tr>'};
Pages.audCSV=()=>{const out=[['Timestamp','User','Role','Action','Detail'].join(',')]
    .concat(DB.audit.map(a=>[new Date(a.at).toISOString(),a.who,a.role,csvCell(a.action),csvCell(a.detail)].join(',')));
  download('audit-log.csv',out.join('\n'),'text/csv');UI.toast('ok','Audit exported','audit-log.csv')};

/* ================= SETTINGS ================= */
Pages.set=()=>{
  const s=DB.settings,c=s.company,gr=s.govRates,me=DB.users.find(u=>u.username===SESSION.username);
  return `<div class="phead"><div><h2>Settings</h2><div class="sub">Company profile, payroll policy & data</div></div></div>
  <div class="g g2">
    <div class="card pad"><div class="chead"><div><div class="ct">Company profile</div><div class="cs">Shown on payslips & reports</div></div></div>
      <div class="frm">
        <div class="fld full"><label>Company name</label><div class="in"><input id="st_name" value="${esc(c.name)}"></div></div>
        <div class="fld full"><label>Address</label><div class="in"><input id="st_addr" value="${esc(c.addr)}"></div></div>
        <div class="fld"><label>TIN</label><div class="in"><input id="st_tin" value="${esc(c.tin)}"></div></div>
        <div class="fld"><label>Phone</label><div class="in"><input id="st_phone" value="${esc(c.phone)}"></div></div>
        <div class="fld"><label>Payroll officer name</label><div class="in"><input id="st_poName" value="${esc(c.payrollOfficerName||'')}"></div></div>
        <div class="fld"><label>Payroll officer title</label><div class="in"><input id="st_poTitle" value="${esc(c.payrollOfficerTitle||'')}"></div></div>
      </div><button class="btn sm mt14" onclick="Pages.setCo()">${I('check')} Save profile</button></div>
    <div class="card pad"><div class="chead"><div><div class="ct">Payroll policy</div><div class="cs">Affects new computations only</div></div></div>
      <div class="frm">
        <div class="fld"><label>Working days ÷ month</label><div class="in"><input id="st_div" type="number" min="20" max="31" value="${s.divisor}"></div></div>
        <div class="fld"><label>Gov. deduction schedule</label><div class="in"><select id="st_gs">
          <option value="second" ${s.govSched==='second'?'selected':''}>Full on 2nd cutoff</option>
          <option value="split" ${s.govSched==='split'?'selected':''}>Split 50/50 per cutoff</option></select></div></div>
        ${Object.keys(s.leaveCredits).map(k=>`<div class="fld"><label>${k} (days/yr)</label><div class="in"><input id="st_lc_${k.replace(/\W/g,'')}" type="number" min="0" value="${s.leaveCredits[k]}"></div></div>`).join('')}
      </div><button class="btn sm mt14" onclick="Pages.setPolicy()">${I('check')} Save policy</button></div>
  </div>
  <div class="g g2 mt14">
    <div class="card pad"><div class="chead"><div><div class="ct">Holiday calendar 2026</div><div class="cs">Drives holiday pay & the calendar</div></div></div>
      <div style="max-height:290px;overflow:auto">${s.holidays.map((h,ix)=>`<div class="kv"><span class="k">${fmtD(h.date)} — ${esc(h.name)}</span>
        <span class="v"><span class="chip ${h.type==='regular'?'info':'vio'}">${h.type}</span>
        <button class="icobtn" style="width:26px;height:26px;margin-left:6px;color:var(--bad)" onclick="Pages.setHolDel(${ix})">${I('trash')}</button></span></div>`).join('')}</div>
      <div class="fx wrap mt14"><input id="hl_d" type="date" style="padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink)">
        <input id="hl_n" placeholder="Holiday name" style="flex:1;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink)">
        <select id="hl_t" style="padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--panel)"><option>regular</option><option>special</option></select>
        <button class="btn xs" onclick="Pages.setHolAdd()">${I('plus')} Add</button></div></div>
    <div class="card pad"><div class="chead"><div><div class="ct">Data & storage</div><div class="cs">${Store.live?'✓ Persistent storage active — data survives reloads':'In-memory session — export JSON to keep a backup'}</div></div></div>
      <div class="fx wrap">
        <button class="btn ghost sm" onclick="Pages.setExport()">${I('dl')} Export JSON backup</button>
        <label class="btn ghost sm" style="cursor:pointer">${I('up')} Import JSON<input type="file" accept=".json" style="display:none" onchange="Pages.setImport(this)"></label>
        <button class="btn danger sm" onclick="Pages.setClear()">${I('trash')} Clear all data</button></div>
      <div class="hr"></div>
      <div class="kv"><span class="k">Theme</span><span class="v fx"><span class="xs2 mut">Dark</span><span class="switch ${UI.theme==='light'?'on':''}" onclick="UI.toggleTheme(event);Router.go('set')"></span><span class="xs2 mut">Light</span></span></div>
  </div>
  <div class="card pad mt14" id="shiftPlanCard"><div class="chead"><div><div class="ct">Shift plan</div>
    <div class="cs">Weekday shift, Saturday rotation group and the shift worked on that Saturday.
      Group A stands even ISO weeks, Group B odd — this week is <b>${SAT_LB[satGroupOn(todayISO())]}</b>.
      Anyone left unset falls back to an automatic assignment.</div></div>
    <button class="btn sm" onclick="Pages.setShiftPlan()">${I('check')} Save shift plan</button></div>
    <div class="tblwrap"><table class="tbl"><thead><tr><th>Employee</th><th>Department</th>
      <th style="width:150px">Weekday shift</th><th style="width:150px">Saturday duty</th><th style="width:150px">Saturday shift</th></tr></thead>
      <tbody>${active().map(e=>{const p=shiftPlanFor(e.id);
        return `<tr><td><div class="fx" style="gap:9px">${avHTML(empName(e),e.hue??200,'sm',e.photo)}
            <div><div class="b7">${esc(empName(e))}</div><div class="xs2 mut">${e.empNo}</div></div></div></td>
          <td class="mut">${esc(e.dept||'—')}</td>
          <td><div class="in"><select id="sp_wk_${e.id}">${SHIFTS.map(x=>
            `<option value="${x.key}" ${p.wk===x.key?'selected':''}>${x.label} · ${x.start}–${x.end}</option>`).join('')}</select></div></td>
          <td><div class="in"><select id="sp_sat_${e.id}" onchange="Pages.setSatToggle('${e.id}')">${SAT_GROUPS.map(g=>
            `<option value="${g}" ${p.sat===g?'selected':''}>${SAT_LB[g]}</option>`).join('')}</select></div></td>
          <td><div class="in"><select id="sp_ss_${e.id}" ${p.sat==='none'?'disabled':''}>${SHIFTS.map(x=>
            `<option value="${x.key}" ${p.satShift===x.key?'selected':''}>${x.label} · ${x.start}–${x.end}</option>`).join('')}</select></div></td>
        </tr>`}).join('')}</tbody></table></div></div>
  <div class="card pad mt14"><div class="chead"><div><div class="ct">Statutory rates</div><div class="cs">SSS, PhilHealth & Pag-IBIG — update these when government rates change. BIR withholding tax brackets are not covered here.</div></div></div>
    <div class="xs2 mut b7" style="text-transform:uppercase;letter-spacing:.06em">SSS</div>
    <div class="frm mt6">
      <div class="fld"><label>Employee rate (%)</label><div class="in"><input id="st_gr_sssEeRate" type="number" step="0.01" min="0" value="${r2(gr.sssEeRate*100)}"></div></div>
      <div class="fld"><label>Employer rate (%)</label><div class="in"><input id="st_gr_sssErRate" type="number" step="0.01" min="0" value="${r2(gr.sssErRate*100)}"></div></div>
      <div class="fld"><label>MSC floor (₱)</label><div class="in"><input id="st_gr_sssMscMin" type="number" min="0" value="${gr.sssMscMin}"></div></div>
      <div class="fld"><label>MSC ceiling (₱)</label><div class="in"><input id="st_gr_sssMscMax" type="number" min="0" value="${gr.sssMscMax}"></div></div>
      <div class="fld"><label>EC contribution below threshold (₱)</label><div class="in"><input id="st_gr_sssEcLow" type="number" min="0" value="${gr.sssEcLow}"></div></div>
      <div class="fld"><label>EC contribution at/above threshold (₱)</label><div class="in"><input id="st_gr_sssEcHigh" type="number" min="0" value="${gr.sssEcHigh}"></div></div>
      <div class="fld"><label>EC threshold (MSC ₱)</label><div class="in"><input id="st_gr_sssEcThreshold" type="number" min="0" value="${gr.sssEcThreshold}"></div></div>
    </div>
    <div class="hr"></div>
    <div class="xs2 mut b7" style="text-transform:uppercase;letter-spacing:.06em">PhilHealth</div>
    <div class="frm mt6">
      <div class="fld"><label>Total premium rate (%)</label><div class="in"><input id="st_gr_phicRate" type="number" step="0.01" min="0" value="${r2(gr.phicRate*100)}"></div></div>
      <div class="fld"><label>Salary floor (₱)</label><div class="in"><input id="st_gr_phicFloor" type="number" min="0" value="${gr.phicFloor}"></div></div>
      <div class="fld"><label>Salary ceiling (₱)</label><div class="in"><input id="st_gr_phicCeil" type="number" min="0" value="${gr.phicCeil}"></div></div>
    </div>
    <div class="hr"></div>
    <div class="xs2 mut b7" style="text-transform:uppercase;letter-spacing:.06em">Pag-IBIG (HDMF)</div>
    <div class="frm mt6">
      <div class="fld"><label>Employee rate below threshold (%)</label><div class="in"><input id="st_gr_hdmfEeLowRate" type="number" step="0.01" min="0" value="${r2(gr.hdmfEeLowRate*100)}"></div></div>
      <div class="fld"><label>Employee rate at/above threshold (%)</label><div class="in"><input id="st_gr_hdmfEeHighRate" type="number" step="0.01" min="0" value="${r2(gr.hdmfEeHighRate*100)}"></div></div>
      <div class="fld"><label>Employer rate (%)</label><div class="in"><input id="st_gr_hdmfErRate" type="number" step="0.01" min="0" value="${r2(gr.hdmfErRate*100)}"></div></div>
      <div class="fld"><label>Rate threshold (₱ salary)</label><div class="in"><input id="st_gr_hdmfLowThreshold" type="number" min="0" value="${gr.hdmfLowThreshold}"></div></div>
      <div class="fld"><label>Contributable base cap (₱)</label><div class="in"><input id="st_gr_hdmfBaseCap" type="number" min="0" value="${gr.hdmfBaseCap}"></div></div>
    </div>
    <button class="btn sm mt14" onclick="Pages.setGovRates()">${I('check')} Save statutory rates</button>
  </div>
  <div class="g g2 mt14">
    <div class="card pad"><div class="chead"><div><div class="ct">My account</div><div class="cs">Signed in as ${esc(me.name)} · ${esc(me.role)}</div></div></div>
      <div class="fld"><label>Display name</label><div class="in"><input id="st_myname" value="${esc(me.name)}"></div></div>
      <button class="btn sm mt10" onclick="Pages.setName()">${I('check')} Save name</button>
      <div class="hr"></div>
      <div class="fld"><div class="in"><input id="st_pass" type="password" placeholder="New password (min 6 chars)"><button type="button" class="eye" onclick="UI.peek(this)">${I('eye')}</button></div></div>
      <button class="btn sm mt10" onclick="Pages.setPass()">${I('check')} Update password</button></div>
    <div class="card pad"><div class="chead"><div><div class="ct">Face ID</div><div class="cs">${me.faceEnrolledAt?'Enrolled '+timeAgo(me.faceEnrolledAt):'Not enrolled yet'}</div></div></div>
      <div class="fx wrap">
        <button class="btn ghost sm" onclick="UI.enrollFace()">${I('user')} ${me.faceDescriptor?'Re-enroll':'Enroll'} face</button>
        ${me.faceDescriptor?`<button class="btn danger sm" onclick="Pages.setFaceRemove()">${I('trash')} Remove</button>`:''}
      </div></div>
  </div>`;
};
Pages.setName=()=>{const v=$('#st_myname').value.trim();if(!v)return UI.toast('err','Name required','Enter a display name.');
  DB.users.find(u=>u.username===SESSION.username).name=v;SESSION.name=v;saveDB();
  audit('Display name updated','Self-service · '+SESSION.username+' → '+v);
  UI.toast('ok','Name updated','This name will appear as the approver on new payroll actions');
  UI.renderChrome();Router.go('set')};
Pages.setPass=()=>{const v=$('#st_pass').value;if(v.length<6)return UI.toast('err','Too short','Use at least 6 characters.');
  DB.users.find(u=>u.username===SESSION.username).pass=v;saveDB();audit('Password changed','Self-service · '+SESSION.username);
  $('#st_pass').value='';UI.toast('ok','Password updated','Use it on your next sign-in')};
Pages.setFaceRemove=()=>{const u=DB.users.find(x=>x.username===SESSION.username);delete u.faceDescriptor;delete u.faceEnrolledAt;saveDB();
  audit('Face ID removed','Self-service · '+SESSION.username);UI.toast('info','Face ID removed','');Router.go('set')};
Pages.setCo=()=>{Object.assign(DB.settings.company,{name:$('#st_name').value.trim(),addr:$('#st_addr').value.trim(),tin:$('#st_tin').value.trim(),phone:$('#st_phone').value.trim(),
  payrollOfficerName:$('#st_poName').value.trim(),payrollOfficerTitle:$('#st_poTitle').value.trim()});
  saveDB();audit('Company profile updated',DB.settings.company.name);UI.toast('ok','Profile saved','Payslips will use the new details')};
Pages.setPolicy=()=>{DB.settings.divisor=clampN(+$('#st_div').value||26,20,31);DB.settings.govSched=$('#st_gs').value;
  for(const k of Object.keys(DB.settings.leaveCredits))DB.settings.leaveCredits[k]=Math.max(0,+$('#st_lc_'+k.replace(/\W/g,'')).value||0);
  saveDB();audit('Payroll policy updated','Divisor '+DB.settings.divisor+' · gov '+DB.settings.govSched);
  UI.toast('ok','Policy saved','New runs will use these rules')};
/* Greys out the Saturday shift picker when the employee has no Saturday duty. */
Pages.setSatToggle=id=>{const g=$('#sp_sat_'+id).value,ss=$('#sp_ss_'+id);if(ss)ss.disabled=g==='none'};
Pages.setShiftPlan=()=>{
  const plan={};
  for(const e of active()){
    const wk=$('#sp_wk_'+e.id)?.value,sat=$('#sp_sat_'+e.id)?.value,ss=$('#sp_ss_'+e.id)?.value;
    if(!wk||!sat)continue;
    plan[e.id]={wk,sat,satShift:sat==='none'?wk:(ss||wk)};
  }
  DB.settings.shiftPlan=plan;
  const onSat=Object.values(plan).filter(p=>p.sat!=='none').length;
  saveDB();audit('Shift plan updated',Object.keys(plan).length+' employee(s) · '+onSat+' on Saturday duty');
  UI.toast('ok','Shift plan saved','Rosters and pending checks now use these assignments');
  Router.go('set');
};
Pages.setGovRates=()=>{const gr=DB.settings.govRates;
  const pct=k=>Math.max(0,(+$('#st_gr_'+k).value||0)/100),num=k=>Math.max(0,+$('#st_gr_'+k).value||0);
  Object.assign(gr,{
    sssEeRate:pct('sssEeRate'),sssErRate:pct('sssErRate'),sssMscMin:num('sssMscMin'),sssMscMax:num('sssMscMax'),
    sssEcLow:num('sssEcLow'),sssEcHigh:num('sssEcHigh'),sssEcThreshold:num('sssEcThreshold'),
    phicRate:pct('phicRate'),phicFloor:num('phicFloor'),phicCeil:num('phicCeil'),
    hdmfEeLowRate:pct('hdmfEeLowRate'),hdmfEeHighRate:pct('hdmfEeHighRate'),hdmfErRate:pct('hdmfErRate'),
    hdmfLowThreshold:num('hdmfLowThreshold'),hdmfBaseCap:num('hdmfBaseCap')});
  saveDB();audit('Statutory rates updated','SSS '+r2(gr.sssEeRate*100)+'% · PhilHealth '+r2(gr.phicRate*100)+'% · Pag-IBIG '+r2(gr.hdmfEeHighRate*100)+'%');
  UI.toast('ok','Statutory rates saved','New payroll runs will use these rates')};
Pages.setHolAdd=()=>{const d=$('#hl_d').value,n=$('#hl_n').value.trim(),t=$('#hl_t').value;
  if(!d||!n)return UI.toast('err','Incomplete','Date and name are required.');
  DB.settings.holidays.push({date:d,name:n,type:t});DB.settings.holidays.sort((a,b)=>a.date<b.date?-1:1);
  saveDB();audit('Holiday added',n+' · '+d);UI.toast('ok','Holiday added',n);Router.go('set')};
Pages.setHolDel=ix=>{const h=DB.settings.holidays[ix];DB.settings.holidays.splice(ix,1);
  saveDB();audit('Holiday removed',h.name);UI.toast('info','Holiday removed',h.name);Router.go('set')};
Pages.setExport=()=>{download('payrollx-backup-'+todayISO()+'.json',JSON.stringify(DB,null,1),'application/json');
  audit('Backup exported','Full JSON snapshot');UI.toast('ok','Backup downloaded','Keep it somewhere safe')};
Pages.setImport=inp=>{const f=inp.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=()=>{try{const d=JSON.parse(rd.result);if(!d.employees||!d.settings)throw 0;
    DB=d;saveDB();audit('Backup imported',f.name);UI.toast('ok','Backup restored',f.name);Router.go('dash')}
  catch(e){UI.toast('err','Invalid file','That doesn’t look like a PayrollX backup.')}};rd.readAsText(f);inp.value=''};
Pages.setClear=()=>UI.confirm('Clear all data?','Employees, attendance, leaves, loans, payroll runs, 13th month runs, announcements, notifications and audit log will be permanently erased. Your login accounts and company settings are kept.','Clear everything',()=>{
  DB.employees=[];DB.attendance={};DB.leaves=[];DB.loans=[];DB.payrollRuns=[];DB.th13Runs=[];DB.announcements=[];DB.notifications=[];DB.audit=[];
  saveDB();audit('All data cleared','Employees, attendance, payroll and related records erased');
  UI.toast('ok','Data cleared','Starting from a clean slate');Router.go('dash')},true);

/* ================= EMPLOYEE PORTAL ================= */
const nowPHT=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Manila',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());
Pages.edash=()=>{
  const e=empById(SESSION.empId),today=todayISO(),mi=today.slice(0,7);
  const a=DB.attendance[e.id]||{};const rec=a[today];
  const dow=parseD(today).getDay(),hol=holOf(today);const isWork=dow>0&&dow<6&&!hol;
  const bal=leaveBalance(e.id);const s=summarize(e.id,mi+'-01',today);
  const rel=DB.payrollRuns.filter(r=>releasedFor(r,e.id)).sort((x,y)=>y.createdAt-x.createdAt)[0];
  const it=rel?rel.items.find(i=>i.empId===e.id):null;
  const upHol=DB.settings.holidays.filter(h=>h.date>=today).slice(0,3);
  const anns=DB.announcements.slice(0,2);
  const clockCard=hol?`<span class="chip brass">${esc(hol.name)} — enjoy the holiday 🎉</span>`
    :!isWork?'<span class="chip mut">Rest day — see you Monday ⚓</span>'
    :rec?.status==='leave'?'<span class="chip info">You are on approved leave today</span>'
    :`<div class="fx wrap" style="gap:14px;align-items:center">
      <div><div class="xs2 mut b7" style="letter-spacing:.08em;text-transform:uppercase">Time in</div><div class="num b7" style="font-size:20px">${rec?.in?t12(rec.in):'—'}</div></div>
      <div><div class="xs2 mut b7" style="letter-spacing:.08em;text-transform:uppercase">Time out</div><div class="num b7" style="font-size:20px">${rec?.out?t12(rec.out):'—'}</div></div>
      ${rec?.lateMins?`<span class="chip warn">Late ${durm(rec.lateMins)}</span>`:''}
      ${!rec?.in?`<button class="btn sm" onclick="Pages.timeIn()">${I('clock')} Time in now</button>`
        :!rec?.out?`<button class="btn brass sm" onclick="Pages.timeOut()">${I('clock')} Time out</button>`
        :'<span class="chip ok">Day complete ✔</span>'}</div>`;
  return `<div class="phead"><div><h2>Mabuhay, ${esc(e.first.split(' ')[0])}! 🌊</h2><div class="sub">${e.empNo} · ${esc(e.pos)} · ${esc(e.dept)}</div></div>
    <div class="acts"><button class="btn ghost sm" onclick="Pages.empID('${e.id}')">${I('id')} My ID</button>
    <button class="btn sm" onclick="Pages.leaveForm('${e.id}')">${I('plane')} File leave</button></div></div>
  <div class="g g23">
    <div class="card pad hov"><div class="chead"><div><div class="ct">Today · ${fmtDL(today)}</div><div class="cs">${
      esc(shiftDef(shiftOn(e.id,today)).label)} ${shiftHours(shiftOn(e.id,today))} · 12:00–1:00 PM lunch · Asia/Manila</div></div></div>
      ${clockCard}
      <div class="hr"></div>
      <div class="fx wrap" style="gap:22px">
        <div><div class="xs2 mut">Present · ${MS[+mi.slice(5)-1]}</div><div class="num b7" style="font-size:17px">${s.present}<span class="xs2 mut"> /${s.workdays}</span></div></div>
        <div><div class="xs2 mut">Late</div><div class="num b7" style="font-size:17px;color:${s.lateMins?'var(--warn)':'var(--ink)'}">${durm(s.lateMins)}</div></div>
        <div><div class="xs2 mut">Overtime</div><div class="num b7" style="font-size:17px">${s.otHrs}h</div></div>
        <div><div class="xs2 mut">Night diff</div><div class="num b7" style="font-size:17px">${s.ndHrs}h</div></div>
      </div></div>
    <div class="card pad hov tilt" style="background:linear-gradient(150deg,var(--panel),rgba(240,182,74,.07))"><div class="chead"><div><div class="ct">Latest payslip</div><div class="cs">${it?rel.period.label:'No released payroll yet'}</div></div></div>
      ${it?`<div class="num" style="font-family:var(--font-d);font-weight:800;font-size:26px;color:var(--brass)">${peso(it.net)}</div>
      <div class="xs2 mut mt6">Gross ${peso(it.gross)} − deductions ${peso(it.totalDed)} · pay date ${fmtD(rel.period.payDate)}</div>
      <button class="btn soft sm mt14" onclick="Pages.viewSlip('${rel.id}','${e.id}')">${I('doc')} View payslip</button>`
      :'<div class="empty" style="padding:16px 0">Your payslips will appear here once payroll is released.</div>'}</div>
  </div>
  <div class="g g4 mt14">${Object.keys(bal).map(k=>`<div class="card stat hov"><div class="lb">${k}</div>
    <div class="vl num">${bal[k].left}<span class="xs2 mut" style="font-weight:400"> / ${bal[k].earned}d</span></div><div class="ft">remaining credits</div></div>`).join('')}</div>
  <div class="g g2 mt14">
    <div class="card pad hov"><div class="chead"><div><div class="ct">Upcoming holidays</div></div></div>
      ${upHol.map(h=>`<div class="kv"><span class="k">${esc(h.name)}</span><span class="v">${fmtD(h.date)} <span class="chip ${h.type==='regular'?'info':'vio'}" style="margin-left:6px">${h.type}</span></span></div>`).join('')}</div>
    <div class="card pad hov"><div class="chead"><div><div class="ct">Announcements</div></div><button class="btn xs ghost" onclick="Router.go('eann')">All</button></div>
      ${anns.map(x=>`<div class="nitem"><div class="nic" style="background:rgba(240,182,74,.13);color:var(--brass)">${I('mega')}</div>
        <div><div class="nt">${esc(x.title)}</div><div class="nb">${esc(x.body)}</div><div class="na">${fmtD(x.date)}</div></div></div>`).join('')||'<div class="empty">Nothing new</div>'}</div>
  </div>`;
};
function captureLocation(){
  return new Promise((resolve,reject)=>{
    if(!navigator.geolocation)return reject(new Error('Geolocation is not supported on this device or browser. Time in/out requires location access.'));
    const toLoc=pos=>({lat:Math.round(pos.coords.latitude*1e6)/1e6,lng:Math.round(pos.coords.longitude*1e6)/1e6,accuracy:Math.round(pos.coords.accuracy),at:Date.now()});
    const GOOD_M=30;      // already precise enough — take it and go
    const SETTLE_MS=1500; // once we have any fix, wait only this long for a better one
    const NO_FIX_MS=12000;// only applies when no reading arrives at all
    let best=null,watchId=null,settled=false,settleTimer=null;
    const finish=(fn,arg)=>{if(settled)return;settled=true;
      clearTimeout(noFixTimer);clearTimeout(settleTimer);
      if(watchId!==null)navigator.geolocation.clearWatch(watchId);fn(arg)};
    const noFixTimer=setTimeout(()=>{
      if(best)finish(resolve,best);
      else finish(reject,new Error('Could not get your location. Make sure location/GPS is turned on and try again — this can take longer indoors or with a weak signal.'));
    },NO_FIX_MS);
    watchId=navigator.geolocation.watchPosition(
      pos=>{const loc=toLoc(pos);
        if(!best||loc.accuracy<best.accuracy)best=loc;
        if(loc.accuracy<=GOOD_M)return finish(resolve,best);
        // Not pinpoint, but usable: give it a brief moment to sharpen, then go with the best.
        if(settleTimer===null)settleTimer=setTimeout(()=>finish(resolve,best),SETTLE_MS)},
      err=>{
        if(best)return finish(resolve,best); // keep whatever we already have rather than failing outright
        let msg='Could not get your location. Please try again.';
        if(err.code===err.PERMISSION_DENIED)msg='Location access was denied. Please enable location permissions for this site, then try again.';
        else if(err.code===err.TIMEOUT)msg='Location request timed out. Please try again.';
        finish(reject,new Error(msg))},
      {enableHighAccuracy:true,timeout:NO_FIX_MS,maximumAge:0});
  });
}
Pages.timeIn=async()=>{
  UI.toast('info','Getting your location…','',1800);
  let loc;try{loc=await captureLocation()}catch(err){return UI.toast('err','Location required',err.message)}
  const id=SESSION.empId,ds=todayISO(),t=nowPHT();
  DB.attendance[id]=DB.attendance[id]||{};
  const late=lateFrom(toMin(t),id,ds);
  DB.attendance[id][ds]={status:'present',in:t,out:null,otHrs:0,ndHrs:0,lateMins:late,utMins:0,hol:null,
    workedHol:!!holOf(ds),workedRest:[0,6].includes(parseD(ds).getDay())&&!holOf(ds),inLoc:loc};
  saveDB();audit('Time in',SESSION.name+' · '+t12(t)+(late?' ('+durm(late)+' late)':'')+' · loc '+loc.lat+','+loc.lng);
  UI.toast(late?'info':'ok','Timed in · '+t12(t),
    (late?'Marked '+durm(late)+' late against your '+shiftDef(shiftOn(id,ds)).label:'Right on time — smooth sailing!')+' · location recorded');
  Router.go('edash')};
Pages.timeOut=async()=>{
  const id=SESSION.empId,ds=todayISO();const rec=DB.attendance[id]?.[ds];if(!rec?.in)return;
  UI.toast('info','Getting your location…','',1800);
  let loc;try{loc=await captureLocation()}catch(err){return UI.toast('err','Location required',err.message)}
  const t=nowPHT();rec.out=t;const m=toMin(t);
  rec.utMins=rec.otHrs?0:undertimeFrom(m,id,ds);
  ({late:rec.lateMins,ut:rec.utMins}=dayPenalty(rec,id,ds));   // the pair still fits one day
  rec.outLoc=loc;
  saveDB();audit('Time out',SESSION.name+' · '+t12(t)+' · loc '+loc.lat+','+loc.lng);
  UI.toast('ok','Timed out · '+t12(t),(rec.utMins?'Undertime '+durm(rec.utMins)+' recorded':'Great work today!')+' · location recorded');
  Router.go('edash')};
Pages.eatt=()=>{Pages._att.emp=SESSION.empId;
  return `<div class="phead"><div><h2>My attendance</h2><div class="sub">${empById(SESSION.empId).empNo} · ${
    esc(shiftDef(shiftOn(SESSION.empId,todayISO())).label)} ${shiftHours(shiftOn(SESSION.empId,todayISO()))} · 12:00–1:00 PM lunch</div></div>
    <div class="acts"><input type="month" value="${Pages._att.m}" min="2026-06" max="2026-12" onchange="Pages._att.m=this.value;Pages.attRender()" style="padding:9px 12px;border-radius:11px;border:1px solid var(--line);background:var(--panel);color:var(--ink)"></div></div>
  <div id="attBody"></div>`};
Pages.eatt_after=()=>{Pages._att.emp=SESSION.empId;Pages.attRender()};
const myRuns=empId=>[...DB.payrollRuns,...DB.th13Runs].filter(r=>releasedFor(r,empId))
  .sort((a,b)=>b.createdAt-a.createdAt).map(r=>({r,i:r.items.find(x=>x.empId===empId)}));
Pages.eslips=()=>{
  const empId=SESSION.empId;
  const rows=myRuns(empId);
  const ytd=r2(rows.reduce((a,x)=>a+x.i.net,0));
  const curMi=todayISO().slice(0,7);
  const nets=[];for(let m=1;m<=+curMi.slice(5);m++){const k='2026-'+pad(m);
    nets.push(r2(rows.filter(x=>x.r.period.month===k).reduce((a2,x)=>a2+x.i.net,0)))}
  const curN=nets.at(-1)||0,prevN=nets.at(-2)||0,d=prevN?((curN-prevN)/prevN*100):0;
  return `<div class="phead"><div><h2>My payslips</h2><div class="sub">Released payroll only · tap any slip to view, print or save as PDF</div></div>
    <div class="acts"><div class="srch" style="min-width:240px">${I('search')}<input id="slipQ" placeholder="Search year, month or payroll no…" oninput="Pages.slipFilter()"></div></div></div>
  <div class="g g3 mb14">
    <div class="card stat hov"><div class="ic brass">${I('wallet')}</div><div class="lb">Net pay · YTD 2026</div><div class="vl num" data-cnt="${ytd}" data-fmt="peso">0</div><div class="ft">${rows.length} payslip(s)</div></div>
    <div class="card stat hov"><div class="ic">${I('cash')}</div><div class="lb">Latest net</div><div class="vl num" data-cnt="${rows[0]?.i.net||0}" data-fmt="p2">0</div><div class="ft">${rows[0]?rows[0].r.period.label:'—'}</div></div>
    <div class="card stat hov"><div class="ic blue">${I('chart')}</div><div class="lb">${MS[+curMi.slice(5)-1]} vs last month</div>
      <div class="vl num">${prevN?(d>=0?'▲ ':'▼ ')+Math.abs(d).toFixed(1)+'%':'—'}</div>
      <div class="ft"><span class="delta ${d>=0?'up':'dn'}">${pes0(curN)}</span> vs ${pes0(prevN)}</div></div>
  </div>
  <div class="card pad mb14"><div class="chead"><div><div class="ct">My net pay trend</div><div class="cs">Monthly take-home · 2026</div></div></div><div id="chMyNet"></div></div>
  <div class="card tblwrap"><table class="tbl"><thead><tr><th>Period</th><th>Payroll No.</th><th class="right">Gross</th><th class="right">Deductions</th><th class="right">Net pay</th><th class="right"></th></tr></thead>
  <tbody id="slipRows"></tbody></table></div>`;
};
Pages.slipRowHTML=({r,i})=>`<tr><td><div class="b7" style="font-size:12.8px">${r.period.label}</div><div class="xs2 mut">Paid ${fmtD(r.period.payDate)}</div></td>
    <td class="xs2 mut" style="font-family:ui-monospace,monospace">${r.payrollNo}</td>
    <td class="money">${peso(i.gross)}</td><td class="money" style="color:var(--bad)">−${peso(i.totalDed)}</td>
    <td class="money" style="color:var(--brass)">${peso(i.net)}</td>
    <td><div class="rowacts"><button class="btn xs soft" onclick="Pages.viewSlip('${r.id}','${i.empId}')">${I('doc')} View slip</button></div></td></tr>`;
Pages.slipFilter=()=>{
  const empId=SESSION.empId;
  const q=($('#slipQ')?.value||'').trim().toLowerCase();
  const rows=myRuns(empId);
  const filtered=rows.filter(({r})=>!q||(r.period.label+' '+r.period.month+' '+r.payrollNo).toLowerCase().includes(q));
  const el=$('#slipRows');if(!el)return;
  el.innerHTML=filtered.map(Pages.slipRowHTML).join('')
    ||`<tr><td colspan="6"><div class="empty"><div class="big">🧾</div>${q?'No payslips match “'+esc($('#slipQ').value)+'”':'No released payslips yet'}</div></td></tr>`;
};
Pages.eslips_after=()=>{
  const empId=SESSION.empId,curM=+todayISO().slice(5,7);
  const rows=myRuns(empId);
  const labels=[],nets=[];
  for(let m=1;m<=curM;m++){const k='2026-'+pad(m);labels.push(MS[m-1]);
    nets.push(r2(rows.filter(x=>x.r.period.month===k).reduce((a,x)=>a+x.i.net,0)))}
  Charts.line($('#chMyNet'),labels,nets,{color:'#2dd4bf',h:210});
  Pages.slipFilter();
};
Pages.eth13=()=>{
  const empId=SESSION.empId;
  const rows=DB.th13Runs.filter(r=>releasedFor(r,empId))
    .sort((a,b)=>b.year-a.year).map(r=>({r,i:r.items.find(x=>x.empId===empId)}));
  const total=r2(rows.reduce((a,x)=>a+x.i.net,0));
  return `<div class="phead"><div><h2>13th Month Pay</h2><div class="sub">Statutory year-end benefit · total basic pay earned ÷ 12 · tax-exempt</div></div></div>
  <div class="g g3 mb14">
    <div class="card stat hov"><div class="ic brass">${I('wallet')}</div><div class="lb">Total received</div><div class="vl num" data-cnt="${total}" data-fmt="peso">0</div><div class="ft">${rows.length} payout(s)</div></div>
    <div class="card stat hov"><div class="ic">${I('cash')}</div><div class="lb">Latest payout</div><div class="vl num" data-cnt="${rows[0]?.i.net||0}" data-fmt="p2">0</div><div class="ft">${rows[0]?rows[0].r.period.label:'—'}</div></div>
  </div>
  <div class="card tblwrap"><table class="tbl"><thead><tr><th>Year</th><th>Run No.</th><th class="right">Amount</th><th class="right"></th></tr></thead>
  <tbody>${rows.map(({r,i})=>`<tr>
    <td class="b7">${r.year}</td>
    <td class="xs2 mut" style="font-family:ui-monospace,monospace">${r.runNo}</td>
    <td class="money" style="color:var(--brass)">${peso(i.net)}</td>
    <td><div class="rowacts"><button class="btn xs soft" onclick="Pages.viewSlip('${r.id}','${i.empId}')">${I('doc')} View slip</button></div></td></tr>`).join('')
    ||`<tr><td colspan="4"><div class="empty"><div class="big">🎁</div>No 13th month pay released yet</div></td></tr>`}</tbody></table></div>`;
};
Pages.eleave=()=>{const b=leaveBalance(SESSION.empId);
  return `<div class="phead"><div><h2>My leaves</h2><div class="sub">Requests route Supervisor → HR → Payroll</div></div>
    <div class="acts"><button class="btn sm" onclick="Pages.leaveForm('${SESSION.empId}')">${I('plus')} File leave</button></div></div>
  <div class="g g4 mb14">${Object.keys(b).map(k=>`<div class="card stat hov"><div class="lb">${k}</div>
    <div class="vl num">${b[k].left}<span class="xs2 mut" style="font-weight:400"> / ${b[k].earned}d</span></div><div class="ft">${b[k].used} used</div></div>`).join('')}</div>
  ${Pages.lvReq(SESSION.empId)}
  <div class="mt14" id="elvCal"></div>`;
};
Pages.eleave_after=()=>{$('#elvCal').innerHTML=Pages.lvCal(SESSION.empId)};
Pages.eann=()=>Pages.ann();
Pages.eprof=()=>{
  const e=empById(SESSION.empId);
  const mask=v=>v?String(v).replace(/.(?=.{4})/g,'•'):'—';
  return `<div class="phead"><div><h2>My profile</h2><div class="sub">201 file snapshot · contact HR for corrections</div></div>
    <div class="acts"><button class="btn sm" onclick="Pages.epEdit()">${I('edit')} Edit information</button>
      <button class="btn ghost sm" onclick="Pages.empID('${e.id}')">${I('id')} Digital ID</button></div></div>
  <div class="g g23">
    <div class="card pad">
      <div class="fx" style="gap:16px">
        <div style="position:relative;flex:0 0 auto">${avHTML(empName(e),e.hue,'xl',e.photo)}
          <label class="icobtn" style="position:absolute;right:-4px;bottom:-4px;width:26px;height:26px;background:var(--teal);color:#03141c;cursor:pointer" title="Upload photo">${I('edit')}<input type="file" accept="image/*" style="display:none" onchange="Pages.epPhotoPick(this)"></label>
        </div>
        <div><div class="ct" style="font-size:17px">${esc(empName(e))}</div>
        <div class="sm2 mut">${esc(e.pos)} · ${esc(e.dept)}</div>
        <div class="fx mt6"><span class="chip info">${e.empNo}</span><span class="chip ${e.status==='Regular'?'ok':'warn'}">${e.status}</span><span class="chip mut">${e.salaryType}</span></div></div></div>
      <div class="hr"></div>
      <div class="kv"><span class="k">Email</span><span class="v">${esc(e.email||'—')}</span></div>
      <div class="kv"><span class="k">Phone</span><span class="v">${esc(e.phone||'—')}</span></div>
      <div class="kv"><span class="k">Address</span><span class="v" style="max-width:300px;text-align:right">${esc(e.address||'—')}</span></div>
      <div class="kv"><span class="k">Birthday</span><span class="v">${e.bday?fmtDL(e.bday):'—'}</span></div>
      <div class="kv"><span class="k">Civil status</span><span class="v">${esc(e.civil||'—')}</span></div>
      <div class="kv"><span class="k">Date hired</span><span class="v">${e.dateHired?fmtDL(e.dateHired):'—'}</span></div>
      <div class="kv"><span class="k">Supervisor</span><span class="v">${esc(e.supervisor||'—')}</span></div>
      <div class="kv"><span class="k">Emergency contact</span><span class="v">${esc(e.emerg?.name||'—')} · ${esc(e.emerg?.phone||'')}</span></div>
    </div>
    <div>
      <div class="card pad mb14"><div class="chead"><div><div class="ct">Government numbers</div></div></div>
        <div class="kv"><span class="k">TIN</span><span class="v" style="font-family:ui-monospace,monospace">${esc(e.tin||'—')}</span></div>
        <div class="kv"><span class="k">SSS</span><span class="v" style="font-family:ui-monospace,monospace">${esc(e.sss||'—')}</span></div>
        <div class="kv"><span class="k">PhilHealth</span><span class="v" style="font-family:ui-monospace,monospace">${esc(e.phic||'—')}</span></div>
        <div class="kv"><span class="k">Pag-IBIG</span><span class="v" style="font-family:ui-monospace,monospace">${esc(e.hdmf||'—')}</span></div></div>
      <div class="card pad mb14"><div class="chead"><div><div class="ct">Payout</div></div></div>
        <div class="kv"><span class="k">Method</span><span class="v">${esc(e.bank?.method||'—')}</span></div>
        <div class="kv"><span class="k">Account</span><span class="v" style="font-family:ui-monospace,monospace">${mask(e.bank?.acct)}</span></div>
        <div class="kv"><span class="k">Allowances / mo</span><span class="v">${peso(e.allowances?.meal||0)}</span></div></div>
      <div class="card pad mb14"><div class="chead"><div><div class="ct">Change portal password</div></div></div>
        <div class="fld"><div class="in"><input id="ep_pass" type="password" placeholder="New password (min 6 chars)"><button type="button" class="eye" onclick="UI.peek(this)">${I('eye')}</button></div></div>
        <button class="btn sm mt10" onclick="Pages.epPass()">${I('check')} Update password</button></div>
      <div class="card pad"><div class="chead"><div><div class="ct">Face ID</div><div class="cs">${e.faceEnrolledAt?'Enrolled '+timeAgo(e.faceEnrolledAt):'Not enrolled yet'}</div></div></div>
        <div class="fx wrap">
          <button class="btn ghost sm" onclick="UI.enrollFace()">${I('user')} ${e.faceDescriptor?'Re-enroll':'Enroll'} face</button>
          ${e.faceDescriptor?`<button class="btn danger sm" onclick="Pages.epFaceRemove()">${I('trash')} Remove</button>`:''}
        </div></div>
    </div>
  </div>`;
};
Pages.epPass=()=>{const v=$('#ep_pass').value;if(v.length<6)return UI.toast('err','Too short','Use at least 6 characters.');
  empById(SESSION.empId).pass=v;saveDB();audit('Password changed','Self-service · '+SESSION.empNo);
  $('#ep_pass').value='';UI.toast('ok','Password updated','Use it on your next sign-in')};
Pages.epFaceRemove=()=>{const e=empById(SESSION.empId);delete e.faceDescriptor;delete e.faceEnrolledAt;saveDB();
  audit('Face ID removed','Self-service · '+SESSION.empNo);UI.toast('info','Face ID removed','');Router.go('eprof')};
Pages.epEdit=()=>{
  const e=empById(SESSION.empId);
  const F=(lab,inner,full)=>`<div class="fld ${full?'full':''}"><label>${lab}</label><div class="in">${inner}</div></div>`;
  const inp=(id,val,type)=>`<input id="${id}" type="${type||'text'}" value="${esc(val||'')}">`;
  const civOpts=['Single','Married','Widowed','Separated'];
  UI.modal(`<div class="mhead"><h3>Edit my information</h3><button class="icobtn" style="width:32px;height:32px" onclick="UI.closeModal()">${I('x')}</button></div>
    <div class="mbody"><div class="frm">
      ${F('Email',inp('ep_email',e.email,'email'))}
      ${F('Phone',inp('ep_phone',e.phone))}
      ${F('Address',inp('ep_address',e.address),true)}
      ${F('Birthday',inp('ep_bday',e.bday,'date'))}
      ${F('Civil status',`<select id="ep_civil">${civOpts.map(o=>`<option ${o===e.civil?'selected':''}>${o}</option>`).join('')}</select>`)}
      ${F('Emergency contact name',inp('ep_emname',e.emerg?.name))}
      ${F('Emergency contact phone',inp('ep_emphone',e.emerg?.phone))}
      ${F('TIN',inp('ep_tin',e.tin))}
      ${F('SSS',inp('ep_sss',e.sss))}
      ${F('PhilHealth',inp('ep_phic',e.phic))}
      ${F('Pag-IBIG',inp('ep_hdmf',e.hdmf))}
    </div></div>
    <div class="mfoot"><span class="xs2 mut" style="margin-right:auto">Position and department are managed by HR</span>
      <button class="btn ghost sm" onclick="UI.closeModal()">Cancel</button>
      <button class="btn sm" onclick="Pages.epEditSave()">${I('check')} Save</button></div>`,true);
};
Pages.epEditSave=()=>{
  const e=empById(SESSION.empId);
  const govErr=govNumError({tin:$('#ep_tin').value.trim(),sss:$('#ep_sss').value.trim(),phic:$('#ep_phic').value.trim(),hdmf:$('#ep_hdmf').value.trim()});
  if(govErr)return UI.toast('err','Invalid government number',govErr);
  e.email=$('#ep_email').value.trim();e.phone=$('#ep_phone').value.trim();e.address=$('#ep_address').value.trim();
  e.bday=$('#ep_bday').value||e.bday;e.civil=$('#ep_civil').value;
  e.emerg={name:$('#ep_emname').value.trim(),phone:$('#ep_emphone').value.trim()};
  e.tin=$('#ep_tin').value.trim();e.sss=$('#ep_sss').value.trim();e.phic=$('#ep_phic').value.trim();e.hdmf=$('#ep_hdmf').value.trim();
  saveDB();audit('Profile updated','Self-service · '+e.empNo);
  UI.toast('ok','Profile updated','Your information has been saved');UI.closeModal();Router.go('eprof');
};
Pages.epPhotoPick=input=>{const f=input.files[0];if(!f)return;
  readPhotoToDataURL(f,dataURL=>{const e=empById(SESSION.empId);e.photo=dataURL;SESSION.photo=dataURL;saveDB();
    audit('Profile photo updated','Self-service · '+e.empNo);UI.toast('ok','Photo updated','Looking good!');
    UI.renderChrome();Router.go('eprof')})};

/* ================= AUTH ================= */
const Auth={
  login(ev){ev.preventDefault();
    const u=$('#inUser').value.trim(),p=$('#inPass').value;
    const fail=m=>{const h=$('#authHint');h.textContent=m;h.style.color='var(--bad)';
      const c=document.querySelector('.auth-card');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');
      UI.newCaptcha();return false};
    if(!DB)return false;
    if(UI.authMode==='admin'){
      if(+($('#capA').value||NaN)!==UI.cap.a+UI.cap.b)return fail('Security check failed — try the new sum.');
      const usr=DB.users.find(x=>x.username.toLowerCase()===u.toLowerCase()&&x.pass===p);
      if(!usr)return fail('Invalid username or password.');
      SESSION={role:usr.role,username:usr.username,name:usr.name,hue:usr.hue??198};
    }else{
      const e=DB.employees.find(x=>!x.archived&&x.empNo.toLowerCase()===u.toLowerCase()&&x.pass===p);
      if(!e)return fail('Invalid employee number or password.');
      SESSION={role:'Employee',empId:e.id,empNo:e.empNo,name:empName(e),hue:e.hue,photo:e.photo};
    }
    Store.set('payrollx-session',$('#ckRemember').checked?JSON.stringify({mode:UI.authMode,u}):'');
    this.enter(true);return false},
  enter(fresh){
    const h=$('#authHint');h.textContent='Session on this device';h.style.color='';
    $('#auth').style.display='none';
    const app=$('#app');app.classList.add('show');app.style.display='grid';
    UI.renderChrome();Router.go(SESSION.role==='Employee'?'edash':'dash');
    if(fresh){audit('Signed in',SESSION.name+' · '+SESSION.role);
      UI.toast('ok','Welcome aboard, '+SESSION.name.split(' ')[0]+'!',SESSION.role==='Employee'?SESSION.empNo:SESSION.role+' console');
      const e2=SESSION.empId?empById(SESSION.empId):null;
      if(e2?.bday&&e2.bday.slice(5)===todayISO().slice(5))
        setTimeout(()=>UI.toast('info','🎂 Happy birthday!','Wishing you a great day from everyone at '+esc(DB.settings.company.short||DB.settings.company.name)+'.'),900)}},
  logout(){if(SESSION)audit('Signed out',SESSION.name);
    SESSION=null;Store.set('payrollx-session','');
    UI.closePops();UI.closeModal();UI.toggleDrawer(false);
    const app=$('#app');app.classList.remove('show');app.style.display='none';
    $('#auth').style.display='flex';$('#inPass').value='';UI.newCaptcha()},
  forgot(){UI.toast('info','Password reset','Demo build — ask your administrator. Default accounts are listed under the sign-in card.')},
  async faceLogin(){
    if(!DB)return;
    const pool=FaceAuth.allEnrolled();
    UI.faceModal('Face sign-in',pool.length?'Starting camera…':'No one has enrolled Face ID yet.',
      '<button class="btn ghost sm" onclick="Auth.faceLoginClose()">Cancel</button>','Auth.faceLoginClose');
    if(!pool.length)return;
    try{
      await FaceAuth.loadModels();
      UI._faceStream=await FaceAuth.startCamera($('#faceVid'));
      $('#faceStatus').textContent='Hold still — scanning…';
      UI._faceScanTimer=setInterval(()=>Auth._faceScanTick(pool),700);
    }catch(e){$('#faceStatus').textContent='Camera/model error: '+e.message}},
  async _faceScanTick(pool){
    const vid=$('#faceVid');if(!vid)return;
    const desc=await FaceAuth.descriptorFromVideo(vid);
    if(!desc)return;
    let best=null,bestD=Infinity;
    for(const p of pool){const d=FaceAuth.distance(desc,p.descriptor);if(d<bestD){bestD=d;best=p}}
    if(!best||bestD>=.5)return;
    clearInterval(UI._faceScanTimer);
    if(best.kind==='user'){SESSION={role:best.ref.role,username:best.ref.username,name:best.ref.name,hue:best.ref.hue??198};
      Store.set('payrollx-session',$('#ckRemember').checked?JSON.stringify({mode:'admin',u:best.ref.username}):'');
    }else{SESSION={role:'Employee',empId:best.ref.id,empNo:best.ref.empNo,name:empName(best.ref),hue:best.ref.hue,photo:best.ref.photo};
      Store.set('payrollx-session',$('#ckRemember').checked?JSON.stringify({mode:'emp',u:best.ref.empNo}):'');}
    Auth.faceLoginClose();
    this.enter(true)},
  faceLoginClose(){clearInterval(UI._faceScanTimer);FaceAuth.stopCamera(UI._faceStream);UI._faceStream=null;UI.closeModal()}
};

/* ================= BOOT ================= */
const BOOT_TIPS=['Raising the anchor…','Charting statutory tables…','Mooring SSS & PhilHealth…','Polishing the brass seal…','Plotting course to payday…'];
async function init(){
  const t0=Date.now();let ti=0;
  const tips=setInterval(()=>{const el=$('#bootTip');if(el)el.textContent=BOOT_TIPS[++ti%BOOT_TIPS.length]},700);
  try{const raw=await Store.get('payrollx-db');
    if(raw){DB=JSON.parse(raw);if(!Array.isArray(DB?.employees)||!DB.settings)throw 0}
    else seedDB();
  }catch(e){seedDB()}
  DB.settings.govRates=Object.assign({...DEFAULT_GOV_RATES},DB.settings.govRates||{});
  if(!Array.isArray(DB.shiftRequests))DB.shiftRequests=[];   // added after the first release
  migrateTh13();
  UI.init();
  let restored=false;
  try{const s=await Store.get('payrollx-session');
    if(s){const o=JSON.parse(s);
      if(o?.mode==='admin'){const usr=DB.users.find(x=>x.username.toLowerCase()===o.u.toLowerCase());
        if(usr){SESSION={role:usr.role,username:usr.username,name:usr.name,hue:usr.hue??198};restored=true}}
      else if(o?.mode==='emp'){const e=DB.employees.find(x=>!x.archived&&x.empNo.toLowerCase()===o.u.toLowerCase());
        if(e){SESSION={role:'Employee',empId:e.id,empNo:e.empNo,name:empName(e),hue:e.hue,photo:e.photo};restored=true}}}}catch(e){}
  const wait=Math.max(0,1000-(Date.now()-t0));
  setTimeout(()=>{clearInterval(tips);$('#boot').classList.add('done');
    if(restored)Auth.enter(false);else $('#auth').style.display='flex';},wait);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
