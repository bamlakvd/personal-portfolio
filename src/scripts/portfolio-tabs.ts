// Each section stays readable without JavaScript. Preserve URLs and browser history.
const tabs = document.querySelector<HTMLElement>('.tabs');
if (tabs) {
  const work = tabs.closest<HTMLElement>('.work')!;
  const links = Array.from(tabs.querySelectorAll<HTMLAnchorElement>('a'));
  const panels = Array.from(work.querySelectorAll<HTMLElement>(':scope > section'));
  const select = (hash: string, scroll: boolean) => {
    const target = document.getElementById(hash.slice(1));
    const panel = panels.find(item => item === target || (target && item.contains(target)));
    if (!panel && hash && hash !== '#top' && hash !== '#main') return;
    const selected = panel ?? panels[0];
    for (const item of panels) item.hidden = item !== selected;
    for (const link of links) {
      if (link.hash === '#' + selected.id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    if (panel && scroll) work.scrollIntoView({block:'start'});
  };
  tabs.hidden = false;
  work.classList.add('enhanced');
  select('', false);
  select(location.hash, true);
  window.addEventListener('hashchange', () => select(location.hash, true));
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      select(link.hash, false);
      window.dispatchEvent(new Event('portfoliochange'));
    });
  }
}
