// ── QuizNova — app.js ──

/* ═══════════ STATE ═══════════ */
const State = {
  username: 'Player',
  selectedCat: 'science',
  questions: [],
  current: 0,
  score: 0,
  correctCount: 0,
  wrongCount: 0,
  timeTaken: [],
  timerInterval: null,
  timeLeft: 15,
  answered: false,
  userAnswers: [],
  totalPlayed: 0,
  bestScore: null,
  streak: 0,
};

const TIMER_DURATION = 15;
const POINTS_CORRECT = 10;
const POINTS_TIME_BONUS = 5;
const CIRCUMFERENCE_TIMER = 2 * Math.PI * 28; // r=28
const CIRCUMFERENCE_SCORE = 2 * Math.PI * 52;  // r=52

/* ═══════════ HELPERS ═══════════ */
function $(id) { return document.getElementById(id); }

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(`screen-${name}`).classList.add('active');
}

function showToast(msg, duration = 2400) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function loadStorage() {
  const data = JSON.parse(localStorage.getItem('quiznova') || '{}');
  State.totalPlayed = data.totalPlayed || 0;
  State.bestScore   = data.bestScore   || null;
  State.streak      = data.streak      || 0;
}

function saveStorage() {
  localStorage.setItem('quiznova', JSON.stringify({
    totalPlayed: State.totalPlayed,
    bestScore: State.bestScore,
    streak: State.streak,
  }));
}

/* ═══════════ HOME SCREEN ═══════════ */
function initHome() {
  loadStorage();
  renderCategories();
  updateHomeSidebar();

  $('startBtn').onclick = startCountdown;
  $('usernameInput').onkeydown = e => { if (e.key === 'Enter') startCountdown(); };
}

function renderCategories() {
  const grid = $('categoryGrid');
  grid.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'cat-card' + (cat.id === State.selectedCat ? ' selected' : '');
    card.style.setProperty('--cat-color', cat.color);
    card.innerHTML = `
      <div class="cat-icon">${cat.icon}</div>
      <div class="cat-info">
        <strong>${cat.name}</strong>
        <small>${cat.description}</small>
      </div>`;
    card.onclick = () => {
      State.selectedCat = cat.id;
      document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    };
    grid.appendChild(card);
  });
}

function updateHomeSidebar() {
  $('statPlayed').textContent = State.totalPlayed;
  $('statBest').textContent   = State.bestScore !== null ? State.bestScore : '—';
  $('statStreak').textContent = State.streak;
}

/* ═══════════ COUNTDOWN ═══════════ */
function startCountdown() {
  const name = $('usernameInput').value.trim();
  if (!name) { showToast('✏️ Please enter your name first!'); return; }
  State.username = name;

  const cat = CATEGORIES.find(c => c.id === State.selectedCat);
  $('countdownCat').textContent = `${cat.icon} ${cat.name}`;
  showScreen('countdown');

  let count = 3;
  $('countdownNum').textContent = count;

  const interval = setInterval(() => {
    count--;
    if (count <= 0) {
      clearInterval(interval);
      startQuiz();
    } else {
      $('countdownNum').textContent = count;
    }
  }, 1000);
}

/* ═══════════ QUIZ SCREEN ═══════════ */
function startQuiz() {
  const pool = QUESTIONS[State.selectedCat];
  State.questions   = shuffle(pool).slice(0, 10);
  State.current     = 0;
  State.score       = 0;
  State.correctCount= 0;
  State.wrongCount  = 0;
  State.timeTaken   = [];
  State.userAnswers = [];

  const cat = CATEGORIES.find(c => c.id === State.selectedCat);
  $('quizCatLabel').textContent = `${cat.icon} ${cat.name}`;
  $('liveScore').textContent = '0';

  $('exitBtn').onclick = () => {
    if (confirm('Exit the quiz? Progress will be lost.')) {
      clearInterval(State.timerInterval);
      showScreen('home');
      updateHomeSidebar();
    }
  };

  $('nextBtn').onclick = nextQuestion;

  showScreen('quiz');
  loadQuestion();
}

