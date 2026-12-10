import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupAnswers, groupShared, STATUSES } from '../js/answers.js';

const PEOPLE = [{ id: 'a', name: 'Anders' }, { id: 'j', name: 'Joan' }, { id: 'n', name: 'Nicolai' }];

test('groupAnswers keeps the order Kommer, Bliver forsinket, Kommer ikke', () => {
  const { groups } = groupAnswers([], PEOPLE);
  assert.deepEqual(groups.map((g) => g.label), STATUSES.map((s) => s.label));
});

test('groupAnswers puts each person under their answer, with their note', () => {
  const { groups, missing } = groupAnswers([
    { userId: 'j', status: 'late', note: '20 min' },
    { userId: 'a', status: 'joining', note: '' },
  ], PEOPLE);
  assert.deepEqual(groups[0].people, [{ name: 'Anders', note: '' }]);
  assert.deepEqual(groups[1].people, [{ name: 'Joan', note: '20 min' }]);
  assert.deepEqual(groups[2].people, []);
  assert.deepEqual(missing.map((p) => p.name), ['Nicolai']);
});

test('groupAnswers lists everyone as missing before anyone answers', () => {
  assert.deepEqual(groupAnswers([], PEOPLE).missing.map((p) => p.name), ['Anders', 'Joan', 'Nicolai']);
});

test('groupAnswers names an unknown account instead of failing', () => {
  const { groups } = groupAnswers([{ userId: 'x', status: 'not_joining', note: '' }], PEOPLE);
  assert.equal(groups[2].people[0].name, 'Ukendt');
});

test('groupShared shows everyone on Rimbak, unanswered ones as missing', () => {
  const rows = [
    { name: 'Alberte', status: 'joining', note: '', mine: false },
    { name: 'Joan', status: 'late', note: '10 min', mine: true },
    { name: 'Louise', status: null, note: '', mine: false },
    { name: 'Tom', status: 'not_joining', note: '', mine: false },
  ];
  const { groups, missing } = groupShared(rows);
  assert.deepEqual(groups.map((g) => g.people.map((p) => p.name)), [['Alberte'], ['Joan'], ['Tom']]);
  assert.equal(groups[1].people[0].note, '10 min');
  assert.deepEqual(missing.map((p) => p.name), ['Louise']);
});
