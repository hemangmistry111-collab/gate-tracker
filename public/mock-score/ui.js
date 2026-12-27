'use strict';
const byId = id => document.getElementById(id);
const rows = [];
for (const type of ['MCQ', 'MSQ', 'NAT']) {
  for (const marks of [1, 2]) {
    const tr = byId('counts').insertRow();
    const name = document.createElement('th');
    name.scope = 'row';
    name.textContent = type;
    tr.append(name);
    tr.insertCell().textContent = marks;
    const fields = ['right', 'wrong'].map(kind => {
      const input = document.createElement('input');
      input.type = 'number';
      input.inputMode = 'numeric';
      input.min = '0';
      input.max = String(100 / marks);
      input.placeholder = '0';
      input.setAttribute('aria-label', marks + '-mark ' + type + ' ' + kind);
      tr.insertCell().append(input);
      return input;
    });
    rows.push({type, marks, fields});
  }
}

function showScore() {
  const fields = ['score','earned','penalty','unused','attempted','accuracy'];
  const target = byId('target').valueAsNumber;
  try {
    const results = rows.map(({type, marks, fields}) => {
      const [right, wrong] = fields.map(input =>
        input.validity.badInput ? NaN : Number(input.value));
      return {type, marks, right, wrong};
    });
    const s = scoreMock(results, target);
    const values = [(s.netThirds / 3).toFixed(2), s.earned,
      (s.penaltyThirds / 3).toFixed(2), s.unattemptedMarks, s.attempted,
      s.attempted ? (100 * s.correct / s.attempted).toFixed(1) + '%' : '—'];
    fields.forEach((id, i) => { byId(id).textContent = values[i]; });
    byId('meter').value = Math.max(0, s.netThirds / 3);
    byId('gap').textContent = s.gapThirds === 0 ? 'Target reached' :
      (s.gapThirds / 3).toFixed(2) + ' marks to reach ' + target;
    byId('gap').className = '';
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    fields.forEach(id => { byId(id).textContent = '—'; });
    byId('meter').value = 0;
    byId('gap').textContent = error.message;
    byId('gap').className = 'error';
  }
}
function fillCounts(values) {
  rows.forEach(({fields}, i) => fields.forEach((field, j) => {
    field.value = values[i]?.[j] ?? '';
  }));
  byId('target').value = '50';
  showScore();
}
document.addEventListener('input', showScore);
byId('example').onclick = () => fillCounts([[10, 3], [9, 2], [3, 1], [4, 1], [4, 2], [5, 3]]);
byId('reset').onclick = () => fillCounts([]);
showScore();
