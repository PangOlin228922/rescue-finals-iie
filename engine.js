// =========================================================================
// 搶救期末考｜資訊工程導論 (IIE) 核心互動引擎 (IieApp)
// 支援五種教授真實考題題型：
//   1. term-en  : 專業術語中翻英填空（強制英文作答，大小寫與符號合理容錯）
//   2. tf       : 是非題 (True / False，全英文專業術語)
//   3. single   : 單選題（全英文專業術語）
//   4. multi    : 多選題（須全選對，全英文專業術語）
//   5. code-fill: 程式碼判讀、Row-major 位址計算與邏輯填空
// 以及：憤怒鳥式循序選關地圖（漸消提示）、自由模式（86 術語字典＋互動工具）、全範圍盲測
// =========================================================================
(function () {
  'use strict';

  const MOCK_STORAGE_KEY = 'iie_mock_training_v1';

  let activeTab = 'pl_hist'; // 6 章節 id 或 'mock'
  let subMode = 'campaign';  // 'campaign' | 'free'
  let currentLevel = null;   // 1-based level index
  let wrongAttempts = 0;
  let usedHint = false;
  let usedReveal = false;
  let passedCurrent = false;

  // 作答暫存狀態
  let selectedSingle = null;
  let selectedMulti = new Set();
  let selectedTf = null;

  // 模擬訓練狀態
  let mockScope = 'all'; // 'all' | 'exam50' | 'ch8' | 'term-en' | 'code-fill' | 'choice'
  let mockQueue = [];
  let currentMockQ = null;

  // 正式 50 題（80 分鐘／100 分）模擬考狀態
  const EXAM50_TOTAL = 50;
  const EXAM50_DURATION_SEC = 80 * 60;
  let exam50 = {
    active: false,
    finished: false,
    questions: [],
    index: 0,
    score: 0,
    correctCount: 0,
    remainingSec: EXAM50_DURATION_SEC,
    timerId: null
  };

  // 自由模式狀態
  let freeSubTab = 'glossary'; // 'glossary' | 'tools'
  let glossFilter = 'all';
  let glossSearch = '';
  let glossMaskEn = false;
  const unmaskedTerms = new Set();

  function getAllBankByChapter() {
    return Object.assign({}, window.IieCh6Data || {}, window.IieCh7Data || {}, window.IieCh8Data || {});
  }

  function getChapterQuestions(chId) {
    const bank = getAllBankByChapter();
    return Array.isArray(bank[chId]) ? bank[chId] : [];
  }

  function getAllQuestionsFlat() {
    const out = [];
    window.IieConfig.CHAPTERS.forEach(ch => {
      getChapterQuestions(ch.id).forEach((q, idx) => {
        out.push(Object.assign({}, q, { _ch: ch.id, _lv: idx + 1 }));
      });
    });
    return out;
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  // 渲染行內反引號 `code`
  function formatRichText(s) {
    return escHtml(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function loadChapterProg(chId) {
    const ch = window.IieConfig.getChapter(chId);
    try {
      const raw = localStorage.getItem(ch.storageKey);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          unlocked: Math.max(1, Math.floor(Number(p.unlocked) || 1)),
          stars: (p.stars && typeof p.stars === 'object') ? p.stars : {},
          streak: Math.max(0, Math.floor(Number(p.streak) || 0))
        };
      }
    } catch (_) {}
    return { unlocked: 1, stars: {}, streak: 0 };
  }

  function saveChapterProg(chId, prog) {
    const ch = window.IieConfig.getChapter(chId);
    try { localStorage.setItem(ch.storageKey, JSON.stringify(prog)); } catch (_) {}
    if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
      window.CloudAuth.scheduleSync();
    }
  }

  function loadMockStats() {
    try {
      const raw = localStorage.getItem(MOCK_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          attempted: Math.max(0, Math.floor(Number(p.attempted) || 0)),
          passed: Math.max(0, Math.floor(Number(p.passed) || 0)),
          firstTryPass: Math.max(0, Math.floor(Number(p.firstTryPass) || 0)),
          streak: Math.max(0, Math.floor(Number(p.streak) || 0)),
          bestStreak: Math.max(0, Math.floor(Number(p.bestStreak) || 0))
        };
      }
    } catch (_) {}
    return { attempted: 0, passed: 0, firstTryPass: 0, streak: 0, bestStreak: 0 };
  }

  function saveMockStats(m) {
    try { localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(m)); } catch (_) {}
    if (window.CloudAuth && typeof window.CloudAuth.scheduleSync === 'function') {
      window.CloudAuth.scheduleSync();
    }
  }

  function toHalfWidth(str) {
    return String(str || '')
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/\u3000/g, ' ')
      .replace(/[\uFF01-\uFF5E]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0));
  }

  // 文字填空正規化：英文術語不區分大小寫、壓縮空白、兼容連字號與逗號間距
  function normalizeTerm(raw) {
    return toHalfWidth(raw)
      .trim()
      .toLowerCase()
      .replace(/[，、]/g, ',')
      .replace(/\s*,\s*/g, ', ')
      .replace(/[-–—]/g, ' ')
      .replace(/\s+/g, ' ');
  }

  // 程式碼／輸出填空正規化：保留有意義的英文原文，但容許首尾空白、全形符號與逗號空格微差
  function normalizeCodeAnswer(raw) {
    return toHalfWidth(raw)
      .trim()
      .replace(/[，、]/g, ',')
      .replace(/\s+/g, ' ')
      .replace(/\[\s*/g, '[')
      .replace(/\s*\]/g, ']')
      .replace(/\s*,\s*/g, ', ');
  }

  function matchCodeAnswer(userRaw, accepts) {
    const norm = normalizeCodeAnswer(userRaw);
    const list = Array.isArray(accepts) ? accepts : [];
    if (list.some(acc => normalizeCodeAnswer(acc) === norm)) return true;
    // 若為單字母節點走訪序列（例如 A B D E C F G、B C），允許大小寫互通
    if (/^[A-Za-z](?:[\s,]+[A-Za-z])*$/.test(norm)) {
      const upperNorm = norm.toUpperCase();
      if (list.some(acc => normalizeCodeAnswer(acc).toUpperCase() === upperNorm)) return true;
    }
    return false;
  }

  function formatTimer(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function stopExam50Timer() {
    if (exam50.timerId) {
      clearInterval(exam50.timerId);
      exam50.timerId = null;
    }
  }

  function shuffleArr(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function buildBalancedExam50() {
    const all = getAllQuestionsFlat();
    const ch6 = shuffleArr(all.filter(q => q._ch === 'pl_hist' || q._ch === 'pl_oop'));
    const ch7 = shuffleArr(all.filter(q => q._ch === 'se_sdlc' || q._ch === 'se_mod' || q._ch === 'se_uml' || q._ch === 'se_qa'));
    const ch8 = shuffleArr(all.filter(q => q._ch === 'da_basic' || q._ch === 'da_impl'));

    // 依三章題數比例均衡抽取 50 題：Ch06 (12) + Ch07 (21) + Ch08 (17) = 50
    const picked = [
      ...ch6.slice(0, 12),
      ...ch7.slice(0, 21),
      ...ch8.slice(0, 17)
    ];
    const pickedIds = new Set(picked.map(q => q.id));
    if (picked.length < EXAM50_TOTAL) {
      const rest = shuffleArr(all.filter(q => !pickedIds.has(q.id)));
      picked.push(...rest.slice(0, EXAM50_TOTAL - picked.length));
    }
    return shuffleArr(picked).slice(0, Math.min(EXAM50_TOTAL, all.length));
  }

  function startExam50() {
    stopExam50Timer();
    exam50.active = true;
    exam50.finished = false;
    exam50.questions = buildBalancedExam50();
    exam50.index = 0;
    exam50.score = 0;
    exam50.correctCount = 0;
    exam50.remainingSec = EXAM50_DURATION_SEC;
    currentMockQ = exam50.questions[0] || null;
    resetPlayAttemptState();

    exam50.timerId = setInterval(() => {
      if (!exam50.active || exam50.finished) {
        stopExam50Timer();
        return;
      }
      exam50.remainingSec -= 1;
      const timerEl = document.getElementById('exam50-timer-val');
      if (timerEl) timerEl.textContent = formatTimer(exam50.remainingSec);
      if (exam50.remainingSec <= 0) {
        finishExam50(true);
      }
    }, 1000);
  }

  function finishExam50(isTimeout) {
    stopExam50Timer();
    exam50.finished = true;
    renderMockPlay(isTimeout);
  }

  // ==================== 頂部導覽與標題 ====================
  function renderChapterTabs() {
    const wrap = document.getElementById('chapter-tabs');
    if (!wrap) return;

    const chHtml = window.IieConfig.CHAPTERS.map(ch => {
      const qs = getChapterQuestions(ch.id);
      const prog = loadChapterProg(ch.id);
      const cleared = Object.keys(prog.stars).length;
      return `
        <button type="button" class="subject-tab${activeTab === ch.id ? ' active' : ''}" data-tab="${ch.id}">
          <span>${escHtml(ch.shortTitle)}</span>
          <span class="tab-badge">${cleared}/${qs.length}</span>
        </button>
      `;
    }).join('');

    const totalAll = getAllQuestionsFlat().length;
    const mockBtn = `
      <button type="button" class="subject-tab mock-tab${activeTab === 'mock' ? ' active' : ''}" data-tab="mock">
        <span>期末模擬訓練</span>
        <span class="tab-badge">${totalAll} 題盲測</span>
      </button>
    `;

    wrap.innerHTML = chHtml + mockBtn;
    wrap.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-tab');
        if (nextTab !== 'mock') stopExam50Timer();
        activeTab = nextTab;
        currentLevel = null;
        if (activeTab === 'mock') {
          subMode = 'campaign';
          if (mockScope === 'exam50') {
            if (!exam50.active || exam50.finished) startExam50();
          } else {
            pickNextMockQuestion();
          }
        }
        renderAll();
      });
    });
  }

  function renderHeader() {
    const titleEl = document.getElementById('header-title');
    const descEl = document.getElementById('header-desc');
    document.getElementById('btn-mode-campaign')?.classList.toggle('active', subMode === 'campaign');
    document.getElementById('btn-mode-free')?.classList.toggle('active', subMode === 'free');

    if (subMode === 'free') {
      const glossCount = (window.IieConfig && Array.isArray(window.IieConfig.GLOSSARY)) ? window.IieConfig.GLOSSARY.length : 113;
      titleEl.textContent = '自由模式｜資工導論必考專業術語字典與互動工具箱';
      descEl.textContent = `完整收錄 Ch06～Ch08（Module 3–5）共 ${glossCount} 組必考英中專業術語、Row/Column-major 位址計算機、二元樹走訪與 Coupling/Cohesion 考前總表。`;
      return;
    }

    if (activeTab === 'mock') {
      titleEl.textContent = mockScope === 'exam50'
        ? '正式期末考模擬｜50 題・80 分鐘・滿分 100 分（Module 3–5）'
        : '期末模擬訓練｜全範圍五題型綜合盲測（Module 3–5）';
      descEl.textContent = mockScope === 'exam50'
        ? '完全比照期末考規格：從 Ch06–Ch08 均衡抽取 50 題（每題 2 分，限時 80 分鐘，無提示無看解答，單次作答計分）。'
        : '無提示隨機抽取專業術語中翻英、是非題、單選題、多選題與程式碼判讀，直接驗證上考場實力。';
      return;
    }

    const ch = window.IieConfig.getChapter(activeTab);
    titleEl.textContent = `${ch.code}｜${ch.title}`;
    descEl.textContent = ch.desc;
  }

  // ==================== 選關地圖 ====================
  function renderView() {
    const mapView = document.getElementById('view-map');
    const playView = document.getElementById('view-play');
    const freeView = document.getElementById('view-free');

    if (subMode === 'free') {
      mapView.classList.add('hidden');
      playView.classList.add('hidden');
      freeView.classList.remove('hidden');
      renderFreeMode();
      return;
    }

    freeView.classList.add('hidden');

    if (activeTab === 'mock') {
      mapView.classList.add('hidden');
      playView.classList.remove('hidden');
      renderMockPlay();
      return;
    }

    if (currentLevel !== null) {
      mapView.classList.add('hidden');
      playView.classList.remove('hidden');
      renderChapterPlay();
      return;
    }

    playView.classList.add('hidden');
    mapView.classList.remove('hidden');

    const qs = getChapterQuestions(activeTab);
    const prog = loadChapterProg(activeTab);
    const cleared = Object.keys(prog.stars).length;
    const totalStars = Object.values(prog.stars).reduce((a, b) => a + (Number(b) || 0), 0);

    document.getElementById('map-progress-text').innerHTML =
      `已解鎖第 <strong>${Math.min(prog.unlocked, qs.length)}</strong> 關｜通關 <strong>${cleared} / ${qs.length}</strong> 題（依序破關，不可跳關）`;
    document.getElementById('map-stars-text').innerHTML =
      `本章星數：<strong style="color:#b45309;">★ ${totalStars} / ${qs.length * 3}</strong>`;

    const grid = document.getElementById('level-grid');
    grid.innerHTML = '';

    qs.forEach((q, idx) => {
      const lv = idx + 1;
      const isLocked = lv > prog.unlocked;
      const stars = Number(prog.stars[String(lv)] || 0);
      const isCurrent = lv === prog.unlocked && stars === 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'level-tile'
        + (isLocked ? ' locked' : '')
        + (stars > 0 ? ' cleared' : '')
        + (isCurrent ? ' current' : '');
      btn.disabled = isLocked;

      const shortType = q.type === 'term-en' ? '術語填空'
        : (q.type === 'tf' ? '是非題'
        : (q.type === 'single' ? '單選題'
        : (q.type === 'multi' ? '多選題' : '程式／計算')));

      const starsHtml = isLocked
        ? '<span style="font-size:20px;">🔒</span>'
        : [1, 2, 3].map(i => `<span class="${i <= stars ? 'lit' : ''}">★</span>`).join('');

      btn.innerHTML = `
        <span class="tile-type">${shortType}</span>
        <span class="tile-lv">Lv.${lv}</span>
        <span class="tile-stars">${starsHtml}</span>
      `;

      if (!isLocked) {
        btn.addEventListener('click', () => {
          currentLevel = lv;
          resetPlayAttemptState();
          renderAll();
        });
      }
      grid.appendChild(btn);
    });
  }

  function resetPlayAttemptState() {
    wrongAttempts = 0;
    usedHint = false;
    usedReveal = false;
    passedCurrent = false;
    selectedSingle = null;
    selectedMulti = new Set();
    selectedTf = null;
  }

  // ==================== 作答介面（關卡＆模擬共用） ====================
  function getActiveQuestion() {
    if (activeTab === 'mock') return currentMockQ;
    const qs = getChapterQuestions(activeTab);
    return qs[(currentLevel || 1) - 1] || qs[0];
  }

  function renderChapterPlay() {
    const qs = getChapterQuestions(activeTab);
    const q = qs[currentLevel - 1] || qs[0];
    const ch = window.IieConfig.getChapter(activeTab);
    const prog = loadChapterProg(activeTab);

    document.getElementById('mock-filter-bar').classList.add('hidden');
    document.getElementById('exam50-status-bar')?.classList.add('hidden');
    document.getElementById('exam50-summary-card')?.classList.add('hidden');
    document.getElementById('play-prompt')?.classList.remove('hidden');
    document.getElementById('play-answer-area')?.classList.remove('hidden');
    document.getElementById('play-actions-bar')?.classList.remove('hidden');
    document.getElementById('btn-back-map').classList.remove('hidden');
    document.getElementById('play-lv-pill').textContent = `${ch.code} Lv.${currentLevel} / ${qs.length}`;
    document.getElementById('play-type-pill').textContent = q.typeLabel;
    document.getElementById('play-page-pill').textContent = q.pageRef;
    document.getElementById('play-streak-info').textContent = `本章連勝：${prog.streak}`;

    // 漸消提示規則：Lv 9 以上高階無提示
    const allowHint = currentLevel <= 8;
    const allowReveal = currentLevel <= 10;
    const btnHint = document.getElementById('btn-hint');
    const btnReveal = document.getElementById('btn-reveal');
    btnHint.disabled = !allowHint;
    btnHint.title = allowHint ? '顯示解題線索（使用提示本關最多 2 星）' : 'Lv.9+ 高階無提示區段';
    btnReveal.disabled = !allowReveal;
    btnReveal.title = allowReveal ? '檢視標準解答（使用後本關最多 1 星）' : 'Lv.11+ 大師區段不提供看解答';

    renderQuestionBody(q);
  }

  function pickNextMockQuestion() {
    const all = getAllQuestionsFlat().filter(q => {
      if (mockScope === 'all') return true;
      if (mockScope === 'ch8') return q._ch === 'da_basic' || q._ch === 'da_impl';
      if (mockScope === 'term-en') return q.type === 'term-en';
      if (mockScope === 'code-fill') return q.type === 'code-fill';
      if (mockScope === 'choice') return q.type === 'tf' || q.type === 'single' || q.type === 'multi';
      return true;
    });
    if (mockQueue.length === 0) {
      mockQueue = shuffleArr(all);
    }
    currentMockQ = mockQueue.shift() || all[0];
    resetPlayAttemptState();
  }

  function renderMockPlay(isTimeout) {
    const bar = document.getElementById('mock-filter-bar');
    bar.classList.remove('hidden');
    bar.querySelectorAll('[data-mock-scope]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-mock-scope') === mockScope);
    });

    const statusBar = document.getElementById('exam50-status-bar');
    const summaryCard = document.getElementById('exam50-summary-card');
    const promptEl = document.getElementById('play-prompt');
    const codeEl = document.getElementById('play-code');
    const ansArea = document.getElementById('play-answer-area');
    const actionsBar = document.getElementById('play-actions-bar');
    const fbEl = document.getElementById('play-feedback');

    if (mockScope === 'exam50') {
      if (!exam50.active) startExam50();
      statusBar?.classList.remove('hidden');
      const totalQ = exam50.questions.length || EXAM50_TOTAL;
      const curNum = Math.min(exam50.index + 1, totalQ);
      const progText = document.getElementById('exam50-progress-text');
      const scoreText = document.getElementById('exam50-score-text');
      const timerEl = document.getElementById('exam50-timer-val');
      if (progText) progText.textContent = `第 ${curNum} / ${totalQ} 題`;
      if (scoreText) scoreText.textContent = `得分 ${exam50.score} / ${totalQ * 2} 分`;
      if (timerEl) timerEl.textContent = formatTimer(exam50.remainingSec);

      if (exam50.finished) {
        promptEl?.classList.add('hidden');
        codeEl?.classList.add('hidden');
        ansArea?.classList.add('hidden');
        actionsBar?.classList.add('hidden');
        fbEl?.classList.add('hidden');
        document.getElementById('play-hint-box')?.classList.add('hidden');
        document.getElementById('btn-back-map').classList.add('hidden');
        document.getElementById('play-lv-pill').textContent = '模擬考完卷';
        document.getElementById('play-type-pill').textContent = `${totalQ} 題計分`;
        document.getElementById('play-page-pill').textContent = isTimeout ? '時間到自動交卷' : '已完成交卷';
        document.getElementById('play-streak-info').textContent = `答對 ${exam50.correctCount} / ${totalQ} 題`;

        const elapsed = EXAM50_DURATION_SEC - Math.max(0, exam50.remainingSec);
        const maxPts = totalQ * 2;
        const badge = exam50.score >= 80
          ? { cls: 'ok', text: '高分過關！Module 3–5 實力已達期末考穩拿水準！' }
          : (exam50.score >= 60
            ? { cls: 'reveal', text: '已達及格線！建議把答錯的英文術語與 Ch08 樹走訪／位址公式再刷一輪。' }
            : { cls: 'err', text: '距離及格還有空間！建議先回各章闖關模式與 113 詞術語字典補齊弱點。' });

        if (summaryCard) {
          summaryCard.classList.remove('hidden');
          summaryCard.innerHTML = `
            <div style="font-size:13px;font-weight:800;color:#475569;">${isTimeout ? '⏰ 80 分鐘考試時間結束，系統已自動結算成績' : '🏁 正式 50 題期末模擬考完成！'}</div>
            <div style="font-size:34px;font-weight:900;color:#0369a1;line-height:1.15;">${exam50.score} <span style="font-size:18px;color:#64748b;">/ ${maxPts} 分</span></div>
            <div style="font-size:14px;font-weight:700;color:#334155;">答對題數：<strong>${exam50.correctCount} / ${totalQ} 題</strong>（每題 2 分）｜作答耗時：<strong>${formatTimer(elapsed)}</strong></div>
            <div class="feedback-box ${badge.cls}" style="width:100%;max-width:560px;text-align:left;"><strong>${badge.text}</strong></div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:4px;">
              <button type="button" id="btn-exam50-again" class="btn btn-primary">🔥 再考一回 50 題模擬考</button>
              <button type="button" id="btn-exam50-to-all" class="btn">切回自由無限盲測</button>
            </div>
          `;
          document.getElementById('btn-exam50-again')?.addEventListener('click', () => {
            startExam50();
            renderHeader();
            renderMockPlay();
          });
          document.getElementById('btn-exam50-to-all')?.addEventListener('click', () => {
            stopExam50Timer();
            exam50.active = false;
            mockScope = 'all';
            mockQueue = [];
            pickNextMockQuestion();
            renderHeader();
            renderMockPlay();
          });
        }
        return;
      }

      summaryCard?.classList.add('hidden');
      promptEl?.classList.remove('hidden');
      ansArea?.classList.remove('hidden');
      actionsBar?.classList.remove('hidden');

      currentMockQ = exam50.questions[exam50.index] || exam50.questions[0];
      const q = currentMockQ;
      document.getElementById('btn-back-map').classList.add('hidden');
      document.getElementById('play-lv-pill').textContent = `模擬考 Q${curNum} / ${totalQ}`;
      document.getElementById('play-type-pill').textContent = q.typeLabel;
      document.getElementById('play-page-pill').textContent = '單次計分（每題 2 分）';
      document.getElementById('play-streak-info').textContent = `目前得分：${exam50.score} / ${totalQ * 2}`;

      const btnHint = document.getElementById('btn-hint');
      const btnReveal = document.getElementById('btn-reveal');
      btnHint.disabled = true;
      btnHint.title = '正式模擬考禁用提示';
      btnReveal.disabled = true;
      btnReveal.title = '正式模擬考不提供提前看解答（送出後自動顯示詳解）';

      renderQuestionBody(q);
      return;
    }

    // 一般盲測模式
    stopExam50Timer();
    statusBar?.classList.add('hidden');
    summaryCard?.classList.add('hidden');
    promptEl?.classList.remove('hidden');
    ansArea?.classList.remove('hidden');
    actionsBar?.classList.remove('hidden');

    if (!currentMockQ) pickNextMockQuestion();
    const q = currentMockQ;
    const ms = loadMockStats();

    document.getElementById('btn-back-map').classList.add('hidden');
    document.getElementById('play-lv-pill').textContent = mockScope === 'ch8' ? 'Ch08 盲測' : '期末盲測';
    document.getElementById('play-type-pill').textContent = q.typeLabel;
    document.getElementById('play-page-pill').textContent = '無提示模式';
    document.getElementById('play-streak-info').textContent = `通過 ${ms.passed}/${ms.attempted}｜連勝 ${ms.streak}（最高 ${ms.bestStreak}）`;

    const btnHint = document.getElementById('btn-hint');
    const btnReveal = document.getElementById('btn-reveal');
    btnHint.disabled = true;
    btnReveal.disabled = false;
    btnReveal.title = '檢視標準解答';

    renderQuestionBody(q);
  }

  function renderQuestionBody(q) {
    document.getElementById('play-prompt').innerHTML = formatRichText(q.prompt);
    const codeEl = document.getElementById('play-code');
    if (q.code) {
      codeEl.textContent = q.code;
      codeEl.classList.remove('hidden');
    } else {
      codeEl.classList.add('hidden');
    }

    const area = document.getElementById('play-answer-area');
    area.innerHTML = '';

    if (q.type === 'term-en' || q.type === 'code-fill') {
      const label = q.type === 'term-en'
        ? '請輸入英文專業術語（原則上須以英文作答，大小寫不拘）：'
        : '請輸入判讀結果或計算答案（維持英文原文或數字）：';
      const ph = q.type === 'term-en'
        ? '例如：encapsulation / Basis path testing ...'
        : '輸入答案後按 Enter 或點擊送出...';
      area.innerHTML = `
        <div class="fill-wrap">
          <label class="fill-label" for="fill-answer-input">${label}</label>
          <input id="fill-answer-input" type="text" class="fill-input mono" autocomplete="off" spellcheck="false" placeholder="${ph}" />
        </div>
      `;
      const inp = document.getElementById('fill-answer-input');
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); handleSubmit(); }
      });
      requestAnimationFrame(() => inp.focus());
    } else if (q.type === 'tf') {
      area.innerHTML = `
        <div class="tf-grid">
          <button type="button" class="opt-btn" data-tf="true"><span class="opt-key">T</span><span>True（正確）</span></button>
          <button type="button" class="opt-btn" data-tf="false"><span class="opt-key">F</span><span>False（錯誤）</span></button>
        </div>
      `;
      area.querySelectorAll('[data-tf]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (passedCurrent) return;
          selectedTf = btn.getAttribute('data-tf') === 'true';
          area.querySelectorAll('[data-tf]').forEach(b => b.classList.toggle('selected', b === btn));
        });
      });
    } else if (q.type === 'single') {
      const letters = ['A', 'B', 'C', 'D', 'E'];
      area.innerHTML = `<div class="options-list">${q.options.map((opt, idx) => `
        <button type="button" class="opt-btn" data-single="${idx}">
          <span class="opt-key">${letters[idx]}</span>
          <span>${formatRichText(opt)}</span>
        </button>
      `).join('')}</div>`;
      area.querySelectorAll('[data-single]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (passedCurrent) return;
          selectedSingle = Number(btn.getAttribute('data-single'));
          area.querySelectorAll('[data-single]').forEach(b => b.classList.toggle('selected', b === btn));
        });
      });
    } else if (q.type === 'multi') {
      const letters = ['A', 'B', 'C', 'D', 'E'];
      area.innerHTML = `<div class="options-list">${q.options.map((opt, idx) => `
        <button type="button" class="opt-btn" data-multi="${idx}">
          <span class="opt-key">${letters[idx]}</span>
          <span>${formatRichText(opt)}</span>
        </button>
      `).join('')}</div>`;
      area.querySelectorAll('[data-multi]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (passedCurrent) return;
          const idx = Number(btn.getAttribute('data-multi'));
          if (selectedMulti.has(idx)) selectedMulti.delete(idx);
          else selectedMulti.add(idx);
          btn.classList.toggle('selected', selectedMulti.has(idx));
        });
      });
    }

    document.getElementById('play-hint-box').classList.add('hidden');
    document.getElementById('play-feedback').className = 'feedback-box hidden';
    document.getElementById('btn-next').classList.add('hidden');
  }

  function formatCorrectAnswerSummary(q) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    if (q.type === 'term-en' || q.type === 'code-fill') {
      return `標準答案：<code class="mono" style="background:#0f172a;color:#38bdf8;padding:2px 8px;border-radius:6px;">${escHtml(q.answerDisplay)}</code>`;
    }
    if (q.type === 'tf') {
      return `標準答案：<strong>${q.answer ? 'True（正確）' : 'False（錯誤）'}</strong>`;
    }
    if (q.type === 'single') {
      return `標準答案：<strong>(${letters[q.answer]})</strong> ${formatRichText(q.options[q.answer])}`;
    }
    if (q.type === 'multi') {
      const keys = q.answer.map(i => letters[i]).join('、');
      return `標準答案：<strong>${keys}</strong>`;
    }
    return '';
  }

  function handleSubmit() {
    const q = getActiveQuestion();
    if (!q || passedCurrent) return;

    let isCorrect = false;
    let emptyMsg = '';

    if (q.type === 'term-en') {
      const raw = document.getElementById('fill-answer-input')?.value || '';
      if (!raw.trim()) { emptyMsg = '請先輸入英文專業術語再送出！'; }
      else {
        const norm = normalizeTerm(raw);
        isCorrect = (q.accepts || []).some(acc => normalizeTerm(acc) === norm);
      }
    } else if (q.type === 'code-fill') {
      const raw = document.getElementById('fill-answer-input')?.value || '';
      if (!raw.trim()) { emptyMsg = '請先輸入答案再送出！'; }
      else {
        isCorrect = matchCodeAnswer(raw, q.accepts);
      }
    } else if (q.type === 'tf') {
      if (selectedTf === null) emptyMsg = '請先選擇 True 或 False！';
      else isCorrect = (selectedTf === q.answer);
    } else if (q.type === 'single') {
      if (selectedSingle === null) emptyMsg = '請先點選一個選項！';
      else isCorrect = (selectedSingle === q.answer);
    } else if (q.type === 'multi') {
      if (selectedMulti.size === 0) emptyMsg = '請至少勾選一個選項（本題為多選題）！';
      else {
        const userArr = Array.from(selectedMulti).sort((a, b) => a - b);
        const ansArr = q.answer.slice().sort((a, b) => a - b);
        isCorrect = userArr.length === ansArr.length && userArr.every((v, i) => v === ansArr[i]);
      }
    }

    const fb = document.getElementById('play-feedback');
    const nextBtn = document.getElementById('btn-next');

    if (emptyMsg) {
      fb.className = 'feedback-box err';
      fb.innerHTML = `<strong>${escHtml(emptyMsg)}</strong>`;
      return;
    }

    const isMock = activeTab === 'mock';
    const isExam50 = isMock && mockScope === 'exam50';

    if (isExam50) {
      passedCurrent = true;
      highlightCorrectOptions(q);
      const totalQ = exam50.questions.length || EXAM50_TOTAL;
      const ms = loadMockStats();
      ms.attempted += 1;

      if (isCorrect) {
        exam50.score += 2;
        exam50.correctCount += 1;
        ms.passed += 1;
        ms.firstTryPass += 1;
        ms.streak += 1;
        ms.bestStreak = Math.max(ms.bestStreak, ms.streak);
        fb.className = 'feedback-box ok';
        fb.innerHTML = `
          <div style="font-size:15px;font-weight:900;">答對！+2 分（講義出處：${escHtml(q.pageRef)}）</div>
          <div>${formatCorrectAnswerSummary(q)}</div>
          <div><strong>解析：</strong>${formatRichText(q.explain)}</div>
        `;
      } else {
        ms.streak = 0;
        fb.className = 'feedback-box err';
        fb.innerHTML = `
          <div style="font-size:15px;font-weight:900;">答錯（+0 分｜講義出處：${escHtml(q.pageRef)}）</div>
          <div>${formatCorrectAnswerSummary(q)}</div>
          <div><strong>解析：</strong>${formatRichText(q.explain)}</div>
        `;
      }
      saveMockStats(ms);

      const scoreText = document.getElementById('exam50-score-text');
      if (scoreText) scoreText.textContent = `得分 ${exam50.score} / ${totalQ * 2} 分`;
      document.getElementById('play-streak-info').textContent = `目前得分：${exam50.score} / ${totalQ * 2}`;

      const isLast = exam50.index >= totalQ - 1;
      nextBtn.textContent = isLast ? '交卷查看模擬考成績 →' : `下一題（第 ${exam50.index + 2} / ${totalQ} 題）→`;
      nextBtn.classList.remove('hidden');
      return;
    }

    if (isCorrect) {
      passedCurrent = true;
      highlightCorrectOptions(q);

      if (isMock) {
        const ms = loadMockStats();
        ms.attempted += 1;
        ms.passed += 1;
        if (wrongAttempts === 0 && !usedReveal) ms.firstTryPass += 1;
        ms.streak += 1;
        ms.bestStreak = Math.max(ms.bestStreak, ms.streak);
        saveMockStats(ms);

        fb.className = 'feedback-box ok';
        fb.innerHTML = `
          <div style="font-size:15px;font-weight:900;">答對了！（出處：${escHtml(q.pageRef)}）</div>
          <div>${formatCorrectAnswerSummary(q)}</div>
          <div><strong>解析：</strong>${formatRichText(q.explain)}</div>
        `;
        nextBtn.textContent = '下一題隨機盲測 →';
        nextBtn.classList.remove('hidden');
        document.getElementById('play-streak-info').textContent =
          `通過 ${ms.passed}/${ms.attempted}｜連勝 ${ms.streak}（最高 ${ms.bestStreak}）`;
      } else {
        const qs = getChapterQuestions(activeTab);
        const prog = loadChapterProg(activeTab);
        const earned = usedReveal ? 1 : ((usedHint || wrongAttempts >= 1) ? 2 : 3);
        const prev = Number(prog.stars[String(currentLevel)] || 0);
        prog.stars[String(currentLevel)] = Math.max(prev, earned);
        if (currentLevel >= prog.unlocked && currentLevel < qs.length) {
          prog.unlocked = currentLevel + 1;
        }
        prog.streak = (prog.streak || 0) + 1;
        saveChapterProg(activeTab, prog);

        const starStr = '★'.repeat(earned) + '☆'.repeat(3 - earned);
        fb.className = 'feedback-box ok';
        fb.innerHTML = `
          <div style="font-size:15px;font-weight:900;">過關成功！獲得評價：<span style="color:#d97706;">${starStr}</span>（講義出處：${escHtml(q.pageRef)}）</div>
          <div>${formatCorrectAnswerSummary(q)}</div>
          <div><strong>核心解析：</strong>${formatRichText(q.explain)}</div>
        `;
        nextBtn.textContent = currentLevel < qs.length ? `進入下一關（Lv.${currentLevel + 1}）→` : '本章全破！返回選關地圖';
        nextBtn.classList.remove('hidden');
        renderChapterTabs();
        document.getElementById('play-streak-info').textContent = `本章連勝：${prog.streak}`;
      }
    } else {
      wrongAttempts += 1;
      if (isMock) {
        const ms = loadMockStats();
        ms.attempted += 1;
        ms.streak = 0;
        saveMockStats(ms);
        document.getElementById('play-streak-info').textContent =
          `通過 ${ms.passed}/${ms.attempted}｜連勝 0（最高 ${ms.bestStreak}）`;
      } else {
        const prog = loadChapterProg(activeTab);
        prog.streak = 0;
        saveChapterProg(activeTab, prog);
        document.getElementById('play-streak-info').textContent = '本章連勝：0';
      }

      const extraHint = (q.type === 'multi')
        ? '（提醒：多選題必須所有正確選項皆選中、且不可多選錯誤選項）'
        : (q.type === 'term-en' ? '（提醒：專業術語請確認英文拼字正確）' : '');

      fb.className = 'feedback-box err';
      fb.innerHTML = `
        <div style="font-weight:900;">回答尚未正確，請再思考一次！${extraHint}</div>
      `;
    }
  }

  function highlightCorrectOptions(q) {
    const area = document.getElementById('play-answer-area');
    if (q.type === 'tf') {
      area.querySelectorAll('[data-tf]').forEach(b => {
        if ((b.getAttribute('data-tf') === 'true') === q.answer) b.classList.add('correct');
      });
    } else if (q.type === 'single') {
      area.querySelectorAll('[data-single]').forEach(b => {
        if (Number(b.getAttribute('data-single')) === q.answer) b.classList.add('correct');
      });
    } else if (q.type === 'multi') {
      const set = new Set(q.answer);
      area.querySelectorAll('[data-multi]').forEach(b => {
        if (set.has(Number(b.getAttribute('data-multi')))) b.classList.add('correct');
      });
    }
  }

  function handleHint() {
    const q = getActiveQuestion();
    if (!q || activeTab === 'mock') return;
    usedHint = true;
    const box = document.getElementById('play-hint-box');
    box.innerHTML = `提示：${formatRichText(q.hint || '請回顧該章講義核心定義！')}`;
    box.classList.remove('hidden');
  }

  function handleReveal() {
    const q = getActiveQuestion();
    if (!q) return;
    usedReveal = true;
    const fb = document.getElementById('play-feedback');
    fb.className = 'feedback-box reveal';
    fb.innerHTML = `
      <div style="font-weight:900;">參考解答（講義出處：${escHtml(q.pageRef)}）</div>
      <div>${formatCorrectAnswerSummary(q)}</div>
      <div><strong>詳細說明：</strong>${formatRichText(q.explain)}</div>
    `;
  }

  function handleNext() {
    if (activeTab === 'mock') {
      if (mockScope === 'exam50') {
        const totalQ = exam50.questions.length || EXAM50_TOTAL;
        if (exam50.index < totalQ - 1) {
          exam50.index += 1;
          currentMockQ = exam50.questions[exam50.index];
          resetPlayAttemptState();
          renderMockPlay();
        } else {
          finishExam50(false);
        }
        return;
      }
      pickNextMockQuestion();
      renderMockPlay();
      return;
    }
    const qs = getChapterQuestions(activeTab);
    if (currentLevel < qs.length) {
      currentLevel += 1;
      resetPlayAttemptState();
      renderChapterPlay();
    } else {
      currentLevel = null;
      renderAll();
    }
  }

  // ==================== 自由模式：專業術語字典＋互動工具 ====================
  function renderFreeMode() {
    const isGloss = freeSubTab === 'glossary';
    document.getElementById('btn-free-glossary')?.classList.toggle('active', isGloss);
    document.getElementById('btn-free-tools')?.classList.toggle('active', !isGloss);
    document.getElementById('glossary-controls')?.classList.toggle('hidden', !isGloss);
    document.getElementById('free-glossary-pane')?.classList.toggle('hidden', !isGloss);
    document.getElementById('free-tools-pane')?.classList.toggle('hidden', isGloss);

    if (isGloss) renderGlossary();
    else updateRowMajorCalc();
  }

  function renderGlossary() {
    const filterRow = document.getElementById('gloss-ch-filters');
    const items = [
      { id: 'all', label: `全部術語（${window.IieConfig.GLOSSARY.length}）` },
      ...window.IieConfig.CHAPTERS.map(c => ({
        id: c.id,
        label: c.shortTitle
      }))
    ];
    filterRow.innerHTML = items.map(it =>
      `<button type="button" class="filter-pill${glossFilter === it.id ? ' active' : ''}" data-gf="${it.id}">${escHtml(it.label)}</button>`
    ).join('');
    filterRow.querySelectorAll('[data-gf]').forEach(btn => {
      btn.addEventListener('click', () => {
        glossFilter = btn.getAttribute('data-gf');
        renderGlossary();
      });
    });

    const kw = glossSearch.trim().toLowerCase();
    const list = window.IieConfig.GLOSSARY.filter(g => {
      if (glossFilter !== 'all' && g.ch !== glossFilter) return false;
      if (kw) {
        const hay = `${g.en} ${g.zh} ${g.note} ${g.page}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const pane = document.getElementById('free-glossary-pane');
    if (list.length === 0) {
      pane.innerHTML = '<div class="card" style="grid-column:1/-1;padding:24px;text-align:center;color:#64748b;font-weight:700;">找不到符合的專業術語。</div>';
      return;
    }

    pane.innerHTML = list.map((g, idx) => {
      const key = `${g.ch}_${g.en}`;
      const masked = glossMaskEn && !unmaskedTerms.has(key);
      return `
        <article class="gloss-card">
          <div class="gloss-head">
            <span class="gloss-en mono${masked ? ' masked' : ''}" data-unmask="${escHtml(key)}" title="${masked ? '點擊顯示英文術語' : ''}">${escHtml(g.en)}</span>
            <span class="page-pill">${escHtml(g.page)}</span>
          </div>
          <div class="gloss-zh">${escHtml(g.zh)}</div>
          <div class="gloss-note">${escHtml(g.note)}</div>
        </article>
      `;
    }).join('');

    pane.querySelectorAll('[data-unmask]').forEach(el => {
      el.addEventListener('click', () => {
        if (!glossMaskEn) return;
        const k = el.getAttribute('data-unmask');
        if (unmaskedTerms.has(k)) unmaskedTerms.delete(k);
        else unmaskedTerms.add(k);
        renderGlossary();
      });
    });
  }

  function updateRowMajorCalc() {
    const mode = document.getElementById('rm-mode')?.value || 'row';
    const a = Number(document.getElementById('rm-a')?.value) || 0;
    const r = Math.max(1, Number(document.getElementById('rm-r')?.value) || 1);
    const n = Math.max(1, Number(document.getElementById('rm-n')?.value) || 1);
    const d = Math.max(1, Number(document.getElementById('rm-d')?.value) || 1);
    const i = Math.max(1, Number(document.getElementById('rm-i')?.value) || 1);
    const j = Math.max(1, Number(document.getElementById('rm-j')?.value) || 1);

    const out = document.getElementById('rm-output');
    if (!out) return;

    if (mode === 'col') {
      const colOffset = r * (j - 1) * d;
      const rowOffset = (i - 1) * d;
      const loc = a + colOffset + rowOffset;
      out.innerHTML =
        `<div><strong>Column-major（以行為主）</strong>｜維度 ${r} × ${n}｜1-based <code>A[${i}, ${j}]</code>（0-based <code>A[${i - 1}][${j - 1}]</code>）</div>` +
        `<div>LOC(A[${i},${j}]) = x + d * [R*(j-1) + (i-1)]</div>` +
        `<div>             = ${a} + ${d} * [${r}*(${j}-1) + (${i}-1)]</div>` +
        `<div>             = ${a} + ${colOffset} + ${rowOffset} = <strong style="color:#4ade80;font-size:16px;">${loc}</strong></div>`;
    } else {
      const rowOffset = n * (i - 1) * d;
      const colOffset = (j - 1) * d;
      const loc = a + rowOffset + colOffset;
      out.innerHTML =
        `<div><strong>Row-major（以列為主）</strong>｜維度 ${r} × ${n}｜1-based <code>A[${i}, ${j}]</code>（0-based <code>A[${i - 1}][${j - 1}]</code>）</div>` +
        `<div>LOC(A[${i},${j}]) = x + d * [C*(i-1) + (j-1)]</div>` +
        `<div>             = ${a} + ${d} * [${n}*(${i}-1) + (${j}-1)]</div>` +
        `<div>             = ${a} + ${rowOffset} + ${colOffset} = <strong style="color:#4ade80;font-size:16px;">${loc}</strong></div>`;
    }
  }

  function renderAll() {
    renderChapterTabs();
    renderHeader();
    renderView();
  }

  function init() {
    const isLocal = window.location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
    if (isLocal) {
      document.querySelectorAll('[data-lobby-link]').forEach(a => {
        a.href = '../../搶救期末考大廳/index.html';
      });
    }

    document.getElementById('btn-mode-campaign')?.addEventListener('click', () => {
      subMode = 'campaign';
      renderAll();
    });
    document.getElementById('btn-mode-free')?.addEventListener('click', () => {
      stopExam50Timer();
      subMode = 'free';
      renderAll();
    });
    document.getElementById('btn-back-map')?.addEventListener('click', () => {
      currentLevel = null;
      renderAll();
    });

    document.getElementById('btn-submit')?.addEventListener('click', handleSubmit);
    document.getElementById('btn-hint')?.addEventListener('click', handleHint);
    document.getElementById('btn-reveal')?.addEventListener('click', handleReveal);
    document.getElementById('btn-next')?.addEventListener('click', handleNext);

    document.querySelectorAll('[data-mock-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        mockScope = btn.getAttribute('data-mock-scope');
        mockQueue = [];
        if (mockScope === 'exam50') {
          startExam50();
        } else {
          stopExam50Timer();
          exam50.active = false;
          pickNextMockQuestion();
        }
        renderHeader();
        renderMockPlay();
      });
    });

    document.getElementById('btn-exam50-restart')?.addEventListener('click', () => {
      startExam50();
      renderHeader();
      renderMockPlay();
    });

    document.getElementById('btn-free-glossary')?.addEventListener('click', () => {
      freeSubTab = 'glossary';
      renderFreeMode();
    });
    document.getElementById('btn-free-tools')?.addEventListener('click', () => {
      freeSubTab = 'tools';
      renderFreeMode();
    });
    document.getElementById('gloss-search')?.addEventListener('input', e => {
      glossSearch = e.target.value || '';
      renderGlossary();
    });
    document.getElementById('chk-mask-en')?.addEventListener('change', e => {
      glossMaskEn = Boolean(e.target.checked);
      unmaskedTerms.clear();
      renderGlossary();
    });

    ['rm-a', 'rm-r', 'rm-n', 'rm-d', 'rm-i', 'rm-j'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', updateRowMajorCalc);
    });
    document.getElementById('rm-mode')?.addEventListener('change', updateRowMajorCalc);

    if (window.CloudAuth && typeof window.CloudAuth.init === 'function') {
      window.CloudAuth.init();
    }

    renderAll();
  }

  window.IieApp = {
    reloadFromStorage() {
      renderAll();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
