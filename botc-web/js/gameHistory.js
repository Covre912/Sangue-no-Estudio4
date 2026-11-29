import { fetchGames, updateGameSummary, validateAccessCodeWithLevel, storeCode, storePermissionLevel, getStoredPermissionLevel } from './supabase.js';
import { fetchGameEvents, addGameEvent, removeGameEvent } from './gameEvents.js';

const list = document.getElementById('archive-list');
const search = document.getElementById('archive-search');
const status = document.getElementById('archive-status');
const accessBtn = document.getElementById('edit-access');
let games = [];
let editCode = null;
const eventCache = new Map();
const labels = { execution: 'Successful execution', death: 'Death', resurrection: 'Resurrection' };
const causes = { demon: 'Demon', ability: 'Character ability', other: 'Other', execution: 'Execution' };
function esc(value='') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function dateLabel(value) { return value ? new Date(value).toLocaleDateString() : 'Date unknown'; }
function playerNames(game) { return (game.players || []).map(p => typeof p === 'string' ? p : p.name).filter(Boolean); }
function eventLabel(e) {
  const when = e.phase === 'final' ? 'End of game' : `${e.phase === 'day' ? 'Day' : 'Night'} ${e.turn_number || '?'}`;
  const cause = e.cause ? ` · ${causes[e.cause] || e.cause}` : '';
  return `${when} — ${labels[e.event_type] || e.event_type}: ${e.player_name}${cause}${e.notes ? ` (${e.notes})` : ''}`;
}
async function loadEvents(gameId) {
  const events = await fetchGameEvents(gameId);
  eventCache.set(gameId, events);
  return events;
}
function render() {
  const q = search.value.trim().toLowerCase();
  const filtered = games.filter(g => !q || [g.game_id,g.game_mode,g.story_teller].some(v => String(v||'').toLowerCase().includes(q)));
  if (!filtered.length) { list.innerHTML = '<p class="archive-empty">No games found.</p>'; return; }
  list.innerHTML = filtered.slice().sort((a,b) => b.game_id-a.game_id).map(g => {
    const players = (g.players||[]).map(p => `${esc(((typeof p === 'string' ? p : p.name)||'').replace(/_/g,' '))} — ${esc(typeof p === 'string' ? '' : p.role||'')}`).join(' · ');
    const has = Boolean(g.summary && g.summary.trim());
    const events = eventCache.get(g.game_id) || [];
    const eventList = events.length ? `<ul class="event-list">${events.map(e => `<li>${esc(eventLabel(e))}${editCode ? ` <button class="secondary" data-remove-event="${e.id}">Delete</button>` : ''}</li>`).join('')}</ul>` : '<p class="archive-empty">No events recorded yet.</p>';
    return `<article class="archive-card"><div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap"><h3>Game #${g.game_id}</h3><strong class="game-result-winner ${(g.winning_team||'').toLowerCase()}">${esc(g.winning_team||'')} Won</strong></div><div class="archive-meta"><span>${esc(dateLabel(g.date))}</span><span>${esc(g.game_mode||'Unknown script')}</span><span>Storyteller: ${esc((g.story_teller||'Unknown').replace(/_/g,' ').replace(/\+/g,', '))}</span></div><div class="players"><strong>Players:</strong> ${players||'Not recorded'}</div><div class="archive-summary" id="summary-${g.game_id}">${has?esc(g.summary):'<em>No summary has been added to this game yet.</em>'}</div><div class="archive-actions">${editCode?`<button class="primary-btn" data-edit="${g.game_id}">${has?'Edit summary':'Add summary'}</button>${has?`<button class="secondary" data-clear="${g.game_id}">Delete summary</button>`:''}<button class="primary-btn" data-add-event="${g.game_id}">Add event</button>`:''}</div><details class="game-events"><summary>Game events (${events.length})</summary>${eventList}</details></article>`;
  }).join('');
  list.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => editSummary(Number(b.dataset.edit))));
  list.querySelectorAll('[data-clear]').forEach(b => b.addEventListener('click', () => clearSummary(Number(b.dataset.clear))));
  list.querySelectorAll('[data-add-event]').forEach(b => b.addEventListener('click', () => createEvent(Number(b.dataset.addEvent))));
  list.querySelectorAll('[data-remove-event]').forEach(b => b.addEventListener('click', () => deleteEvent(Number(b.dataset.removeEvent))));
}
function message(text,kind='') { status.className = kind ? `archive-${kind}` : ''; status.textContent = text; }
async function requestEditCode() {
  const code = prompt('Enter the edit code to manage summaries and game events:'); if (!code) return;
  accessBtn.disabled = true;
  try { const level = await validateAccessCodeWithLevel(code); if (level !== 'edit') throw new Error('This code does not have edit permission.'); editCode = code; storeCode(code); storePermissionLevel('edit'); message('Edit access enabled on this browser.','success'); render(); }
  catch(e) { message(e.message || 'Could not validate the code.','error'); }
  finally { accessBtn.disabled = false; }
}
async function editSummary(id) {
  const game = games.find(g => g.game_id === id); if (!game || !editCode) return;
  const value = prompt(`Summary for game #${id}:\n\nYou can write multiple paragraphs.`, game.summary || ''); if (value === null) return;
  try { await updateGameSummary(id,value,editCode); game.summary = value.trim(); message(`Summary for game #${id} saved.`,'success'); render(); }
  catch(e) { message(e.message || 'Could not save the summary.','error'); }
}
async function clearSummary(id) {
  if (!confirm(`Delete the summary for game #${id}?`)) return;
  try { await updateGameSummary(id,'',editCode); const game = games.find(g => g.game_id === id); if (game) game.summary = ''; message(`Summary for game #${id} deleted.`,'success'); render(); }
  catch(e) { message(e.message || 'Could not delete the summary.','error'); }
}
async function createEvent(id) {
  const game = games.find(g => g.game_id === id); if (!game) return;
  const names = playerNames(game);
  if (!names.length) { message('This game has no player list to choose from.','error'); return; }
  const player = prompt(`Player name (copy exactly from this list):\n${names.join(', ')}`); if (!player) return;
  if (!names.some(n => n.toLowerCase() === player.trim().toLowerCase())) { message('Player not found in this game. Check the spelling and try again.','error'); return; }
  const type = prompt('Event type:\n1 = Successful execution\n2 = Other death\n3 = Resurrection','1');
  const event_type = ({'1':'execution','2':'death','3':'resurrection'})[type];
  if (!event_type) { message('Invalid event type.','error'); return; }
  const phaseInput = prompt('When did it happen?\n1 = Day\n2 = Night\n3 = End of game', event_type === 'resurrection' ? '1' : '2');
  const phase = ({'1':'day','2':'night','3':'final'})[phaseInput];
  if (!phase) { message('Invalid phase.','error'); return; }
  let turn_number = null;
  if (phase !== 'final') { const n = Number(prompt(`Which ${phase === 'day' ? 'day' : 'night'}?`, '1')); if (!Number.isInteger(n) || n < 1) { message('Enter a valid positive day/night number.','error'); return; } turn_number = n; }
  let cause = null;
  if (event_type === 'execution') cause = 'execution';
  if (event_type === 'death') { const c = prompt('Cause of death:\n1 = Demon\n2 = Character ability\n3 = Other','1'); cause = ({'1':'demon','2':'ability','3':'other'})[c]; if (!cause) { message('Invalid cause.','error'); return; } }
  const notes = prompt('Optional note (or leave blank):','') || '';
  try { await addGameEvent(id,{player_name:names.find(n=>n.toLowerCase()===player.trim().toLowerCase()),event_type,phase,turn_number,cause,notes},editCode); await loadEvents(id); message(`Event added to game #${id}.`,'success'); render(); }
  catch(e) { message(e.message || 'Could not save event.','error'); }
}
async function deleteEvent(eventId) {
  if (!confirm('Delete this event?')) return;
  try { await removeGameEvent(eventId,editCode); for (const game of games) { if (eventCache.has(game.game_id)) eventCache.set(game.game_id,eventCache.get(game.game_id).filter(e=>e.id!==eventId)); } message('Event deleted.','success'); render(); }
  catch(e) { message(e.message || 'Could not delete event.','error'); }
}
search.addEventListener('input',render);
accessBtn.addEventListener('click',requestEditCode);
(async () => {
  try {
    games = await fetchGames();
    if (getStoredPermissionLevel() === 'edit') { const saved = localStorage.getItem('botc_access_code'); if (saved && await validateAccessCodeWithLevel(saved) === 'edit') editCode = saved; }
    await Promise.all(games.map(async g => { try { await loadEvents(g.game_id); } catch (e) { console.warn(`Could not load events for game #${g.game_id}:`,e); eventCache.set(g.game_id,[]); } }));
    render();
  } catch(e) { list.innerHTML = `<p class="archive-error">Could not load games: ${esc(e.message)}</p>`; }
})();
