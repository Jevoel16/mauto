// Runs before the first paint, so a saved theme doesn't flash.
try {
  const theme = localStorage.getItem('mauto-theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch {
  // Storage is blocked: follow the device.
}
