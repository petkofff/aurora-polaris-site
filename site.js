// Aurora Polaris site. The page works without this script; it adds the copy buttons and plays the
// hero moment once. It runs in <head>, so the "js" class is set before the first paint.
'use strict';

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  // The hero moment: a week later, the same question comes back and gets a ✓.
  const moment = document.getElementById('moment');
  if (moment) {
    const play = () => moment.classList.add('play');
    if ('IntersectionObserver' in window) {
      const seen = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { play(); seen.disconnect(); }
      }, { threshold: 0.6 });
      seen.observe(moment);
    } else {
      play();
    }
  }

  // Copy buttons on the command blocks. Copies only the lines shown for the chosen tutor.
  for (const pre of document.querySelectorAll('pre.code')) {
    const wrap = document.createElement('div');
    wrap.className = 'codeblock';
    pre.replaceWith(wrap);
    wrap.append(pre);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = 'Copy';
    button.setAttribute('aria-live', 'polite');
    wrap.append(button);

    let timer;
    button.addEventListener('click', async () => {
      const code = pre.querySelector('code');
      try {
        await navigator.clipboard.writeText(code.innerText.trim() + '\n');
        button.textContent = 'Copied';
      } catch {
        getSelection().selectAllChildren(code);
        button.textContent = 'Selected';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = 'Copy'; }, 2000);
    });
  }
});
