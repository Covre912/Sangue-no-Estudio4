import { fetchGames, updateGameSummary, validateAccessCodeWithLevel, storeCode, storePermissionLevel, getStoredPermissionLevel } from './supabase.js';

const list = document.getElementById('archive-list');
const search = document.getElementById('archive-search');
const status = document.getElementById('archive-status');
const accessBtn = document.getElementById('edit-access');
let games = [];
let editCode = null;

function esc(value='') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function dateLabel(value) { return value ? new Date(value).toLocaleDateString() : 'Date unknown'; }
function render() {
 const q=search.value.trim().toLowerCase();
 const filtered=games.filter(g => !q || [g.game_id,g.game_mode,g.story_teller].some(v=>String(v||'').toLowerCase().includes(q)));
 if(!filtered.length){list.innerHTML='<p class="archive-empty">No games found.</p>';return;}
 list.innerHTML=filtered.slice().sort((a,b)=>b.game_id-a.game_id).map(g=>{
  const players=(g.players||[]).map(p=>`${esc((p.name||'').replace(/_/g,' '))} — ${esc(p.role||'')}`).join(' · ');
  const has=Boolean(g.summary&&g.summary.trim());
  return `<article class="archive-card"><div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap"><h3>Game #${g.game_id}</h3><strong class="game-result-winner ${(g.winning_team||'').toLowerCase()}">${esc(g.winning_team||'')} Won</strong></div><div class="archive-meta"><span>${esc(dateLabel(g.date))}</span><span>${esc(g.game_mode||'Unknown script')}</span><span>Storyteller: ${esc((g.story_teller||'Unknown').replace(/_/g,' ').replace(/\+/g,', '))}</span></div><div class="players"><strong>Players:</strong> ${players||'Not recorded'}</div><div class="archive-summary" id="summary-${g.game_id}">${has?esc(g.summary):'<em>No summary has been added to this game yet.</em>'}</div><div class="archive-actions">${editCode?`<button class="primary-btn" data-edit="${g.game_id}">${has?'Edit summary':'Add summary'}</button>${has?`<button class="secondary" data-clear="${g.game_id}">Delete summary</button>`:''}`:''}</div></article>`;
 }).join('');
 list.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>editSummary(Number(b.dataset.edit))));
 list.querySelectorAll('[data-clear]').forEach(b=>b.addEventListener('click',()=>clearSummary(Number(b.dataset.clear))));
}
function message(text,kind='') { status.className=kind?`archive-${kind}`:''; status.textContent=text; }
async function requestEditCode(){
 const code=prompt('Enter the edit code to add or modify game summaries:'); if(!code)return;
 accessBtn.disabled=true;
 try{const level=await validateAccessCodeWithLevel(code);if(level!=='edit')throw new Error('This code does not have edit permission.');editCode=code;storeCode(code);storePermissionLevel('edit');message('Edit access enabled on this browser.','success');render();}
 catch(e){message(e.message||'Could not validate the code.','error');}
 finally{accessBtn.disabled=false;}
}
async function editSummary(id){
 const game=games.find(g=>g.game_id===id);if(!game||!editCode)return;
 const value=prompt(`Summary for game #${id}:\n\nYou can write multiple paragraphs.`,game.summary||'');if(value===null)return;
 try{await updateGameSummary(id,value,editCode);game.summary=value.trim();message(`Summary for game #${id} saved.`,'success');render();}
 catch(e){message(e.message||'Could not save the summary.','error');}
}
async function clearSummary(id){
 if(!confirm(`Delete the summary for game #${id}?`))return;
 try{await updateGameSummary(id,'',editCode);const game=games.find(g=>g.game_id===id);if(game)game.summary='';message(`Summary for game #${id} deleted.`,'success');render();}
 catch(e){message(e.message||'Could not delete the summary.','error');}
}
search.addEventListener('input',render);accessBtn.addEventListener('click',requestEditCode);
(async()=>{try{games=await fetchGames();if(getStoredPermissionLevel()==='edit'){const saved=localStorage.getItem('botc_access_code');if(saved){const level=await validateAccessCodeWithLevel(saved);if(level==='edit')editCode=saved;}}render();}catch(e){list.innerHTML=`<p class="archive-error">Could not load games: ${esc(e.message)}</p>`;}})();
