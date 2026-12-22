const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwQtk7w3XzqbFGUhTA7XyDC-TVcBjsztMwKwFFRMnFXKx7HCLhWfboxnx7zuE1zBhIymA/exec';
const CALENDLY_URL = 'https://calendly.com/cultivoice/30min';

{
const root=document.documentElement;
let lang='en';try{lang=localStorage.getItem('culti-lang')||'en'}catch(e){}
const L={en:{ph:'555 123 4567',em:'you@email.com',name:'Please write your first and last name.',contact:'Please add how we can reach you.',num:'Please write your phone number.',mail:'Please check your email address.',age:'Please confirm you are 18 or older.',dup:'You already booked your demo.',send:'We could not send your boarding pass. Please try again.',sending:'Sending…',rec:{route:'A Route from scratch is your best start: you’ll talk from your very first Stop.',purpose:'Conversations with purpose fit you best: a plan built around your goal.'},dest:{Spanish:'Spanish',English:'English'},flap:'New destination',title:'Cultivoice · Speak your way there',desc:'Conversations with purpose in Spanish or English. Live 1-on-1 video calls with your Guide, a plan shaped by your goal, and a free demo.'},
es:{ph:'999 999 999',em:'tu@correo.com',name:'Escribe tu nombre y apellidos, por favor.',contact:'Añade cómo podemos contactarte.',num:'Escribe tu número de teléfono.',mail:'Revisa tu correo electrónico.',age:'Confirma que tienes 18 años o más.',dup:'Ya reservaste tu demo.',send:'No pudimos enviar tu boleto. Inténtalo de nuevo, por favor.',sending:'Enviando…',rec:{route:'Una Ruta desde cero es tu mejor comienzo: conversarás desde tu primer Stop.',purpose:'Las conversaciones con propósito son para ti: un plan construido alrededor de tu meta.'},dest:{Spanish:'Español',English:'Inglés'},flap:'Nuevo destino',title:'Cultivoice · Habla hasta donde quieras llegar',desc:'Conversaciones con propósito en español o inglés. Videollamadas 1 a 1 con tu Guide, un plan según tu meta y una demo gratis.'}};
const COUNTRIES=[
['Peru','Perú','+51','pe'],['United States','Estados Unidos','+1','us'],['Spain','España','+34','es'],['Mexico','México','+52','mx'],['Colombia','Colombia','+57','co'],['Argentina','Argentina','+54','ar'],['Chile','Chile','+56','cl'],['Ecuador','Ecuador','+593','ec'],['Bolivia','Bolivia','+591','bo'],['Brazil','Brasil','+55','br'],['Canada','Canadá','+1','ca'],['United Kingdom','Reino Unido','+44','gb'],['France','Francia','+33','fr'],['Germany','Alemania','+49','de'],['Italy','Italia','+39','it'],
['Afghanistan','Afganistán','+93','af'],['Albania','Albania','+355','al'],['Algeria','Argelia','+213','dz'],['Andorra','Andorra','+376','ad'],['Angola','Angola','+244','ao'],['Antigua and Barbuda','Antigua y Barbuda','+1','ag'],['Armenia','Armenia','+374','am'],['Australia','Australia','+61','au'],['Austria','Austria','+43','at'],['Azerbaijan','Azerbaiyán','+994','az'],['Bahamas','Bahamas','+1','bs'],['Bahrain','Baréin','+973','bh'],['Bangladesh','Bangladés','+880','bd'],['Barbados','Barbados','+1','bb'],['Belarus','Bielorrusia','+375','by'],['Belgium','Bélgica','+32','be'],['Belize','Belice','+501','bz'],['Benin','Benín','+229','bj'],['Bhutan','Bután','+975','bt'],['Bosnia and Herzegovina','Bosnia y Herzegovina','+387','ba'],['Botswana','Botsuana','+267','bw'],['Brunei','Brunéi','+673','bn'],['Bulgaria','Bulgaria','+359','bg'],['Burkina Faso','Burkina Faso','+226','bf'],['Burundi','Burundi','+257','bi'],
['Cambodia','Camboya','+855','kh'],['Cameroon','Camerún','+237','cm'],['Cape Verde','Cabo Verde','+238','cv'],['Central African Republic','República Centroafricana','+236','cf'],['Chad','Chad','+235','td'],['China','China','+86','cn'],['Comoros','Comoras','+269','km'],['Congo','Congo','+242','cg'],['Costa Rica','Costa Rica','+506','cr'],['Croatia','Croacia','+385','hr'],['Cuba','Cuba','+53','cu'],['Cyprus','Chipre','+357','cy'],['Czechia','Chequia','+420','cz'],
['DR Congo','RD del Congo','+243','cd'],['Denmark','Dinamarca','+45','dk'],['Djibouti','Yibuti','+253','dj'],['Dominica','Dominica','+1','dm'],['Dominican Republic','República Dominicana','+1','do'],
['Egypt','Egipto','+20','eg'],['El Salvador','El Salvador','+503','sv'],['Equatorial Guinea','Guinea Ecuatorial','+240','gq'],['Eritrea','Eritrea','+291','er'],['Estonia','Estonia','+372','ee'],['Eswatini','Esuatini','+268','sz'],['Ethiopia','Etiopía','+251','et'],
['Fiji','Fiyi','+679','fj'],['Finland','Finlandia','+358','fi'],['Gabon','Gabón','+241','ga'],['Gambia','Gambia','+220','gm'],['Georgia','Georgia','+995','ge'],['Ghana','Ghana','+233','gh'],['Greece','Grecia','+30','gr'],['Grenada','Granada','+1','gd'],['Guatemala','Guatemala','+502','gt'],['Guinea','Guinea','+224','gn'],['Guinea-Bissau','Guinea-Bisáu','+245','gw'],['Guyana','Guyana','+592','gy'],
['Haiti','Haití','+509','ht'],['Honduras','Honduras','+504','hn'],['Hong Kong','Hong Kong','+852','hk'],['Hungary','Hungría','+36','hu'],
['Iceland','Islandia','+354','is'],['India','India','+91','in'],['Indonesia','Indonesia','+62','id'],['Iran','Irán','+98','ir'],['Iraq','Irak','+964','iq'],['Ireland','Irlanda','+353','ie'],['Israel','Israel','+972','il'],['Ivory Coast','Costa de Marfil','+225','ci'],
['Jamaica','Jamaica','+1','jm'],['Japan','Japón','+81','jp'],['Jordan','Jordania','+962','jo'],
['Kazakhstan','Kazajistán','+7','kz'],['Kenya','Kenia','+254','ke'],['Kiribati','Kiribati','+686','ki'],['Kuwait','Kuwait','+965','kw'],['Kyrgyzstan','Kirguistán','+996','kg'],
['Laos','Laos','+856','la'],['Latvia','Letonia','+371','lv'],['Lebanon','Líbano','+961','lb'],['Lesotho','Lesoto','+266','ls'],['Liberia','Liberia','+231','lr'],['Libya','Libia','+218','ly'],['Liechtenstein','Liechtenstein','+423','li'],['Lithuania','Lituania','+370','lt'],['Luxembourg','Luxemburgo','+352','lu'],
['Madagascar','Madagascar','+261','mg'],['Malawi','Malaui','+265','mw'],['Malaysia','Malasia','+60','my'],['Maldives','Maldivas','+960','mv'],['Mali','Mali','+223','ml'],['Malta','Malta','+356','mt'],['Marshall Islands','Islas Marshall','+692','mh'],['Mauritania','Mauritania','+222','mr'],['Mauritius','Mauricio','+230','mu'],['Micronesia','Micronesia','+691','fm'],['Moldova','Moldavia','+373','md'],['Monaco','Mónaco','+377','mc'],['Mongolia','Mongolia','+976','mn'],['Montenegro','Montenegro','+382','me'],['Morocco','Marruecos','+212','ma'],['Mozambique','Mozambique','+258','mz'],['Myanmar','Myanmar','+95','mm'],
['Namibia','Namibia','+264','na'],['Nauru','Nauru','+674','nr'],['Nepal','Nepal','+977','np'],['Netherlands','Países Bajos','+31','nl'],['New Zealand','Nueva Zelanda','+64','nz'],['Nicaragua','Nicaragua','+505','ni'],['Niger','Níger','+227','ne'],['Nigeria','Nigeria','+234','ng'],['North Korea','Corea del Norte','+850','kp'],['North Macedonia','Macedonia del Norte','+389','mk'],['Norway','Noruega','+47','no'],
['Oman','Omán','+968','om'],['Pakistan','Pakistán','+92','pk'],['Palau','Palaos','+680','pw'],['Palestine','Palestina','+970','ps'],['Panama','Panamá','+507','pa'],['Papua New Guinea','Papúa Nueva Guinea','+675','pg'],['Paraguay','Paraguay','+595','py'],['Philippines','Filipinas','+63','ph'],['Poland','Polonia','+48','pl'],['Portugal','Portugal','+351','pt'],['Puerto Rico','Puerto Rico','+1','pr'],
['Qatar','Catar','+974','qa'],['Romania','Rumanía','+40','ro'],['Russia','Rusia','+7','ru'],['Rwanda','Ruanda','+250','rw'],
['Saint Kitts and Nevis','San Cristóbal y Nieves','+1','kn'],['Saint Lucia','Santa Lucía','+1','lc'],['Saint Vincent and the Grenadines','San Vicente y las Granadinas','+1','vc'],['Samoa','Samoa','+685','ws'],['San Marino','San Marino','+378','sm'],['Sao Tome and Principe','Santo Tomé y Príncipe','+239','st'],['Saudi Arabia','Arabia Saudita','+966','sa'],['Senegal','Senegal','+221','sn'],['Serbia','Serbia','+381','rs'],['Seychelles','Seychelles','+248','sc'],['Sierra Leone','Sierra Leona','+232','sl'],['Singapore','Singapur','+65','sg'],['Slovakia','Eslovaquia','+421','sk'],['Slovenia','Eslovenia','+386','si'],['Solomon Islands','Islas Salomón','+677','sb'],['Somalia','Somalia','+252','so'],['South Africa','Sudáfrica','+27','za'],['South Korea','Corea del Sur','+82','kr'],['South Sudan','Sudán del Sur','+211','ss'],['Sri Lanka','Sri Lanka','+94','lk'],['Sudan','Sudán','+249','sd'],['Suriname','Surinam','+597','sr'],['Sweden','Suecia','+46','se'],['Switzerland','Suiza','+41','ch'],['Syria','Siria','+963','sy'],
['Taiwan','Taiwán','+886','tw'],['Tajikistan','Tayikistán','+992','tj'],['Tanzania','Tanzania','+255','tz'],['Thailand','Tailandia','+66','th'],['Timor-Leste','Timor Oriental','+670','tl'],['Togo','Togo','+228','tg'],['Tonga','Tonga','+676','to'],['Trinidad and Tobago','Trinidad y Tobago','+1','tt'],['Tunisia','Túnez','+216','tn'],['Turkey','Turquía','+90','tr'],['Turkmenistan','Turkmenistán','+993','tm'],['Tuvalu','Tuvalu','+688','tv'],
['Uganda','Uganda','+256','ug'],['Ukraine','Ucrania','+380','ua'],['United Arab Emirates','Emiratos Árabes Unidos','+971','ae'],['Uruguay','Uruguay','+598','uy'],['Uzbekistan','Uzbekistán','+998','uz'],
['Vanuatu','Vanuatu','+678','vu'],['Vatican City','Ciudad del Vaticano','+39','va'],['Venezuela','Venezuela','+58','ve'],['Vietnam','Vietnam','+84','vn'],
['Yemen','Yemen','+967','ye'],['Zambia','Zambia','+260','zm'],['Zimbabwe','Zimbabue','+263','zw']
];
function fillCountries(){const cc=$('cc');if(!cc||cc.options.length)return;COUNTRIES.forEach(([en,es,code,iso])=>{const o=document.createElement('option');o.value=en;o.dataset.code=code;o.dataset.iso=iso;o.dataset.en=en+' '+code;o.dataset.es=es+' '+code;o.dataset.nameEn=en;o.dataset.nameEs=es;o.textContent=o.dataset.en;if(en==='United States')o.selected=true;cc.appendChild(o);});paintCc();}
function flagSrc(iso){return '/assets/flags/'+iso+'.svg';}
function paintCc(){const o=$('cc').selectedOptions[0];if(!o||!$('ccFlag'))return;
  $('ccFlag').src=flagSrc(o.dataset.iso);$('ccCode').textContent=o.dataset.code;
  const name=lang==='es'?o.dataset.nameEs:o.dataset.nameEn;
  $('ccBtn').setAttribute('aria-label',(lang==='es'?'Código de país, ':'Country code, ')+name+' '+o.dataset.code);}
function renderCc(q){const list=$('ccList');const query=(q||'').trim().toLowerCase();list.replaceChildren();
  [...$('cc').options].forEach(o=>{const name=lang==='es'?o.dataset.nameEs:o.dataset.nameEn;
    const blob=(o.dataset.nameEn+' '+o.dataset.nameEs+' '+o.dataset.code+' '+o.dataset.iso).toLowerCase();
    if(query&&!blob.includes(query))return;
    const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.setAttribute('role','option');b.setAttribute('aria-selected',o.selected?'true':'false');b.dataset.value=o.value;
    const img=document.createElement('img');img.src=flagSrc(o.dataset.iso);img.alt='';img.width=20;img.height=15;
    const nm=document.createElement('span');nm.className='nm';nm.textContent=name;
    const cd=document.createElement('span');cd.className='cd';cd.textContent=o.dataset.code;
    b.append(img,nm,cd);b.addEventListener('click',()=>chooseCc(o.value));li.appendChild(b);list.appendChild(li);});}
function chooseCc(value){$('cc').value=value;paintCc();closeCc();}
function placeCc(){const r=$('ccBtn').getBoundingClientRect(),pop=$('ccPop'),width=Math.min(320,window.innerWidth-16);
  let left=r.left;if(left+width>window.innerWidth-8)left=window.innerWidth-8-width;
  pop.style.width=width+'px';pop.style.left=Math.max(8,left)+'px';
  const below=window.innerHeight-r.bottom-12;
  if(below<200&&r.top>below){pop.style.top='auto';pop.style.bottom=(window.innerHeight-r.top+6)+'px';}
  else{pop.style.bottom='auto';pop.style.top=(r.bottom+6)+'px';}}
function openCc(){$('ccPop').hidden=false;$('ccBtn').setAttribute('aria-expanded','true');$('ccSearch').value='';renderCc('');placeCc();$('ccSearch').focus();}
function closeCc(){if(!$('ccPop'))return;$('ccPop').hidden=true;$('ccBtn').setAttribute('aria-expanded','false');}
function bindCc(){const pop=$('ccPop');if(!pop)return;
  $('ccBtn').addEventListener('click',()=>pop.hidden?openCc():closeCc());
  document.addEventListener('click',e=>{if(!pop.hidden&&!e.target.closest('.cc'))closeCc();});
  $('ccSearch').addEventListener('input',()=>renderCc($('ccSearch').value));
  $('ccSearch').addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();closeCc();$('ccBtn').focus();}
    else if(e.key==='Enter'){e.preventDefault();const first=$('ccList').querySelector('button');if(first)chooseCc(first.dataset.value);}
    else if(e.key==='ArrowDown'){e.preventDefault();$('ccList').querySelector('button')?.focus();}});
  $('ccList').addEventListener('keydown',e=>{const items=[...$('ccList').querySelectorAll('button')],i=items.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){e.preventDefault();items[Math.min(items.length-1,i+1)]?.focus();}
    else if(e.key==='ArrowUp'){e.preventDefault();(i<=0?$('ccSearch'):items[i-1]).focus();}
    else if(e.key==='Enter'){e.preventDefault();if(items[i])chooseCc(items[i].dataset.value);}
    else if(e.key==='Escape'){e.preventDefault();closeCc();$('ccBtn').focus();}});
  window.addEventListener('resize',()=>{if(!pop.hidden)placeCc();});
  window.addEventListener('scroll',()=>{if(!pop.hidden)placeCc();},true);}
