/* GATE raw marks. Use integer thirds until the final display step. */
'use strict';

function scoreMock(rows, target = 50) {
  if (!Number.isInteger(target) || target < 0 || target > 100) {
    throw new RangeError('Set a whole-number target from 0 to 100.');
  }
  let earned = 0, penaltyThirds = 0, attempted = 0, correct = 0;
  let attemptedMarks = 0;
  for (const { type, marks, right, wrong } of rows) {
    if (!['MCQ', 'MSQ', 'NAT'].includes(type) || ![1, 2].includes(marks)) {
      throw new TypeError('Unknown question type or mark value.');
    }
    if (![right, wrong].every(n => Number.isSafeInteger(n) && n >= 0)) {
      throw new RangeError('Use whole numbers of zero or more for each count.');
    }
    attempted += right + wrong;
    attemptedMarks += marks * (right + wrong);
    if (attemptedMarks > 100) throw new RangeError('Attempted marks exceed 100. Check the counts.');
    earned += right * marks;
    correct += right;
    if (type === 'MCQ') penaltyThirds += wrong * marks;
  }
  const netThirds = earned * 3 - penaltyThirds;
  return {
    earned, penaltyThirds, netThirds, attempted, correct,
    unattemptedMarks: 100 - attemptedMarks,
    gapThirds: Math.max(0, 3 * target - netThirds)
  };
}

if (typeof module !== 'undefined') module.exports = { scoreMock };
