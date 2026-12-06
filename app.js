const KEY='crealink-deals-v1';
const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);
let deals=JSON.parse(localStorage.getItem(KEY)||'[]');
function show(view){$$('.view').forEach(v=>v.classList.toggle('hidden',v.id!==view));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));$('#page-title').textContent=({dashboard:'Overview',deals:'Collaborations',discover:'Discover creators',analytics:'Analytics'})[view]||'Overview';}
function render(){const active=deals.filter(d=>d.status!=='Completed').length,completed=deals.length-active,review=deals.filter(d=>d.status==='Awaiting review').length;
$('#active-count').textContent=active;$('#review-count').textContent=review;$('#completed-count').textContent=completed;$('#total-count').textContent=deals.length;$('#analytics-completed').textContent=completed;$('#analytics-active').textContent=active;
const markup=deals.length?deals.map(d=>`<article class="deal-card"><div><h3>${esc(d.campaign||'Untitled collaboration')}</h3><p>${esc(d.brand)} × ${esc(d.creator)} · ${esc(d.deliverables)}</p></div><span class="status">${esc(d.status)}</span></article>`).join(''):'No collaborations yet. Create one to see it here.';
$('#recent-deals').className='deal-list';$('#all-deals').className='deal-list';$('#recent-deals').innerHTML=markup;$('#all-deals').innerHTML=markup;}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$$('.nav-item').forEach(b=>b.addEventListener('click',()=>show(b.dataset.view)));
$$('[data-view="deals"]').forEach(b=>b.addEventListener('click',()=>show('deals')));
$$('[data-action="new-deal"]').forEach(b=>b.addEventListener('click',()=>$('#deal-dialog').showModal()));
$('#close-dialog').addEventListener('click',()=>$('#deal-dialog').close());
$('#deal-form').addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));deals.unshift({...d,status:'Active',createdAt:new Date().toISOString()});localStorage.setItem(KEY,JSON.stringify(deals));e.currentTarget.reset();$('#deal-dialog').close();render();show('deals');});
$('#theme-toggle').addEventListener('click',()=>document.body.classList.toggle('dark'));
render();
