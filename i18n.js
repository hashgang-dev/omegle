/**
 * HashGANG Chat Lightweight Client-Side i18n Engine
 * - Auto-detects OS/browser language via navigator.languages / navigator.language
 * - Lazy-loads locales/<lang>.json only when language !== 'en' (0KB overhead for English)
 * - Supports LTR & RTL ('ar', 'ur') with live DOM re-translation & manual Settings override
 */
(function () {
  var STORAGE_KEY = "hashgang_app_lang";
  var RTL_LANGS = { ar: true, ur: true, fa: true };

  var SUPPORTED_LANGS = [
    { code: "en", nativeLabel: "English", dir: "ltr" },
    { code: "zh", nativeLabel: "中文 (简体)", dir: "ltr" },
    { code: "ar", nativeLabel: "العربية", dir: "rtl" },
    { code: "es", nativeLabel: "Español", dir: "ltr" },
    { code: "pt", nativeLabel: "Português", dir: "ltr" },
    { code: "ja", nativeLabel: "日本語", dir: "ltr" },
    { code: "ko", nativeLabel: "한국어", dir: "ltr" },
    { code: "id", nativeLabel: "Bahasa Indonesia", dir: "ltr" },
    { code: "ru", nativeLabel: "Русский", dir: "ltr" },
    { code: "fr", nativeLabel: "Français", dir: "ltr" },
    { code: "de", nativeLabel: "Deutsch", dir: "ltr" },
    { code: "tr", nativeLabel: "Türkçe", dir: "ltr" },
    { code: "it", nativeLabel: "Italiano", dir: "ltr" },
    { code: "vi", nativeLabel: "Tiếng Việt", dir: "ltr" },
    { code: "th", nativeLabel: "ไทย", dir: "ltr" },
    { code: "tl", nativeLabel: "Filipino", dir: "ltr" },
    { code: "ms", nativeLabel: "Bahasa Melayu", dir: "ltr" },
    { code: "fa", nativeLabel: "فارسی (Persian)", dir: "rtl" },
    { code: "pl", nativeLabel: "Polski", dir: "ltr" },
    { code: "uk", nativeLabel: "Українська", dir: "ltr" },
    { code: "nl", nativeLabel: "Nederlands", dir: "ltr" },
    { code: "el", nativeLabel: "Ελληνικά (Greek)", dir: "ltr" },
    { code: "sw", nativeLabel: "Kiswahili", dir: "ltr" },
    { code: "ur", nativeLabel: "اردو", dir: "rtl" },
    { code: "hi", nativeLabel: "हिन्दी", dir: "ltr" },
    { code: "te", nativeLabel: "తెలుగు", dir: "ltr" },
    { code: "ta", nativeLabel: "தமிழ்", dir: "ltr" },
    { code: "kn", nativeLabel: "ಕನ್ನಡ", dir: "ltr" },
    { code: "ml", nativeLabel: "മലയാളം", dir: "ltr" },
    { code: "bn", nativeLabel: "বাংলা", dir: "ltr" },
    { code: "mr", nativeLabel: "मराठी", dir: "ltr" }
  ];

  var SUPPORTED_MAP = {};
  for (var i = 0; i < SUPPORTED_LANGS.length; i++) {
    SUPPORTED_MAP[SUPPORTED_LANGS[i].code] = SUPPORTED_LANGS[i];
  }

  var state = {
    pref: "auto",
    lang: "en",
    dir: "ltr",
    dict: {},
    cache: { en: {} }
  };

  function normalizeLangCode(raw) {
    if (!raw || typeof raw !== "string") return "";
    var clean = raw.trim().toLowerCase().replace(/_/g, "-");
    if (SUPPORTED_MAP[clean]) return clean;
    var base = clean.split("-")[0];
    if (base === "fil") return "tl";
    if (base === "in") return "id";
    if (SUPPORTED_MAP[base]) return base;
    return "";
  }

  function detectBrowserLang() {
    var list = [];
    try {
      if (Array.isArray(navigator.languages) && navigator.languages.length) {
        list = navigator.languages;
      } else if (navigator.language) {
        list = [navigator.language];
      }
    } catch (_) {}
    for (var i = 0; i < list.length; i++) {
      var match = normalizeLangCode(list[i]);
      if (match) return match;
    }
    return "en";
  }

  function resolveInitialPref() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved !== "auto" && SUPPORTED_MAP[saved]) {
        return saved;
      }
    } catch (_) {}
    return "auto";
  }

  function formatString(str, vars) {
    if (!vars || typeof str !== "string") return str;
    return str.replace(/\{\{(\w+)\}\}/g, function (_, k) {
      return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : "{{" + k + "}}";
    });
  }

  function t(key, fallbackOrVars, maybeVars) {
    var fallback = key;
    var vars = null;
    if (typeof fallbackOrVars === "string") {
      fallback = fallbackOrVars;
      if (maybeVars && typeof maybeVars === "object") vars = maybeVars;
    } else if (fallbackOrVars && typeof fallbackOrVars === "object") {
      vars = fallbackOrVars;
    }
    var raw =
      state.dict && Object.prototype.hasOwnProperty.call(state.dict, key) && state.dict[key]
        ? state.dict[key]
        : fallback;
    return formatString(raw, vars);
  }

  function applyDirectionAndLang(lang) {
    var dir = RTL_LANGS[lang] ? "rtl" : "ltr";
    state.lang = lang;
    state.dir = dir;
    try {
      document.documentElement.setAttribute("lang", lang);
      document.documentElement.setAttribute("dir", dir);
      if (document.body) {
        document.body.classList.toggle("rtl-active", dir === "rtl");
      }
    } catch (_) {}
  }

  function syncPushLocaleCache() {
    try {
      if (typeof caches === "undefined") return;
      var payload = {
        lang: state.lang,
        push: {
          "push.fav_title": t("push.fav_title", "🟢 Online Follow Alert!"),
          "push.fav_body": t("push.fav_body", "{{name}} is active in HashGANG right now. Tap to say hi!"),
          "push.fav_body_gang": t("push.fav_body_gang", "{{name}} is active in {{gang}} right now. Tap to join!"),
          "push.default_body": t("push.default_body", "Active chat rooms are buzzing! Tap to connect with a stranger now.")
        }
      };
      caches.open("hashgang-prefs").then(function (cache) {
        return cache.put("/__hg_push_prefs.json", new Response(JSON.stringify(payload), {
          headers: { "Content-Type": "application/json" }
        }));
      }).catch(function () {});
    } catch (_) {}
  }

  function applyTranslations(root) {
    var scope = root || document;
    if (!scope || !scope.querySelectorAll) return;

    var nodes = scope.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      if (!key) continue;
      if (!el.hasAttribute("data-i18n-en")) {
        el.setAttribute("data-i18n-en", el.textContent);
      }
      var enDef = el.getAttribute("data-i18n-en") || el.textContent;
      el.textContent = t(key, enDef);
    }

    var phNodes = scope.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < phNodes.length; j++) {
      var pEl = phNodes[j];
      var pKey = pEl.getAttribute("data-i18n-placeholder");
      if (!pKey) continue;
      if (!pEl.hasAttribute("data-i18n-en-ph")) {
        pEl.setAttribute("data-i18n-en-ph", pEl.getAttribute("placeholder") || "");
      }
      pEl.setAttribute("placeholder", t(pKey, pEl.getAttribute("data-i18n-en-ph") || ""));
    }

    var titleNodes = scope.querySelectorAll("[data-i18n-title]");
    for (var k = 0; k < titleNodes.length; k++) {
      var tEl = titleNodes[k];
      var tKey = tEl.getAttribute("data-i18n-title");
      if (!tKey) continue;
      if (!tEl.hasAttribute("data-i18n-en-title")) {
        tEl.setAttribute("data-i18n-en-title", tEl.getAttribute("title") || "");
      }
      var translatedTitle = t(tKey, tEl.getAttribute("data-i18n-en-title") || "");
      tEl.setAttribute("title", translatedTitle);
      if (tEl.hasAttribute("aria-label")) {
        tEl.setAttribute("aria-label", translatedTitle);
      }
    }

    var htmlNodes = scope.querySelectorAll("[data-i18n-html]");
    for (var h = 0; h < htmlNodes.length; h++) {
      var hEl = htmlNodes[h];
      var hKey = hEl.getAttribute("data-i18n-html");
      if (!hKey) continue;
      if (!hEl.hasAttribute("data-i18n-en-html")) {
        hEl.setAttribute("data-i18n-en-html", hEl.innerHTML);
      }
      hEl.innerHTML = t(hKey, hEl.getAttribute("data-i18n-en-html") || "");
    }

    syncSelectorUI();
    syncPushLocaleCache();
  }

  function syncSelectorUI() {
    var sel = document.getElementById("v2-settings-app-lang");
    if (sel) {
      sel.value = state.pref || "auto";
    }
    var badge = document.getElementById("v2-settings-app-lang-detected");
    if (badge) {
      var info = SUPPORTED_MAP[state.lang];
      badge.textContent = info ? info.nativeLabel : state.lang.toUpperCase();
    }
  }

  function fetchLocale(lang) {
    if (lang === "en") {
      return Promise.resolve({});
    }
    if (state.cache[lang]) {
      return Promise.resolve(state.cache[lang]);
    }
    var ver = typeof window.APP_CLIENT_VERSION === "string" ? window.APP_CLIENT_VERSION : "v496";
    return fetch("locales/" + lang + ".json?v=" + encodeURIComponent(ver))
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (json) {
        state.cache[lang] = json && typeof json === "object" ? json : {};
        return state.cache[lang];
      })
      .catch(function (err) {
        console.warn("[i18n] Failed to load locale:", lang, err && err.message ? err.message : err);
        return {};
      });
  }

  function setAppLanguage(prefOrLang, opts) {
    var prevLang = state.lang;
    var pref = prefOrLang === "auto" ? "auto" : normalizeLangCode(prefOrLang) || "en";
    state.pref = pref;
    try {
      if (pref === "auto") {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, pref);
      }
    } catch (_) {}

    var effective = pref === "auto" ? detectBrowserLang() : pref;
    applyDirectionAndLang(effective);

    return fetchLocale(effective).then(function (dict) {
      // Guard against race if user switched again while fetching
      var currentEffective = state.pref === "auto" ? detectBrowserLang() : state.pref;
      if (currentEffective !== effective) return;
      state.dict = dict || {};
      applyTranslations(document);
      try {
        window.dispatchEvent(
          new CustomEvent("hashgang:langchange", {
            detail: { lang: state.lang, dir: state.dir, pref: state.pref }
          })
        );
      } catch (_) {}
      if (opts && opts.reloadIfIdle && effective !== prevLang && !window.inCall) {
        setTimeout(function () {
          try { window.location.reload(); } catch (_) {}
        }, 250);
      }
    });
  }

  // Initialize immediately
  state.pref = resolveInitialPref();
  var initialLang = state.pref === "auto" ? detectBrowserLang() : state.pref;
  applyDirectionAndLang(initialLang);

  var readyPromise =
    initialLang === "en"
      ? Promise.resolve()
      : fetchLocale(initialLang).then(function (dict) {
          state.dict = dict || {};
          if (document.readyState !== "loading") {
            applyTranslations(document);
          }
        });

  document.addEventListener("DOMContentLoaded", function () {
    applyDirectionAndLang(state.lang);
    applyTranslations(document);
    readyPromise.then(function () {
      applyTranslations(document);
    });
  });

  window.APP_SUPPORTED_LANGS = SUPPORTED_LANGS;
  window.t = t;
  window.translateUiText = function (raw) {
    if (!raw || typeof raw !== "string" || state.lang === "en" || !state.dict) return raw;
    if (Object.prototype.hasOwnProperty.call(state.dict, raw)) return state.dict[raw];
    var exactMap = state.dict.__exact;
    if (exactMap && Object.prototype.hasOwnProperty.call(exactMap, raw)) return exactMap[raw];
    return raw;
  };
  window.applyTranslations = applyTranslations;
  window.setAppLanguage = setAppLanguage;
  window.getAppLanguage = function () {
    return state.lang;
  };
  window.getAppDirection = function () {
    return state.dir;
  };
  window.__i18nReady = readyPromise;
})();

