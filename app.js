const app = {
  activeExam: null,
  score: 0,
  timer: null,
  timeLeft: 0,
  progress: JSON.parse(localStorage.getItem('mobil_progress')) || {},
  soundEnabled: JSON.parse(localStorage.getItem('mobil_sound')) !== false,
  audioCtx: null,
  
  init() {
    this.initAudio();
    this.renderHome();
  },

  initAudio() {
    this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    this.updateSoundBtn();
  },

  playTone(freq, type, duration, vol = 0.1) {
    if (!this.soundEnabled || !this.audioCtx) return;
    if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, this.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + duration);
    osc.connect(gain); gain.connect(this.audioCtx.destination);
    osc.start(); osc.stop(this.audioCtx.currentTime + duration);
  },

  playSound(type) {
    switch(type) {
      case 'click': this.playTone(800, 'sine', 0.1, 0.05); break;
      case 'success': this.playTone(600, 'sine', 0.1); setTimeout(() => this.playTone(900, 'sine', 0.2), 100); break;
      case 'fail': this.playTone(300, 'sawtooth', 0.2, 0.05); setTimeout(() => this.playTone(200, 'sawtooth', 0.3, 0.05), 150); break;
      case 'win': [440, 554, 659, 880].forEach((f, i) => setTimeout(() => this.playTone(f, 'sine', 0.4, 0.1), i * 150)); break;
    }
  },

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    localStorage.setItem('mobil_sound', this.soundEnabled);
    this.updateSoundBtn(); if (this.soundEnabled) this.playSound('click');
  },

  updateSoundBtn() {
    const btn = document.getElementById('btn-sound');
    if (btn) btn.innerText = this.soundEnabled ? '🔊' : '🔇';
  },

  renderHome() {
    const grid = document.getElementById('exam-grid');
    grid.innerHTML = '';
    const allCards = window.EXAM_DATA.flatMap(e => e.flashcards);
    const fact = allCards[Math.floor(Math.random()*allCards.length)];
    grid.innerHTML = `<div class="q-card" style="grid-column: 1 / -1; margin-bottom: 2rem; border-color: var(--primary);"><div class="q-num">💡 GÜNÜN TİPOSU</div><p class="q-text">${fact.front}</p><p class="a-text">${fact.back}</p></div>`;
    
    window.EXAM_DATA.forEach(exam => {
      const isDone = this.progress[exam.id]?.study;
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-icon">${this.getIcon(exam.id)}</div>
        <h3 class="card-title">${exam.title}</h3>
        <p class="card-desc">Soru-Cevap ve İnteraktif Oyunlar.</p>
        ${isDone ? '<span style="color:var(--accent); font-size:0.7rem; font-weight:700; margin-top:10px;">LEVEL COMPLETE ✅</span>' : ''}
      `;
      card.onclick = () => this.showSelection(exam);
      grid.appendChild(card);
    });
  },

  getIcon(id) {
    const icons = { '1-1': '☕', '1-2': '🔄', '2-1': '📱', '2-2': '☁️' };
    return icons[id] || '📖';
  },

  showView(id) {
    this.playSound('click');
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    window.scrollTo(0,0);
  },

  showHome() { this.activeExam = null; this.showView('view-home'); this.renderHome(); },

  showSelection(exam) {
    this.activeExam = exam;
    document.getElementById('selected-title').innerText = exam.title;
    this.showView('view-selection');
    this.renderBadges();
  },

  startSummary() {
    const c = document.getElementById('content-container');
    c.innerHTML = `
      <div class="game-container" style="text-align:left;">
        <h2 style="text-align:center; margin-bottom:2rem; color:var(--primary);">📖 ${this.activeExam.title} ÖZETİ</h2>
        <div class="q-card" style="line-height:1.8; font-size:1.1rem; border-left:4px solid var(--accent);">
          ${this.activeExam.summary}
        </div>
        
        <div style="text-align:center; margin-top:2rem;">
          <button class="btn" onclick="app.startStudy()">📚 ÇALIŞMAYA BAŞLA</button>
        </div>
      </div>
    `;
    this.showView('view-content');
  },

  startOpenEnded() {
    const c = document.getElementById('content-container');
    const qs = this.activeExam.openEndedQuestions || [];
    
    if(qs.length === 0) {
      c.innerHTML = `<div class="game-container"><h3 style="text-align:center;">Bu ünite için açık uçlu soru bulunamadı.</h3></div>`;
      return;
    }

    c.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2.5rem; flex-wrap:wrap;">
          <h2 style="color:var(--accent); margin:0;">${this.activeExam.title} / Açık Uçlu Sınav</h2>
          <button class="btn btn-secondary" style="padding:0.7rem 1.2rem; font-size:0.7rem;" onclick="app.printOpenEnded()">🖨️ PDF İNDİR</button>
      </div>
      ${qs.map((q, i) => `<div class="q-card" style="margin-bottom:2rem;"><div class="q-num">SORU ${i+1}</div><p class="q-text" style="font-weight:bold; font-size:1.1rem; margin-bottom:1rem; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:10px;">${q.q}</p><p class="a-text" style="color:var(--accent); line-height:1.6; font-size:1.05rem;"><strong style="color:var(--text);">Cevap:</strong> ${q.a}</p></div>`).join('')}
    `;
    this.saveProgress('test');
    this.showView('view-content');
  },

  startStudy() {
    const c = document.getElementById('content-container');
    c.innerHTML = `<h2>${this.activeExam.title} Notları</h2>${this.activeExam.questions.map((q, i) => `<div class="q-card"><div class="q-num">SORU ${i+1}</div><p class="q-text">${q.q}</p><p class="a-text">${q.a}</p></div>`).join('')}`;
    this.saveProgress('study');
    this.showView('view-content');
  },

  startFlashcards() {
    const c = document.getElementById('content-container');
    c.innerHTML = `<div class="fc-grid">${this.activeExam.flashcards.map(f => `<div class="fc-card" onclick="this.classList.toggle('flipped')"><div class="fc-inner"><div class="fc-front">${f.front}</div><div class="fc-back">${f.back}</div></div></div>`).join('')}</div>`;
    this.saveProgress('flash');
    this.showView('view-content');
  },

  startGame(type) {
    this.score = 0;
    this.showView('view-content');
    if(type === 'tf') this.playTF();
    else if(type === 'word') this.playWord();
    else if(type === 'time') this.playTime();
  },

  playTF() {
    const q = this.activeExam.questions[Math.floor(Math.random()*this.activeExam.questions.length)];
    const isCorrect = Math.random() > 0.5;
    const ans = isCorrect ? q.a : this.activeExam.questions[Math.floor(Math.random()*this.activeExam.questions.length)].a;
    const c = document.getElementById('content-container');
    c.innerHTML = `<div class="game-container"><h3>Doğru mu Yanlış mı?</h3><div class="q-card"><p class="q-text">${q.q}</p><p class="a-text" style="color:var(--accent)">Cevap: ${ans}</p></div><div style="display:flex; gap:1rem; justify-content:center; margin-top:2rem;"><button class="btn" onclick="app.checkTF(true, ${ans === q.a})">DOĞRU</button><button class="btn btn-secondary" onclick="app.checkTF(false, ${ans === q.a})">YANLIŞ</button></div></div>`;
  },

  checkTF(p, c) { if(p === c) { this.playSound('success'); this.score++; this.playTF(); } else { this.playSound('fail'); this.endGame('Ups!', `Puanın: ${this.score}`); } },

  playWord() {
    const q = this.activeExam.questions[Math.floor(Math.random()*this.activeExam.questions.length)];
    const word = q.a.toUpperCase().replace(/[.,]/g,'');
    let hidden = word.split('').map(c => c === ' ' ? ' ' : '_').join('');
    const c = document.getElementById('content-container');
    c.innerHTML = `<div class="game-container"><h3>Terimi Bul</h3><p style="margin-bottom:2rem">${q.q}</p><div class="word-display" id="word-box">${hidden}</div><div class="keyboard">${"ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ".split('').map(l => `<button class="key" onclick="app.guess('${l}','${word}',this)">${l}</button>`).join('')}</div></div>`;
  },

  guess(l, w, b) {
    this.playSound('click');
    b.classList.add('used');
    const box = document.getElementById('word-box');
    let curr = box.innerText.split('');
    let found = false;
    w.split('').forEach((c, i) => { if(c === l) { curr[i] = l; found = true; } });
    box.innerText = curr.join('');
    if(!curr.includes('_')) { this.playSound('win'); this.saveProgress('game'); this.endGame('Mükemmel!', `Kelime: ${w}`); this.triggerConfetti(); }
    else if(!w.includes(l)) { this.playSound('fail'); } else { this.playSound('success'); }
  },

  playTime() {
    this.timeLeft = 60;
    this.timer = setInterval(() => {
      this.timeLeft--;
      document.getElementById('game-status').innerText = `KALAN SÜRE: ${this.timeLeft}s | PUAN: ${this.score}`;
      if(this.timeLeft <= 0) { clearInterval(this.timer); this.endGame('Süre Doldu!', `Toplam Puan: ${this.score}`); }
    }, 1000);
    this.nextTimeQ();
  },

  nextTimeQ() {
    const q = this.activeExam.questions[Math.floor(Math.random()*this.activeExam.questions.length)];
    const opts = [q.a, ...this.activeExam.questions.filter(x => x.a !== q.a).map(x => x.a).sort(() => 0.5-Math.random()).slice(0,2)].sort(() => 0.5-Math.random());
    const c = document.getElementById('content-container');
    c.innerHTML = `<div class="game-container"><div class="q-card"><p class="q-text">${q.q}</p></div><div style="display:grid; gap:10px; margin-top:1rem;">${opts.map(o => `<button class="btn btn-secondary" onclick="app.checkTimeQ('${o}','${q.a}')">${o}</button>`).join('')}</div></div>`;
  },

  checkTimeQ(p, c) { if(p === c) { this.playSound('success'); this.score++; } else { this.playSound('fail'); } this.nextTimeQ(); },

  endGame(t, m) {
    clearInterval(this.timer);
    document.getElementById('game-status').innerText = '';
    const b = document.getElementById('result-body');
    b.innerHTML = `<h2 style="color:var(--primary); margin-bottom:1rem;">${t}</h2><p style="font-size:1.5rem; margin-bottom:2rem;">${m}</p><button class="btn" onclick="app.closeModal()">TEKRAR</button>`;
    if(t.includes('Mükemmel') || t.includes('Bitti') || t.includes('Süre')) this.playSound('win');
    document.getElementById('modal-result').classList.add('active');
  },

  closeModal() { document.getElementById('modal-result').classList.remove('active'); this.showSelection(this.activeExam); },

  saveProgress(type) {
    if(!this.progress[this.activeExam.id]) this.progress[this.activeExam.id] = {};
    this.progress[this.activeExam.id][type] = true;
    localStorage.setItem('mobil_progress', JSON.stringify(this.progress));
    this.showAchievementToast('Yeni bir rozet kazandın!');
  },

  renderBadges() {
    const c = document.getElementById('badges');
    const types = ['study', 'flash', 'game'];
    const icons = { study: '📚', flash: '🎴', game: '🎮' };
    c.innerHTML = types.map(t => `<span class="badge ${this.progress[this.activeExam.id]?.[t] ? 'earned' : ''}" style="padding:5px 10px; border-radius:10px; border:1px solid var(--glass-border); margin-right:5px;">${icons[t]}</span>`).join('');
  },

  printNotes() {
    const a = document.getElementById('print-area');
    let html = `<div style="text-align:center"><h1 style="font-family:sans-serif">${this.activeExam.title} - Çalışma Kağıdı</h1><p>Hazırlayan: Fatih PATIR</p></div><hr>`;
    html += this.activeExam.questions.map(q => `<div style="margin-bottom:15px; border-bottom:1px solid #ddd; padding:10px;"><strong>S: ${q.q}</strong><br>C: ${q.a}</div>`).join('');
    a.innerHTML = html;
    window.print();
  },

  printOpenEnded() {
    const a = document.getElementById('print-area');
    let html = `<div style="text-align:center"><h1 style="font-family:sans-serif">${this.activeExam.title} - Açık Uçlu Sınav Soruları</h1><p>Hazırlayan: Fatih PATIR</p></div><hr>`;
    if(this.activeExam.openEndedQuestions) {
      html += this.activeExam.openEndedQuestions.map((q, i) => `
        <div style="margin-bottom:25px; padding:15px; border-bottom:1px solid #eee; font-family:sans-serif;">
          <strong style="font-size:13pt;">Soru ${i+1}: ${q.q}</strong><br><br>
          <div style="font-size:12pt; color:#222;"><strong>Cevap:</strong> ${q.a}</div>
        </div>
      `).join('');
    }
    a.innerHTML = html;
    window.print();
  },

  showAchievementToast(msg) {
    const t = document.getElementById('achievement-toast');
    t.innerText = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  },

  triggerConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const parts = [];
    for(let i=0; i<100; i++) parts.push({ x: Math.random()*canvas.width, y: -10, r: Math.random()*6+2, d: Math.random()*canvas.width, color: `hsl(${Math.random()*360},100%,50%)` });
    function draw() {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      parts.forEach(p => { ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill(); p.y += 3; });
      if(parts.some(p => p.y < canvas.height)) requestAnimationFrame(draw);
    }
    draw();
  },

  toggleTheme() {
    document.body.style.filter = document.body.style.filter === 'grayscale(1)' ? 'none' : 'grayscale(1)';
  }
};

window.onload = () => app.init();
