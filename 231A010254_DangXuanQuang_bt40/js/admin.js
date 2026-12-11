const body = document.getElementById('body'), q = document.getElementById('q'),
      st = document.getElementById('st'), sortBtn = document.getElementById('sort');
let asc = true;
STATUS.forEach((s, i) => st.add(new Option(s, i)));

function render() {
  const kw = q.value.trim().toLowerCase();
  let list = getAll().filter(a =>
    (!kw || a.phone.includes(kw) || a.code.toLowerCase().includes(kw)) &&
    (st.value === '' || a.status === STATUS[st.value]));
  list.sort((a, b) => {
    const x = a.date + a.time, y = b.date + b.time;
    return asc ? x.localeCompare(y) : y.localeCompare(x);
  });
  if (!list.length) { body.innerHTML = '<tr><td colspan="7" class="empty">Không có lịch hẹn phù hợp.</td></tr>'; return; }
  body.innerHTML = list.map(a => {
    const i = STATUS.indexOf(a.status);
    const act = i === 0
      ? '<button class="btn sm" data-c="' + esc(a.code) + '" data-s="1">Xác nhận</button> <button class="btn sm bad" data-c="' + esc(a.code) + '" data-s="2">Hủy</button>'
      : '—';
    return '<tr><td>' + esc(a.code) + '</td><td>' + esc(a.name) + '</td><td>' + esc(a.phone) + '</td><td>' + esc(a.dept) +
      '</td><td>' + esc(a.time) + ' – ' + fmtDate(a.date) + '</td><td><span class="badge s' + i + '">' + esc(a.status) + '</span></td><td>' + act + '</td></tr>';
  }).join('');
}

body.addEventListener('click', e => {
  const b = e.target.closest('button[data-c]'); if (!b) return;
  const list = getAll(), a = list.find(x => x.code === b.dataset.c);
  if (a) { a.status = STATUS[b.dataset.s]; saveAll(list); render(); }
});
q.addEventListener('input', render);
st.addEventListener('change', render);
sortBtn.addEventListener('click', () => {
  asc = !asc;
  sortBtn.textContent = 'Ngày khám: ' + (asc ? 'Tăng dần ▲' : 'Giảm dần ▼');
  render();
});
window.addEventListener('storage', render);
render();
