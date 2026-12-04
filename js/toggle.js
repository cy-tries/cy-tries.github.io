// Plain resume is the default; #code in the URL opens the code-themed one.
const buttons = document.querySelectorAll('[data-view]');
const download = document.getElementById('download');

function show(view) {
  const code = view === 'code';
  document.getElementById('resume-plain').hidden = code;
  document.getElementById('resume-code').hidden = !code;
  document.body.classList.toggle('code', code);
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  download.href = code ? 'resume/Cy_Kong_Resume_Code.pdf' : 'resume/Cy_Kong_Resume.pdf';
}

buttons.forEach((b) => b.addEventListener('click', () => {
  history.replaceState(null, '', b.dataset.view === 'code' ? '#code' : location.pathname);
  show(b.dataset.view);
}));
window.addEventListener('hashchange', () => show(location.hash === '#code' ? 'code' : 'plain'));
show(location.hash === '#code' ? 'code' : 'plain');
