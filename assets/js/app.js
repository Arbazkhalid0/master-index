(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const library = window.MASTER_INDEX_LIBRARY;

  const translations = {
    en: {
      tagline: "The Trading Knowledge Library",
      heroEyebrow: "LEARN • UNDERSTAND • GROW",
      heroTitle: 'Your trading knowledge, <em>all in one place.</em>',
      heroText: "Explore markets, understand charts and build your knowledge step by step.",
      exploreLibrary: "Explore the library",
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
      localProfile: "This first version stores bookmarks on this device.",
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
      lessonSummary: "Overview",
      keyPoints: "Key points",
      relatedNote: "More lessons will be added as the library is researched and reviewed.",
      emptySaved: "You have not saved any lessons yet.",
      noResults: "No matching lessons found."
    },
    ur: {
      tagline: "ٹریڈنگ کی مکمل علمی لائبریری",
      heroEyebrow: "سیکھیں • سمجھیں • آگے بڑھیں",
      heroTitle: 'ٹریڈنگ کا علم، <em>ایک ہی جگہ۔</em>',
      heroText: "مارکیٹس کو دریافت کریں، چارٹس سمجھیں اور مرحلہ وار اپنا علم بڑھائیں۔",
      exploreLibrary: "لائبریری دیکھیں",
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
      localProfile: "اس ابتدائی ورژن میں محفوظ اسباق اسی ڈیوائس پر رہیں گے۔",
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

  const tr = key => translations[lang][key] || translations.en[key] || key;
  const catName = c => (lang === "ur" ? c.ur : c.en);
  const lessonName = l => (lang === "ur" ? l.ur : l.en);
  const lessonSummary = l => (lang === "ur" ? l.summaryUr : l.summaryEn);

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
          <span class="result-type">${l.id} · ${catName(library.categories.find(c => c.id === l.cat) || library.categories[0])}</span>
          <strong>${lessonName(l)}</strong>
          <small>${lessonSummary(l)}</small>
        </button>
        <button class="bookmark-button" data-save="${l.id}" aria-label="Save lesson">
          ${saved.has(l.id) ? "♥" : "♡"}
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

  function openArticle(id, remember = true) {
    const l = library.lessons.find(x => x.id === id);
    if (!l) return;
    window.currentLesson = l;
    if (remember) lastView = currentView;

    const c = library.categories.find(x => x.id === l.cat);
    const body = lang === "ur" ? l.bodyUr : l.bodyEn;
    const keys = lang === "ur" ? l.keyUr : l.keyEn;

    $("#articleContent").innerHTML = `
      <div class="article-illustration">
        <svg viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="160" cy="80" r="64" stroke="#244f42" stroke-opacity="0.15" stroke-width="1.5" stroke-dasharray="4 4"/>
          <path d="M40 120 Q 100 110, 145 78 T 275 38" stroke="#c47247" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <g class="svg-candle c-1">
            <line x1="95" y1="75" x2="95" y2="130" stroke="#244f42" stroke-width="2"/>
            <rect x="87" y="88" width="16" height="28" rx="4" fill="#244f42"/>
          </g>
          <g class="svg-candle c-2">
            <line x1="160" y1="52" x2="160" y2="112" stroke="#c47247" stroke-width="2"/>
            <rect x="152" y="65" width="16" height="32" rx="4" fill="#c47247"/>
          </g>
          <g class="svg-candle c-3">
            <line x1="225" y1="30" x2="225" y2="92" stroke="#244f42" stroke-width="2"/>
            <rect x="217" y="42" width="16" height="36" rx="4" fill="#356e5d"/>
          </g>
        </svg>
      </div>
      <span class="eyebrow">${c ? catName(c) : "MASTER INDEX"} · ${l.id}</span>
      <h1>${lessonName(l)}</h1>
      <p class="article-meta">${l.alt}</p>
      <div class="article-actions">
        <button class="primary-button" data-save="${l.id}">
          ${saved.has(l.id) ? "♥ " + tr("savedLesson") : "♡ " + tr("saveLesson")}
        </button>
      </div>
      <h2>${tr("lessonSummary")}</h2>
      <p>${body}</p>
      <h2>${tr("keyPoints")}</h2>
      <ul>${keys.map(k => `<li>${k}</li>`).join("")}</ul>
      <div class="notice">
        <span class="notice-icon">ⓘ</span>
        <p>${tr("educationNotice")}</p>
      </div>
      <p class="muted" style="margin-top:22px">${tr("relatedNote")}</p>
    `;
    showView("article");
  }

  document.addEventListener("click", e => {
    const view = e.target.closest("[data-view]");
    if (view) {
      showView(view.dataset.view);
      return;
    }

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
          </div>
        `;
        const wrap = document.createElement("div");
        wrap.className = "results-list";
        $("#categoryList").appendChild(wrap);
        renderLessonRows(lessons, wrap);
        if (!lessons.length) wrap.innerHTML = `<p class="muted">${tr("relatedNote")}</p>`;
      }
      return;
    }

    const lesson = e.target.closest("[data-article]");
    if (lesson) {
      openArticle(lesson.dataset.article);
      return;
    }

    const save = e.target.closest("[data-save]");
    if (save) {
      toggleSaved(save.dataset.save);
      return;
    }

    if (e.target.id === "allCategories") renderCategories();
  });

  $("#languageToggle").addEventListener("click", () => setLanguage(lang === "en" ? "ur" : "en"));
  $("#profileLanguage").addEventListener("click", () => setLanguage(lang === "en" ? "ur" : "en"));
  $("#searchInput").addEventListener("input", e => renderSearch(e.target.value));
  $("#backFromArticle").addEventListener("click", () => showView(lastView === "article" ? "learn" : lastView));

  renderCategories();
  setLanguage(lang);
})();
