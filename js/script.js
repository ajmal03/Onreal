addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.bar').style.transform=`scaleX(${max?scrollY/max:0})`},{passive:true});
const nav=document.querySelector('nav'),menu=document.querySelector('.menu');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close':'Menu'}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.getElementById('year').textContent=new Date().getFullYear();
const tabs=document.querySelectorAll('.tabs button'),sets=document.querySelectorAll('fieldset'),form=document.querySelector('form'),note=document.getElementById('status');
let current=0;
function pick(i){current=i;sets.forEach((s,n)=>s.disabled=n!==i);tabs.forEach((t,n)=>{t.classList.toggle('solid',n===i);t.setAttribute('aria-pressed',n===i)});document.getElementById('type').value=i?'Investor':'Landlord'}
tabs.forEach((t,i)=>t.onclick=()=>pick(i));
document.querySelectorAll('[data-tab]').forEach(a=>a.addEventListener('click',()=>pick(+a.dataset.tab)));
form.onsubmit=async e=>{
e.preventDefault();note.textContent='Sending your enquiry…';
const button=form.querySelector('button');button.disabled=true;
try{
const r=await fetch('https://formsubmit.co/ajax/info@onreal.co.uk',{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});
const d=await r.json();
if(!r.ok||String(d.success)!=='true')throw 0;
form.reset();pick(current);note.textContent='Enquiry sent. Thank you, we will be in touch.';
}catch{note.textContent='Your enquiry was not sent. Please email info@onreal.co.uk or call +44 7423 167877.'}
button.disabled=false;
};
if('IntersectionObserver'in window){
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('hide');io.unobserve(x.target)}}),{threshold:.05});
document.querySelectorAll('.reveal').forEach(s=>{s.classList.add('hide');io.observe(s)});
}
