const f = document.getElementById('f');
const $ = id => document.getElementById(id);
const PHONE_RE = /^0\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

DEPTS.forEach(d => $('dept').add(new Option(d, d)));
const am = document.createElement('optgroup'); am.label = 'Sáng (08:00 - 11:30)';
const pm = document.createElement('optgroup'); pm.label = 'Chiều (13:30 - 17:00)';
SLOTS.forEach(s => (s < '12:00' ? am : pm).appendChild(new Option(s, s)));
$('time').append(am, pm);
$('date').min = todayISO();

function setErr(id, msg) {
  document.querySelector('[data-for="' + id + '"]').textContent = msg || '';
  $(id).classList.toggle('invalid', !!msg);
}

function validate() {
  let ok = true;
  const v = id => $(id).value.trim();
  const rules = {
    name: () => !v('name') ? 'Vui lòng nhập họ tên.' : v('name').length < 2 ? 'Họ tên quá ngắn.' : '',
    phone: () => !v('phone') ? 'Vui lòng nhập số điện thoại.' : !PHONE_RE.test(v('phone')) ? 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.' : '',
    email: () => !v('email') ? 'Vui lòng nhập email.' : !EMAIL_RE.test(v('email')) ? 'Email không hợp lệ.' : '',
    dept: () => !v('dept') ? 'Vui lòng chọn khoa khám.' : '',
    date: () => !v('date') ? 'Vui lòng chọn ngày khám.' : v('date') < todayISO() ? 'Không được chọn ngày trong quá khứ.' : '',
    time: () => !v('time') ? 'Vui lòng chọn khung giờ.' : '',
    symptom: () => !v('symptom') ? 'Vui lòng mô tả triệu chứng.' : ''
  };
  for (const id in rules) { const m = rules[id](); setErr(id, m); if (m) ok = false; }
  return ok;
}

// Mã lịch hẹn: CC-[4 chữ số ngẫu nhiên]-[ddMMyyyy]
function genCode(isoDate) {
  const [y, m, d] = isoDate.split('-');
  const list = getAll();
  let code;
  do { code = 'CC-' + String(Math.floor(Math.random() * 10000)).padStart(4, '0') + '-' + d + m + y; }
  while (list.some(a => a.code === code));
  return code;
}

['name','phone','email','dept','date','time','symptom'].forEach(id => $(id).addEventListener('input', () => setErr(id, '')));

f.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;
  const list = getAll();
  const dept = $('dept').value, date = $('date').value, time = $('time').value;
  const used = list.filter(a => a.dept === dept && a.date === date && a.time === time && a.status !== STATUS[2]).length;
  if (used >= MAX_PER_SLOT) { setErr('time', 'Khung giờ này của khoa ' + dept + ' đã đầy, vui lòng chọn giờ khác.'); return; }
  const appt = {
    code: genCode(date), name: $('name').value.trim(), phone: $('phone').value.trim(),
    email: $('email').value.trim(), dept, date, time,
    symptom: $('symptom').value.trim(), status: STATUS[0], createdAt: new Date().toISOString()
  };
  list.push(appt); saveAll(list);
  showModal('Đặt lịch thành công!',
    '<p>Cảm ơn <b>' + esc(appt.name) + '</b>. Mã lịch hẹn của bạn:</p><div class="code">' + esc(appt.code) + '</div>' +
    '<p>Khoa ' + esc(dept) + ' – ' + esc(time) + ' ngày ' + fmtDate(date) + '.<br>Vui lòng lưu mã để tra cứu.</p>');
  f.reset();
});
