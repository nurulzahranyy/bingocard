/* =========================================================
   ENGLISH BINGO CHALLENGE — script.js
   Vanilla JavaScript, no dependencies, works offline.
   ========================================================= */

(() => {
  'use strict';

  /* -------------------------------------------------------
     1. QUIZ DATA — static content from the session material
     -------------------------------------------------------
     Edit questions & answers here. Each card:
     category   : vocab | assist | expression | dialogue
     question   : Indonesian question (only the core word/phrase in English)
     answer     : the correct answer (big text on the back)
     english    : English word / phrase
     indonesian : Indonesian meaning
     note       : pronunciation guide (cara baca)
  ------------------------------------------------------- */
  const CATEGORIES = {
    vocab:      { label: 'Vocabulary',          color: '#FCE9A8' },
    assist:     { label: 'Offering Assistance', color: '#CFE7F7' },
    expression: { label: 'Useful Expressions',  color: '#D3EEDB' },
    dialogue:   { label: 'Dialogue',            color: '#F8D9CF' }
  };

  const QUIZ_DATA = [
    // A. Welcoming and Asking Visitors' Needs — vocabulary
    { category: 'vocab', question: 'Apa arti kata "Visitor"?',                 answer: 'Pengunjung / tamu', english: 'Visitor',     indonesian: 'Pengunjung / tamu', note: 'Cara baca: Vi-ze-ter' },
    { category: 'vocab', question: 'Apa bahasa Inggris dari "Tujuan"?',       answer: 'Purpose',           english: 'Purpose',     indonesian: 'Tujuan',            note: 'Cara baca: Per-pes' },
    { category: 'vocab', question: 'Apa arti kata "Appointment"?',             answer: 'Janji temu',        english: 'Appointment', indonesian: 'Janji temu',        note: 'Cara baca: E-poin-men' },
    { category: 'vocab', question: 'Apa bahasa Inggris dari "Petugas"?',      answer: 'Officer',           english: 'Officer',     indonesian: 'Petugas',           note: 'Cara baca: Of-i-ser' },
    { category: 'vocab', question: 'Apa arti kata "Need"?',                    answer: 'Kebutuhan',         english: 'Need',        indonesian: 'Kebutuhan',         note: 'Cara baca: Niid' },
    { category: 'vocab', question: 'Apa bahasa Inggris dari "Menunggu"?',     answer: 'Wait',              english: 'Wait',        indonesian: 'Menunggu',          note: 'Cara baca: We-it' },
    { category: 'vocab', question: 'Apa arti kata "Check"?',                   answer: 'Memeriksa',         english: 'Check',       indonesian: 'Memeriksa',         note: 'Cara baca: Cek' },
    { category: 'vocab', question: 'Apa bahasa Inggris dari "Pertemuan"?',    answer: 'Meeting',           english: 'Meeting',     indonesian: 'Pertemuan',         note: 'Cara baca: Mi-ting' },

    // B. Offering Assistance Phrases
    { category: 'assist', question: 'Apa arti "Walking stick"?',                answer: 'Tongkat pandu',  english: 'Walking stick', indonesian: 'Tongkat pandu',  note: 'Cara baca: Wo-king stik' },
    { category: 'assist', question: 'Apa bahasa Inggris dari "Kursi roda"?',   answer: 'Wheelchair',     english: 'Wheelchair',    indonesian: 'Kursi roda',     note: 'Cara baca: Wil-cher' },
    { category: 'assist', question: 'Apa arti "Follow me"?',                    answer: 'Ikuti saya',     english: 'Follow me',     indonesian: 'Ikuti saya',     note: 'Cara baca: Fo-lo mi' },
    { category: 'assist', question: 'Apa bahasa Inggris dari "Lewat sini"?',   answer: 'This way',       english: 'This way',      indonesian: 'Lewat sini',     note: 'Cara baca: Dis wei' },
    { category: 'assist', question: 'Apa arti "No problem"?',                   answer: 'Tidak masalah',  english: 'No problem',    indonesian: 'Tidak masalah',  note: 'Cara baca: Nou prob-lem' },
    { category: 'assist', question: 'Apa arti "Parking line"?',                 answer: 'Jalur parkir',   english: 'Parking line',  indonesian: 'Jalur parkir',   note: 'Cara baca: Par-king la-in' },

    // 2. Useful Expressions
    { category: 'expression', question: 'Apa bahasa Inggris dari "Apa tujuan kedatangan Anda?"', answer: 'What is the purpose of your visit?', english: 'What is the purpose of your visit?', indonesian: 'Apa tujuan kedatangan Anda?', note: 'Cara baca: Wat iz de per-pes ev yor vi-zit?' },
    { category: 'expression', question: 'Apa arti "What do you need?"?',                       answer: 'Apa yang Anda butuhkan?',  english: 'What do you need?',            indonesian: 'Apa yang Anda butuhkan?',                 note: 'Cara baca: Wat du yu niid?' },
    { category: 'expression', question: 'Apa bahasa Inggris dari "Mohon tunggu sebentar"?',    answer: 'Please wait a moment.',    english: 'Please wait a moment.',        indonesian: 'Mohon tunggu sebentar',                   note: 'Cara baca: Pliiz weit e mou-men' },
    { category: 'expression', question: 'Apa arti "Please follow me"?',                         answer: 'Silakan ikuti saya',       english: 'Please follow me.',            indonesian: 'Silakan ikuti saya',                      note: 'Cara baca: Pliiz fo-lo mi' },
    { category: 'expression', question: 'Apa bahasa Inggris dari "Itu ada di sebelah sana"?',  answer: 'It is over there.',        english: 'It is over there.',            indonesian: 'Itu ada di sebelah sana',                 note: 'Cara baca: It iz ou-ver der' },
    { category: 'expression', question: 'Apa arti "Let me check with the officer"?',            answer: 'Izinkan saya memeriksanya kepada petugas', english: 'Let me check with the officer.', indonesian: 'Izinkan saya memeriksanya kepada petugas', note: 'Cara baca: Let mi cek wid di of-i-ser' },

    // 3. Simulation Dialogues
    { category: 'dialogue', question: 'Sambut tamu dalam bahasa Inggris: "Selamat pagi. Selamat datang di BBPOM Mataram."', answer: 'Good morning. Welcome to BBPOM Mataram.', english: 'Good morning. Welcome to BBPOM Mataram.', indonesian: 'Selamat pagi. Selamat datang di BBPOM Mataram.', note: 'Cara baca: Gud mor-ning, wel-kam tu BBPOM Mataram' },
    { category: 'dialogue', question: 'Apa bahasa Inggris dari "Ada yang bisa saya bantu?"?',   answer: 'How can I help you?',      english: 'How can I help you?',          indonesian: 'Ada yang bisa saya bantu?',               note: 'Cara baca: Hau ken ai help yu?' },
    { category: 'dialogue', question: 'Apa arti "I have an appointment with someone"?',          answer: 'Saya memiliki janji temu dengan seseorang', english: 'I have an appointment with someone.', indonesian: 'Saya memiliki janji temu dengan seseorang.', note: 'Cara baca: Ai hev en e-point-ment with sam-wan' },
    { category: 'dialogue', question: 'Apa bahasa Inggris dari "Silakan duduk"?',               answer: 'Please have a seat.',      english: 'Please have a seat.',          indonesian: 'Silakan duduk.',                          note: 'Cara baca: Pliz hev e sit' },
    { category: 'dialogue', question: 'Apa arti "Have a nice day!"?',                            answer: 'Semoga hari Anda menyenangkan!', english: 'Have a nice day!',        indonesian: 'Semoga hari Anda menyenangkan!',          note: 'Cara baca: Hev e nais dei' }
  ];

  /* -------------------------------------------------------
     2. CONSTANTS
  ------------------------------------------------------- */
  const SIZE = 5;
  const TOTAL = SIZE * SIZE;
  const COL_LETTERS = ['B', 'I', 'N', 'G', 'O'];
  const MIN_LOCK_MS = 350; // guards against double clicks even with reduced motion
  const ORIGINAL_ORDER = QUIZ_DATA.map((_, i) => i);

  if (QUIZ_DATA.length !== TOTAL) {
    console.warn(`QUIZ_DATA should contain ${TOTAL} items (found ${QUIZ_DATA.length}).`);
  }

  const LINES = buildLines();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrowScreen = window.matchMedia('(max-width: 760px)');
  const flipMs = () => (reduceMotion.matches ? 0 : 600);

  /* -------------------------------------------------------
     3. STATE
     Every value is indexed by board position (0–24).
  ------------------------------------------------------- */
  const state = {
    order: [...ORIGINAL_ORDER],          // position -> QUIZ_DATA index
    status: Array(TOTAL).fill('closed'), // closed | question | answer
    opened: new Set(),
    revealed: new Set(),
    completed: new Set(),
    bingoKeys: new Set(),
    bingos: [],                          // achieved line objects, in order
    openOrder: [],                       // positions in the order they were opened
    busy: new Map(),                     // position -> timeout id
    spotPos: null,
    spotlightTouched: false
  };

  /* -------------------------------------------------------
     4. DOM
  ------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);
  const el = {
    board: $('board'),
    headerDone: $('headerDone'),
    panelCount: $('panelCount'),
    progressBar: $('progressBar'),
    progressFill: $('progressFill'),
    statOpened: $('statOpened'),
    statCompleted: $('statCompleted'),
    statBingo: $('statBingo'),
    bingoLetters: $('bingoLetters'),
    bingoStatus: $('bingoStatus'),
    bingoList: $('bingoList'),
    activeInfo: $('activeInfo'),
    revealBtn: $('revealBtn'),
    spotlightToggle: $('spotlightToggle'),
    instructionsBtn: $('instructionsBtn'),
    shuffleBtn: $('shuffleBtn'),
    resetBtn: $('resetBtn'),
    legendList: $('legendList'),
    toast: $('toast'),
    toastText: $('toastText'),
    confetti: $('confetti'),
    sr: $('srAnnounce'),
    spotlight: $('spotlight'),
    spotTitle: $('spotTitle'),
    spotCard: $('spotCard'),
    spotRevealBtn: $('spotRevealBtn'),
    instructions: $('instructions'),
    confirmDialog: $('confirmDialog'),
    confirmTitle: $('confirmTitle'),
    confirmText: $('confirmText'),
    confirmOk: $('confirmOk')
  };
  const cardEls = [];

  /* -------------------------------------------------------
     5. HELPERS
  ------------------------------------------------------- */
  function buildLines() {
    const lines = [];
    for (let r = 0; r < SIZE; r++) {
      lines.push({ key: `r${r}`, name: `Row ${r + 1}`, cells: Array.from({ length: SIZE }, (_, c) => r * SIZE + c) });
    }
    for (let c = 0; c < SIZE; c++) {
      lines.push({ key: `c${c}`, name: `Column ${COL_LETTERS[c]}`, cells: Array.from({ length: SIZE }, (_, r) => r * SIZE + c) });
    }
    lines.push({ key: 'd1', name: 'Diagonal ↘', cells: Array.from({ length: SIZE }, (_, i) => i * SIZE + i) });
    lines.push({ key: 'd2', name: 'Diagonal ↙', cells: Array.from({ length: SIZE }, (_, i) => i * SIZE + (SIZE - 1 - i)) });
    return lines;
  }

  const esc = (str) => String(str ?? '').replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));

  const itemAt = (pos) => QUIZ_DATA[state.order[pos]];
  const catLabel = (item) => (CATEGORIES[item.category] || { label: item.category }).label;
  const useSpotlight = () => el.spotlightToggle.checked;
  // spotlight is switched on automatically when board cards are too small to read
  const cardsTooSmall = () => narrowScreen.matches || (cardEls[0] && cardEls[0].getBoundingClientRect().width < 150);

  function announce(text) {
    el.sr.textContent = '';
    // small delay so screen readers re-read identical messages
    window.setTimeout(() => { el.sr.textContent = text; }, 30);
  }

  function lock(pos) {
    clearTimeout(state.busy.get(pos));
    const id = window.setTimeout(() => state.busy.delete(pos), Math.max(flipMs(), MIN_LOCK_MS));
    state.busy.set(pos, id);
  }

  function shuffled(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function activePos() {
    for (let i = state.openOrder.length - 1; i >= 0; i--) {
      const pos = state.openOrder[i];
      if (state.status[pos] === 'question') return pos;
    }
    return null;
  }

  /* -------------------------------------------------------
     6. CARD FACE TEMPLATES
  ------------------------------------------------------- */
  const ICON_EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const ICON_TAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.9-2.5L4.3 15.3a1.5 1.5 0 0 1 2.4-1.8L9 16"/></svg>';
  const ICON_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  // adds a size class so long sentences shrink instead of overflowing
  function lenClass(text, long, xlong) {
    const n = String(text).length;
    return n > xlong ? ' is-xlong' : n > long ? ' is-long' : '';
  }

  function coverHTML(pos, item) {
    return `
      <span class="cover-top">
        <span class="chip">${esc(catLabel(item))}</span>
      </span>
      <span class="cover-number">${pos + 1}</span>
      <span class="hint">${ICON_TAP}<span>Click to reveal the question.</span></span>`;
  }

  function questionHTML(pos, item) {
    return `
      <span class="face-head">
        <span class="num-badge">${pos + 1}</span>
        <span class="chip">${esc(catLabel(item))}</span>
      </span>
      <span class="q-text${lenClass(item.question, 46, 70)}">${esc(item.question)}</span>
      <span class="mini">?</span>
      <span class="hint">${ICON_EYE}<span>Click again to reveal the answer.</span></span>`;
  }

  function answerHTML(pos, item) {
    const note = item.note ? `<span class="a-note">${esc(item.note)}</span>` : '';
    // show only the row that is not already the big answer (avoids repeating it)
    const same = (a, b) => a.replace(/[.!?]+$/, '').trim().toLowerCase() === b.replace(/[.!?]+$/, '').trim().toLowerCase();
    const rows = [];
    if (!same(item.english, item.answer)) rows.push(`<dt>EN</dt><dd>${esc(item.english)}</dd>`);
    if (!same(item.indonesian, item.answer)) rows.push(`<dt>ID</dt><dd>${esc(item.indonesian)}</dd>`);
    return `
      <span class="face-head">
        <span class="answer-label"><span class="num-badge">${pos + 1}</span><span>Correct Answer</span></span>
        <span class="done-badge" title="Completed">${ICON_CHECK}</span>
      </span>
      <span class="a-text${lenClass(item.answer, 22, 34)}">${esc(item.answer)}</span>
      ${rows.length ? `<dl class="pair${lenClass(item.english + item.indonesian, 60, 999)}">${rows.join('')}</dl>` : ''}
      ${note}
      <span class="mini">✓</span>`;
  }

  function cardLabel(pos, status, item) {
    const n = pos + 1;
    const cat = catLabel(item);
    if (status === 'closed') return `Card ${n}, ${cat}. Face down. Press to open the question.`;
    if (status === 'question') return `Card ${n}, ${cat}. Question: ${item.question} Press again to reveal the answer.`;
    return `Card ${n}, completed. Correct answer: ${item.answer}. English: ${item.english}. Indonesian: ${item.indonesian}.`;
  }

  /**
   * Paint one card view (board card or spotlight card).
   * The answer markup is only inserted into the DOM once the
   * card is revealed, so it can never be seen (or read) early.
   *   closed   -> front: cover,  back: empty
   *   question -> front: cover,  back: question   (rotated 180°)
   *   answer   -> front: answer, back: question   (rotated 360°)
   */
  function paintCard(cardEl, pos, status = state.status[pos]) {
    const item = itemAt(pos);
    const front = cardEl.querySelector('.face-front');
    const back = cardEl.querySelector('.face-back');

    cardEl.dataset.cat = item.category;

    if (status === 'answer') {
      front.className = 'face face-front face-answer';
      front.innerHTML = answerHTML(pos, item);
    } else {
      front.className = 'face face-front face-cover';
      front.innerHTML = coverHTML(pos, item);
    }

    if (status === 'closed') {
      back.className = 'face face-back';
      back.innerHTML = '';
    } else {
      back.className = 'face face-back face-question';
      back.innerHTML = questionHTML(pos, item);
    }

    front.setAttribute('aria-hidden', 'true');
    back.setAttribute('aria-hidden', 'true');

    cardEl.classList.toggle('is-question', status === 'question');
    cardEl.classList.toggle('is-answer', status === 'answer');
    cardEl.classList.toggle('is-completed', state.completed.has(pos));
    cardEl.setAttribute('aria-label', cardLabel(pos, status, item));
  }

  function viewsFor(pos) {
    const views = [cardEls[pos]];
    if (el.spotlight.open && state.spotPos === pos) views.push(el.spotCard);
    return views;
  }

  /* -------------------------------------------------------
     7. BOARD
  ------------------------------------------------------- */
  function buildBoard() {
    const frag = document.createDocumentFragment();
    for (let pos = 0; pos < TOTAL; pos++) {
      const li = document.createElement('li');
      li.style.setProperty('--i', pos);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card';
      btn.dataset.pos = String(pos);
      btn.innerHTML = '<span class="card-inner"><span class="face face-front"></span><span class="face face-back"></span></span>';

      li.appendChild(btn);
      frag.appendChild(li);
      cardEls[pos] = btn;
    }
    el.board.appendChild(frag);
    cardEls.forEach((c, pos) => paintCard(c, pos));
  }

  function buildLegend() {
    const counts = {};
    QUIZ_DATA.forEach((q) => { counts[q.category] = (counts[q.category] || 0) + 1; });
    el.legendList.innerHTML = Object.entries(CATEGORIES).map(([key, cat]) => `
      <li><span class="legend-dot" style="background:${cat.color}"></span>${esc(cat.label)}<span class="legend-count">${counts[key] || 0} cards</span></li>`).join('');
  }

  /* -------------------------------------------------------
     8. GAME ACTIONS
  ------------------------------------------------------- */
  function handleCardClick(pos, fromSpotlight = false) {
    if (state.busy.has(pos)) return; // ignore double clicks mid-flip

    const status = state.status[pos];
    if (status === 'closed') {
      openCard(pos);
    } else if (status === 'question') {
      revealCard(pos);
    } else if (!fromSpotlight && useSpotlight()) {
      openSpotlight(pos); // review a completed card in large view
    }
  }

  function openCard(pos) {
    if (state.status[pos] !== 'closed') return;

    state.status[pos] = 'question';
    state.opened.add(pos);
    state.openOrder = state.openOrder.filter((p) => p !== pos).concat(pos);

    paintCard(cardEls[pos], pos);
    lock(pos);

    if (useSpotlight()) openSpotlight(pos, true);

    updateUI();
    announce(`Card ${pos + 1} opened. ${itemAt(pos).question}`);
  }

  function revealCard(pos) {
    if (state.status[pos] !== 'question' || state.busy.has(pos)) return;

    state.status[pos] = 'answer';
    state.revealed.add(pos);
    state.completed.add(pos); // Set => never counted twice

    viewsFor(pos).forEach((view) => paintCard(view, pos));
    lock(pos);
    updateUI();
    updateSpotlightFooter();

    const item = itemAt(pos);
    announce(`Card ${pos + 1} completed. Answer: ${item.answer}.`);

    // check for bingo once the flip has finished
    window.setTimeout(checkBingo, flipMs());
  }

  function checkBingo() {
    const fresh = LINES.filter((line) =>
      !state.bingoKeys.has(line.key) && line.cells.every((p) => state.completed.has(p))
    );
    if (!fresh.length) return;

    fresh.forEach((line) => {
      state.bingoKeys.add(line.key);
      state.bingos.push(line);
      line.cells.forEach((p) => cardEls[p].classList.add('in-line'));
    });

    updateUI(true);
    celebrate(fresh);
  }

  async function shuffleGame() {
    if (hasProgress()) {
      const ok = await askConfirm({
        title: 'Shuffle the cards?',
        text: 'Shuffling starts a new round. All opened cards, progress and bingos will be cleared.',
        okLabel: 'Shuffle'
      });
      if (!ok) return;
    }
    let next = shuffled(state.order);
    // make sure the board actually changes
    while (next.every((v, i) => v === state.order[i])) next = shuffled(state.order);
    resetGame(next);
    announce('Cards shuffled. A new round has started.');
  }

  async function confirmReset() {
    if (hasProgress() || state.order.some((v, i) => v !== ORIGINAL_ORDER[i])) {
      const ok = await askConfirm({
        title: 'Reset the game?',
        text: 'All cards will be turned face down and the original card order will be restored.',
        okLabel: 'Reset'
      });
      if (!ok) return;
    }
    resetGame(ORIGINAL_ORDER);
    announce('Game reset. All cards are face down.');
  }

  function hasProgress() {
    return state.opened.size > 0;
  }

  function resetGame(order) {
    state.busy.forEach((id) => clearTimeout(id));
    state.busy.clear();

    state.order = [...order];
    state.status = Array(TOTAL).fill('closed');
    state.opened.clear();
    state.revealed.clear();
    state.completed.clear();
    state.bingoKeys.clear();
    state.bingos = [];
    state.openOrder = [];

    if (el.spotlight.open) el.spotlight.close();
    hideToast();

    // repaint without flipping backwards through the question side
    el.board.classList.add('no-anim');
    cardEls.forEach((c, pos) => {
      c.classList.remove('in-line');
      paintCard(c, pos);
    });
    void el.board.offsetWidth; // force reflow
    el.board.classList.remove('no-anim');

    el.board.classList.remove('is-dealing');
    void el.board.offsetWidth;
    el.board.classList.add('is-dealing');
    window.setTimeout(() => el.board.classList.remove('is-dealing'), 1000);

    updateUI();
  }

  /* -------------------------------------------------------
     9. UI UPDATES
  ------------------------------------------------------- */
  function updateUI(newBingo = false) {
    const done = state.completed.size;
    const bingoCount = state.bingos.length;

    el.headerDone.textContent = done;
    el.panelCount.textContent = `${done} / ${TOTAL}`;
    el.progressFill.style.width = `${(done / TOTAL) * 100}%`;
    el.progressBar.setAttribute('aria-valuenow', String(done));
    el.progressBar.setAttribute('aria-valuetext', `${done} of ${TOTAL} cards completed`);

    el.statOpened.textContent = state.opened.size;
    el.statCompleted.textContent = done;
    el.statBingo.textContent = bingoCount;

    // B-I-N-G-O letters light up one per bingo (max 5)
    [...el.bingoLetters.children].forEach((span, i) => {
      const lit = i < bingoCount;
      const wasLit = span.classList.contains('is-lit');
      span.classList.toggle('is-lit', lit);
      span.classList.toggle('just-lit', newBingo && lit && !wasLit);
    });

    if (bingoCount === 0) {
      el.bingoStatus.textContent = 'No bingo yet — complete 5 cards in a line!';
      el.bingoStatus.classList.remove('has-bingo');
    } else {
      el.bingoStatus.textContent = bingoCount === 1 ? '1 Bingo achieved!' : `${bingoCount} Bingos achieved!`;
      el.bingoStatus.classList.add('has-bingo');
    }
    el.bingoList.innerHTML = state.bingos.map((l) => `<li>${esc(l.name)}</li>`).join('');

    if (done === TOTAL) {
      el.bingoStatus.textContent = `All ${TOTAL} cards completed — ${bingoCount} Bingos! Great job!`;
    }

    const active = activePos();
    if (active === null) {
      el.activeInfo.innerHTML = done === TOTAL
        ? '<strong>All cards completed!</strong>'
        : 'Pick a card from the board.';
      el.revealBtn.disabled = true;
      el.revealBtn.setAttribute('aria-label', 'Reveal answer (no card is open)');
    } else {
      const item = itemAt(active);
      el.activeInfo.innerHTML = `<strong>Card ${active + 1}</strong> · ${esc(catLabel(item))}<br>Waiting for the answer…`;
      el.revealBtn.disabled = false;
      el.revealBtn.setAttribute('aria-label', `Reveal answer for card ${active + 1}`);
    }
  }

  /* -------------------------------------------------------
     10. SPOTLIGHT (large card view)
  ------------------------------------------------------- */
  function openSpotlight(pos, justOpened = false) {
    state.spotPos = pos;
    const item = itemAt(pos);
    el.spotTitle.textContent = `Card ${pos + 1} · ${catLabel(item)}`;

    // paint without animation; if the card was just opened, start face down then flip
    el.spotCard.classList.add('no-anim');
    paintCard(el.spotCard, pos, justOpened ? 'closed' : state.status[pos]);
    if (justOpened) {
      // keep the question markup ready on the back face
      const back = el.spotCard.querySelector('.face-back');
      back.className = 'face face-back face-question';
      back.innerHTML = questionHTML(pos, item);
    }

    if (!el.spotlight.open) el.spotlight.showModal();
    void el.spotCard.offsetWidth;
    el.spotCard.classList.remove('no-anim');

    if (justOpened) {
      requestAnimationFrame(() => paintCard(el.spotCard, pos));
    }
    updateSpotlightFooter();
    el.spotCard.focus({ preventScroll: true });
  }

  function updateSpotlightFooter() {
    if (state.spotPos === null) return;
    const answered = state.status[state.spotPos] === 'answer';
    el.spotRevealBtn.disabled = answered;
    el.spotRevealBtn.textContent = answered ? 'Completed ✓' : 'Reveal Answer';
  }

  /* -------------------------------------------------------
     11. CELEBRATION
  ------------------------------------------------------- */
  let toastTimer = null;

  function celebrate(lines) {
    const names = lines.map((l) => l.name).join(' & ');
    const total = state.bingos.length;
    el.toastText.textContent = `${names} complete! (Bingo #${total})`;
    el.toast.hidden = false;
    // restart the entrance animation
    el.toast.style.animation = 'none';
    void el.toast.offsetWidth;
    el.toast.style.animation = '';

    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(hideToast, 4500);
    announce(`Bingo! ${names} complete.`);

    if (!reduceMotion.matches) launchConfetti();
  }

  function hideToast() {
    clearTimeout(toastTimer);
    el.toast.hidden = true;
  }

  function launchConfetti() {
    const colors = ['#F2B53A', '#FCE9A8', '#CFE7F7', '#D3EEDB', '#F8D9CF', '#1B2A4A'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${(Math.random() - 0.5) * 220}px`);
      p.style.setProperty('--rot', `${360 + Math.random() * 540}deg`);
      p.style.setProperty('--dur', `${1.4 + Math.random() * 1.2}s`);
      p.style.animationDelay = `${Math.random() * 0.3}s`;
      frag.appendChild(p);
    }
    el.confetti.appendChild(frag);
    window.setTimeout(() => { el.confetti.innerHTML = ''; }, 3200);
  }

  /* -------------------------------------------------------
     12. DIALOGS
  ------------------------------------------------------- */
  function askConfirm({ title, text, okLabel }) {
    return new Promise((resolve) => {
      el.confirmTitle.textContent = title;
      el.confirmText.textContent = text;
      el.confirmOk.textContent = okLabel || 'Yes';
      el.confirmDialog.returnValue = '';
      el.confirmDialog.addEventListener('close', () => {
        resolve(el.confirmDialog.returnValue === 'ok');
      }, { once: true });
      el.confirmDialog.showModal();
      el.confirmOk.focus();
    });
  }

  function wireDialog(dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close('cancel'); // click on backdrop
      if (e.target.closest('[data-close]')) dialog.close('cancel');
    });
  }

  /* -------------------------------------------------------
     13. EVENTS
  ------------------------------------------------------- */
  function bindEvents() {
    el.board.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      if (!card || !el.board.contains(card)) return;
      handleCardClick(Number(card.dataset.pos));
    });

    el.spotCard.addEventListener('click', () => {
      if (state.spotPos !== null) handleCardClick(state.spotPos, true);
    });

    el.spotRevealBtn.addEventListener('click', () => {
      if (state.spotPos !== null) revealCard(state.spotPos);
    });

    el.spotlight.addEventListener('close', () => {
      const pos = state.spotPos;
      state.spotPos = null;
      if (pos !== null && cardEls[pos]) cardEls[pos].focus({ preventScroll: false });
    });

    el.revealBtn.addEventListener('click', () => {
      const pos = activePos();
      if (pos !== null) revealCard(pos);
    });

    el.spotlightToggle.addEventListener('change', () => { state.spotlightTouched = true; });
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!state.spotlightTouched) el.spotlightToggle.checked = cardsTooSmall();
      }, 150);
    });

    el.instructionsBtn.addEventListener('click', () => el.instructions.showModal());
    el.shuffleBtn.addEventListener('click', shuffleGame);
    el.resetBtn.addEventListener('click', confirmReset);
    el.toast.addEventListener('click', hideToast);

    [el.spotlight, el.instructions, el.confirmDialog].forEach(wireDialog);
  }

  /* -------------------------------------------------------
     14. INIT
  ------------------------------------------------------- */
  function init() {
    buildBoard();
    el.spotlightToggle.checked = cardsTooSmall(); // phones / small cards use spotlight by default
    buildLegend();
    bindEvents();
    updateUI();
  }

  init();
})();
