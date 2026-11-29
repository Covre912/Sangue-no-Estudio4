
import SITE_CONFIG from './site-config.js';
import { validateAccessCodeWithLevel } from './supabase.js';

let client;

async function db() {
  if (client) return client;

  if (!SITE_CONFIG.supabaseUrl || SITE_CONFIG.supabaseUrl === 'YOUR_SUPABASE_URL') {
    throw new Error('Supabase is not configured.');
  }

  const { createClient } = await import(
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'
  );

  client = createClient(
    SITE_CONFIG.supabaseUrl,
    SITE_CONFIG.supabaseAnonKey
  );

  return client;
}

export async function fetchGameEvents(gameId) {
  const supabase = await db();

  const { data, error } = await supabase
    .from('game_events')
    .select('*')
    .eq('game_id', gameId)
    .order('created_at', { ascending: true });

  if (error) throw error;

  return data || [];
}

export async function addGameEvent(gameId, event, code) {
  // Validação no frontend para fornecer feedback imediato.
  const level = await validateAccessCodeWithLevel(code);

  if (level !== 'edit') {
    throw new Error('Edit access required.');
  }

  const supabase = await db();

  // A inserção é executada pela função SQL protegida.
  const { data, error } = await supabase.rpc('add_game_event', {
    p_game_id: gameId,
    p_player_name: event.player_name,
    p_event_type: event.event_type,
    p_phase: event.phase,
    p_turn_number: event.turn_number ?? null,
    p_cause: event.cause ?? null,
    p_notes: event.notes || null,
    p_code: code
  });

  if (error) throw error;

  return data;
}

export async function removeGameEvent(eventId, code) {
  // Validação no frontend para fornecer feedback imediato.
  const level = await validateAccessCodeWithLevel(code);

  if (level !== 'edit') {
    throw new Error('Edit access required.');
  }

  const supabase = await db();

  // A exclusão também é executada pela função SQL protegida.
  const { data, error } = await supabase.rpc('delete_game_event', {
    p_event_id: eventId,
    p_code: code
  });

  if (error) throw error;

  return data;
}
