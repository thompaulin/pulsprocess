const $=id=>document.getElementById(id)
const shapes={
down:'M6 9l6 6 6-6',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',arrow:'M3 12h17m-7-7 7 7-7 7',
file:'M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h4',
bag:'M4 7h16l1 14H3L4 7zM8 9V6a4 4 0 0 1 8 0v3',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zM16 16l5 5',
menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5 5 19',plus:'M4 12h16M12 4v16',
sort:'M7 3v18l-4-4M7 21l4-4M17 21V3l-4 4m4-4 4 4',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
sound:'M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4',
light:'M8 16a7 7 0 1 1 8 0v2H8zM10 21h4',
stage:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
play:'M7 4v16l13-8z'}
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))
const cats=['Tout','Sonorisation','Lumières','Scène & accessoires']
const la=(n,a,t=0)=>[n+' SB18 + '+a+' A15'+(t?' + 2 12XT':''),n+' × SB18|2 × A15 Wide'+(a===4?'|2 × A15 Focus':'')+(t?'|2 × 12XT':'')]
const data=[
['SONAR','2 × SONAR 115 Xi|2 × SONAR 115 Sub D'],
['L.U.C.A.S ALPHA','2 × satellites L.U.C.A.S ALPHA 12″|2 × caissons de basses 18″'],
['1 SB18 + 2 12XT','1 × SB18|2 × 12XT'],['2 SB18 + 2 12XT','2 × SB18|2 × 12XT'],
la(2,2),la(2,2,2),la(3,2),la(2,4),la(3,2,2),la(4,4),la(5,4,2),
['Pont lumière','5 × PAR LED 84 W|4 × lyres 150 W|Contrôleur Wolfmix MKII'],
['Orion','Projecteur à effets lumineux dynamiques.'],
['Laser 3 000 mW','Effets volumétriques en présence de fumée.'],
['Geyser','Jet de fumée vertical|Liquide inclus'],
['Bar Auto','Barre d’éclairage autonome réactive à la musique.'],
['Praticable 2 × 1 m','Plateau modulable de 2 m² pour scène, podium ou espace DJ.'],
['Pied de scène','Tarif par pied. Hauteurs disponibles de 20 à 80 cm et modèle réglable de 90 à 140 cm.'],
['Escalier modulable','Pour scènes de 40, 60 ou 80 cm|Main courante latérale']
].map(([name,desc],id)=>({
id,name,desc:desc+(id<2?'|Pieds et câblage inclus':id<11?'|Amplification L-Acoustics|Câblage et accessoires inclus':''),
brand:id<2?'HK Audio':id<11?'L-Acoustics':id<16?'Lumières':'Prolyte Stage DEX',
cat:id<11?1:id<16?2:3,price:[280,380,400,500,650,750,750,800,850,1000,1150,200,85,40,65,40,40,2.5,20][id],
max:({12:4,13:2,16:6,17:90})[id]||1}))
const heights={'20 cm':26,'40 cm':16,'60 cm':24,'80 cm':20,'90–140 cm':4}
const money=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:n%1?2:0})
let category=0,slide=0,cart={},draft={}
const modal=$('modal'),content=$('content')
function openBox(kind,html){
 modal.className=kind;content.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;modal.querySelector('.close').focus({preventScroll:true})
}
modal.querySelector('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{if(!modal.open)content.innerHTML=''}
function showSlide(n){
 slide=(n+3)%3
 Array.from($('slides').children).forEach((el,i)=>el.style.opacity=+(i===slide))
 $('dots').innerHTML=[0,1,2].map(i=>`<button class="${slide===i?'on':''}" aria-label="Photo ${i+1}" onclick="showSlide(${i})"></button>`).join('')
}
showSlide(0);$('prev').onclick=()=>showSlide(slide-1);$('next').onclick=()=>showSlide(slide+1)
function buttons(){return cats.map((c,i)=>`<button aria-pressed="${category===i}" onclick="filterBy(${i})">${icon(['grid','sound','light','stage'][i])}${c}</button>`).join('')}
function menus(which){
 $('categories').hidden=which!=='cats';$('nav').classList.toggle('open',which==='nav')
 $('menu').setAttribute('aria-expanded',which==='nav');$('catBtn').setAttribute('aria-expanded',which==='cats')
}
$('menu').onclick=()=>menus($('nav').classList.contains('open')?'':'nav')
$('catBtn').onclick=()=>menus($('categories').hidden?'cats':'')
document.addEventListener('click',e=>{if(!e.target.closest('#menu,#catBtn'))menus('')})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menus('')})
function filterBy(n){
 category=n;$('query').value='';menus('');render();$('catalogue').scrollIntoView()
}
$('find').onclick=()=>{filterBy(0);$('query').focus({preventScroll:true})}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.\s–-]/g,'')
function render(){
 $('categories').innerHTML=$('tabs').innerHTML=buttons()
 const q=norm($('query').value),sort=$('sort').value
 $('sortText').textContent=sort?$('sort').selectedOptions[0].text:'Trier par'
 let list=(category||q?data:[0,4,11,16,...data.map(p=>p.id).filter(i=>![0,4,11,16].includes(i))].map(i=>data[i])).filter(p=>(!category||p.cat===category)&&norm([p.brand,p.name,cats[p.cat],p.desc,p.cat===1?'pack son enceinte':''].join(' ')).includes(q))
 if(sort)list.sort((a,b)=>(a.price-b.price)*(sort==='up'?1:-1))
 $('grid').innerHTML=list.map(p=>`<article><button class="product" onclick="detail(${p.id})"><div class="pic"><img src="p${p.id}.webp" alt=""><span>${icon('expand')}</span></div><small>${p.brand}</small><strong>${p.name}</strong></button><div class="price">${money(p.price)}<button aria-label="Ajouter ${p.name} au devis" onclick="${p.id===17?'detail(17)':'add('+p.id+')'}">${icon('plus')}</button></div></article>`).join('')||'<div class="empty">Aucun produit trouvé. <button onclick="filterBy(0)">Voir tout le catalogue</button></div>'
}
$('query').oninput=$('sort').onchange=render;render()
function detail(i){
 let p=data[i]
 openBox('detail',`<div class="split"><div class="pic"><img src="p${i}.webp" alt="${p.name}"></div><div class="pad"><small>${p.brand}</small><h2>${p.name}</h2><h3>${money(p.price)}</h3><ul>${p.desc.split('|').map(s=>'<li>'+s+'</li>').join('')}</ul>
 ${i===17?'<label>Hauteur<select id="height">'+Object.keys(heights).map(h=>'<option>'+h+'</option>').join('')+'</select></label>':''}
 <p>${i<11?'Livraison, installation et reprise incluses dans un rayon de 10 km autour de Dijon. Au-delà, sur devis.':p.max>1&&i!==17?p.max+' unités au catalogue.':''}</p>
 <button class="btn" onclick="add(${i})">${icon('bag')} Ajouter au devis</button></div></div>`)
}
function product(key){
 let [id,h]=key.split('_'),p=data[id]
 return h?{...p,name:p.name+' · '+h,max:heights[h]}:p
}
try{for(let [k,v] of Object.entries(JSON.parse(localStorage.pulseCart||'{}')))if(/^(?:[0-9]|1[0-6]|18|17_(?:20 cm|40 cm|60 cm|80 cm|90–140 cm))$/.test(k)&&Number.isInteger(v)&&v>0&&v<=product(k).max)cart[k]=v}catch{}
function update(){
 $('count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)
 try{localStorage.pulseCart=JSON.stringify(cart)}catch{}
}
update()
function add(i){
 let key=i===17?'17_'+$('height').value:String(i)
 if(!cart[key])cart[key]=1
 else if(cart[key]<product(key).max)cart[key]++
 update();basket()
}
function adjust(k,n){
 cart[k]+=n;if(cart[k]<=0)delete cart[k];update();basket()
}
const total=()=>Object.keys(cart).reduce((s,k)=>s+product(k).price*cart[k],0)
function basket(){
 let keys=Object.keys(cart)
 openBox('drawer',`<div class="pad"><h2>Mon devis</h2>${keys.length?keys.map(k=>{
 let p=product(k)
 return `<div class="line"><img src="p${p.id}.webp" alt=""><div><small>${p.brand}</small><strong>${p.name}</strong>
 ${p.max>1?`<div class="qty"><button aria-label="Diminuer" onclick="adjust('${k}',-1)">−</button>${cart[k]}<button aria-label="Augmenter" ${cart[k]>=p.max?'disabled':''} onclick="adjust('${k}',1)">+</button></div>`:''}</div><div>${money(p.price*cart[k])}<button onclick="adjust('${k}',-${cart[k]})">Retirer</button></div></div>`
 }).join('')+`<h3 class="row">Total indicatif <span>${money(total())}</span></h3><p>Tarif et disponibilité à confirmer selon le lieu, les horaires et le matériel choisi. Une remise peut s’appliquer aux lots.</p>`:'<p>Votre sélection est vide.</p>'}
 <button class="btn" onclick="quote()">${keys.length?'Demander un devis':'Demande sur mesure'} ${icon('arrow')}</button><button class="more" onclick="modal.close();$('catalogue').scrollIntoView()">${keys.length?'Continuer ma sélection':'Voir le catalogue'}</button></div>`)
}
$('bag').onclick=basket
function quote(){
 openBox('drawer',`<div class="pad"><h2>Votre événement</h2><p>${total()?'Sélection · '+money(total())+' à confirmer':'Demande sur mesure'}</p><form id="form"><label>Nom<input name="nom" required autocomplete="name" maxlength="70"></label><label>Date<input type="date" name="date"></label><label>Lieu<input name="lieu" maxlength="120"></label><label>Nombre de personnes<input type="number" min="1" name="nb"></label><label>Votre demande<textarea name="info" rows="4" maxlength="600" placeholder="Horaires, lieu en extérieur, matériel souhaité…"></textarea></label>
 <button class="btn">Préparer l’e-mail ${icon('arrow')}</button></form><p>Votre messagerie s’ouvrira pour l’envoi à <a href="mailto:contact@pulseprocess.fr">contact@pulseprocess.fr</a>.</p><button class="more" onclick="basket()">Revoir ma sélection</button></div>`)
 let form=$('form')
 for(let [k,v] of Object.entries(draft))form.elements[k].value=v
 form.oninput=()=>draft=Object.fromEntries(new FormData(form))
 form.onsubmit=e=>{
 e.preventDefault();form.oninput()
 let d=draft,body=['Bonjour,','Je souhaite obtenir un devis pour mon événement.',d.date?'Date : '+d.date.split('-').reverse().join('/'):'',d.lieu?'Lieu : '+d.lieu:'',d.nb?'Participants : '+d.nb:'',...Object.keys(cart).map(k=>cart[k]+' × '+product(k).brand+' '+product(k).name),total()?'Total indicatif : '+money(total()):'',d.info,'Merci,',d.nom].filter(Boolean).join('\n')
 let url='mailto:contact@pulseprocess.fr?subject=Demande%20de%20devis%20PULSE&body='+encodeURIComponent(body)
 openBox('drawer','<div class="pad"><h2>Votre demande</h2><p>Si votre messagerie ne s’ouvre pas, copiez ce texte et envoyez-le à contact@pulseprocess.fr.</p><textarea id="msg" readonly rows="13"></textarea><a class="btn" id="mail">Ouvrir ma messagerie</a><button class="more" onclick="quote()">Modifier</button></div>')
 $('msg').value=body;$('msg').onclick=()=>$('msg').select();$('mail').href=url;location.href=url
 }
}
$('request').onclick=quote
const media=['real-clos-wide','video-blue','real-cour-front','video-club-gold','real-canopy-setup','real-club-blue','real-cour-angle','video-crowd','real-clos-front','real-red-regie','video-courtyard','real-club-gold','real-cour-regie','real-crowd','real-clos-brand']
$('gallery').innerHTML=media.map((m,i)=>`<button aria-label="Ouvrir ${m.startsWith('video')?'la vidéo':'la photo'} ${i+1}" onclick="view(${i})"><img loading="lazy" src="${m}${m.startsWith('video')?'-poster':''}.webp" alt="">${m.startsWith('video')?icon('play'):''}</button>`).join('')
function view(i){
 let m=media[i]
 openBox('viewer',m.startsWith('video')?`<video controls autoplay playsinline src="${m}.mp4"></video>`:`<img alt="Installation événementielle Pulse" src="${m}.webp">`)
}
for(let id of ['back','forward'])$(id).onclick=()=>{let g=$('gallery');g.scrollBy({left:(id==='back'?-1:1)*(g.firstChild.offsetWidth+16),behavior:'smooth'})}
let route=location.hash.slice(1)
if(['sonorisation','lumieres','extras'].includes(route))filterBy(['','sonorisation','lumieres','extras'].indexOf(route))
if(route==='devis')quote()