const st={lang:'Spanish',ch:'WhatsApp',level:null};
const $=id=>document.getElementById(id);
function track(name,data){if(typeof gtag==='function')gtag('event',name,data||{});else{window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:name},data||{}));}}
function utm(){const p=new URLSearchParams(location.search);return{utm_source:p.get('utm_source')||'',utm_medium:p.get('utm_medium')||'',utm_campaign:p.get('utm_campaign')||'',utm_term:p.get('utm_term')||'',utm_content:p.get('utm_content')||''};}
function setMeta(){document.title=L[lang].title;const d=document.querySelector('meta[name="description"]');if(d)d.content=L[lang].desc;const ogd=document.querySelector('meta[property="og:description"]');if(ogd)ogd.content=L[lang].desc;const ogt=document.querySelector('meta[property="og:title"]');if(ogt)ogt.content=L[lang].title;}
function setLang(l){lang=l;root.lang=l;try{localStorage.setItem('culti-lang',l)}catch(e){}
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
  document.querySelectorAll('option[data-en]').forEach(o=>o.textContent=o.dataset[l]);
  const search=$('ccSearch');if(search){search.placeholder=l==='es'?'Buscar país':'Search country';search.setAttribute('aria-label',search.placeholder);}
  if($('ccFlag'))paintCc();if($('ccPop')&&!$('ccPop').hidden)renderCc(search.value);
  contactField();if(st.level)recommend(st.level);setMeta();runFlap();
  const menuBtn=document.querySelector('.menu-btn');if(menuBtn)menuBtn.setAttribute('aria-label',l==='es'?'Menú':'Menu');
  const guideWait=document.querySelector('.cph-wait');if(guideWait)guideWait.setAttribute('aria-label',l==='es'?'Cargando':'Loading');}
