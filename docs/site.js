import { GOALS_KEY, THEME_KEY, parseGoals, parseTheme, progressText } from './saved.js';

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Storage is blocked: the choice lasts until the page closes.
  }
}

const picker = document.querySelector('.theme-picker');

function showTheme(theme) {
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  for (const button of picker.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.value === theme));
  }
}

showTheme(parseTheme(read(THEME_KEY)));
picker.hidden = false;
picker.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  showTheme(button.value);
  save(THEME_KEY, button.value === 'system' ? null : button.value);
});

const boxes = [...document.querySelectorAll('.goals input')];
const progress = document.querySelector('.progress');

function showProgress() {
  progress.textContent = progressText(boxes.filter((box) => box.checked).length, boxes.length);
}

function showGoals() {
  const done = parseGoals(
    read(GOALS_KEY),
    boxes.map((box) => box.value),
  );
  for (const box of boxes) box.checked = done.has(box.value);
  showProgress();
}

if (boxes.length > 0) {
  showGoals();
  progress.hidden = false;
  for (const box of boxes) {
    box.addEventListener('change', () => {
      const done = boxes.filter((other) => other.checked).map((other) => other.value);
      save(GOALS_KEY, done.length > 0 ? JSON.stringify(done) : null);
      showProgress();
    });
  }
}

// Keeps two open tabs in step.
window.addEventListener('storage', (event) => {
  if (event.key === THEME_KEY) showTheme(parseTheme(event.newValue));
  if (event.key === GOALS_KEY && boxes.length > 0) showGoals();
});
