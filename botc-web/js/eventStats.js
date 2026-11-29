import { fetchGames } from './supabase.js';
import { fetchGameEvents } from './gameEvents.js';

const esc = (value = '') => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const pct = (a, b) => b ? `${(100 * a / b).toFixed(1)}%` : '—';
const displayName = name => String(name || '').replace(/_/g, ' ');

let games = [];
let eventsByGame = new Map();
let statsByPlayer = new Map();

function playerName(player) {
  return typeof player === 'string' ? player.trim() : String(player?.name || '').trim();
}

function orderedEvents(events) {
  const phaseOrder = { night: 0, day: 1, final: 2 };
  return [...events].sort((a, b) => {
    const turn = Number(a.turn_number || 0) - Number(b.turn_number || 0);
    if (turn) return turn;
    const phase = (phaseOrder[a.phase] ?? 3) - (phaseOrder[b.phase] ?? 3);
    if (phase) return phase;
    return new Date(a.created_at || 0) - new Date(b.created_at || 0);
  });
}

function calculate() {
  statsByPlayer = new Map();

  for (const game of games) {
    const gameEvents = eventsByGame.get(game.game_id) || [];
    const gameHasEventLog = gameEvents.length > 0;

    for (const player of (game.players || [])) {
      const name = playerName(player);
      if (!name) continue;

      if (!statsByPlayer.has(name)) {
        statsByPlayer.set(name, {
          name, games: 0, wins: 0, goodGames: 0, evilGames: 0,
          executions: 0, demonDeaths: 0, otherDeaths: 0,
          deaths: 0, resurrections: 0,
          survivalKnownGames: 0, survived: 0
        });
      }

      const s = statsByPlayer.get(name);
      s.games++;
      const team = typeof player === 'object' ? player.team : null;
      if (team && team === game.winning_team) s.wins++;
      if (team === 'Good') s.goodGames++;
      if (team === 'Evil') s.evilGames++;

      const ownEvents = orderedEvents(gameEvents.filter(e =>
        String(e.player_name || '').trim().toLowerCase() === name.toLowerCase()
      ));

      for (const event of ownEvents) {
        if (event.event_type === 'execution') {
          s.executions++;
          s.deaths++;
        } else if (event.event_type === 'death') {
          s.deaths++;
          if (event.cause === 'demon') s.demonDeaths++;
          else s.otherDeaths++;
        } else if (event.event_type === 'resurrection') {
          s.resurrections++;
        }
      }

      // Only games with at least one recorded event are considered to have an event log.
      // This avoids treating every historical game with no event data as a confirmed survival.
      if (gameHasEventLog) {
        s.survivalKnownGames++;
        const lifeEvents = ownEvents.filter(e =>
          e.event_type === 'execution' || e.event_type === 'death' || e.event_type === 'resurrection'
        );
        const last = lifeEvents[lifeEvents.length - 1];
        if (!last || last.event_type === 'resurrection') s.survived++;
      }
    }
  }
}

function ensurePlayerPanel() {
  const container = document.getElementById('player-stats-container');
  if (!container || document.getElementById('player-event-stats')) return;

  const panel = document.createElement('section');
  panel.id = 'player-event-stats';
  panel.className = 'event-stats-panel';
  panel.innerHTML = `
    <h3>Game events</h3>
    <p class="event-stats-note">Counts are based on manually recorded events. Survival is estimated only for games with at least one event recorded.</p>
    <div class="event-stat-grid" id="player-event-grid"></div>
  `;
  const summary = container.querySelector('.player-summary');
  if (summary) summary.insertAdjacentElement('afterend', panel);
  else container.prepend(panel);
}

function updatePlayerPanel() {
  const select = document.getElementById('player-select');
  const grid = document.getElementById('player-event-grid');
  if (!select || !grid) return;

  const s = statsByPlayer.get(select.value);
  if (!s) {
    grid.innerHTML = '';
    return;
  }

  grid.innerHTML = [
    ['Executions survived? No — executions that killed', s.executions],
    ['Deaths by Demon', s.demonDeaths],
    ['Other deaths', s.otherDeaths],
    ['Total recorded deaths', s.deaths],
    ['Resurrections', s.resurrections],
    ['Survived games', `${s.survived}/${s.survivalKnownGames}`],
    ['Survival rate', pct(s.survived, s.survivalKnownGames)]
  ].map(([label, value]) => `
    <div class="event-stat-card">
      <div class="event-stat-value">${esc(value)}</div>
      <div class="event-stat-label">${esc(label)}</div>
    </div>
  `).join('');
}