function contactField(){const mail=st.ch==='Email';
  $('phoneRow').hidden=mail;$('mailRow').hidden=!mail;$('ct').required=!mail;$('em').required=mail;
  $('ct').placeholder=L[lang].ph;$('em').placeholder=L[lang].em;}
function recommend(n){st.level=n;const path=n<=2?'route':'purpose';
  document.querySelectorAll('#stairs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lv==n));
  $('recText').textContent=L[lang].rec[path];$('recBtn').hidden=false;$('lvl').value=String(n);$('pt').value=path;
  track('level_select',{level:n,path:path,page_lang:lang});}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{setLang(b.dataset.lang);track('page_lang',{page_lang:b.dataset.lang});}));
$('stairs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)recommend(+b.dataset.lv)});
document.querySelectorAll('[data-path]').forEach(a=>a.addEventListener('click',()=>{$('pt').value=a.dataset.path}));
document.querySelectorAll('[data-cta="demo"]').forEach(a=>a.addEventListener('click',()=>track('cta_demo',{page_lang:lang})));
document.querySelectorAll('.chips').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));st[g.dataset.g]=b.dataset.v;
  if(g.dataset.g==='ch')contactField();if(g.dataset.g==='lang'){$('sDest').textContent=L[lang].dest[b.dataset.v];track('practice_lang',{practice_lang:b.dataset.v,page_lang:lang});}}));
