(() => {
  const logo = document.querySelector('a.logo');
  if (!logo) return;
  let last = 0, opening = false;
  logo.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const now = performance.now();
    if (last && now - last <= 500) {
      event.preventDefault();
      if (!opening) {
        opening = true;
        location.assign(new URL('cat-world.html', document.baseURI).href);
      }
      return;
    }
    last = now;
  });
  logo.addEventListener('dblclick', event => {
    event.preventDefault();
    if (!opening) {
      opening = true;
      location.assign(new URL('cat-world.html', document.baseURI).href);
    }
  });
  window.addEventListener('pageshow', () => { opening = false; last = 0; });
})();
