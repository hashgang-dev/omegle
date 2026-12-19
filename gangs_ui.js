// =========================================================================
// CUSTOM GANGS HUB, SEARCH, CREATE, WATERMARK & DYNAMIC PWA MANIFEST
// =========================================================================
var _gangSearchTimer = null;
var _gangNudgeTimerInterval = null;
var _pendingLogoUploadGangCode = null;
var _pendingBusyGangCode = null;
var _selectedDiscoverGangLang = "";
var _selectedCreateGangLangs = ["English"];
var _showAllCreateGangLangs = false;
var _gangCreateLangSearchQuery = "";
var _pendingFormLogoData = null;
window._editingGangCode = null;
window._lastGangsByCode = {};
window._lastMyGangsList = [];
window._lastOfficialRegionalGangs = [];
window.currentGangMeta = null;

function getMyProfileLanguagesSafe() {
  try {
    const raw = localStorage.getItem("hg_profile_languages");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function renderGangLanguageChips() {
  if (!Array.isArray(_selectedCreateGangLangs) || _selectedCreateGangLangs.length === 0) {
    _selectedCreateGangLangs = ["English"];
  }
  if (typeof _selectedDiscoverGangLang !== "string") _selectedDiscoverGangLang = "";
  const langs = typeof PROFILE_LANGUAGE_OPTIONS !== "undefined"
    ? PROFILE_LANGUAGE_OPTIONS
    : ["English", "Telugu", "Hindi", "Tamil", "Kannada", "Malayalam"];

  const discoverWrap = document.getElementById("v2-gangs-discover-lang-chips");
  if (discoverWrap) {
    discoverWrap.innerHTML = [
      `<button type="button" class="v2-gang-lang-chip ${_selectedDiscoverGangLang === "" ? "active" : ""}" onclick="selectDiscoverGangLang('')">All</button>`,
      ...langs.map((l) => `<button type="button" class="v2-gang-lang-chip ${_selectedDiscoverGangLang === l ? "active" : ""}" onclick="selectDiscoverGangLang('${_gangEsc(l)}')">${_gangEsc(l)}</button>`),
    ].join("");
  }

  const createWrap = document.getElementById("v2-gang-create-lang-chips");
  if (createWrap) {
    const query = (_gangCreateLangSearchQuery || "").trim().toLowerCase();
    const visibleLangs = _showAllCreateGangLangs
      ? (query ? langs.filter((l) => l.toLowerCase().includes(query)) : langs)
      : langs.filter((l) => _selectedCreateGangLangs.includes(l));
    const searchPh = window.t ? window.t("profile.search_languages", "Search languages...") : "Search languages...";
    const searchHtml = _showAllCreateGangLangs
      ? `<input type="search" id="v2-gang-create-lang-search" class="v2-lang-search-input" value="${_gangEsc(_gangCreateLangSearchQuery)}" placeholder="${_gangEsc(searchPh)}" oninput="filterCreateGangLangChips(this.value)" autocomplete="off" />`
      : "";
    const chipsHtml = visibleLangs
      .map((l) => {
        const active = _selectedCreateGangLangs.includes(l);
        return `<button type="button" class="v2-gang-lang-chip ${active ? "active" : ""}" onclick="toggleCreateGangLang('${_gangEsc(l)}')">${_gangEsc(l)}</button>`;
      })
      .join("");
    const hiddenCount = Math.max(0, langs.length - visibleLangs.length);
    const toggleBtn = `<button type="button" class="v2-gang-lang-chip v2-lang-toggle-chip" onclick="toggleShowAllCreateGangLangs()">${_showAllCreateGangLangs ? "Hide ▲" : `+ Show all (${hiddenCount} more)`}</button>`;
    const hadFocus = document.activeElement && document.activeElement.id === "v2-gang-create-lang-search";
    createWrap.innerHTML = searchHtml + `<div class="v2-gang-lang-chips-inner">${chipsHtml + toggleBtn}</div>`;
    if (hadFocus) {
      const inp = document.getElementById("v2-gang-create-lang-search");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
  }
}

function toggleShowAllCreateGangLangs() {
  _showAllCreateGangLangs = !_showAllCreateGangLangs;
  renderGangLanguageChips();
}

function selectDiscoverGangLang(lang) {
  _selectedDiscoverGangLang = lang || "";
  renderGangLanguageChips();
  if (typeof socket !== "undefined" && socket && socket.connected) {
    const q = (document.getElementById("v2-gangs-search-input")?.value || "").trim();
    socket.emit("search_public_gangs", {
      query: q,
      language: _selectedDiscoverGangLang,
      preferredLanguages: getMyProfileLanguagesSafe(),
      anonUserId: getOrCreateAnonUserId(),
    });
  }
}

function toggleCreateGangLang(lang) {
  if (!Array.isArray(_selectedCreateGangLangs)) _selectedCreateGangLangs = ["English"];
  const idx = _selectedCreateGangLangs.indexOf(lang);
  if (idx >= 0) {
    if (_selectedCreateGangLangs.length === 1) {
      v2ShowToast(window.t ? window.t("gangs.err_min_lang", "Select at least 1 language.") : "Select at least 1 language.", 2200);
      return;
    }
    _selectedCreateGangLangs.splice(idx, 1);
  } else {
    if (_selectedCreateGangLangs.length >= 5) {
      v2ShowToast(window.t ? window.t("gangs.err_max_lang", "You can select up to 5 languages per GANG.") : "You can select up to 5 languages per GANG.", 2500);
      return;
    }
    _selectedCreateGangLangs.push(lang);
  }
  renderGangLanguageChips();
}

function updateGangNameCounter() {
  const inp = document.getElementById("v2-gang-create-name");
  const cnt = document.getElementById("v2-gang-name-counter");
  const afterName = document.getElementById("v2-gang-visual-after-name");
  if (inp && cnt) {
    cnt.textContent = `${inp.value.length}/25`;
  }
  if (afterName) {
    afterName.textContent = (inp && inp.value.trim()) ? inp.value.trim() : "Your GANG";
  }
}

function _gangEsc(str) {
  if (typeof escapeHtml === "function") return escapeHtml(str);
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

var _DEFAULT_HASHGANG_TITLE = document.title;

function formatGangExpiryMeta(expiresAt) {
  if (!expiresAt) return { text: window.t ? window.t("gangs.exp_active", "Active keeps it alive") : "Active keeps it alive", urgent: false };
  const ms = new Date(expiresAt).getTime() - Date.now();
  if (isNaN(ms) || ms <= 0) return { text: window.t ? window.t("gangs.exp_soon", "Expiring soon") : "Expiring soon", urgent: true };
  const totalMins = Math.max(1, Math.ceil(ms / 60000));
  if (totalMins < 60) {
    return { text: window.t ? window.t("gangs.exp_mins", "{{m}}m left if idle", { m: totalMins }) : `${totalMins}m left if idle`, urgent: true };
  }
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return {
    text: hrs < 2 ? (window.t ? window.t("gangs.exp_hrs_mins", "{{h}}h {{m}}m left if idle", { h: hrs, m: mins }) : `${hrs}h ${mins}m left if idle`) : (window.t ? window.t("gangs.exp_hrs", "{{h}}h left if idle", { h: hrs }) : `${hrs}h left if idle`),
    urgent: hrs < 2,
  };
}

function updateGangNudgeBarUI() {
  const bar = document.getElementById("v2-gang-status-nudge");
  const timerEl = document.getElementById("v2-gang-nudge-timer");
  if (!bar) return;
  const invitePill = bar.querySelector(".v2-gang-nudge-pill");
  const shareBtn = bar.querySelector(".v2-gang-nudge-share-btn");
  const meta = window.currentGangMeta;
  const isOfficialCode = !!(meta && meta.gangCode && typeof PROFILE_LANGUAGE_OPTIONS !== "undefined" &&
    PROFILE_LANGUAGE_OPTIONS.some((l) => l && l !== "English" && l.toUpperCase() === String(meta.gangCode).toUpperCase()));
  if (meta && meta.isCustomGang && meta.gangCode && !meta.isOfficialRegionalGang && !isOfficialCode) {
    bar.classList.remove("hidden");
    if (invitePill) invitePill.classList.remove("hidden");
    if (shareBtn) shareBtn.classList.remove("hidden");
    if (timerEl) {
      const exp = formatGangExpiryMeta(meta.expiresAt);
      timerEl.textContent = `⏳ ${exp.text} • 🔒 ${window.t ? window.t("gangs.private_label", "Private") : "Private"}`;
      timerEl.style.color = exp.urgent ? "#fcd34d" : "#cbd5e1";
    }
  } else {
    bar.classList.add("hidden");
  }
}

window.filterCreateGangLangChips = function (val) {
  _gangCreateLangSearchQuery = typeof val === "string" ? val : "";
  renderGangLanguageChips();
};

window.switchToGlobalHashGang = function () {
  window._sessionExplicitGlobal = true;
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("gang")) {
      url.searchParams.delete("gang");
      window.history.replaceState({}, "", url.toString());
    }
  } catch (e) {}
  window.currentGangCode = null;
  window.currentGangMeta = null;
  if (typeof renderProfileEditorChips === "function") renderProfileEditorChips();
  lastGroupJoinEmitTime = 0;
  if (typeof joinGroupChatOnConnect === "function") {
    joinGroupChatOnConnect();
  } else if (typeof socket !== "undefined" && socket && socket.connected) {
    const profForJoin = typeof getSavedUserProfile === "function" ? getSavedUserProfile() : { languages: [] };
    socket.emit("join_group_chat", {
      nickname: typeof currentNickname !== "undefined" ? currentNickname : "Stranger",
      anonUserId: typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : "",
      browserLangs: Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : (navigator.language ? [navigator.language] : []),
      appLang: typeof window.getAppLanguage === "function" ? window.getAppLanguage() : "en",
      profileLangs: Array.isArray(profForJoin.languages) ? profForJoin.languages : [],
      explicitGlobal: true,
    });
  }
};

function updateActiveGangBannerUI(data) {
  const brandTitle = document.getElementById("v2-brand-title-text");
  const brandLogo = document.getElementById("v2-brand-logo-img");
  const watermark = document.getElementById("v2-gang-code-watermark");
  const privateLinkSec = document.getElementById("v2-drawer-private-link-section");
  const settingsInstallLabel = document.getElementById("v2-settings-install-label");
  const gangActionsSec = document.getElementById("v2-drawer-gang-actions-section");
  const attachShareLabel = document.getElementById("v2-attach-gang-share-label");
  const attachInstallLabel = document.getElementById("v2-attach-gang-install-label");
  const manifestLink = document.querySelector('link[rel="manifest"]');
  const faviconLink = document.querySelector('link[rel="icon"]');

  if (data && data.isCustomGang && data.gangCode) {
    window.currentGangMeta = data;
    const gName = data.gangName || "Custom GANG";
    if (brandTitle) brandTitle.textContent = gName;
    if (brandLogo) brandLogo.src = data.logoUrl || "logo-sm.webp";
    if (faviconLink) faviconLink.setAttribute("href", data.logoUrl || "favicon-32x32.png");
    if (privateLinkSec) privateLinkSec.classList.add("hidden");
    if (settingsInstallLabel) settingsInstallLabel.textContent = window.t ? window.t("gangs.install_named_app", "Install {{name}} App", { name: gName }) : `Install ${gName} App`;
    if (gangActionsSec) gangActionsSec.classList.remove("hidden");
    if (attachShareLabel) attachShareLabel.textContent = window.t ? window.t("gangs.share_named", "Share {{name}}", { name: gName }) : `Share ${gName}`;
    if (attachInstallLabel) attachInstallLabel.textContent = window.t ? window.t("gangs.install_named", "Install {{name}}", { name: gName }) : `Install ${gName}`;
    document.title = `${gName} - #GANG`;

    if (watermark) {
      watermark.textContent = `#${data.gangCode}`;
      watermark.classList.remove("hidden");
    }
    if (typeof updatePrivateGangInviteGate === "function") {
      updatePrivateGangInviteGate(data.memberCount, data.messages);
    }
    if (manifestLink && typeof BACKEND_API_BASE === "string") {
      manifestLink.setAttribute(
        "href",
        `${BACKEND_API_BASE}/gang-manifest/${encodeURIComponent(data.gangCode)}?origin=${encodeURIComponent(window.location.origin)}&v=${Date.now()}`
      );
    }
    if (typeof window.refreshBrandTitleNow === "function") window.refreshBrandTitleNow();
    updateGangNudgeBarUI();
    clearInterval(_gangNudgeTimerInterval);
    _gangNudgeTimerInterval = setInterval(updateGangNudgeBarUI, 30000);
  } else {
    window.currentGangMeta = null;
    if (typeof updatePrivateGangInviteGate === "function") {
      updatePrivateGangInviteGate(0, null);
    }
    clearInterval(_gangNudgeTimerInterval);
    _gangNudgeTimerInterval = null;
    if (typeof window.refreshBrandTitleNow === "function") window.refreshBrandTitleNow();
    updateGangNudgeBarUI();
    if (brandTitle) brandTitle.textContent = "HashGANG";
    if (brandLogo) brandLogo.src = "logo-sm.webp";
    if (faviconLink) faviconLink.setAttribute("href", "favicon-32x32.png");
    if (privateLinkSec) privateLinkSec.classList.remove("hidden");
    if (settingsInstallLabel) settingsInstallLabel.textContent = window.t ? window.t("settings.install_app_btn", "Install HashGANG App") : "Install HashGANG App";
    if (gangActionsSec) gangActionsSec.classList.add("hidden");
    document.title = _DEFAULT_HASHGANG_TITLE;

    if (watermark) watermark.classList.add("hidden");
    if (manifestLink) {
      manifestLink.setAttribute("href", "manifest.json");
    }
  }
}

function toggleGangsSearchBar() {
  const wrap = document.getElementById("v2-gangs-search-wrap");
  if (!wrap) return;
  const nowHidden = wrap.classList.toggle("hidden");
  if (!nowHidden) {
    const inp = document.getElementById("v2-gangs-search-input");
    if (inp) inp.focus();
  }
}

function toggleGangsLangFilter() {
  const bar = document.getElementById("v2-gangs-discover-lang-bar");
  if (!bar) return;
  bar.classList.toggle("hidden");
}

function toggleGangsLangExpand() {
  const row = document.getElementById("v2-gangs-discover-lang-chips");
  const btn = document.getElementById("v2-gangs-lang-expand-btn");
  if (!row) return;
  const isExpanded = row.classList.toggle("expanded");
  if (btn) btn.classList.toggle("expanded", isExpanded);
}

function showGangFormError(msg) {
  const errEl = document.getElementById("v2-gang-form-error");
  if (errEl) {
    errEl.textContent = msg;
    errEl.classList.remove("hidden");
  } else {
    v2ShowToast(msg, 3000);
  }
}

function clearGangFormError() {
  const errEl = document.getElementById("v2-gang-form-error");
  if (errEl) {
    errEl.textContent = "";
    errEl.classList.add("hidden");
  }
}

function toggleCreateGangPane(showCreate, editCode = null) {
  const paneDiscover = document.getElementById("v2-gangs-pane-discover");
  const paneCreate = document.getElementById("v2-gangs-pane-create");
  const fab = document.getElementById("v2-gangs-fab-btn");
  const titleEl = document.getElementById("v2-gang-form-title");
  const submitBtn = document.getElementById("v2-gang-create-submit-btn");
  const rulesBox = document.getElementById("v2-gang-rules-box");
  const nameInput = document.getElementById("v2-gang-create-name");
  const preview = document.getElementById("v2-gang-form-logo-preview");
  const clearBtn = document.getElementById("v2-gang-form-logo-clear");

  if (paneDiscover) paneDiscover.classList.toggle("hidden", !!showCreate);
  if (paneCreate) paneCreate.classList.toggle("hidden", !showCreate);
  if (fab) fab.classList.toggle("hidden", !!showCreate);

  if (showCreate) {
    clearGangFormError();
    _pendingFormLogoData = null;
    if (editCode && window._lastGangsByCode[editCode]) {
      const g = window._lastGangsByCode[editCode];
      window._editingGangCode = editCode;
      if (titleEl) titleEl.textContent = window.t ? window.t("gangs.edit_title", "Edit GANG") : "Edit GANG";
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = window.t ? window.t("gangs.save_changes", "Save Changes") : "Save Changes"; }
      if (rulesBox) rulesBox.classList.add("hidden");
      if (nameInput) nameInput.value = g.name || "";
      _selectedCreateGangLangs = Array.isArray(g.languages) && g.languages.length > 0 ? [...g.languages] : ["English"];
      if (preview) preview.src = g.logoUrl || "logo-sm.webp";
      const afterLogo = document.getElementById("v2-gang-visual-after-logo");
      if (afterLogo) afterLogo.src = g.logoUrl || "logo-sm.webp";
      if (clearBtn) clearBtn.classList.add("hidden");
    } else {
      window._editingGangCode = null;
      if (titleEl) titleEl.textContent = window.t ? window.t("gangs.create_title", "Create Your Own GANG") : "Create Your Own GANG";
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = window.t ? window.t("gangs.submit", "Create GANG") : "Create GANG"; }
      if (rulesBox) rulesBox.classList.remove("hidden");
      if (nameInput) nameInput.value = "";
      _selectedCreateGangLangs = ["English"];
      if (preview) preview.src = "logo-sm.webp";
      const afterLogo = document.getElementById("v2-gang-visual-after-logo");
      if (afterLogo) afterLogo.src = "logo-sm.webp";
      if (clearBtn) clearBtn.classList.add("hidden");
      const agreeBox = document.getElementById("v2-gang-terms-agree");
      if (agreeBox) agreeBox.checked = false;
    }
    renderGangLanguageChips();
    updateGangNameCounter();
  }
}

