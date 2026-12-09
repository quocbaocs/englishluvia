// Dictation: the browser reads a sentence aloud and the learner types it.
(() => {
  const box = document.getElementById('dictation');
  if (!box) return;
  const items = [...box.querySelectorAll('li')].map((li) => li.dataset.text).filter(Boolean);
  const listen = box.querySelector('[data-listen]'), slow = box.querySelector('[data-slow]');
  const typed = box.querySelector('[data-typed]'), out = box.querySelector('[data-feedback]');
  let i = 0;
  const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

  function say(rate) {
    if (!('speechSynthesis' in window)) { out.textContent = 'This browser cannot read aloud.'; return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(items[i]);
    u.lang = 'en-US'; u.rate = rate;
    speechSynthesis.speak(u);
  }
  function show() {
    typed.value = ''; out.textContent = ''; out.className = '';
    listen.dataset.speak = items[i];
    typed.focus();
  }
  // The shared speak.js also answers the Listen button; this handler stops it speaking twice.
  listen.addEventListener('click', (e) => { e.stopImmediatePropagation(); say(1); }, true);
  slow.addEventListener('click', () => say(0.6));
  box.querySelector('[data-check]').addEventListener('click', () => {
    const ok = norm(typed.value) === norm(items[i]);
    out.className = 'notice ' + (ok ? 'ok' : 'bad');
    out.textContent = ok ? 'Correct!' : 'Not quite. The sentence is: ' + items[i];
  });
  box.querySelector('[data-next]').addEventListener('click', () => { i = (i + 1) % items.length; show(); });
  typed.addEventListener('keydown', (e) => { if (e.key === 'Enter') box.querySelector('[data-check]').click(); });
  show();
})();
