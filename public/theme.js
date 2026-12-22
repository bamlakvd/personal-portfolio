(() => {
  let mode;
  try { mode = localStorage.getItem('portfolio-mode'); } catch {}
  document.documentElement.dataset.mode = mode || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
})();
