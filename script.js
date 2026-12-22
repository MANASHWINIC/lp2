var n=document.getElementById('note'),b=document.getElementById('login');
if(b)b.onclick=function(){n.hidden=false;setTimeout(function(){n.hidden=true},3500)};
var q=document.querySelector('input[aria-label="Search products"]'),t=[].slice.call(document.querySelectorAll('#products a'));
if(q)q.oninput=function(){var v=q.value.trim().toLowerCase();t.forEach(function(a){a.style.display=a.textContent.toLowerCase().indexOf(v)>-1?'':'none'})};
if(q)q.onkeydown=function(e){if(e.key==='Enter')document.getElementById('products').scrollIntoView()};

function setLang(l){var d=document.documentElement;d.lang=l;d.dataset.lang=l;var k=l==='kn';
[].forEach.call(document.querySelectorAll('#lang button'),function(x){x.setAttribute('aria-pressed',x.dataset.set===l)});
var i=document.querySelector('input');if(i){i.placeholder=k?'ಉತ್ಪನ್ನ ಹುಡುಕಿ':'Search products';i.setAttribute('aria-label','Search products')}
try{localStorage.setItem('lang',l)}catch(e){}}
[].forEach.call(document.querySelectorAll('#lang button'),function(x){x.onclick=function(){setLang(x.dataset.set)}});
var saved;try{saved=localStorage.getItem('lang')}catch(e){}setLang(saved==='en'?'en':'kn');

var mn=document.getElementById('mn'),bg=document.getElementById('bg');
function menu(o){mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)}
bg.onclick=function(){menu(!mn.classList.contains('open'))};mn.onclick=function(e){if(e.target.closest('a'))menu(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
function onScroll(){var h=document.documentElement;document.getElementById('pb').style.transform='scaleX('+(scrollY/(h.scrollHeight-innerHeight||1))+')';
var cur='top';['products','programme','contact'].forEach(function(id){var r=document.getElementById(id).getBoundingClientRect();if(r.top<innerHeight*.4||(id==='contact'&&scrollY+innerHeight>=h.scrollHeight-4))cur=id});
[].forEach.call(mn.querySelectorAll('a[href^="#"]'),function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
