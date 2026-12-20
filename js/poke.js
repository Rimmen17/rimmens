// "Prik": the person who made an event reminds someone who has not answered yet.
// The database decides who can be poked (supabase/pokes.sql in the Krarim repository).
import { el } from './dom.js';

// What goes next to a name under "Mangler svar". No row: not your event, so nothing to show.
export function pokeControl(row, onPoke) {
  if (!row) return null;
  if (row.state === 'poked') return el('span', { class: 'poke-state', text: 'prikket' });
  if (row.state === 'no_device') return el('span', { class: 'poke-state', text: 'har ikke notifikationer' });
  return el('button', {
    type: 'button',
    class: 'poke',
    'aria-label': `Prik til ${row.name}`,
    text: 'Prik',
    onclick: (e) => {
      e.currentTarget.disabled = true;
      onPoke(row);
    },
  });
}

// The event a tapped notification points at ("#event-<id>"), or null.
export function linkedEvent(hash) {
  return /^#event-([\w-]+)$/.exec(hash)?.[1] ?? null;
}

// Calls back with the event id when a notification is tapped, also while the site is open (sw.js).
export function onLinkedEvent(open) {
  const check = () => {
    const id = linkedEvent(window.location.hash);
    if (!id) return;
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    open(id);
  };
  window.addEventListener('hashchange', check);
  navigator.serviceWorker?.addEventListener('message', (e) => {
    if (linkedEvent(e.data?.open ?? '')) window.location.hash = e.data.open;
  });
  return check;
}