function openEditGangForm(code) {
  toggleCreateGangPane(true, code);
}

function getJoinedGangCodesSafe() {
  try {
    const raw = localStorage.getItem("hg_joined_gangs");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function recordJoinedGangCode(code) {
  const clean = String(code || "").trim().toUpperCase();
  if (!clean) return;
  const list = getJoinedGangCodesSafe().filter((c) => c !== clean);
  list.unshift(clean);
  try {
    localStorage.setItem("hg_joined_gangs", JSON.stringify(list.slice(0, 20)));
  } catch (e) {}
}

function refreshMyAndJoinedGangs() {
  if (typeof socket !== "undefined" && socket && socket.connected) {
    socket.emit("get_my_gangs", {
      anonUserId: getOrCreateAnonUserId(),
      joinedCodes: getJoinedGangCodesSafe(),
      preferredLanguages: getMyProfileLanguagesSafe(),
    });
  } else {
    renderPublicGangsList(
      Array.isArray(window._lastMyGangsList) ? window._lastMyGangsList : [],
      Array.isArray(window._lastOfficialRegionalGangs) ? window._lastOfficialRegionalGangs : []
    );
  }
}

function openV2GangsModal() {
  const modal = document.getElementById("v2-gangs-hub-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  toggleCreateGangPane(false);
  renderGangLanguageChips();
  renderPublicGangsList(
    Array.isArray(window._lastMyGangsList) ? window._lastMyGangsList : [],
    Array.isArray(window._lastOfficialRegionalGangs) ? window._lastOfficialRegionalGangs : []
  );
  refreshMyAndJoinedGangs();
}

function openProfileLanguagePickerShortcut() {
  if (typeof openProfilePickerModal === "function") {
    openProfilePickerModal("languages");
  } else if (typeof openV2SettingsModal === "function") {
    openV2SettingsModal();
  }
}
window.openProfileLanguagePickerShortcut = openProfileLanguagePickerShortcut;

function closeV2GangsModal() {
  const modal = document.getElementById("v2-gangs-hub-modal");
  if (modal) modal.classList.add("hidden");
}

function debouncedSearchPublicGangs() {
  clearTimeout(_gangSearchTimer);
  _gangSearchTimer = setTimeout(() => {
    if (typeof socket !== "undefined" && socket && socket.connected) {
      const q = (document.getElementById("v2-gangs-search-input")?.value || "").trim();
      socket.emit("search_public_gangs", {
        query: q,
        language: _selectedDiscoverGangLang,
        preferredLanguages: getMyProfileLanguagesSafe(),
        anonUserId: getOrCreateAnonUserId(),
      });
    }
  }, 250);
}

function renderPublicGangsList(gangs, officialRegional = null) {
  const container = document.getElementById("v2-gangs-discover-list");
  if (!container) return;

  const q = (document.getElementById("v2-gangs-search-input")?.value || "").trim().toLowerCase();
  const showOfficialFirst = !q || "hashgang".includes(q) || "lounge".includes(q);
  const officialCardHtml = showOfficialFirst ? `
    <div class="v2-gang-card" onclick="switchToGlobalHashGang(); closeV2GangsModal();" style="border-color:rgba(52,211,153,0.4); background:linear-gradient(135deg, rgba(16,185,129,0.12), rgba(15,23,42,0.75));">
      <div class="v2-gang-card-left">
        <img src="logo-sm.webp" alt="HashGANG" class="v2-gang-card-logo" />
        <div class="v2-gang-card-info">
          <div class="v2-gang-card-title">HashGANG <span class="v2-gang-owner-badge" style="color:#6ee7b7; background:rgba(16,185,129,0.18); border-color:rgba(52,211,153,0.35);">🌍 ${window.t ? window.t("gangs.official_badge", "Official") : "Official"}</span></div>
          <div class="v2-gang-card-sub">${window.t ? window.t("gangs.global_sub", "Open to everyone worldwide") : "Open to everyone worldwide"}</div>
        </div>
      </div>
    </div>
  ` : "";

  const regionalList = Array.isArray(officialRegional)
    ? officialRegional
    : (Array.isArray(window._lastOfficialRegionalGangs) ? window._lastOfficialRegionalGangs : []);
  const regionalHtml = regionalList
    .filter((rg) => !q || (rg.name || "").toLowerCase().includes(q) || (rg.gangCode || "").toLowerCase().includes(q) || (rg.language || "").toLowerCase().includes(q))
    .map((rg) => `
      <div class="v2-gang-card" onclick="joinCustomGangByCode('${_gangEsc(rg.gangCode)}'); closeV2GangsModal();" style="border-color:rgba(56,189,248,0.38); background:linear-gradient(135deg, rgba(14,165,233,0.12), rgba(15,23,42,0.78));">
        <div class="v2-gang-card-left">
          <img src="logo-sm.webp" alt="${_gangEsc(rg.name)}" class="v2-gang-card-logo" />
          <div class="v2-gang-card-info">
            <div class="v2-gang-card-title">${_gangEsc(rg.name)} <span class="v2-gang-owner-badge" style="color:#7dd3fc; background:rgba(56,189,248,0.16); border-color:rgba(56,189,248,0.35);">🌐 ${window.t ? window.t("gangs.official_badge", "Official") : "Official"}</span></div>
            <div class="v2-gang-card-sub">${window.t ? window.t("gangs.regional_sub", "Connect with {{lang}} speakers", { lang: _gangEsc(rg.language || rg.name) }) : ("Connect with " + _gangEsc(rg.language || rg.name) + " speakers")}</div>
          </div>
        </div>
      </div>
    `).join("");

  const list = Array.isArray(gangs) ? gangs : [];
  if (list.length === 0 && !officialCardHtml && !regionalHtml) {
    container.innerHTML = `<div class="v2-gangs-empty">${window.t ? window.t("gangs.empty", "No matching #GANGs found. Tap + below to create one!") : "No matching #GANGs found. Tap + below to create one!"}</div>`;
    return;
  }

  const customHtml = list.map((g) => {
    window._lastGangsByCode[g.gangCode] = g;
    const logo = _gangEsc(g.logoUrl || "logo-sm.webp");
    const name = _gangEsc(g.name);
    const code = _gangEsc(g.gangCode);
    const score = Number(g.activeScore || 0);
    const exp = formatGangExpiryMeta(g.expiresAt);
    const expPill = `<span class="v2-gang-expiry-pill ${exp.urgent ? "urgent" : ""}">⏳ ${exp.text}</span>`;
    const ownerBadge = g.isMine
      ? `<span class="v2-gang-owner-badge" title="${window.t ? window.t("gangs.created_by_you", "Created by you") : "Created by you"}">👑 ${window.t ? window.t("gangs.yours_badge", "Yours") : "Yours"}</span>`
      : `<span class="v2-gang-owner-badge" style="color:#c4b5fd; background:rgba(139,92,246,0.16); border-color:rgba(139,92,246,0.35);">🔗 ${window.t ? window.t("gangs.joined_badge", "Joined") : "Joined"}</span>`;
    const langBadges = "";
    const creatorNudge = g.isMine && score === 0
      ? `<div class="v2-gang-card-nudge">🔒 ${window.t ? window.t("gangs.invite_nudge", "Invite-only: Share your link so friends join & keep it alive!") : "Invite-only: Share your link so friends join &amp; keep it alive!"}</div>`
      : "";
    const cardActions = g.isMine ? `
      <div class="v2-gang-card-actions" onclick="event.stopPropagation()">
        <button type="button" class="v2-gang-mini-btn" onclick="copyGangInviteLink('${code}')" title="${window.t ? window.t("gangs.share_link", "Share GANG Link") : "Share GANG Link"}"><i class="fa-solid fa-share-nodes"></i></button>
        <button type="button" class="v2-gang-mini-btn" onclick="openEditGangForm('${code}')" title="${window.t ? window.t("gangs.edit_gang", "Edit GANG") : "Edit GANG"}"><i class="fa-solid fa-pen"></i></button>
      </div>
    ` : `
      <div class="v2-gang-card-actions" onclick="event.stopPropagation()">
        <button type="button" class="v2-gang-mini-btn" onclick="leaveJoinedGang('${code}')" title="${window.t ? window.t("gangs.leave_gang", "Leave GANG") : "Leave GANG"}"><i class="fa-solid fa-right-from-bracket"></i></button>
      </div>
    `;
    return `
      <div class="v2-gang-card" onclick="joinCustomGangByCode('${code}'); closeV2GangsModal();">
        <div class="v2-gang-card-left">
          <img src="${logo}" alt="GANG" class="v2-gang-card-logo" />
          <div class="v2-gang-card-info">
            <div class="v2-gang-card-title" dir="auto">${name}${ownerBadge}</div>
            <div class="v2-gang-card-sub">🔒 ${window.t ? window.t("gangs.invite_only", "Private") : "Private"} • 🔥 ${score} ${expPill}</div>
            ${langBadges}
            ${creatorNudge}
          </div>
        </div>
        ${cardActions}
      </div>
    `;
  }).join("");

  container.innerHTML = officialCardHtml + regionalHtml + customHtml;
}

function promptRenameCustomGang(code, currentName) {
  const promptMsg = window.t ? window.t("gangs.rename_prompt", 'Rename GANG "{{name}}" (max 25 chars, 24h cooldown):', { name: currentName }) : `Rename GANG "${currentName}" (max 25 chars, 24h cooldown):`;
  const newName = window.prompt(promptMsg, currentName);
  if (newName === null) return;
  const trimmed = newName.trim().slice(0, 25);
  if (trimmed.length < 3) {
    v2ShowToast(window.t ? window.t("gangs.err_min_name", "GANG name must be at least 3 characters.") : "GANG name must be at least 3 characters.", 2600);
    return;
  }
  if (typeof socket !== "undefined" && socket && socket.connected) {
    socket.emit("rename_custom_gang", {
      gangCode: code,
      name: trimmed,
      anonUserId: getOrCreateAnonUserId(),
    });
  }
}

function showGangBusyModal(data) {
  _pendingBusyGangCode = data.gangCode || window.currentGangCode || null;
  const modal = document.getElementById("v2-gang-busy-modal");
  const msgEl = document.getElementById("v2-gang-busy-msg");
  if (msgEl && data.message) msgEl.textContent = data.message;
  if (modal) {
    modal.classList.remove("hidden");
  } else {
    v2ShowToast(data.message || "This GANG is busy right now.", 4000);
  }
}

function closeGangBusyModal() {
  const modal = document.getElementById("v2-gang-busy-modal");
  if (modal) modal.classList.add("hidden");
}

function retryBusyGangJoin() {
  const code = _pendingBusyGangCode;
  closeGangBusyModal();
  if (code) joinCustomGangByCode(code);
}

function submitCreateOrUpdateGang() {
  clearGangFormError();
  const input = document.getElementById("v2-gang-create-name");
  const agreeBox = document.getElementById("v2-gang-terms-agree");
  const btn = document.getElementById("v2-gang-create-submit-btn");
  const name = (input ? input.value : "").trim();
  if (name.length < 3) {
    showGangFormError(window.t ? window.t("gangs.err_min_name", "GANG name must be at least 3 characters.") : "GANG name must be at least 3 characters.");
    return;
  }
  if (!/^[a-zA-Z\u0600-\u06FF\u0900-\u097F\u0C00-\u0C7F0-9 _-]{3,25}$/.test(name)) {
    showGangFormError(window.t ? window.t("gangs.err_chars", "Use letters, numbers, spaces, - or _ only (3-25 chars).") : "Use letters, numbers, spaces, - or _ only (3-25 chars).");
    return;
  }
  if ((name.match(/\d/g) || []).length > 4) {
    showGangFormError(window.t ? window.t("gangs.err_digits", "Phone numbers or 5+ digits are not allowed in GANG names.") : "Phone numbers or 5+ digits are not allowed in GANG names.");
    return;
  }
  if (!window._editingGangCode && agreeBox && !agreeBox.checked) {
    showGangFormError(window.t ? window.t("gangs.err_agree_terms", "Please agree to the GANG Rules & Terms before creating.") : "Please agree to the GANG Rules & Terms before creating.");
    return;
  }
  if (typeof socket === "undefined" || !socket || !socket.connected) {
    showGangFormError(window.t ? window.t("gangs.err_connecting", "Connecting to server... Please try again.") : "Connecting to server... Please try again.");
    return;
  }
  if (window._editingGangCode) {
    if (btn) { btn.disabled = true; btn.textContent = window.t ? window.t("gangs.saving", "Saving...") : "Saving..."; }
    socket.emit("update_custom_gang", {
      gangCode: window._editingGangCode,
      name,
      logoData: _pendingFormLogoData || null,
      anonUserId: getOrCreateAnonUserId(),
    });
  } else {
    if (btn) { btn.disabled = true; btn.textContent = window.t ? window.t("gangs.creating", "Creating...") : "Creating..."; }
    socket.emit("create_custom_gang", {
      name,
      logoData: _pendingFormLogoData || null,
      anonUserId: getOrCreateAnonUserId(),
    });
  }
}

function triggerFormLogoPicker() {
  _pendingLogoUploadGangCode = "__FORM__";
  const fileInput = document.getElementById("v2-gang-logo-input");
  if (fileInput) {
    fileInput.value = "";
    fileInput.click();
  }
}

function clearFormLogoPicker() {
  _pendingFormLogoData = null;
  const preview = document.getElementById("v2-gang-form-logo-preview");
  const afterLogo = document.getElementById("v2-gang-visual-after-logo");
  const clearBtn = document.getElementById("v2-gang-form-logo-clear");
  if (preview) preview.src = "logo-sm.webp";
  if (afterLogo) afterLogo.src = "logo-sm.webp";
  if (clearBtn) clearBtn.classList.add("hidden");
}

function leaveJoinedGang(code) {
  const clean = String(code || "").trim().toUpperCase();
  if (!clean) return;
  const remaining = getJoinedGangCodesSafe().filter((c) => c !== clean);
  try {
    localStorage.setItem("hg_joined_gangs", JSON.stringify(remaining));
  } catch (e) {}
  v2ShowToast(window.t ? window.t("gangs.left_lounge", "🚪 Left GANG. Switched to HashGANG Public Lounge.") : "🚪 Left GANG. Switched to HashGANG Public Lounge.", 2800);
  if (window.currentGangCode === clean) {
    switchToPublicLounge();
    closeV2GangsModal();
  } else {
    refreshMyAndJoinedGangs();
  }
}

function leaveCurrentGang() {
  if (window.currentGangCode) {
    leaveJoinedGang(window.currentGangCode);
  } else {
    switchToPublicLounge();
  }
}

function reportCurrentGang() {
  if (!window.currentGangCode) return;
  const promptTitle = window.t ? window.t("gangs.report_prompt", "Why are you reporting this GANG? (optional)") : "Why are you reporting this GANG? (optional)";
  const defaultReason = window.t ? window.t("gangs.report_default", "Unsafe / Abusive GANG") : "Unsafe / Abusive GANG";
  const reason = window.prompt(promptTitle, defaultReason);
  if (reason === null) return;
  if (typeof socket !== "undefined" && socket && socket.connected) {
    socket.emit("report_custom_gang", {
      gangCode: window.currentGangCode,
      reason: reason.trim() || defaultReason,
      anonUserId: getOrCreateAnonUserId(),
    });
  }
}

function joinCustomGangByCode(code) {
  const clean = String(code || "").trim().toUpperCase();
  if (!clean) return;
  window._sessionExplicitGlobal = false;
  window.currentGangCode = clean;
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("gang", clean);
    window.history.replaceState({}, "", url.toString());
  } catch (e) {}
  lastGroupJoinEmitTime = 0;
  joinGroupChatOnConnect();
}

function switchToPublicLounge() {
  window._sessionExplicitGlobal = false;
  window.currentGangCode = null;
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete("gang");
    window.history.replaceState({}, "", url.toString());
  } catch (e) {}
  lastGroupJoinEmitTime = 0;
  joinGroupChatOnConnect();
}

function isPrivateCustomGangMeta(meta) {
  if (!meta || !meta.isCustomGang || !meta.gangCode || meta.isOfficialRegionalGang) return false;
  const isOfficialCode = typeof PROFILE_LANGUAGE_OPTIONS !== "undefined" &&
    PROFILE_LANGUAGE_OPTIONS.some((l) => l && l !== "English" && l.toUpperCase() === String(meta.gangCode).toUpperCase());
  return !isOfficialCode;
}

function isGangInviteGateUnlocked(code) {
  if (!code) return true;
  try {
    return localStorage.getItem(`hg_gang_invite_unlocked_${String(code).toUpperCase()}`) === "1";
  } catch (e) {
    return false;
  }
}

function unlockGangInviteGate(code) {
  if (!code) return;
  try {
    localStorage.setItem(`hg_gang_invite_unlocked_${String(code).toUpperCase()}`, "1");
  } catch (e) {}
  updatePrivateGangInviteGate(2, null);
}

function updatePrivateGangInviteGate(memberCount, messages) {
  const gate = document.getElementById("v2-gang-invite-gate");
  const pill = document.getElementById("v2-group-input-pill");
  if (!gate || !pill) return;

  const meta = window.currentGangMeta;
  if (!isPrivateCustomGangMeta(meta)) {
    gate.classList.add("hidden");
    pill.classList.remove("hidden");
    return;
  }

  const code = String(meta.gangCode || "").toUpperCase();
  const hasRealMessages = Array.isArray(messages) && messages.some(
    (m) => m && !m.isSystem && !m.inviteId &&
      m.type !== "system_welcome" && m.type !== "system" &&
      m.type !== "old_messages_notice" && m.type !== "house_promo_card" &&
      m.type !== "ludo_invite" && m.type !== "poll" && m.type !== "viral_install"
  );
  if ((typeof memberCount === "number" && memberCount >= 2) || hasRealMessages) {
    try {
      localStorage.setItem(`hg_gang_invite_unlocked_${code}`, "1");
    } catch (e) {}
  }

  if (isGangInviteGateUnlocked(code)) {
    gate.classList.add("hidden");
    pill.classList.remove("hidden");
  } else {
    gate.classList.remove("hidden");
    pill.classList.add("hidden");
  }
}

function shareGangExternally(channel = "whatsapp") {
  const code = window.currentGangCode || (window.currentGangMeta && window.currentGangMeta.gangCode);
  if (!code) return;
  const gName = (window.currentGangMeta && window.currentGangMeta.gangName) || "My #GANG";
  const link = `${window.location.origin}/?gang=${encodeURIComponent(code)}`;
  const shareBody = window.t
    ? window.t("gangs.share_invite_msg", '🔥 Join Private "{{name}}" #GANG on HashGANG! Chat with friends without login 👇', { name: gName })
    : `🔥 Join Private "${gName}" #GANG on HashGANG! Chat with friends without login 👇`;
  const fullText = `${shareBody}\n${link}`;

  const onShared = () => {
    unlockGangInviteGate(code);
    if (typeof v2ShowToast === "function") {
      v2ShowToast(window.t ? window.t("gangs.gate_unlocked", "✅ Chat unlocked! Friends can join using your link.") : "✅ Chat unlocked! Friends can join using your link.", 2800);
    }
  };

  if (channel === "whatsapp") {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(fullText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    onShared();
    return;
  }

  if (navigator.share) {
    navigator.share({
      title: `${gName} — HashGANG`,
      text: shareBody,
      url: link,
    }).then(() => {
      onShared();
    }).catch((err) => {
      if (err && err.name === "AbortError") return;
      copyGangInviteLink(code);
    });
    return;
  }

  copyGangInviteLink(code);
}

function copyGangInviteLink(code) {
  const link = `${window.location.origin}/?gang=${encodeURIComponent(code)}`;
  if (window.currentGangCode && String(window.currentGangCode).toUpperCase() === String(code).toUpperCase()) {
    unlockGangInviteGate(code);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(() => {
      v2ShowToast(window.t ? window.t("gangs.copied_link", "🔗 Copied GANG invite link!") : `🔗 Copied GANG invite link!`, 2600);
    }).catch(() => v2ShowToast(link, 4000));
  } else {
    v2ShowToast(link, 4000);
  }
}

function copyCurrentGangInviteLink() {
  if (window.currentGangCode) copyGangInviteLink(window.currentGangCode);
}

function installCurrentGangPwa() {
  if (typeof handlePwaInstallPrompt === "function") {
    handlePwaInstallPrompt();
  } else {
    v2ShowToast(window.t ? window.t("gangs.install_menu_hint", "Use browser menu → Install App / Add to Home Screen!") : "Use browser menu → Install App / Add to Home Screen!", 3500);
  }
}

function triggerGangLogoUpload(code) {
  _pendingLogoUploadGangCode = code;
  const fileInput = document.getElementById("v2-gang-logo-input");
  if (fileInput) {
    fileInput.value = "";
    fileInput.click();
  }
}

function compressGangLogoDataUrl(dataUrl, callback) {
  const img = new Image();
  img.onload = () => {
    try {
      const size = 256;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const minSide = Math.min(img.width, img.height);
      const sx = Math.max(0, (img.width - minSide) / 2);
      const sy = Math.max(0, (img.height - minSide) / 2);
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      let out = canvas.toDataURL("image/webp", 0.85);
      if (out.length > 195000) out = canvas.toDataURL("image/jpeg", 0.78);
      callback(out);
    } catch (e) {
      callback(dataUrl);
    }
  };
  img.onerror = () => callback(dataUrl);
  img.src = dataUrl;
}

function handleGangLogoFileSelected(event) {
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!file || !_pendingLogoUploadGangCode) return;
  if (file.size > 8 * 1024 * 1024) {
    v2ShowToast(window.t ? window.t("gangs.err_img_8mb", "⚠️ Please choose an image under 8MB.") : "⚠️ Please choose an image under 8MB.", 3000);
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const processLogo = (finalDataUrl) => {
      if (finalDataUrl.length > 205000) {
        v2ShowToast(window.t ? window.t("gangs.err_img_large", "⚠️ Compressed image is still too large. Please pick another image.") : "⚠️ Compressed image is still too large. Please pick another image.", 3000);
        return;
      }
      if (_pendingLogoUploadGangCode === "__FORM__") {
        _pendingFormLogoData = finalDataUrl;
        const preview = document.getElementById("v2-gang-form-logo-preview");
        const afterLogo = document.getElementById("v2-gang-visual-after-logo");
        const clearBtn = document.getElementById("v2-gang-form-logo-clear");
        if (preview) preview.src = finalDataUrl;
        if (afterLogo) afterLogo.src = finalDataUrl;
        if (clearBtn) clearBtn.classList.remove("hidden");
        return;
      }
      if (typeof socket !== "undefined" && socket && socket.connected) {
        socket.emit("upload_gang_logo", {
          anonUserId: getOrCreateAnonUserId(),
          gangCode: _pendingLogoUploadGangCode,
          logoData: finalDataUrl,
        });
      }
    };

    if (file.size > 140 * 1024 || reader.result.length > 190000) {
      compressGangLogoDataUrl(reader.result, processLogo);
    } else {
      processLogo(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

window.recordJoinedGangCode = recordJoinedGangCode;
window.refreshMyAndJoinedGangs = refreshMyAndJoinedGangs;
window.openV2GangsModal = openV2GangsModal;
window.closeV2GangsModal = closeV2GangsModal;
window.toggleGangsSearchBar = toggleGangsSearchBar;
window.toggleGangsLangFilter = toggleGangsLangFilter;
window.toggleGangsLangExpand = toggleGangsLangExpand;
window.toggleCreateGangPane = toggleCreateGangPane;
window.updateGangNameCounter = updateGangNameCounter;
window.showGangFormError = showGangFormError;
window.clearGangFormError = clearGangFormError;
window.openEditGangForm = openEditGangForm;
window.submitCreateOrUpdateGang = submitCreateOrUpdateGang;
window.triggerFormLogoPicker = triggerFormLogoPicker;
window.clearFormLogoPicker = clearFormLogoPicker;
window.leaveJoinedGang = leaveJoinedGang;
window.leaveCurrentGang = leaveCurrentGang;
window.reportCurrentGang = reportCurrentGang;
window.debouncedSearchPublicGangs = debouncedSearchPublicGangs;
window.submitCreateCustomGang = submitCreateOrUpdateGang;
window.joinCustomGangByCode = joinCustomGangByCode;
window.switchToPublicLounge = switchToPublicLounge;
window.copyGangInviteLink = copyGangInviteLink;
window.copyCurrentGangInviteLink = copyCurrentGangInviteLink;
window.updatePrivateGangInviteGate = updatePrivateGangInviteGate;
window.shareGangExternally = shareGangExternally;
window.installCurrentGangPwa = installCurrentGangPwa;
window.selectDiscoverGangLang = selectDiscoverGangLang;
window.toggleCreateGangLang = toggleCreateGangLang;
window.toggleShowAllCreateGangLangs = toggleShowAllCreateGangLangs;
window.promptRenameCustomGang = promptRenameCustomGang;
window.closeGangBusyModal = closeGangBusyModal;
window.retryBusyGangJoin = retryBusyGangJoin;
window.triggerGangLogoUpload = triggerGangLogoUpload;
window.handleGangLogoFileSelected = handleGangLogoFileSelected;

