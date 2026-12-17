(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const library = window.MASTER_INDEX_LIBRARY;

  const translations = {
    en: {
      tagline: "Trading Terminal",
      heroEyebrow: "TRADING KNOWLEDGE TERMINAL",
      dashTitle: "Overview Dashboard",
      quickStart: "Start Lesson 01",
      kpiCompleted: "Completed Lessons",
      kpiSaved: "Saved Bookmarks",
      kpiModules: "Course Modules",
      chartSub: "Price Action Overview",
      continueLearning: "Continue learning",
      welcomeLesson: "What is Trading?",
      learningPaths: "Learning Modules",
      pickModule: "Select a track to explore",
      viewAll: "All ↗",
      educationNotice: "Educational content only. Trading involves risk, including the possible loss of capital.",
      knowledgeLibrary: "KNOWLEDGE LIBRARY",
      exploreTopics: "Explore trading topics",
      learnIntro: "Filter lessons instantly by selecting a category below.",
      findKnowledge: "FIND WHAT YOU NEED",
      searchTitle: "Search the library",
      searchIntro: "Search by a topic, term or concept.",
      searchPlaceholder: "Try “Candlestick”, “Bid” or “Spread”",
      yourCollection: "YOUR COLLECTION",
      savedTitle: "Saved lessons",
      savedIntro: "Your bookmarked lessons are kept on this device.",
      personalSpace: "PERSONAL SPACE",
      profileTitle: "Settings & Profile",
      profileIntro: "Manage your language and local progress.",
      guestLearner: "Guest Learner",
      localProfile: "Bookmarks and progress are stored locally.",
      languageSetting: "App Language",
      languageSettingDesc: "Switch between English & Urdu.",
      versionLabel: "Build Version",
      backToLibrary: "Back",
      navHome: "Dashboard",
      navLearn: "Library",
      navSearch: "Search",
      navSaved: "Saved",
      navProfile: "Settings",
      progressLabel: "Progress",
      allFilter: "All",
      saveLesson: "Save lesson",
      savedLesson: "Saved",
      markComplete: "Mark as read",
      completedLesson: "✓ Completed",
      doneTag: "READ",
      lessonSummary: "Overview",
      keyPoints: "Key points",
      emptySaved: "No saved lessons yet.",
      noResults: "No matching lessons found."
    },
    ur: {
      tagline: "ٹریڈنگ ٹرمینل",
      heroEyebrow: "ٹریڈنگ نالج ٹرمینل",
      dashTitle: "ڈیش بورڈ جائزہ",
      quickStart: "پہلا سبق شروع کریں",
      kpiCompleted: "مکمل اسباق",
      kpiSaved: "محفوظ اسباق",
      kpiModules: "کورس ماڈیولز",
      chartSub: "پرائس ایکشن کا جائزہ",
      continueLearning: "سیکھنا جاری رکھیں",
      welcomeLesson: "ٹریڈنگ کیا ہے؟",
      learningPaths: "سیکھنے کے ماڈیولز",
      pickModule: "کوئی بھی ٹریک منتخب کریں",
      viewAll: "سب ↗",
      educationNotice: "یہ مواد صرف تعلیم کے لیے ہے۔ ٹریڈنگ میں سرمایہ ضائع ہونے سمیت خطرات موجود ہیں۔",
      knowledgeLibrary: "علمی لائبریری",
      exploreTopics: "ٹریڈنگ کے موضوعات",
      learnIntro: "نیچے دیے گئے بٹنز سے اسباق کو فوراً فلٹر کریں۔",
      findKnowledge: "تلاش کریں",
      searchTitle: "لائبریری میں تلاش",
      searchIntro: "کسی موضوع یا اصطلاح سے تلاش کریں۔",
      searchPlaceholder: "مثلاً Candlestick، Bid یا Spread",
      yourCollection: "آپ کا مجموعہ",
      savedTitle: "محفوظ اسباق",
      savedIntro: "محفوظ اسباق اسی ڈیوائس پر موجود ہیں۔",
      personalSpace: "ذاتی سیٹنگز",
      profileTitle: "پروفائل اور سیٹنگز",
      profileIntro: "زبان اور پیش رفت کا انتظام کریں۔",
      guestLearner: "مہمان صارف",
      localProfile: "محفوظ اسباق اور پیش رفت ڈیوائس پر محفوظ رہتی ہے۔",
      languageSetting: "ایپ کی زبان",
      languageSettingDesc: "انگلش اور اردو میں تبدیل کریں۔",
      versionLabel: "ورژن",
      backToLibrary: "واپس",
      navHome: "ڈیش بورڈ",
      navLearn: "لائبریری",
      navSearch: "تلاش",
      navSaved: "محفوظ",
      navProfile: "سیٹنگز",
      progressLabel: "پیش رفت",
      allFilter: "سب",
      saveLesson: "محفوظ کریں",
      savedLesson: "محفوظ ہے",
      markComplete: "مکمل مارک کریں",
      completedLesson: "✓ مکمل",
      doneTag: "مکمل",
      lessonSummary: "تعارف",
      keyPoints: "اہم نکات",
      emptySaved: "ابھی کوئی سبق محفوظ نہیں۔",
      noResults: "کوئی سبق نہیں ملا۔"
    }
  };

  let lang = localStorage.getItem("mi-language") || "en";
  let currentView = "home";
  let lastView = "learn";
  let activeFilter = "all";
  const saved = new Set(JSON.parse(localStorage.getItem("mi-saved") || "[]"));
  const completed = new Set(JSON.parse(localStorage.getItem("mi-completed") || "[]"));

  const tr = key => translations[lang][key] || translations.en[key] || key;
  const catName = c => (lang === "ur" ? c.ur : c.en);

  function updateKPIs() {
    const total = library.lessons.length;
    const done = completed.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    $("#kpiDone").textContent = done;
    $("#kpiTotal").textContent = total;
    $("#kpiSaved").textContent = saved.size;
    $("#kpiCats").textContent = library.categories.length;
    $("#sidebarPct").textContent = pct + "%";
    $("#sidebarBar").style.width = pct + "%";
  }

  function setLanguage(next) {
    lang = next;
    localStorage.setItem("mi-language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (translations[lang][k]) el.textContent = tr(k);
    });
    $$("[data-placeholder]").forEach(el => el.placeholder = tr(el.dataset.placeholder));

    const nextLabel = lang === "en" ? "اردو" : "English";
    $("#languageToggle").textContent = nextLabel;
    $("#mobileLangToggle").textContent = nextLabel;

    renderHomeModules();
    renderFilterChips();
    renderLibraryGrid();
    renderSearch($("#searchInput").value);
    renderSaved();
    updateKPIs();
    if (currentView === "article" && window.currentLesson) openArticle(window.currentLesson.id, false);
  }

  function showView(name) {
    currentView = name;
    $$(".view").forEach(v => v.classList.toggle("active", v.id === name + "View"));
    $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === name));
    if (name === "saved") renderSaved();
    if (name === "learn") renderLibraryGrid();
    if (name === "search") setTimeout(() => $("#searchInput").focus(), 100);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHomeModules() {
    $("#homeModulesList").innerHTML = library.categories.slice(0, 5).map(c => `
      <button class="compact-mod-row" data-jump-cat="${c.id}">
        <span class="mod-idx">${c.number}</span>
        <span>
          <strong>${catName(c)}</strong>
          <small>${lang === "ur" ? c.descUr : c.descEn}</small>
        </span>
      </button>
    `).join("");
  }

  function renderFilterChips() {
    const chips = [{ id: "all", label: tr("allFilter") }, ...library.categories.map(c => ({ id: c.id, label: catName(c) }))];
    $("#filterChips").innerHTML = chips.map(ch => `
      <button class="chip ${activeFilter === ch.id ? "active" : ""}" data-filter="${ch.id}">${ch.label}</button>
    `).join("");
  }

  function lessonCardHTML(l) {
    const isDone = completed.has(l.id);
    return `
      <div class="lesson-card">
        <div class="lc-top">
          <span class="lc-id">${l.id}</span>
          <button class="lc-save" data-save="${l.id}" aria-label="Save">${saved.has(l.id) ? "★" : "☆"}</button>
        </div>
        <div class="lc-body" data-article="${l.id}">
          <strong>${lang === "ur" ? l.ur : l.en}</strong>
          <small>${lang === "ur" ? l.summaryUr : l.summaryEn}</small>
        </div>
        <div class="lc-foot">
          <span>${catName(library.categories.find(c => c.id === l.cat) || library.categories[0])}</span>
          ${isDone ? `<span class="done-badge">${tr("doneTag")}</span>` : ""}
        </div>
      </div>
    `;
  }

  function renderLibraryGrid() {
    const items = activeFilter === "all"
      ? library.lessons
      : library.lessons.filter(l => l.cat === activeFilter);
    $("#libraryGrid").innerHTML = items.length
      ? items.map(lessonCardHTML).join("")
      : `<p class="muted">${tr("noResults")}</p>`;
  }

  function renderSearch(q = "") {
    const query = q.trim().toLowerCase();
    const matches = query
      ? library.lessons.filter(l => [l.en, l.ur, l.alt, l.summaryEn, l.summaryUr, l.id].join(" ").toLowerCase().includes(query))
      : library.lessons.slice(0, 6);
    $("#searchResults").innerHTML = matches.length
      ? matches.map(lessonCardHTML).join("")
      : `<p class="muted">${tr("noResults")}</p>`;
  }

  function renderSaved() {
    const items = library.lessons.filter(l => saved.has(l.id));
    $("#savedResults").innerHTML = items.length
      ? items.map(lessonCardHTML).join("")
      : `<p class="muted">${tr("emptySaved")}</p>`;
  }

  function toggleSaved(id) {
    saved.has(id) ? saved.delete(id) : saved.add(id);
    localStorage.setItem("mi-saved", JSON.stringify([...saved]));
    updateKPIs();
    renderLibraryGrid();
    renderSearch($("#searchInput").value);
    renderSaved();
    if (window.currentLesson?.id === id) openArticle(id, false);
  }

  function toggleCompleted(id) {
    completed.has(id) ? completed.delete(id) : completed.add(id);
    localStorage.setItem("mi-completed", JSON.stringify([...completed]));
    updateKPIs();
    renderLibraryGrid();
    renderSearch($("#searchInput").value);
    renderSaved();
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
      <span class="eyebrow">${c ? catName(c) : "MASTER INDEX"} · ${l.id}</span>
      <h1>${lang === "ur" ? l.ur : l.en}</h1>
      <p class="article-meta">${l.alt}</p>
      <div class="article-actions">
        <button class="btn-bull" data-save="${l.id}">${saved.has(l.id) ? "★ " + tr("savedLesson") : "☆ " + tr("saveLesson")}</button>
        <button class="complete-button ${isDone ? "is-done" : ""}" data-complete="${l.id}">${isDone ? tr("completedLesson") : tr("markComplete")}</button>
      </div>
      <h2>${tr("lessonSummary")}</h2>
      <p>${body}</p>
      <h2>${tr("keyPoints")}</h2>
      <ul>${keys.map(k => `<li>${k}</li>`).join("")}</ul>
      <div class="risk-banner"><span>⚠</span><p>${tr("educationNotice")}</p></div>
    `;
    showView("article");
  }

  document.addEventListener("click", e => {
    const view = e.target.closest("[data-view]");
    if (view) { showView(view.dataset.view); return; }

    const jump = e.target.closest("[data-jump-cat]");
    if (jump) {
      activeFilter = jump.dataset.jumpCat;
      renderFilterChips();
      showView("learn");
      return;
    }

    const chip = e.target.closest("[data-filter]");
    if (chip) {
      activeFilter = chip.dataset.filter;
      renderFilterChips();
      renderLibraryGrid();
      return;
    }

    const save = e.target.closest("[data-save]");
    if (save) { toggleSaved(save.dataset.save); return; }

    const comp = e.target.closest("[data-complete]");
    if (comp) { toggleCompleted(comp.dataset.complete); return; }

    const art = e.target.closest("[data-article]");
    if (art) { openArticle(art.dataset.article); return; }
  });

  $("#languageToggle").addEventListener("click", () => setLanguage(lang === "en" ? "ur" : "en"));
  $("#mobileLangToggle").addEventListener("click", () => setLanguage(lang === "en" ? "ur" : "en"));
  $("#profileLanguage").addEventListener("click", () => setLanguage(lang === "en" ? "ur" : "en"));
  $("#searchInput").addEventListener("input", e => renderSearch(e.target.value));
  $("#backFromArticle").addEventListener("click", () => showView(lastView === "article" ? "learn" : lastView));

  setLanguage(lang);
})();
