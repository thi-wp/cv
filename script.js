// script.js — small interactivity: theme toggle, copy email, print
(function(){
  const emailBtn = document.getElementById('copyEmail');
  const emailText = document.getElementById('emailText');
  const printBtn = document.getElementById('printBtn');
  const themeBtn = document.getElementById('toggleTheme');

  // Copy email to clipboard
  emailBtn && emailBtn.addEventListener('click', function(){
    const text = emailText.textContent.trim();
    if(!navigator.clipboard) {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta);
      ta.select(); try { document.execCommand('copy'); alert('Đã sao chép email'); } catch(e){ alert('Không thể sao chép'); }
      ta.remove();
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      emailBtn.textContent = '✅';
      setTimeout(()=> emailBtn.textContent = '📋', 1200);
    }).catch(()=> alert('Không thể sao chép email.'));
  });

  // Print / save as PDF
  printBtn && printBtn.addEventListener('click', function(){
    window.print();
  });

  // Theme toggle (light/dark)
  const prefersLight = false; // mặc định dark theme trong CSS
  function toggleTheme() {
    const body = document.body;
    const isLight = body.classList.toggle('light-theme');
    themeBtn.setAttribute('aria-pressed', String(isLight));
    themeBtn.textContent = isLight ? '🌙 Theme' : '🔆/🌙 Theme';
  }

  themeBtn && themeBtn.addEventListener('click', toggleTheme);

  // Persist theme choice if you want (localStorage)
  try {
    const saved = localStorage.getItem('cv_theme');
    if(saved === 'light') document.body.classList.add('light-theme');
  } catch(e){}

  // Optional: keyboard shortcut "c" để copy email (tiện khi demo)
  document.addEventListener('keydown', (e) => {
    if(e.key.toLowerCase() === 'c' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      emailBtn && emailBtn.click();
    }
  });

})();
