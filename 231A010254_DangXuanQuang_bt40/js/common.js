const KEY = 'clinicAppointments';
const STATUS = ['Chờ xác nhận', 'Đã xác nhận', 'Đã hủy'];
const DEPTS = ['Nội', 'Ngoại', 'Nhi', 'Răng Hàm Mặt'];
const SLOTS = ['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00'];
const MAX_PER_SLOT = 3; // tối đa số lịch/khoa/khung giờ

function getAll() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
function saveAll(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function fmtDate(iso) { return iso.split('-').reverse().join('/'); }
function todayISO() { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }

// Modal tùy chỉnh (thay alert)
function showModal(title, html) {
  let bg = document.getElementById('modal');
  if (!bg) {
    bg = document.createElement('div');
    bg.id = 'modal'; bg.className = 'modal-bg';
    bg.setAttribute('role', 'dialog'); bg.setAttribute('aria-modal', 'true');
    bg.innerHTML = '<div class="modal"><h2 id="mTitle"></h2><div id="mBody"></div><button class="btn" id="mClose">Đóng</button></div>';
    document.body.appendChild(bg);
    const close = () => bg.classList.remove('open');
    bg.querySelector('#mClose').onclick = close;
    bg.addEventListener('click', e => { if (e.target === bg) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
  bg.querySelector('#mTitle').textContent = title;
  bg.querySelector('#mBody').innerHTML = html;
  bg.classList.add('open');
  bg.querySelector('#mClose').focus();
}