const pax=()=>{$('sName').textContent=($('nm').value.trim()+' '+$('ln').value.trim()).trim()||'—'};$('nm').addEventListener('input',pax);$('ln').addEventListener('input',pax);
$('code').textContent='CV-2027-'+String(Math.floor(Math.random()*900)+100);
let formStarted=false;
$('ticket').addEventListener('focusin',()=>{if(formStarted)return;formStarted=true;track('form_start',{page_lang:lang});});
$('ticket').addEventListener('submit',async e=>{e.preventDefault();const t=L[lang],mail=st.ch==='Email',nm=$('nm').value.trim()&&$('ln').value.trim();
  const raw=mail?$('em').value.trim():$('ct').value.trim();const digits=raw.replace(/\D/g,'');let m='';
  if(!nm)m=t.name;else if(!raw)m=t.contact;else if(mail&&!/^\S+@\S+\.\S+$/.test(raw))m=t.mail;else if(!mail&&(digits.length<6||digits.length>15))m=t.num;else if(!$('age').checked)m=t.age;
  $('err').textContent=m;if(m)return;
  const btn=$('ticket').querySelector('button[type="submit"]');
  const country=$('cc').selectedOptions[0];
  const contact=mail?raw:(country.dataset[lang]+' '+raw);
  const payload={first_name:$('nm').value.trim(),last_name:$('ln').value.trim(),language:st.lang,channel:st.ch,contact:contact,country:mail?'':country.value,dial_code:mail?'':country.dataset.code,journey:$('pt').value,level:$('lvl').value,page_lang:lang,date:new Date().toISOString(),...utm()};
  const bookedKey=mail?'e:'+raw.toLowerCase():'p:'+digits;
  let booked=[];try{booked=JSON.parse(localStorage.getItem('culti-booked')||'[]')}catch(err){}
  if(booked.includes(bookedKey)){$('err').textContent=t.dup;$('err').scrollIntoView({block:'nearest'});return;}
  btn.disabled=true;
  track('form_submit',{practice_lang:st.lang,level:$('lvl').value,journey:$('pt').value,page_lang:lang});
  $('ticket').classList.add('done');
  const a=document.createElement('a');a.href=CALENDLY_URL;a.target='_blank';a.rel='noopener noreferrer';a.click();
  if(!SHEETS_URL){booked.push(bookedKey);try{localStorage.setItem('culti-booked',JSON.stringify(booked))}catch(err){}return;}
  (async()=>{
    try{
      const check=await fetch(SHEETS_URL+'?contact='+encodeURIComponent(contact));
      const found=await check.json();
      if(found&&found.duplicate){$('ticket').classList.remove('done');$('err').textContent=t.dup;btn.disabled=false;$('err').scrollIntoView({block:'nearest'});return;}
      await fetch(SHEETS_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});
      booked.push(bookedKey);try{localStorage.setItem('culti-booked',JSON.stringify(booked))}catch(err){}
    }catch(err){$('err').textContent=t.send;btn.disabled=false;}
  })();});
