// Interactive Developer Terminal (uses safe DOM APIs / textContent — zero innerHTML on user input)
(() => {
  'use strict';

  const termBody = document.getElementById('term-body');
  const termForm = document.getElementById('term-form');
  const termInput = document.getElementById('term-input');
  const quickChips = document.querySelectorAll('.term-chip');

  if (!termBody || !termForm || !termInput) return;

  function createSpan(className, text) {
    const span = document.createElement('span');
    if (className) span.className = className;
    span.textContent = text;
    return span;
  }

  function createOutputLines(entries) {
    const fragment = document.createDocumentFragment();
    entries.forEach((parts) => {
      const row = document.createElement('div');
      parts.forEach(([className, text]) => {
        row.appendChild(createSpan(className, text));
      });
      fragment.appendChild(row);
    });
    return fragment;
  }

  const commands = {
    help: () => createOutputLines([
      [['term-key', 'whoami'], ['', '   — display developer profile']],
      [['term-key', 'skills'], ['', '   — list technical stack']],
      [['term-key', 'projects'], ['', ' — show featured builds']],
      [['term-key', 'certs'], ['', '    — view security & tech certifications']],
      [['term-key', 'contact'], ['', '  — print email, phone & GitHub']],
      [['term-key', 'clear'], ['', '    — clear terminal screen']]
    ]),
    whoami: () => createOutputLines([
      [['', 'Richard Mariño Belen · BSIT Student @ CvSU – Naic (Class of 2027). Web Developer & Ethical Hacking enthusiast.']]
    ]),
    skills: () => createOutputLines([
      [['term-ok', '[WEB] '], ['', 'HTML5, CSS3, JavaScript, React, PHP']],
      [['term-key', '[SYS] '], ['', 'Databases, Cloud Tools, Git & GitHub']],
      [['term-warn', '[SEC] '], ['', 'Ethical Hacking, App PenTesting, Red Teaming (TryHackMe)']]
    ]),
    projects: () => createOutputLines([
      [['term-ok', '1. NSTP-RRMS'], ['', ' — Lead Developer (Aug–Sep 2026, CvSU Naic)']],
      [['term-key', '2. GitHub'], ['', ' — github.com/Chardddyyy']]
    ]),
    certs: () => createOutputLines([
      [['', '• Ethical Hacker Certification — Cisco Networking Academy (Jan 2026)']],
      [['', '• App PenTesting & Red Teaming — TryHackMe (2025)']],
      [['', '• NC III Driving — TESDA (Sep 2026)']]
    ]),
    contact: () => createOutputLines([
      [['', 'Email: '], ['term-ok', 'richardbelen99@gmail.com']],
      [['', 'Phone: +63 985 833 7254']],
      [['', 'GitHub: github.com/Chardddyyy']]
    ])
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase().slice(0, 64);
    if (!cmd) return;

    if (cmd === 'clear') {
      termBody.replaceChildren();
      return;
    }

    const line = document.createElement('div');
    line.className = 'term-line';
    line.append(
      createSpan('term-prompt', 'richard@cvsu'),
      document.createTextNode(':'),
      createSpan('term-path', '~'),
      document.createTextNode('$ '),
      createSpan('term-cmd', cmd)
    );
    termBody.appendChild(line);

    const out = document.createElement('div');
    out.className = 'term-out';

    if (Object.prototype.hasOwnProperty.call(commands, cmd)) {
      out.appendChild(commands[cmd]());
    } else {
      out.append(
        createSpan('term-warn', `bash: ${cmd}: command not found.`),
        document.createTextNode(' Try '),
        createSpan('term-key', 'help'),
        document.createTextNode('.')
      );
    }

    termBody.appendChild(out);
    termBody.scrollTop = termBody.scrollHeight;
  }

  termForm.addEventListener('submit', (event) => {
    event.preventDefault();
    runCommand(termInput.value);
    termInput.value = '';
  });

  quickChips.forEach((btn) => {
    btn.addEventListener('click', () => runCommand(btn.dataset.cmd || ''));
  });
})();
