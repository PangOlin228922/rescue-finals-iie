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
  let mockScope = 'all'; // 'all' | 'term-en' | 'code-fill' | 'choice'
  let mockQueue = [];
  let currentMockQ = null;

  // 自由模式狀態
  let freeSubTab = 'glossary'; // 'glossary' | 'tools'
  let glossFilter = 'all';
  let glossSearch = '';
  let glossMaskEn = false;
  const unmaskedTerms = new Set();

  function getAllBankByChapter() {
    return Object.assign({}, window.IieCh6Data || {}, window.IieCh7Data || {});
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

  // 文字填空正規化：英文術語不區分大小寫、壓縮空白、兼容連字號與逗號間距
  function normalizeTerm(raw) {
    return String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/[，、]/g, ',')
      .replace(/\s*,\s*/g, ', ')
      .replace(/[-–—]/g, ' ')
      .replace(/\s+/g, ' ');
  }

  // 程式碼／輸出填空正規化：保留有意義的英文原文，但容許首尾空白與 list 逗號空格微差
  function normalizeCodeAnswer(raw) {
    return String(raw || '')
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/\[\s*/g, '[')
      .replace(/\s*\]/g, ']')
      .replace(/\s*,\s*/g, ', ');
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
        activeTab = btn.getAttribute('data-tab');
        currentLevel = null;
        if (activeTab === 'mock') {
          subMode = 'campaign';
          pickNextMockQuestion();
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
      titleEl.textContent = '自由模式｜資工導論必考專業術語字典與互動工具箱';
      descEl.textContent = '完整收錄 Ch06 與 Ch07 共 87 組必考英中專業術語、Row-major 二維陣列計算機與 Coupling/Cohesion 考前總表。';
      return;
    }

    if (activeTab === 'mock') {
      titleEl.textContent = '期末模擬訓練｜全範圍五題型綜合盲測';
      descEl.textContent = '無提示隨機抽取專業術語中翻英、是非題、單選題、多選題與程式碼判讀，直接驗證上考場實力。';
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
      if (mockScope === 'term-en') return q.type === 'term-en';
      if (mockScope === 'code-fill') return q.type === 'code-fill';
      if (mockScope === 'choice') return q.type === 'tf' || q.type === 'single' || q.type === 'multi';
      return true;
    });
    if (mockQueue.length === 0) {
      mockQueue = all.slice().sort(() => Math.random() - 0.5);
    }
    currentMockQ = mockQueue.shift() || all[0];
    resetPlayAttemptState();
  }

  function renderMockPlay() {
    if (!currentMockQ) pickNextMockQuestion();
    const q = currentMockQ;
    const ms = loadMockStats();

    const bar = document.getElementById('mock-filter-bar');
    bar.classList.remove('hidden');
    bar.querySelectorAll('[data-mock-scope]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-mock-scope') === mockScope);
    });

    document.getElementById('btn-back-map').classList.add('hidden');
    document.getElementById('play-lv-pill').textContent = '期末盲測';
    document.getElementById('play-type-pill').textContent = q.typeLabel;
    document.getElementById('play-page-pill').textContent = '無提示模式';
    document.getElementById('play-streak-info').textContent = `通過 ${ms.passed}/${ms.attempted}｜連勝 ${ms.streak}（最高 ${ms.bestStreak}）`;

    const btnHint = document.getElementById('btn-hint');
    const btnReveal = document.getElementById('btn-reveal');
    btnHint.disabled = true;
    btnReveal.disabled = false;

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
        const norm = normalizeCodeAnswer(raw);
        isCorrect = (q.accepts || []).some(acc => normalizeCodeAnswer(acc) === norm);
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
    const a = Number(document.getElementById('rm-a')?.value) || 0;
    const n = Math.max(1, Number(document.getElementById('rm-n')?.value) || 1);
    const d = Math.max(1, Number(document.getElementById('rm-d')?.value) || 1);
    const i = Math.max(1, Number(document.getElementById('rm-i')?.value) || 1);
    const j = Math.max(1, Number(document.getElementById('rm-j')?.value) || 1);

    const rowOffset = n * (i - 1) * d;
    const colOffset = (j - 1) * d;
    const loc = a + rowOffset + colOffset;

    const out = document.getElementById('rm-output');
    if (out) {
      out.innerHTML =
        `<div>1-based (FORTRAN) <code>Scores(${i}, ${j})</code> 對應 C 語言 0-based <code>Scores[${i - 1}][${j - 1}]</code></div>` +
        `<div>loc(a_${i},${j}) = a + n*(i-1)*d + (j-1)*d</div>` +
        `<div>         = ${a} + ${n} * (${i}-1) * ${d} + (${j}-1) * ${d}</div>` +
        `<div>         = ${a} + ${rowOffset} + ${colOffset} = <strong style="color:#4ade80;font-size:16px;">${loc}</strong></div>`;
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
        pickNextMockQuestion();
        renderMockPlay();
      });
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

    ['rm-a', 'rm-n', 'rm-d', 'rm-i', 'rm-j'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', updateRowMajorCalc);
    });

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