const rankingDefinitions = [
  { key: 'executions', title: 'Most executions', note: 'Executions that actually killed the player' },
  { key: 'demonDeaths', title: 'Most deaths by the Demon', note: 'Recorded deaths with cause “Demon”' },
  { key: 'otherDeaths', title: 'Most other deaths', note: 'Character abilities or other causes' },
  { key: 'deaths', title: 'Most deaths overall', note: 'Executions + all other recorded deaths' },
  { key: 'resurrections', title: 'Most resurrections', note: 'Recorded returns to life' },
  { key: 'games', title: 'Most games played', note: 'All games in the archive' }
];

function renderRankings() {
  const root = document.getElementById('event-rankings');
  if (!root) return;

  const all = [...statsByPlayer.values()];
  if (!all.length) {
    root.innerHTML = '<p>No player data found.</p>';
    return;
  }

  const sections = rankingDefinitions.map(def => {
    const ranked = [...all].filter(s => s[def.key] > 0)
      .sort((a, b) => b[def.key] - a[def.key] || a.name.localeCompare(b.name))
      .slice(0, 10);
    const rows = ranked.length ? ranked.map((s, i) => `
      <tr><td>${i + 1}</td><td>${esc(displayName(s.name))}</td><td>${s[def.key]}</td></tr>
    `).join('') : '<tr><td colspan="3">No events recorded yet.</td></tr>';

    return `
      <section class="event-ranking-card">
        <h3>${esc(def.title)}</h3>
        <p>${esc(def.note)}</p>
        <div class="table-container">
          <table class="analytics-table">
            <thead><tr><th>#</th><th>Player</th><th>Count</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
    `;
  }).join('');

  const survival = all.filter(s => s.survivalKnownGames >= 3)
    .sort((a, b) => (b.survived / b.survivalKnownGames) - (a.survived / a.survivalKnownGames)
      || b.survivalKnownGames - a.survivalKnownGames)
    .slice(0, 10);

  const survivalRows = survival.length ? survival.map((s, i) => `
    <tr><td>${i + 1}</td><td>${esc(displayName(s.name))}</td>
    <td>${pct(s.survived, s.survivalKnownGames)}</td>
    <td>${s.survived}/${s.survivalKnownGames}</td></tr>
  `).join('') : '<tr><td colspan="4">At least 3 games with recorded events are required.</td></tr>';

  root.innerHTML = sections + `
    <section class="event-ranking-card">
      <h3>Best survival rate</h3>
      <p>Minimum 3 games with recorded event logs; estimated from the last death/resurrection event.</p>
      <div class="table-container">
        <table class="analytics-table">
          <thead><tr><th>#</th><th>Player</th><th>Survival</th><th>Survived / tracked</th></tr></thead>
          <tbody>${survivalRows}</tbody>
        </table>
      </div>
    </section>
  `;
}

function installTab() {
  const tabs = document.querySelector('.analytics-tabs');
  const content = document.getElementById('content');
  if (!tabs || !content || document.getElementById('event-rankings-tab')) return;

  const button = document.createElement('button');
  button.className = 'tab-btn';
  button.dataset.tab = 'event-rankings';
  button.textContent = 'Event Rankings';
  tabs.appendChild(button);

  const panel = document.createElement('div');
  panel.id = 'event-rankings-tab';
  panel.className = 'tab-content';
  panel.innerHTML = `
    <div class="event-rankings-intro">
      <h2>Player event rankings</h2>
      <p>Rankings are calculated from the events recorded in Game Archive. Players with no recorded event are not included in event-count rankings.</p>
    </div>
    <div id="event-rankings" class="event-rankings-grid"><p>Loading rankings...</p></div>
  `;
  content.appendChild(panel);

  button.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === button));
    document.querySelectorAll('.tab-content').forEach(p => p.classList.toggle('active', p === panel));
  });
}

async function initEventStats() {
  try {
    games = await fetchGames();
    const results = await Promise.all(games.map(async game => {
      try {
        return [game.game_id, await fetchGameEvents(game.game_id)];
      } catch (error) {
        console.warn(`Could not load events for game #${game.game_id}:`, error);
        return [game.game_id, []];
      }
    }));
    eventsByGame = new Map(results);
    calculate();
    installTab();
    ensurePlayerPanel();
    renderRankings();

    const playerSelect = document.getElementById('player-select');
    if (playerSelect) {
      playerSelect.addEventListener('change', updatePlayerPanel);
      // Wait for the existing analytics app to populate the player dropdown.
      const observer = new MutationObserver(() => updatePlayerPanel());
      observer.observe(playerSelect, { childList: true });
      updatePlayerPanel();
    }
  } catch (error) {
    console.error('Could not initialize event statistics:', error);
    const root = document.getElementById('event-rankings');
    if (root) root.innerHTML = `<p class="archive-error">Could not load event statistics: ${esc(error.message)}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', initEventStats);
