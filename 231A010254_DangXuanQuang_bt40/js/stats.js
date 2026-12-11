const list = getAll();
const cnt = s => list.filter(a => a.status === s).length;
document.getElementById('stats').innerHTML =
  [['Tổng lịch hẹn', list.length], [STATUS[0], cnt(STATUS[0])], [STATUS[1], cnt(STATUS[1])], [STATUS[2], cnt(STATUS[2])]]
  .map(x => '<div class="card stat"><b>' + x[1] + '</b>' + x[0] + '</div>').join('');

const max = Math.max(1, ...DEPTS.map(d => list.filter(a => a.dept === d).length));
document.getElementById('bars').innerHTML = DEPTS.map(d => {
  const n = list.filter(a => a.dept === d).length;
  return '<div class="bar"><span class="n">' + d + '</span><div class="track"><div class="fill" style="width:' + n / max * 100 + '%"></div></div><b>' + n + '</b></div>';
}).join('');

const dSel = document.getElementById('d'), dt = document.getElementById('dt');
DEPTS.forEach(d => dSel.add(new Option('Khoa ' + d, d)));
dt.value = todayISO(); dt.min = todayISO();
function drawSlots() {
  document.getElementById('slots').innerHTML = SLOTS.map(s => {
    const n = list.filter(a => a.dept === dSel.value && a.date === dt.value && a.time === s && a.status !== STATUS[2]).length;
    const c = n >= MAX_PER_SLOT ? 'full' : n > 0 ? 'some' : 'free';
    return '<div class="slot ' + c + '"><b>' + s + '</b><br>' + (MAX_PER_SLOT - Math.min(n, MAX_PER_SLOT)) + ' chỗ trống</div>';
  }).join('');
}
dSel.onchange = dt.onchange = drawSlots; drawSlots();
