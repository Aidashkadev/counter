const counter = document.getElementById('counter');
const speedPlus = document.getElementById('speedPlus');
const speedMinus = document.getElementById('speedMinus');
const reset = document.getElementById('reset');

let minutes = 0;
let seconds = 0;

function updateDisplay() {
  let min = minutes.toString().padStart(2, '0');
  let sec = seconds.toString().padStart(2, '0');
  counter.textContent = `${min}:${sec}`;
}

speedPlus.addEventListener('click', () => {
  document.body.style.backgroundColor = 'lightgreen';
  counter.style.color = 'lightcoral';

  seconds++;
  if (seconds >= 60) {
    seconds = 0;
    minutes++;
  }
  updateDisplay();
});

speedMinus.addEventListener('click', () => {
  document.body.style.backgroundColor = 'lightcoral';
  counter.style.color = 'lightgreen';

  if (seconds === 0 && minutes === 0) return;
  seconds--;
  if (seconds < 0 && minutes > 0) {
    minutes--;
    seconds = 59;
  }
  updateDisplay();
});

reset.addEventListener('click', () => {
  minutes = 0;
  seconds = 0;
  document.body.style.backgroundColor = 'gray';
  counter.style.color = 'black';
  updateDisplay();
});

// начальный вывод
updateDisplay();
