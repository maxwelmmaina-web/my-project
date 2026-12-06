'use strict';
const byId = id => document.getElementById(id);
const items = byId('items');
const form = byId('quote');
const money = amount => 'KES ' + amount.toLocaleString('en-KE');
function appendRow(name = '', quantity = 1, rate = '', frequency = 'once') {
  const row = byId('row').content.firstElementChild.cloneNode(true);
  for (const [field, value] of Object.entries({ description: name, quantity, rate, frequency })) {
    row.querySelector('.' + field).value = value;
  }
  row.querySelector('.remove').onclick = () => {
    row.remove();
    render();
    byId('add').focus();
  };
  items.append(row);
  return row;
}
function render() {
  const rows = Array.from(items.children);
  const lines = rows.map((row, index) => {
    row.querySelector('legend').textContent = 'Service ' + (index + 1);
    return { quantity: row.querySelector('.quantity').valueAsNumber,
      rate: row.querySelector('.rate').valueAsNumber, frequency: row.querySelector('.frequency').value };
  });
  const target = byId('totals');
  target.replaceChildren();
  try {
    const totals = calculateQuote(lines, byId('percent').valueAsNumber);
    const list = document.createElement('dl');
    for (const [name, key] of [['One-time work', 'setup'], ['Monthly services', 'monthly'],
        ['Deposit', 'deposit'], ['One-time balance', 'balance'], ['Year one', 'year']]) {
      const term = document.createElement('dt');
      term.textContent = name;
      const value = document.createElement('dd');
      value.textContent = money(totals[key]);
      list.append(term, value);
    }
    target.append(list);
    return true;
  } catch (error) {
    target.textContent = error.message;
    return false;
  }
}
function loadExample() {
  byId('client').value = 'Example School (fictional)';
  byId('project').value = 'Admissions website';
  byId('notes').value = 'Five pages and one revision. Balance due on delivery.';
  byId('percent').value = 50;
  items.replaceChildren();
  appendRow('Website build', 1, 20000);
  appendRow('Content updates', 2, 1500, 'monthly');
  render();
}
byId('add').onclick = () => { appendRow().querySelector('input').focus(); render(); };
byId('example').onclick = () => byId('confirm').showModal();
byId('confirm').addEventListener('close', () => { if (byId('confirm').returnValue === 'load') loadExample(); });
form.addEventListener('input', render);
form.addEventListener('submit', event => { event.preventDefault(); if (render()) window.print(); });
appendRow();
render();
