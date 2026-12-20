import test from 'node:test';
import assert from 'node:assert/strict';
import { linkedEvent, pokeControl } from '../js/poke.js';

test('a notification link names its event', () => {
  assert.equal(linkedEvent('#event-0b6c-1f'), '0b6c-1f');
  assert.equal(linkedEvent(''), null);
  assert.equal(linkedEvent('#event-'), null);
  assert.equal(linkedEvent('#event-a"><b'), null);
});

test('nothing is shown on an event you did not make', () => {
  assert.equal(pokeControl(undefined, () => {}), null);
});