function loadQuestion() {
  const q = State.questions[State.current];
  State.answered = false;

  // Header
  $('questionCounter').textContent = `Q ${State.current + 1} / ${State.questions.length}`;
  $('qNumBadge').textContent = String(State.current + 1).padStart(2, '0');
  $('progressFill').style.width = `${((State.current) / State.questions.length) * 100}%`;

  // Question
  $('questionText').textContent = q.question;

  // Options
  const grid = $('optionsGrid');
  grid.innerHTML = '';
  const letters = ['A','B','C','D'];
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span>${opt}`;
    btn.onclick = () => selectAnswer(i, btn);
    grid.appendChild(btn);
  });

  $('nextBtn').disabled = true;
  startTimer();
}

function startTimer() {
  clearInterval(State.timerInterval);
  State.timeLeft = TIMER_DURATION;
  updateTimerUI(TIMER_DURATION);

  State.timerInterval = setInterval(() => {
    State.timeLeft--;
    updateTimerUI(State.timeLeft);

    if (State.timeLeft <= 3) {
      $('timerArc').style.stroke = '#ff5e7d';
    } else if (State.timeLeft <= 7) {
      $('timerArc').style.stroke = '#ffd93d';
    } else {
      $('timerArc').style.stroke = 'var(--accent)';
    }

    if (State.timeLeft <= 0) {
      clearInterval(State.timerInterval);
      if (!State.answered) timeUp();
    }
  }, 1000);
}

function updateTimerUI(t) {
  $('timerText').textContent = t;
  const offset = CIRCUMFERENCE_TIMER * (1 - t / TIMER_DURATION);
  $('timerArc').style.strokeDashoffset = offset;
}

function selectAnswer(idx, btnEl) {
  if (State.answered) return;
  State.answered = true;
  clearInterval(State.timerInterval);

  const timeTaken = TIMER_DURATION - State.timeLeft;
  State.timeTaken.push(timeTaken);

  const q = State.questions[State.current];
  const btns = $('optionsGrid').querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);

  State.userAnswers.push({ questionIdx: State.current, chosen: idx });

  if (idx === q.answer) {
    btnEl.classList.add('correct');
    const bonus = State.timeLeft >= 10 ? POINTS_TIME_BONUS : 0;
    const pts = POINTS_CORRECT + bonus;
    State.score += pts;
    State.correctCount++;
    $('liveScore').textContent = State.score;
    if (bonus) showToast(`✅ Correct! +${pts} pts (Speed Bonus!)`, 1800);
    else showToast(`✅ Correct! +${pts} pts`, 1500);
  } else {
    btnEl.classList.add('wrong');
    btnEl.classList.add('shake');
    btns[q.answer].classList.add('correct');
    State.wrongCount++;
    showToast('❌ Wrong answer!', 1500);
  }

  // Highlight correct
  btns[q.answer].classList.add('correct');
  $('nextBtn').disabled = false;
}

function timeUp() {
  State.answered = true;
  const q = State.questions[State.current];
  const btns = $('optionsGrid').querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);
  btns[q.answer].classList.add('correct');
  State.timeTaken.push(TIMER_DURATION);
  State.userAnswers.push({ questionIdx: State.current, chosen: -1 });
  State.wrongCount++;
  showToast('⏰ Time\'s up!', 1500);
  $('nextBtn').disabled = false;
}

function nextQuestion() {
  State.current++;
  if (State.current >= State.questions.length) {
    endQuiz();
  } else {
    loadQuestion();
  }
}

/* ═══════════ RESULT SCREEN ═══════════ */
function endQuiz() {
  clearInterval(State.timerInterval);
  $('progressFill').style.width = '100%';

  State.totalPlayed++;
  if (State.bestScore === null || State.score > State.bestScore) {
    State.bestScore = State.score;
  }
  if (State.correctCount === State.questions.length) {
    State.streak++;
  } else {
    State.streak = 0;
  }
  saveStorage();

  const maxScore = State.questions.length * (POINTS_CORRECT + POINTS_TIME_BONUS);
  const pct = State.score / maxScore;

  // Emoji / Title
  let emoji, title;
  if (pct >= 0.9) { emoji = '🏆'; title = 'Legendary!'; }
  else if (pct >= 0.75) { emoji = '⭐'; title = 'Excellent!'; }
  else if (pct >= 0.5) { emoji = '👍'; title = 'Good Job!'; }
  else if (pct >= 0.3) { emoji = '📚'; title = 'Keep Studying!'; }
  else { emoji = '💪'; title = 'Don\'t Give Up!'; }

  $('resultEmoji').textContent = emoji;
  $('resultTitle').textContent = title;
  $('resultSub').textContent = `${State.username}, you scored`;
  $('scoreVal').textContent = State.score;
  $('scoreMax').textContent = maxScore;
  $('rCorrect').textContent = State.correctCount;
  $('rWrong').textContent = State.wrongCount;

  const avgTime = State.timeTaken.length
    ? Math.round(State.timeTaken.reduce((a,b) => a+b, 0) / State.timeTaken.length)
    : 0;
  $('rTime').textContent = `${avgTime}s`;

  const xp = State.score + (State.correctCount * 2);
  $('rXP').textContent = xp;

  // Animate score arc
  const arc = $('scoreArc');
  // Insert gradient def
  const svgEl = arc.closest('svg');
  if (!svgEl.querySelector('defs')) {
    svgEl.insertAdjacentHTML('afterbegin', `
      <defs>
        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7c6bff"/>
          <stop offset="100%" stop-color="#4ecdc4"/>
        </linearGradient>
      </defs>`);
    arc.style.stroke = 'url(#scoreGrad)';
  }

  setTimeout(() => {
    const dashOffset = CIRCUMFERENCE_SCORE * (1 - pct);
    arc.style.strokeDashoffset = dashOffset;
  }, 100);

  // Achievement
  const ab = $('achievementBanner');
  if (State.correctCount === State.questions.length) {
    ab.classList.remove('hidden');
    $('achievementText').textContent = '🎉 Perfect Score! All questions correct!';
  } else if (State.streak >= 3) {
    ab.classList.remove('hidden');
    $('achievementText').textContent = `🔥 ${State.streak} quiz streak! You're on fire!`;
  } else {
    ab.classList.add('hidden');
  }

  $('retryBtn').onclick = () => startCountdown();
  $('reviewBtn').onclick = showReview;
  $('homeBtn').onclick = () => {
    showScreen('home');
    updateHomeSidebar();
  };

  showScreen('result');
}

