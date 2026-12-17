(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const library = window.MASTER_INDEX_LIBRARY;

  const translations = {
    en: {
      tagline: "Trading Knowledge Terminal",
      heroEyebrow: "LEARN • ANALYZE • EXECUTE",
      heroTitle: 'Your trading knowledge, <em>all in one place.</em>',
      heroText: "Explore markets, understand charts and build your knowledge step by step.",
      exploreLibrary: "Explore the library",
      quickStart: "Start Lesson 01",
      startHere: "START HERE",
      learningPaths: "Learning paths",
      viewAll: "View all ↗",
      fundamentals: "Trading fundamentals",
      fundamentalsDesc: "Start with the essentials",
      markets: "Financial markets",
      marketsDesc: "Explore different markets",
      charts: "Charts & technical analysis",
      chartsDesc: "Learn to read price action",
      risk: "Risk & psychology",
      riskDesc: "Understand risk and behaviour",
      yourJourney: "YOUR JOURNEY",
      continueLearning: "Continue learning",
      welcomeLesson: "Welcome to Master Index",
      welcomeLessonDesc: "Begin with the foundations of trading.",
      educationNotice: "Educational content only. Trading involves risk, including the possible loss of capital.",
      knowledgeLibrary: "KNOWLEDGE LIBRARY",
      exploreTopics: "Explore trading topics",
      learnIntro: "Choose a subject to explore its lessons and key concepts.",
      findKnowledge: "FIND WHAT YOU NEED",
      searchTitle: "Search the library",
      searchIntro: "Search by a topic, term or concept.",
      searchPlaceholder: "Try “Candlestick”, “Pip” or “Market”",
      searchHint: "Start typing to find lessons.",
      yourCollection: "YOUR COLLECTION",
      savedTitle: "Saved lessons",
      savedIntro: "Your bookmarked lessons are kept on this device.",
      personalSpace: "PERSONAL SPACE",
      profileTitle: "Your profile",
      profileIntro: "A simple place for your learning preferences.",
      guestLearner: "Guest learner",
      localProfile: "This version stores bookmarks and progress on this device.",
      progressLabel: "DONE",
      languageSetting: "App language",
      languageSettingDesc: "Switch the complete interface language.",
      versionLabel: "Version",
      accountFuture: "Login, cloud sync and reading progress will be added in a later phase.",
      backToLibrary: "Back",
      navHome: "Home",
      navLearn: "Learn",
      navSearch: "Search",
      navSaved: "Saved",
      navProfile: "Profile",
      saveLesson: "Save lesson",
      savedLesson: "Saved",
      markComplete: "Mark as read",
      completedLesson: "✓ Completed",
      doneTag: "READ",
      lessonSummary: "Overview",
      keyPoints: "Key points",
      relatedNote: "More lessons will be added as the library is researched and reviewed.",
      emptySaved: "You have not saved any lessons yet.",
      noResults: "No matching lessons found."
    },
    ur: {
      tagline: "ٹریڈنگ نالج ٹرمینل",
      heroEyebrow: "سیکھیں • تجزیہ کریں • آگے بڑھیں",
      heroTitle: 'ٹریڈنگ کا علم، <em>ایک ہی جگہ۔</em>',
      heroText: "مارکیٹس کو دریافت کریں، چارٹس سمجھیں اور مرحلہ وار اپنا علم بڑھائیں۔",
      exploreLibrary: "لائبریری دیکھیں",
      quickStart: "پہلا سبق شروع کریں",
      startHere: "یہاں سے شروع کریں",
      learningPaths: "سیکھنے کے راستے",
      viewAll: "سب دیکھیں ↗",
      fundamentals: "ٹریڈنگ کی بنیادی معلومات",
      fundamentalsDesc: "بنیادی باتوں سے آغاز کریں",
      markets: "مالیاتی مارکیٹس",
      marketsDesc: "مختلف مارکیٹس کو سمجھیں",
      charts: "چارٹس اور ٹیکنیکل اینالیسس",
      chartsDesc: "قیمت کی حرکت پڑھنا سیکھیں",
      risk: "رسک اور نفسیات",
      riskDesc: "خطرات اور رویّے کو سمجھیں",
      yourJourney: "آپ کا سفر",
      continueLearning: "سیکھنا جاری رکھیں",
      welcomeLesson: "Master Index میں خوش آمدید",
      welcomeLessonDesc: "ٹریڈنگ کی بنیادی باتوں سے آغاز کریں۔",
      educationNotice: "یہ مواد صرف تعلیم کے لیے ہے۔ ٹریڈنگ میں سرمایہ ضائع ہونے سمیت خطرات موجود ہیں۔",
      knowledgeLibrary: "علمی لائبریری",
      exploreTopics: "ٹریڈنگ کے موضوعات دیکھیں",
      learnIntro: "سبق اور اہم تصورات دیکھنے کے لیے کوئی موضوع منتخب کریں۔",
      findKnowledge: "اپنی مطلوبہ معلومات تلاش کریں",
      searchTitle: "لائبریری میں تلاش کریں",
      searchIntro: "کسی موضوع، اصطلاح یا تصور سے تلاش کریں۔",
      searchPlaceholder: "مثلاً Candlestick، Pip یا Market",
      searchHint: "اسباق تلاش کرنے کے لیے لکھنا شروع کریں۔",
      yourCollection: "آپ کا مجموعہ",
      savedTitle: "محفوظ اسباق",
      savedIntro: "آپ کے محفوظ اسباق اسی ڈیوائس پر رہیں گے۔",
      personalSpace: "ذاتی حصہ",
      profileTitle: "آپ کی پروفائل",
      profileIntro: "آپ کی سیکھنے کی ترجیحات کے لیے سادہ جگہ۔",
      guestLearner: "مہمان صارف",
      localProfile: "اس ورژن میں محفوظ اسباق اور پیش رفت اسی ڈیوائس پر رہیں گے۔",
      progressLabel: "مکمل",
      languageSetting: "ایپ کی زبان",
      languageSettingDesc: "پوری ایپ کی زبان تبدیل کریں۔",
      versionLabel: "ورژن",
      accountFuture: "لاگ اِن، کلاؤڈ سنک اور پڑھنے کی پیش رفت اگلے مرحلے میں شامل ہوں گے۔",
      backToLibrary: "واپس",
      navHome: "ہوم",
      navLearn: "سیکھیں",
      navSearch: "تلاش",
      navSaved: "محفوظ",
      navProfile: "پروفائل",
      saveLesson: "سبق محفوظ کریں",
      savedLesson: "محفوظ ہے",
      markComplete: "مکمل مارک کریں",
      completedLesson: "✓ مکمل ہو گیا",
      doneTag: "مکمل",
      lessonSummary: "تعارف",
      keyPoints: "اہم نکات",
      relatedNote: "تحقیق اور جائزے کے بعد مزید اسباق شامل کیے جائیں گے۔",
      emptySaved: "ابھی آپ نے کوئی سبق محفوظ نہیں کیا۔",
      noResults: "اس تلاش سے متعلق کوئی سبق نہیں ملا۔"
    }
  };

  let lang = localStorage.getItem("mi-language") || "en";
  let currentView = "home";
  let lastView = "learn";
  const saved = new Set(JSON.parse(localStorage.getItem("mi-saved") || "[]"));
  const completed = new Set(JSON.parse(localStorage.getItem("mi-completed") || "[]"));

  const tr = key => translations[lang][key] || translations.en[key] || key;
  const catName = c => (lang === "ur" ? c.ur : c.en);
  const lessonName = l => (lang === "ur" ? l.ur : l.en);
  const lessonSummary = l => (lang === "ur" ? l.summaryUr : l.summaryEn);

  function updateProgressUI() {
    const total = library.lessons.length;
    const done = completed.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    if ($("#completedCount")) $("#completedCount").textContent = done;
    if ($("#totalCount")) $("#totalCount").textContent = total;
    if ($("#profileCompletedNum")) $("#profileCompletedNum").textContent = pct + "%";
  }

  function getLessonSVG(id) {
    if (id.startsWith("1.7")) {
      return `
        <svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="28" y="34" width="108" height="72" rx="10" fill="rgba(8,153,129,0.14)" stroke="#089981"/>
          <text x="82" y="64" text-anchor="middle" fill="#089981" font-size="11" font-weight="800" font-family="monospace">BID</text>
          <text x="82" y="88" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800" font-family="monospace">2648.20</text>
          <rect x="184" y="34" width="108" height="72" rx="10" fill="rgba(242,54,69,0.14)" stroke="#f23645"/>
          <text x="238" y="64" text-anchor="middle" fill="#f23645" font-size="11" font-weight="800" font-family="monospace">ASK</text>
          <text x="238" y="88" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800" font-family="monospace">2648.50</text>
          <line x1="136" y1="70" x2="184" y2="70" stroke="#f0b90b" stroke-width="2" stroke-dasharray="3 3"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="20" y1="108" x2="300" y2="108" stroke="#2a313d" stroke-width="1"/>
        <line x1="20" y1="70" x2="300" y2="70" stroke="#2a313d" stroke-width="1"/>
        <line x1="20" y1="32" x2="300" y2="32" stroke="#2a313d" stroke-width="1"/>
        <path d="M25 110 C80 96, 120 75, 175 68 T 290 28" stroke="#f0b90b" stroke-width="2" fill="none"/>
        <line x1="75" y1="62" x2="75" y2="118" stroke="#089981" stroke-width="2"/><rect x="67" y="76" width="16" height="28" rx="2" fill="#089981"/>
        <line x1="135" y1="54" x2="135" y2="102" stroke="#f23645" stroke-width="2"/><rect x="127" y="64" width="16" height="24" rx="2" fill="#f23645"/>
        <line x1="195" y1="38" x2="195" y2="90" stroke="#089981" stroke-width="2"/><rect x="187" y="48" width="16" height="32" rx="2" fill="#089981"/>
        <line x1="255" y1="20" x2="255" y2="74" stroke="#089981" stroke-width="2"/><rect x="247" y="30" width="16" height="34" rx="2" fill="#089981"/>
      </svg>`;
  }

  function setLanguage(next) {
    lang = next;
    localStorage.setItem("mi-language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (translations[lang][key]) el.innerHTML = tr(key);
    });

    $$("[data-placeholder]").forEach(el => {
      el.placeholder = tr(el.dataset.placeholder);
    });

    $("#languageToggle").textContent = lang === "en" ? "اردو" : "English";

    renderCategories();
    renderSearch($("#searchInput").value);
    renderSaved();
    updateProgressUI();
    if (currentView === "article" && window.currentLesson) {
      openArticle(window.currentLesson.id, false);
    }
  }

  function showView(name) {
    currentView = name;
    $$(".view").forEach(v => v.classList.toggle("active", v.id === name + "View"));
    $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === name));
    if (name === "saved") renderSaved();
    if (name === "search") setTimeout(() => $("#searchInput").focus(), 100);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCategories() {
    $("#categoryList").innerHTML = library.categories.map(c => `
      <button class="category-row" data-category="${c.id}">
        <span class="category-number">${c.number}</span>
        <span>
          <strong>${catName(c)}</strong>
          <small>${lang === "ur" ? c.descUr : c.descEn}</small>
        </span>
        <span class="row-arrow">${lang === "ur" ? "‹" : "›"}</span>
      </button>
    `).join("");
  }

  function renderLessonRows(items, target) {
    if (!items.length) {
      target.innerHTML = `<p class="muted">${tr("noResults")}</p>`;
      return;
    }
    target.innerHTML = items.map(l => `
      <div class="result-row">
        <button class="lesson-open" data-article="${l.id}" style="border:0;background:transparent;text-align:inherit;flex:1;color:inherit;padding:0">
          <span class="result-type">
            ${l.id} · ${catName(library.categories.find(c => c.id === l.cat) || library.categories[0])}
            ${completed.has(l.id) ? `<span class="done-pill">${tr("doneTag")}</span>` : ""}
          </span>
          <strong>${lessonName(l)}</strong>
          <small>${lessonSummary(l)}</small>
        </button>
        <button class="bookmark-button" data-save="${l.id}" aria-label="Save lesson">
          ${saved.has(l.id) ? "★" : "☆"}
        </button>
      </div>
    `).join("");
  }

  function renderSearch(query = "") {
    const q = query.trim().toLowerCase();
    if (!q) {
      $("#searchResults").innerHTML = `<p class="muted">${tr("searchHint")}</p>`;
      return;
    }
    const matches = library.lessons.filter(l =>
      [l.en, l.ur, l.alt, l.summaryEn, l.summaryUr, l.id].join(" ").toLowerCase().includes(q)
    );
    renderLessonRows(matches, $("#searchResults"));
  }

  function renderSaved() {
    const items = library.lessons.filter(l => saved.has(l.id));
    if (!items.length) {
      $("#savedResults").innerHTML = `<p class="muted">${tr("emptySaved")}</p>`;
      return;
    }
    renderLessonRows(items, $("#savedResults"));
  }

  function toggleSaved(id) {
    saved.has(id) ? saved.delete(id) : saved.add(id);
    localStorage.setItem("mi-saved", JSON.stringify([...saved]));
    renderSaved();
    renderSearch($("#searchInput").value);
    if (window.currentLesson?.id === id) openArticle(id, false);
  }

  function toggleCompleted(id) {
    completed.has(id) ? completed.delete(id) : completed.add(id);
    localStorage.setItem("mi-completed", JSON.stringify([...completed]));
    updateProgressUI();
    renderSaved();
    renderSearch($("#searchInput").value);
    if (window.currentLesson?.id === id) openArticle(id, false);
  }

  function openArticle(id, remember = true) {
    const l = library.lessons.find(x => x.id === id);
    if (!l) return;
    window.currentLesson = l;
    if (remember) lastView = currentView;

    const c = library.categories.find(x => x.id === l.cat);
    const body = lang === "ur" ? l.bodyUr : l.bodyEn;
    const keys = lang === "ur" ? l.keyUr : l.keyEn;
    const isDone = completed.has(l.id);

    $("#articleContent").innerHTML = `
      <div class="article-illustration">${getLessonSVG(l.id)}</div>
      <span class="eyebrow">${c ? catName(c) : "MASTER INDEX"} · ${l.id}</span>
      <h1>${lessonName(l)}</h1>
      <p class="article-meta">${l.alt}</p>
      <div class="article-actions">
        <button class="btn-bull" data-save="${l.id}">
          ${saved.has(l.id) ? "★ " + tr("savedLesson") : "☆ " + tr("saveLesson")}
        </button>
        <button class="complete-button ${isDone ? "is-done" : ""}" data-complete="${l.id}">
          ${isDone ? tr("completedLesson") : tr("markComplete")}
        </button>
      </div>
      <h2>${tr("lessonSummary")}</h2>
      <p>${body}</p>
      <h2>${tr("keyPoints")}</h2>
      <ul>${keys.map(k => `<li>${k}</li>`).join("")}</ul>
      <div class="risk-banner">
        <span class="risk-icon">⚠</span>
        <p>${tr("educationNotice")}</p>
      </div>
      <p class="muted" style="margin-top:18px">${tr("relatedNote")}</p>
    `;
    showView("article");
  }

  document.addEventListener("click", e => {
    const view = e.target.closest("[data-view]");
    if (view) { showView(view.dataset.view); return; }

    const cat = e.target.closest("[data-category]");
    if (cat) {
      showView("learn");
      const c = library.categories.find(x => x.id === cat.dataset.category);
      if (c) {
        const lessons = library.lessons.filter(l => l.cat === c.id);
        $("#categoryList").innerHTML = `
          <button class="back-button" id="allCategories">${lang === "ur" ? "→" : "←"} ${tr("backToLibrary")}</button>
          <div class="page-intro">
            <span class="eyebrow">${c.number}</span>
            <h1>${catName(c)}</h1>
            <p>${lang === "ur" ? c.descUr : c.descEn}</p>
          </div>`;
        const wrap = document.createElement("div");
        wrap.className = "results-list";
        $("#categoryList").appendChild(wrap);
        renderLessonRows(lessons, wrap);
        if (!lessons.length) wrap.innerHTML = `<p class="muted">${tr("relatedNote")}</p>`;
      }
      return;
    }

    const save = e.target.closest("[data-save]");
    if (save) { toggleSaved(save.dataset.save); return; }

    const comp = e.target.closest("[data-complete]");
    if (comp) { toggleCompleted(comp.dataset.complete); return; }

    const lesson = e.target.closest("[data-article]");
    if (lesson) { openArticle(lesson.dataset.article); return; }

    if (e.target.id === "allCategories") renderCategories();
  });

  $("#languageToggle").addEventListener("click", () => setLanguage(lang === "en" ? "ur" : "en"));
  $("#profileLanguage").addEventListener("click", () => setLanguage(lang === "en" ? "ur" : "en"));
  $("#searchInput").addEventListener("input", e => renderSearch(e.target.value));
  $("#backFromArticle").addEventListener("click", () => showView(lastView === "article" ? "learn" : lastView));

  renderCategories();
  setLanguage(lang);
})();
