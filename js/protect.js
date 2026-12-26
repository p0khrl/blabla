// stops casual right click / view source. not real security.
document.addEventListener('contextmenu', e => e.preventDefault());

document.addEventListener('keydown', function (e) {
  const key = e.key.toLowerCase();
  const ctrl = e.ctrlKey || e.metaKey;

  if (
    key === 'f12' ||
    (ctrl && (key === 'u' || key === 's')) ||
    (ctrl && (e.shiftKey || e.altKey) && ['i', 'j', 'c'].includes(key))
  ) {
    e.preventDefault();
  }
});