/* ═══════════ REVIEW SCREEN ═══════════ */
function showReview() {
  const list = $('reviewList');
  list.innerHTML = '';
  const letters = ['A','B','C','D'];

  State.questions.forEach((q, qi) => {
    const ua = State.userAnswers[qi];
    const chosen = ua ? ua.chosen : -1;
    const isCorrect = chosen === q.answer;

    const item = document.createElement('div');
    item.className = 'review-item';

    const badgeClass = isCorrect ? 'correct-badge' : 'wrong-badge';
    const badgeIcon  = isCorrect ? '✓' : '✗';

    let optsHtml = q.options.map((opt, oi) => {
      let cls = '';
      if (oi === q.answer) cls = 'correct-opt';
      else if (oi === chosen && !isCorrect) cls = 'wrong-opt';
      return `<div class="rv-opt ${cls}">${letters[oi]}. ${opt}</div>`;
    }).join('');

    item.innerHTML = `
      <div class="rv-q">
        <span class="rv-badge ${badgeClass}">${badgeIcon}</span>
        Question ${qi + 1}
      </div>
      <p class="rv-text">${q.question}</p>
      <div class="rv-answers">${optsHtml}</div>`;

    list.appendChild(item);
  });

  $('backBtn').onclick = () => showScreen('result');
  showScreen('review');
}

/* ═══════════ INIT ═══════════ */
document.addEventListener('DOMContentLoaded', initHome);