const G={es:{img:'/assets/call-alvaro.webp',n:'Álvaro',r:{en:'· Spanish Guide',es:'· Guide de español'}},en:{img:'',n:'José Manuel',r:{en:'· English Guide',es:'· Guide de inglés'}}};
let cl=lang==='es'?'en':'es',clSet=false;
function showCall(){const g=G[cl],ph=$('clPh'),wait=$('clWait'),ready=!!g.img;ph.hidden=!ready;if(wait)wait.hidden=ready;if(ready){ph.src=g.img;ph.alt=g.n;}else{ph.removeAttribute('src');ph.alt='';}$('clName').textContent=g.n;$('clRole').textContent=g.r[lang];
  document.querySelectorAll('.sc-l button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cl===cl));}
document.querySelectorAll('.sc-l button').forEach(b=>b.addEventListener('click',()=>{cl=b.dataset.cl;clSet=true;const next=cl==='es'?'en':'es';if(lang!==next){setLang(next);track('page_lang',{page_lang:next});setTimeout(presetPractice,0);}showCall()}));
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{if(!clSet)cl=b.dataset.lang==='es'?'en':'es';showCall()}));
showCall();
let prTouched=false;const pg=document.querySelector('[data-g="lang"]');pg.addEventListener('click',e=>{if(e.isTrusted)prTouched=true},true);
function presetPractice(){if(prTouched)return;const b=pg.querySelector('[data-v="'+(lang==='es'?'English':'Spanish')+'"]');if(b)b.click();}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setTimeout(presetPractice,0)));

