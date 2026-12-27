const test = require('node:test');
const assert = require('node:assert/strict');
const { scoreMock } = require('../public/mock-score/scoring.js');
const row = (type, marks, right, wrong) => ({ type, marks, right, wrong });

test('no attempts leave all marks available', () => {
  assert.deepEqual(scoreMock([]), { earned: 0, penaltyThirds: 0, netThirds: 0,
    attempted: 0, correct: 0, unattemptedMarks: 100, gapThirds: 150 });
});
test('MCQ penalties combine exactly', () => {
  const s = scoreMock([row('MCQ',1,3,1), row('MCQ',2,2,1)]);
  assert.equal(s.netThirds, 18);
  assert.equal(s.penaltyThirds, 3);
});
test('wrong MSQs and NATs earn zero without penalty', () => {
  for (const type of ['MSQ', 'NAT']) for (const marks of [1,2]) {
    const s = scoreMock([row(type,marks,1,4)]);
    assert.equal(s.netThirds, marks * 3);
    assert.equal(s.attempted,5);
  }
});
test('negative marks are preserved', () => {
  assert.equal(scoreMock([row('MCQ',2,0,1)]).netThirds, -2);
});
test('target gap uses the unrounded score', () => {
  assert.equal(scoreMock([row('MCQ',2,25,1)]).gapThirds, 2);
  assert.equal(scoreMock([row('MCQ',2,25,0)]).gapThirds, 0);
});
test('full score and custom target', () => {
  const s = scoreMock([row('MSQ',1,30,0), row('NAT',2,35,0)],70);
  assert.equal(s.netThirds,300);
  assert.equal(s.unattemptedMarks,0);
  assert.equal(s.gapThirds,0);
});
test('invalid counts and excessive marks are rejected', () => {
  for (const n of [-1, 0.5, Infinity, NaN, '3']) {
    assert.throws(() => scoreMock([row('MCQ',1,n,0)]), RangeError);
  }
  assert.throws(() => scoreMock([row('NAT',2,30,0),row('MCQ',1,1,40)]), /exceed/);
});
test('unknown question formats and invalid targets are rejected', () => {
  assert.throws(() => scoreMock([row('NAT',3,1,0)]), TypeError);
  assert.throws(() => scoreMock([row('OTHER',1,1,0)]), TypeError);
  for (const n of [-1,101,0.5,NaN]) assert.throws(() => scoreMock([], n), RangeError);
});
