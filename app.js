// Booking demo: builds a week of days, hourly slots, and a summary.
const DAYS = 7;
const START_HOUR = 9;
const END_HOUR = 17;
const TAKEN = { 1: [10, 14], 3: [9, 15, 16] };

const daysEl = document.getElementById('days');
const slotsEl = document.getElementById('slots');
const form = document.getElementById('booking-form');
const message = document.getElementById('message');
const summary = document.getElementById('summary');

const state = { day: null, slot: null };

function label(date) {
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' });
}

function buildDays() {
  const today = new Date();
  for (let i = 0; i < DAYS; i += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.textContent = label(date);
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => selectDay(i, date, btn));
    daysEl.append(btn);
  }
}

function buildSlots(dayIndex) {
  slotsEl.innerHTML = '';
  state.slot = null;
  for (let hour = START_HOUR; hour < END_HOUR; hour += 1) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.textContent = `${String(hour).padStart(2, '0')}:00`;
    const taken = (TAKEN[dayIndex] || []).includes(hour);
    if (taken) {
      btn.disabled = true;
      btn.title = 'Already booked';
    }
    btn.addEventListener('click', () => selectSlot(hour, btn));
    slotsEl.append(btn);
  }
}

function selectDay(index, date, btn) {
  state.day = { index, date };
  [...daysEl.children].forEach((el) => el.setAttribute('aria-pressed', 'false'));
  btn.setAttribute('aria-pressed', 'true');
  buildSlots(index);
}

function selectSlot(hour, btn) {
  state.slot = hour;
  [...slotsEl.children].forEach((el) => el.setAttribute('aria-pressed', 'false'));
  btn.setAttribute('aria-pressed', 'true');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!state.day || state.slot === null) {
    message.textContent = 'Pick a day and a time first.';
    return;
  }
  if (name.length < 2) {
    message.textContent = 'Please enter your name.';
    return;
  }
  if (!/^[+\d][\d\s-]{6,}$/.test(phone)) {
    message.textContent = 'Please enter a valid phone number.';
    return;
  }

  message.textContent = '';
  const when = new Date(state.day.date);
  when.setHours(state.slot, 0, 0, 0);
  summary.hidden = false;
  summary.innerHTML = `<strong>Request received</strong><br>
    ${name}, ${when.toLocaleString('en-GB', { dateStyle: 'full', timeStyle: 'short' })}
    <br>We will confirm by phone at ${phone}.`;
});

buildDays();
