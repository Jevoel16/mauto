export const THEME_KEY = 'mauto-theme';
export const GOALS_KEY = 'mauto-deep-expedition-goals';

/** Anything but light or dark means: follow the device. */
export function parseTheme(value) {
  return value === 'light' || value === 'dark' ? value : 'system';
}

/** Reads saved goal ids and drops anything that isn't a goal on the page. */
export function parseGoals(value, known) {
  try {
    const saved = JSON.parse(value ?? '[]');
    return new Set(Array.isArray(saved) ? saved.filter((id) => known.includes(id)) : []);
  } catch {
    return new Set();
  }
}

export function progressText(done, total) {
  return done === total ? 'Expedition complete' : `${done} of ${total} goals`;
}