const flap=document.querySelector('[data-flap]');
const FLAP_CHARS='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
let flapTimer=0,flapTick=0;
function paintFlap(text){if(!flap)return;flap.setAttribute('aria-label',text);flap.innerHTML='';
  [...text].forEach(ch=>{const b=document.createElement('b');if(ch===' '){b.className='sp';b.textContent=' ';}else b.textContent=ch;flap.appendChild(b);});}
function runFlap(){if(!flap)return;clearInterval(flapTick);clearTimeout(flapTimer);const target=L[lang].flap;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){paintFlap(target);return;}
  const cells=[...target];paintFlap(cells.map(ch=>ch===' '?' ':'A').join(''));
  const nodes=[...flap.children];let step=0;const max=10+cells.length;
  flapTick=setInterval(()=>{step++;nodes.forEach((node,i)=>{if(cells[i]===' ')return;if(step>6+i)node.textContent=cells[i];else node.textContent=FLAP_CHARS[Math.floor(Math.random()*FLAP_CHARS.length)];});
    if(step>=max){clearInterval(flapTick);paintFlap(target);flapTimer=setTimeout(runFlap,4200);}},70);}

const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
fillCountries();bindCc();setLang(lang);presetPractice();
}

{
const PAGES=[
  {id:'home',hash:'top',en:'Home',es:'Inicio'},
  {id:'languages',hash:'languages',en:'Languages',es:'Idiomas'},
  {id:'journey',hash:'journeys',en:'Your journey',es:'Tu viaje'},
  {id:'how',hash:'how',en:'How it works',es:'Cómo funciona'},
  {id:'prices',hash:'prices',en:'Prices',es:'Precios'},
  {id:'board',hash:'board',en:'Demo',es:'Demo'},
  {id:'more',hash:'faq',en:'FAQ',es:'Preguntas'},
  {id:'flight',hash:'first-flight',en:'First Flight',es:'Primer vuelo'}
];
const HASH={top:'home',languages:'languages',journeys:'journey',levels:'journey',how:'how',guides:'how',prices:'prices',board:'board',faq:'more','first-flight':'flight'};
const PATH={languages:'languages',routes:'journey',journeys:'journey',how:'how',prices:'prices',demo:'board',board:'board',faq:'more','first-flight':'flight'};
const ROUTE={home:'/',languages:'/languages',journey:'/routes',how:'/how',prices:'/prices',board:'/demo',more:'/faq',flight:'/first-flight'};
let pageIndex=0,gaPath='';
function trackPage(){const path=location.pathname+location.search;if(path===gaPath)return;const first=!gaPath;gaPath=path;if(first||typeof gtag!=='function')return;gtag('event','page_view',{page_title:document.title,page_location:location.origin+path,page_path:path});}
function cleanPath(path){const p=(path||'/').replace(/\/+$/,'');return p||'/';}
function showPage(id,push,toTop){
  const i=Math.max(0,PAGES.findIndex(p=>p.id===id));
  pageIndex=i;
  document.querySelectorAll('.page').forEach(p=>{
    const on=p.dataset.page===PAGES[i].id;
    p.hidden=!on;p.classList.toggle('is-on',on);
    if(on)p.querySelectorAll('.rv').forEach(el=>el.classList.add('in'));
  });
  document.querySelectorAll('[data-page-link]').forEach(a=>a.setAttribute('aria-current',a.dataset.pageLink===PAGES[i].id?'page':'false'));
  const url=ROUTE[PAGES[i].id]||'/';
  if(push!==false&&cleanPath(location.pathname)!==url)history.pushState(null,'',url);
  else if(location.hash||cleanPath(location.pathname)!==url)history.replaceState(null,'',url);
  const top=()=>window.scrollTo({top:0,left:0,behavior:'instant'});
  if(toTop||PAGES[i].id==='home')top();
  else top();
  requestAnimationFrame(()=>{if(toTop||PAGES[pageIndex].id==='home')top();});
  trackPage();
}
function pageFromLocation(){const key=cleanPath(location.pathname).slice(1).toLowerCase();if(PATH[key])return PATH[key];const h=(location.hash||'').slice(1);return HASH[h]||'home';}
const topBar=document.querySelector('.top');
const menuBtn=document.querySelector('.menu-btn');
function setMenu(open){if(!topBar||!menuBtn)return;topBar.classList.toggle('menu-open',open);menuBtn.setAttribute('aria-expanded',open?'true':'false');}
if(menuBtn)menuBtn.addEventListener('click',()=>setMenu(!topBar.classList.contains('menu-open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
window.addEventListener('resize',()=>{if(innerWidth>900)setMenu(false);});
document.addEventListener('click',e=>{
  if(topBar&&topBar.classList.contains('menu-open')&&!e.target.closest('.menu-btn')){
    if(!e.target.closest('.top')||e.target.closest('#site-menu a'))setMenu(false);
  }
  const a=e.target.closest('a[href]');
  if(!a||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  let url;try{url=new URL(a.href,location.href);}catch(err){return;}
  if(url.origin!==location.origin)return;
  const key=cleanPath(url.pathname).slice(1).toLowerCase();
  const page=!key?'home':PATH[key];
  if(!page)return;
  e.preventDefault();
  showPage(page,true,true);
});
window.addEventListener('popstate',()=>showPage(pageFromLocation(),false,true));
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{const y=window.scrollY;showPage(PAGES[pageIndex].id,false,false);window.scrollTo({top:y,left:0,behavior:'instant'});}));
showPage(pageFromLocation(),false,true);
}

(()=>{const w=document.querySelector('.wa');if(!w)return;w.classList.remove('hide');})();
