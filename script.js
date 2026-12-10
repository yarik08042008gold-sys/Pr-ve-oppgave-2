
const getElement = (id) => document.getElementById(id);
const storageKey = 'imm-demo-v1';

let records = {};

try {
  records = JSON.parse(localStorage.getItem(storageKey) || '{}') || {};
} catch {
  records = {};
}

function formatTime(timestamp) {
  if (!timestamp) {
    return '–';
  }

  return new Date(timestamp).toLocaleTimeString('nb-NO', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getToday() {
  const date = new Date();
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function getRecordKey() {
  const employeeId = getElement('employee').value;
  return `${employeeId}-${getToday()}`;
}

function getCurrentRecord() {
  return records[getRecordKey()] || {};
}

function refreshPage() {
  const now = new Date();
  const record = getCurrentRecord();

  getElement('date').textContent = now.toLocaleDateString('nb-NO');
  getElement('clock').textContent = now.toLocaleTimeString('nb-NO');
  getElement('start').disabled = Boolean(record.start);
  getElement('end').disabled = !record.start || Boolean(record.end);

  if (record.end) {
    getElement('status').textContent = 'Arbeidsdagen er avsluttet';
  } else if (record.start) {
    getElement('status').textContent = 'På jobb';
  } else {
    getElement('status').textContent = 'Ikke på jobb';
  }

  getElement('startTime').textContent = formatTime(record.start);
  getElement('endTime').textContent = formatTime(record.end);

  if (!record.start) {
    getElement('duration').textContent = '–';
    return;
  }

  const endTime = record.end || Date.now();
  const elapsedMinutes = Math.max(
    0,
    Math.floor((endTime - record.start) / 60000),
  );
  const hours = Math.floor(elapsedMinutes / 60);
  const minutes = elapsedMinutes % 60;

  getElement('duration').textContent = `${hours} t ${minutes} min`;
}

function saveRecord(record, message) {
  records[getRecordKey()] = record;

  try {
    localStorage.setItem(storageKey, JSON.stringify(records));
  } catch {
    message += ' Kun lagret i denne økten.';
  }

  getElement('message').textContent = message;
  refreshPage();
}

getElement('start').addEventListener('click', () => {
  if (!getCurrentRecord().start) {
    saveRecord({ start: Date.now() }, 'Starttid er registrert.');
  }
});

getElement('end').addEventListener('click', () => {
  const record = getCurrentRecord();

  if (record.start && !record.end) {
    saveRecord(
      { ...record, end: Date.now() },
      'Sluttid er registrert.',
    );
  }
});

getElement('employee').addEventListener('change', () => {
  getElement('message').textContent = 'Testbruker er valgt.';
  refreshPage();
});

refreshPage();
setInterval(refreshPage, 1000);
