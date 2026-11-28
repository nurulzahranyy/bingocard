/* =========================================================
   ENGLISH BINGO CHALLENGE — script.js
   Vanilla JavaScript, no dependencies, works offline.
   ========================================================= */

(() => {
  'use strict';

  /* -------------------------------------------------------
     1. QUIZ DATA — edit questions & answers here
     -------------------------------------------------------
     category   : greetings | help | directions | service
     question   : shown after the card is opened
     answer     : the correct answer (big text on the back)
     english    : English phrase
     indonesian : Indonesian translation
     note       : optional tip / pronunciation guide
  ------------------------------------------------------- */
  const CATEGORIES = {
    greetings:  { label: 'Greetings',      color: '#FCE9A8' },
    help:       { label: 'Offering Help',  color: '#CFE7F7' },
    directions: { label: 'Directions',     color: '#D3EEDB' },
    service:    { label: 'Public Service', color: '#F8D9CF' }
  };

  const QUIZ_DATA = [
    { category: 'greetings',  question: 'What does "Good morning" mean?',                     answer: 'Selamat pagi',                    english: 'Good morning',                    indonesian: 'Selamat pagi',                     note: 'Used until about 12 noon. Say: gud MOR-ning.' },
    { category: 'greetings',  question: 'How do you say "Terima kasih" in English?',          answer: 'Thank you',                       english: 'Thank you',                       indonesian: 'Terima kasih',                     note: 'More polite: "Thank you very much." Say: THANK-yoo.' },
    { category: 'service',    question: 'What does "Please wait" mean?',                      answer: 'Silakan tunggu',                  english: 'Please wait',                     indonesian: 'Silakan tunggu',                   note: 'Softer version: "Please wait a moment."' },
    { category: 'help',       question: 'How do you ask someone if they need help?',          answer: 'How can I help you?',             english: 'How can I help you?',             indonesian: 'Ada yang bisa saya bantu?',        note: 'Also correct: "May I help you?" — a little more formal.' },
    { category: 'directions', question: 'What does "Parking area" mean?',                     answer: 'Area parkir',                     english: 'Parking area',                    indonesian: 'Area parkir',                      note: 'Also called "car park" (British) or "parking lot" (American).' },
    { category: 'greetings',  question: 'How do you say "Silakan masuk" in English?',         answer: 'Please come in',                  english: 'Please come in',                  indonesian: 'Silakan masuk',                    note: 'Say it with a smile and an open-hand gesture.' },
    { category: 'service',    question: 'What does "Appointment" mean?',                      answer: 'Janji temu',                      english: 'Appointment',                     indonesian: 'Janji temu',                       note: 'Example: "Do you have an appointment?" Say: uh-POINT-ment.' },
    { category: 'greetings',  question: 'How do you say "Permisi" in English?',               answer: 'Excuse me',                       english: 'Excuse me',                       indonesian: 'Permisi',                          note: 'Use it to get attention or to pass someone politely.' },
    { category: 'greetings',  question: 'What does "Have a nice day" mean?',                  answer: 'Semoga hari Anda menyenangkan',   english: 'Have a nice day',                 indonesian: 'Semoga hari Anda menyenangkan',    note: 'A friendly way to end a conversation with a visitor.' },
    { category: 'directions', question: 'How do you ask where the parking area is?',          answer: 'Where is the parking area?',      english: 'Where is the parking area?',      indonesian: 'Di mana area parkirnya?',          note: 'Possible reply: "It’s in front of the building."' },
    { category: 'service',    question: 'What does "Waiting room" mean?',                     answer: 'Ruang tunggu',                    english: 'Waiting room',                    indonesian: 'Ruang tunggu',                     note: 'Example: "Please take a seat in the waiting room."' },
    { category: 'service',    question: 'How do you say "Silakan duduk" in English?',         answer: 'Please have a seat',              english: 'Please have a seat',              indonesian: 'Silakan duduk',                    note: '"Have a seat" sounds softer than "Sit down."' },
    { category: 'directions', question: 'What does "Turn left" mean?',                        answer: 'Belok kiri',                      english: 'Turn left',                       indonesian: 'Belok kiri',                       note: 'Opposite: "Turn right" = belok kanan.' },
    { category: 'directions', question: 'How do you say "Lurus saja" in English?',            answer: 'Go straight ahead',               english: 'Go straight ahead',               indonesian: 'Lurus saja',                       note: 'Example: "Go straight ahead, then turn right."' },
    { category: 'directions', question: 'What does "Restroom" mean?',                         answer: 'Toilet / kamar kecil',            english: 'Restroom',                        indonesian: 'Toilet / kamar kecil',             note: 'Polite question: "Where is the restroom, please?"' },
    { category: 'help',       question: 'How do you politely ask for a visitor’s name?', answer: 'May I have your name, please?',   english: 'May I have your name, please?',   indonesian: 'Boleh saya tahu nama Anda?',       note: '"May I…" is more polite than "What is your name?"' },
    { category: 'service',    question: 'What does "Queue number" mean?',                     answer: 'Nomor antrean',                   english: 'Queue number',                    indonesian: 'Nomor antrean',                    note: 'Example: "Please take a queue number." Say: KYOO number.' },
    { category: 'service',    question: 'How do you say "Silakan isi formulir ini" in English?', answer: 'Please fill out this form',    english: 'Please fill out this form',       indonesian: 'Silakan isi formulir ini',         note: '"Fill in this form" is also correct (British English).' },
    { category: 'directions', question: 'What does "Next to" mean?',                          answer: 'Di sebelah',                      english: 'Next to',                         indonesian: 'Di sebelah',                       note: 'Example: "The counter is next to the door."' },
    { category: 'greetings',  question: 'How do you say "Sama-sama" in English?',             answer: 'You’re welcome',             english: 'You’re welcome',             indonesian: 'Sama-sama',                        note: 'The reply to "Thank you." Casual: "No problem."' },
    { category: 'service',    question: 'What does "Information desk" mean?',                 answer: 'Meja informasi',                  english: 'Information desk',                indonesian: 'Meja informasi',                   note: 'Example: "Please ask at the information desk."' },
    { category: 'help',       question: 'How do you offer to show someone the way?',          answer: 'Let me show you the way',         english: 'Let me show you the way',         indonesian: 'Mari saya tunjukkan jalannya',     note: 'Use it while walking with the visitor to the place.' },
    { category: 'help',       question: 'How do you say "Mohon maaf atas ketidaknyamanannya"?', answer: 'Sorry for the inconvenience',  english: 'Sorry for the inconvenience',     indonesian: 'Mohon maaf atas ketidaknyamanannya', note: 'More formal: "We apologize for the inconvenience."' },
    { category: 'directions', question: 'What does "Upstairs" mean?',                         answer: 'Di lantai atas',                  english: 'Upstairs',                        indonesian: 'Di lantai atas',                   note: 'Opposite: "Downstairs" = di lantai bawah.' },
    { category: 'help',       question: 'How do you politely ask someone to repeat?',         answer: 'Could you repeat that, please?',  english: 'Could you repeat that, please?',  indonesian: 'Bisakah Anda mengulanginya?',      note: 'Also: "Sorry, could you say that again?"' }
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
      <span class="q-text">${esc(item.question)}</span>
      <span class="mini">?</span>
      <span class="hint">${ICON_EYE}<span>Click again to reveal the answer.</span></span>`;
  }

  function answerHTML(pos, item) {
    const note = item.note ? `<span class="a-note">${esc(item.note)}</span>` : '';
    return `
      <span class="face-head">
        <span class="answer-label"><span class="num-badge">${pos + 1}</span><span>Correct Answer</span></span>
        <span class="done-badge" title="Completed">${ICON_CHECK}</span>
      </span>
      <span class="a-text">${esc(item.answer)}</span>
      <dl class="pair">
        <dt>EN</dt><dd>${esc(item.english)}</dd>
        <dt>ID</dt><dd>${esc(item.indonesian)}</dd>
      </dl>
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
    narrowScreen.addEventListener('change', (e) => {
      if (!state.spotlightTouched) el.spotlightToggle.checked = e.matches;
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
    el.spotlightToggle.checked = narrowScreen.matches; // phones use spotlight by default
    buildBoard();
    buildLegend();
    bindEvents();
    updateUI();
  }

  init();
})();
