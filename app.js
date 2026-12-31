/**
 * HashGANG Chat v2 - Streamlined WebRTC & Socket.io Engine
 * Modular 3-Stage User Experience Architecture
 */

// Browser History Scroll Restoration Reset: Prevent viewport scroll from pushing bottom input dock off-screen on refresh
if (typeof history !== "undefined" && "scrollRestoration" in history) {
  try { history.scrollRestoration = "manual"; } catch (e) { }
}
// Lock browser scroll restoration to manual immediately to eliminate reload scroll drift
if (typeof history !== "undefined" && "scrollRestoration" in history) {
  try { history.scrollRestoration = "manual"; } catch (e) { }
}

if (typeof window !== "undefined") {
  try {
    window.scrollTo(0, 0);
    if (document.body) { document.body.scrollTop = 0; document.body.scrollLeft = 0; }
    if (document.documentElement) { document.documentElement.scrollTop = 0; document.documentElement.scrollLeft = 0; }
  } catch (e) { }

  // Active zero-scroll enforcer on window/document to keep app fixed in standalone mode
  window.addEventListener("scroll", () => {
    if (window.scrollY !== 0 || window.scrollX !== 0) {
      window.scrollTo(0, 0);
    }
  }, { passive: true });
}

function ensureInputFieldsVisibility() {
  if (typeof history !== "undefined" && "scrollRestoration" in history) {
    try { history.scrollRestoration = "manual"; } catch (e) { }
  }
  if (typeof window !== "undefined") {
    try {
      window.scrollTo(0, 0);
      if (document.body) { document.body.scrollTop = 0; document.body.scrollLeft = 0; }
      if (document.documentElement) { document.documentElement.scrollTop = 0; document.documentElement.scrollLeft = 0; }
    } catch (e) { }
  }

  // Reset scroll on all parent containers down to stage
  const mainStage = document.querySelector(".v2-main-stage");
  const viewportArea = document.querySelector(".v2-viewport-area");
  const appContainer = document.querySelector(".v2-app-container");
  if (mainStage) mainStage.scrollTop = 0;
  if (viewportArea) viewportArea.scrollTop = 0;
  if (appContainer) {
    appContainer.scrollTop = 0;
    const activeGroupEl = document.getElementById("v2-group-input-field");
    const isTypingNow = activeGroupEl && document.activeElement === activeGroupEl;
    if (window.visualViewport && !isTypingNow && window.visualViewport.height > 200) {
      const vvH = Math.round(window.visualViewport.height);
      appContainer.style.height = `${vvH}px`;
      appContainer.style.maxHeight = `${vvH}px`;
    } else {
      appContainer.style.height = "";
      appContainer.style.maxHeight = "";
    }
  }

  const searchStage = document.getElementById("v2-search-stage");
  const isSearchingActive = (typeof isStoppedByUser !== "undefined" && !isStoppedByUser) ||
    (searchStage && !searchStage.classList.contains("hidden"));
  const isInOneOnOneSession = (typeof inCall !== "undefined" && inCall) || !!currentMatchTargetId || isSearchingActive;

  const groupStage = document.getElementById("v2-group-chat-stage");
  if (groupStage && !isInOneOnOneSession) {
    groupStage.scrollTop = 0;
    groupStage.classList.remove("hidden");
  }

  // Cleanly dismiss any dead overlays that could obscure group chat
  if (!isInOneOnOneSession) {
    const chatDrawer = document.getElementById("v2-chat-drawer");
    if (chatDrawer) chatDrawer.classList.add("closed");
    if (searchStage) searchStage.classList.add("hidden");
  }

  const groupDock = document.getElementById("v2-group-dock") || document.querySelector(".v2-group-dock");
  if (groupDock) {
    groupDock.classList.remove("hidden");
    groupDock.style.display = "flex";
    groupDock.style.visibility = "visible";
    groupDock.style.opacity = "1";
    groupDock.style.zIndex = "50";
    groupDock.style.transform = "";
    const groupInputEl = document.getElementById("v2-group-input-field");
    const isTyping = groupInputEl && (document.activeElement === groupInputEl);
    if (!isTyping) {
      groupDock.classList.remove("keyboard-open");
      groupDock.style.paddingBottom = "";
      const groupStage = document.getElementById("v2-group-chat-stage");
      if (groupStage) groupStage.style.bottom = "0px";
    }
  }

  const groupPill = document.querySelector(".v2-group-input-pill");
  if (groupPill) {
    groupPill.style.display = "flex";
    groupPill.style.visibility = "visible";
    groupPill.style.opacity = "1";
  }

  const groupInput = document.getElementById("v2-group-input-field");
  if (groupInput) {
    groupInput.style.display = "block";
    groupInput.style.visibility = "visible";
    groupInput.style.opacity = "1";
    if (!groupInput.style.height || groupInput.style.height === "0px") {
      groupInput.style.height = "36px";
    }
  }

  const sendBtn = document.getElementById("v2-btn-group-send");
  if (sendBtn) {
    sendBtn.style.display = "flex";
    sendBtn.style.visibility = "visible";
    sendBtn.style.opacity = "1";
  }

  const attachBtn = document.getElementById("v2-btn-open-1v1-drawer");
  if (attachBtn) {
    attachBtn.style.display = "inline-flex";
    attachBtn.style.visibility = "visible";
  }

  const chatInputRow = document.getElementById("v2-chat-input-row");
  if (chatInputRow) {
    chatInputRow.style.display = "";
    chatInputRow.classList.remove("hidden");
  }
}
window.ensureInputFieldsVisibility = ensureInputFieldsVisibility;

function renderLoungeSkeletonLoader() {
  const feed = document.getElementById("v2-group-messages-feed");
  if (!feed) return;
  // If feed already has loaded messages or cards (more than just the skeleton), don't overwrite
  if (feed.children.length > 0 && !document.getElementById("v2-lounge-skeleton")) return;
  if (!document.getElementById("v2-lounge-skeleton")) {
    feed.innerHTML = `
      <div class="v2-feed-skeleton-wrap" id="v2-lounge-skeleton">
        <div class="v2-skeleton-pill">
          <i class="fa-solid fa-spinner"></i>
          <span>${window.t ? window.t("chat.connecting_lounge", "Connecting to Live Lounge...") : "Connecting to Live Lounge..."}</span>
        </div>
        <div class="v2-skeleton-row other">
          <div class="v2-skeleton-bubble w-large">
            <div class="v2-skeleton-line h-title"></div>
            <div class="v2-skeleton-line" style="width: 90%;"></div>
            <div class="v2-skeleton-line" style="width: 65%;"></div>
          </div>
        </div>
        <div class="v2-skeleton-row self">
          <div class="v2-skeleton-bubble w-med">
            <div class="v2-skeleton-line" style="width: 85%;"></div>
            <div class="v2-skeleton-line" style="width: 50%;"></div>
          </div>
        </div>
        <div class="v2-skeleton-row other">
          <div class="v2-skeleton-bubble w-small">
            <div class="v2-skeleton-line h-title"></div>
            <div class="v2-skeleton-line" style="width: 75%;"></div>
          </div>
        </div>
      </div>
    `;
  }
}
window.renderLoungeSkeletonLoader = renderLoungeSkeletonLoader;

// Application State Variables
let socket = null;
let localStream = null;
let currentPeerConnection = null;
let currentMatchTargetId = null;
let currentChatMode = "text"; // Default Mode: 'text' | 'audio' | 'video'
window.currentChatMode = currentChatMode;
let isStoppedByUser = true;
let isAudioMuted = false;
let isVideoOff = false;
let inCall = false;
window.inCall = inCall;
let currentCallStartTime = 0;
let lastReportablePeerId = null;
let lastReportableTraceCode = null;
let activeVoicePreset = localStorage.getItem("omg_voice_preset") || "normal";

// Group Chat State Variables (Multiplayer Fallback & 1v1 Hub)
let currentNickname = localStorage.getItem("hg_user_nickname") || "";
let is18Confirmed = localStorage.getItem("hg_18_confirmed") === "true";
let activeGroupRoomId = null;
let activeGroupRoomNumber = 1;
let activeGroupReplyTo = null; // { id, nickname, text }
let liveGroupMsgCounter = 0;
var inviteCooldownTimerId = null;
const INVITE_MODE_CONFIG = {
  text: { durationSec: 20, durationMs: 20000 },
  audio: { durationSec: 40, durationMs: 40000 },
  video: { durationSec: 60, durationMs: 60000 }
};
const DEFAULT_INVITE_COOLDOWN_SECONDS = 20;
const DEFAULT_INVITE_COOLDOWN_MS = DEFAULT_INVITE_COOLDOWN_SECONDS * 1000;
const INVITE_COOLDOWN_SECONDS = DEFAULT_INVITE_COOLDOWN_SECONDS;
const INVITE_COOLDOWN_MS = DEFAULT_INVITE_COOLDOWN_MS;
const NICKNAME_CHANGE_COOLDOWN_MS = 12 * 60 * 60 * 1000; // 12 hour cooldown between nickname changes

// DOM Elements Registry
let el = {};

function initDOMElements() {
  el = {
    statusPill: document.getElementById("v2-status-pill"),
    statusDot: document.getElementById("v2-status-dot"),
    statusText: document.getElementById("v2-status-text"),
    searchStage: document.getElementById("v2-search-stage"),
    searchTitle: document.getElementById("v2-search-title"),
    searchSub: document.getElementById("v2-search-sub"),
    permGuideBox: document.getElementById("v2-perm-guide-box"),
    engagedBox: document.getElementById("v2-engaged-box"),
    remoteVideo: document.getElementById("remote"),
    localVideo: document.getElementById("local"),
    localPip: document.getElementById("v2-local-pip"),
    audioVisualizer: document.getElementById("v2-audio-avatar-overlay"),
    privacyShield: document.getElementById("v2-privacy-shield"),
    videoTraceWatermark: document.getElementById("v2-video-trace-watermark"),
    audioTraceWatermark: document.getElementById("v2-audio-trace-watermark"),
    textTraceWatermark: document.getElementById("v2-text-trace-watermark"),
    toolbar: document.getElementById("v2-control-toolbar"),
    btnNext: document.getElementById("v2-btn-next"),
    btnNextLabel: document.getElementById("v2-next-label"),
    chatDrawer: document.getElementById("v2-chat-drawer"),
    chatMessages: document.getElementById("v2-chat-messages") || document.getElementById("chat-messages"),
    chatInput: document.getElementById("chat-input"),
    btnSendChat: document.getElementById("btn-send-chat"),
    popoverMenu: document.getElementById("v2-popover-menu"),
    shareModal: document.getElementById("v2-share-modal"),
    btnFlagReport: document.getElementById("v2-btn-flag-report"),
    toast: document.getElementById("v2-toast"),
    toastText: document.getElementById("v2-toast-text"),

    // Group Chat UI Elements
    groupChatStage: document.getElementById("v2-group-chat-stage"),
    groupRoomBadge: document.getElementById("v2-group-room-badge"),
    groupOnlineCount: document.getElementById("v2-group-online-count"),
    userNicknameDisplay: document.getElementById("v2-user-nickname-display"),
    groupMessagesFeed: document.getElementById("v2-group-messages-feed"),
    groupReplyBar: document.getElementById("v2-group-reply-bar"),
    replyTargetName: document.getElementById("v2-reply-target-name"),
    replyTargetSnippet: document.getElementById("v2-reply-target-snippet"),
    groupInputField: document.getElementById("v2-group-input-field"),
    ageModal: document.getElementById("v2-age-modal"),
    nicknameModal: document.getElementById("v2-nickname-modal"),
    inputNewNick: document.getElementById("v2-input-new-nick")
  };

  if (el.chatInput && !el.chatInput.value) {
    el.chatInput.value = "Hi 👋";
  }
  ensureInputFieldsVisibility();
  updateTopHeaderRightIcons(false);
}

function updateTopHeaderRightIcons(inPrivateCall = false) {
  const flagBtn = document.getElementById("v2-btn-flag-report");
  const settingsBtn = document.getElementById("v2-btn-settings-toggle");

  if (inPrivateCall) {
    if (flagBtn) flagBtn.classList.remove("hidden");
    if (settingsBtn) settingsBtn.classList.add("hidden");
  } else {
    if (flagBtn) flagBtn.classList.add("hidden");
    if (settingsBtn) settingsBtn.classList.remove("hidden");
  }
}
window.updateTopHeaderRightIcons = updateTopHeaderRightIcons;

let toastTimer = null;
function v2ShowToast(msg) {
  const toast = document.getElementById("v2-toast");
  const toastText = document.getElementById("v2-toast-text");
  if (!toast || !toastText) return;

  if (typeof window.translateUiText === "function" && typeof msg === "string") {
    msg = window.translateUiText(msg);
  }
  toastText.textContent = msg;
  toast.classList.remove("hidden");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}
window.v2ShowToast = v2ShowToast;

// Google Analytics 4 (GA4) Event Tracker Helper
function trackV2Event(eventName, params = {}) {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, Object.assign({ clientVersion: "v2" }, params));
    }
  } catch (err) {
    console.warn("Analytics event tracking error:", err);
  }
}
window.trackV2Event = trackV2Event;

// Auto-Scroll Helpers & Unread Indicator to Guarantee Seamless Reading Experience
let unreadGroupMsgCount = 0;

function isGroupFeedNearBottom(threshold = 180) {
  const feed = document.getElementById("v2-group-messages-feed");
  if (!feed) return true;
  const distanceFromBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight;
  return distanceFromBottom <= threshold;
}
window.isGroupFeedNearBottom = isGroupFeedNearBottom;

function showGroupScrollBottomBtn() {
  unreadGroupMsgCount++;
  const btn = document.getElementById("v2-group-scroll-bottom-btn");
  const label = document.getElementById("v2-group-scroll-bottom-label");
  if (!btn) return;
  if (label) {
    if (unreadGroupMsgCount > 1) {
      label.textContent = window.t ? window.t("chat.new_messages_n", "{{n}} New messages", { n: unreadGroupMsgCount }) : `${unreadGroupMsgCount} New messages`;
    } else {
      label.textContent = window.t ? window.t("chat.new_message", "New message") : "New message";
    }
  }
  btn.classList.remove("hidden");
}
window.showGroupScrollBottomBtn = showGroupScrollBottomBtn;

function hideGroupScrollBottomBtn() {
  unreadGroupMsgCount = 0;
  const btn = document.getElementById("v2-group-scroll-bottom-btn");
  if (btn) {
    btn.classList.add("hidden");
  }
}
window.hideGroupScrollBottomBtn = hideGroupScrollBottomBtn;

function initGroupFeedScrollListener() {
  const feed = document.getElementById("v2-group-messages-feed");
  if (!feed || feed._scrollListenerAttached) return;
  feed._scrollListenerAttached = true;

  feed.addEventListener("scroll", () => {
    const distanceFromBottom = feed.scrollHeight - feed.scrollTop - feed.clientHeight;
    if (distanceFromBottom <= 80) {
      hideGroupScrollBottomBtn();
    } else if (distanceFromBottom > 350 && unreadGroupMsgCount === 0) {
      const btn = document.getElementById("v2-group-scroll-bottom-btn");
      const label = document.getElementById("v2-group-scroll-bottom-label");
      if (btn && label) {
        label.textContent = window.t ? window.t("chat.latest_messages", "Latest messages") : "Latest messages";
        btn.classList.remove("hidden");
      }
    }
  }, { passive: true });
}
window.initGroupFeedScrollListener = initGroupFeedScrollListener;

function scrollGroupFeedToBottom(smooth = false, force = false) {
  const feed = document.getElementById("v2-group-messages-feed");
  if (!feed) return;
  if (!force && !isGroupFeedNearBottom(180)) {
    return;
  }
  if (smooth) {
    feed.scrollTo({ top: feed.scrollHeight, behavior: "smooth" });
  } else {
    feed.scrollTop = feed.scrollHeight;
  }
  hideGroupScrollBottomBtn();
}
window.scrollGroupFeedToBottom = scrollGroupFeedToBottom;

function scrollPrivateChatToBottom(smooth = false) {
  if (!el.chatMessages) {
    el.chatMessages = document.getElementById("v2-chat-messages") || document.getElementById("chat-messages");
  }
  if (!el.chatMessages) return;
  if (smooth) {
    el.chatMessages.scrollTo({ top: el.chatMessages.scrollHeight, behavior: "smooth" });
  } else {
    el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
  }
}
window.scrollPrivateChatToBottom = scrollPrivateChatToBottom;

function initGameDockLayoutObservers() {
  const groupSlot = document.getElementById("v2-group-pinned-game-slot");
  if (groupSlot && window.ResizeObserver) {
    let lastGroupHeight = 0;
    const groupObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = Math.round(entry.contentRect.height);
        if (height !== lastGroupHeight) {
          lastGroupHeight = height;
          if (isGroupFeedNearBottom(120)) {
            scrollGroupFeedToBottom(false, true);
            requestAnimationFrame(() => scrollGroupFeedToBottom(false, true));
          }
        }
      }
    });
    groupObserver.observe(groupSlot);
  }

  const privateDock = document.getElementById("v2-1v1-game-dock");
  if (privateDock && window.ResizeObserver) {
    let lastPrivateHeight = 0;
    const privateObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = Math.round(entry.contentRect.height);
        if (height !== lastPrivateHeight) {
          lastPrivateHeight = height;
          scrollPrivateChatToBottom(false);
          requestAnimationFrame(() => scrollPrivateChatToBottom(false));
        }
      }
    });
    privateObserver.observe(privateDock);
  }
}

// ============================================================================
// ALWAYS-ON SCREEN WAKE LOCK (Keeps screen awake during chat & standby prevention)
// ============================================================================
let screenWakeLock = null;

async function acquireScreenWakeLock() {
  if (!("wakeLock" in navigator)) return;
  try {
    if (!screenWakeLock || screenWakeLock.released) {
      screenWakeLock = await navigator.wakeLock.request("screen");
      console.log("☀️ [WakeLock] Screen Wake Lock active - screen will remain awake.");
      screenWakeLock.addEventListener("release", () => {
        screenWakeLock = null;
      });
    }
  } catch (err) {
    console.warn("⚠️ [WakeLock] Wake Lock request:", err && err.message ? err.message : err);
  }
}
window.acquireScreenWakeLock = acquireScreenWakeLock;

async function releaseScreenWakeLock() {
  if (screenWakeLock !== null) {
    try {
      await screenWakeLock.release();
    } catch (e) { }
    screenWakeLock = null;
  }
}
window.releaseScreenWakeLock = releaseScreenWakeLock;

function initScreenWakeLock() {
  // Re-acquire Wake Lock whenever user returns to this tab / app
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      acquireScreenWakeLock();
    }
  });

  // Acquire on first interaction to satisfy browser user-activation security policies
  const onFirstInteraction = () => {
    acquireScreenWakeLock();
    window.removeEventListener("click", onFirstInteraction, { capture: true });
    window.removeEventListener("touchstart", onFirstInteraction, { capture: true });
  };
  window.addEventListener("click", onFirstInteraction, { capture: true, once: true });
  window.addEventListener("touchstart", onFirstInteraction, { capture: true, once: true });
}
window.initScreenWakeLock = initScreenWakeLock;

// Secret Star ⭐ Favorites Global State
var myFavorites = new Map(); // targetUid -> targetNick
var pendingStarTarget = null; // { targetUid, targetNick }

// Initialize Application Engine on Page Load
function initV2App() {
  if (typeof checkDeviceBanStatus === "function") {
    checkDeviceBanStatus().then((res) => {
      if (res && res.isBanned) {
        showPermanentLockoutUI(res.reason);
      }
    });
  }
  if (typeof isDevicePermanentlyBannedSync === "function" && isDevicePermanentlyBannedSync()) {
    showPermanentLockoutUI(localStorage.getItem("hg_ban_reason"));
    return;
  }
  initDOMElements();
  initVoiceUI();
  loadFavoritesFromStorage();
  console.log("🚀 [HashGANG] Application Engine Initializing...");
  registerV2ServiceWorker();
  checkV2UrlInviteParameters();
  checkFavoriteAlertArrival();
  initSocketConnection();
  setupEventListeners();
  initGroupFeedScrollListener();
  initGameDockLayoutObservers();
  initScreenWakeLock();
  startBrandTitleAnimation();
  checkAgeConfirmationOnLoad();
  updateUIState("idle");
  if (typeof syncInviteButtonsCooldown === "function") {
    syncInviteButtonsCooldown();
  }

  // Auto-sync WebPush subscription if notification permission is already granted
  if (typeof Notification !== "undefined" && Notification.permission === "granted") {
    try {
      localStorage.setItem("hg_push_enabled", "true");
      if (typeof registerWebPushSubscription === "function") {
        registerWebPushSubscription();
      }
    } catch (e) { }
  }

  recordVisitBackend();
  fetchActiveUsersBackend();
  fetchSelfBrandAdsFromBackend();
  setTimeout(prefetchV2AdsterraAd, 1200);
  setInterval(() => {
    if (document.visibilityState !== "hidden") fetchActiveUsersBackend();
  }, 15000);
  setInterval(() => {
    if (document.visibilityState !== "hidden") recordSessionTimeBackend(30);
  }, 30000);

  if (typeof updatePwaInstallStateUI === "function") {
    updatePwaInstallStateUI();
  }
  if (window.location.hash === "#banner" || window.location.hash === "#notifications") {
    if (typeof showPeakNotificationPrompt === "function") showPeakNotificationPrompt();
  }
  setTimeout(() => {
    if (typeof checkPeakNotificationReEngagement === "function") checkPeakNotificationReEngagement();
  }, 100000);
}

const APP_CLIENT_VERSION = "v540";

// Parse ?gang=CODE deep-link on initial boot
try {
  const _gangParam = new URLSearchParams(window.location.search).get("gang");
  if (_gangParam && /^[a-z0-9]{4,16}$/i.test(_gangParam.trim())) {
    window.currentGangCode = _gangParam.trim().toUpperCase();
  }
} catch (e) { }

var PROFILE_MOOD_OPTIONS = [
  { key: "chilling", label: "😎 Chilling" },
  { key: "ludo", label: "🎲 Ready for Ludo" },
  { key: "music", label: "🎧 Listening to Music" },
  { key: "night_owl", label: "🌙 Night Owl" },
  { key: "coffee", label: "☕ Coffee Break" },
  { key: "memes", label: "😂 Memes & Fun" },
  { key: "deep_talks", label: "🧠 Deep Talks" },
  { key: "quiet", label: "😶 Quiet Listener" }
];
var PROFILE_LANGUAGE_OPTIONS = [
  "Arabic", "Bengali", "Chinese", "Dutch", "English", "Filipino", "French",
  "German", "Greek", "Gujarati", "Hindi", "Indonesian", "Italian", "Japanese",
  "Kannada", "Korean", "Malay", "Malayalam", "Marathi", "Odia", "Persian",
  "Polish", "Portuguese", "Punjabi", "Russian", "Spanish", "Swahili", "Tamil",
  "Telugu", "Thai", "Turkish", "Ukrainian", "Urdu", "Vietnamese"
];
var PROFILE_INTEREST_OPTIONS = [
  "🎬 Movies", "🎮 Gaming", "🏏 Cricket", "🎵 Music", "💻 Tech",
  "📚 Books", "✈️ Travel", "🍔 Food", "📺 Anime", "💪 Fitness"
];
var PROFILE_AVATAR_CATEGORIES = [
  {
    key: "animals",
    label: "🐾 Animals",
    emojis: ["🦁", "🦊", "🐼", "🐯", "🐨", "🐸", "🐙", "🦋", "🦄", "🐉", "🐺", "🦉", "🐧", "🐬", "🦈", "🦅", "🐝", "🐾"]
  },
  {
    key: "vibes",
    label: "😎 Vibes",
    emojis: ["😎", "🥳", "🤩", "😇", "🤓", "🧐", "😴", "🤯", "🤠", "🥷", "🤖", "👾", "👻", "🎭", "🥶", "🫠"]
  },
  {
    key: "space",
    label: "🚀 Space",
    emojis: ["🔥", "⚡", "🚀", "🌙", "⭐", "🌟", "☄️", "🌈", "❄️", "🌊", "🌪️", "✨", "💫", "🪐"]
  },
  {
    key: "fun",
    label: "🎮 Fun",
    emojis: ["🎮", "🎲", "🎯", "🎧", "🎵", "🎸", "🎬", "📸", "🎨", "📚", "💻", "🏆", "🏏", "⚽", "🏀", "♟️"]
  },
  {
    key: "nature",
    label: "🌸 Chill",
    emojis: ["🌸", "🌺", "🌻", "🍀", "🌵", "🌴", "☕", "🍕", "🍔", "🍦", "🍩", "🍿"]
  }
];
var activeAvatarCategoryKey = "animals";
var activeProfilePickerMode = null;
var CROWN_LADDER_STEPS = [
  { key: "none", label: "New", icon: "🌱", minPts: 0, color: "#94a3b8" },
  { key: "bronze", label: "Bronze", icon: "🥉", minPts: 30, color: "#cd7f32" },
  { key: "silver", label: "Silver", icon: "🥈", minPts: 150, color: "#e2e8f0" },
  { key: "gold", label: "Gold", icon: "🥇", minPts: 450, color: "#fbbf24" },
  { key: "diamond", label: "Diamond", icon: "💎", minPts: 1200, color: "#38bdf8" },
  { key: "purple", label: "Royal", icon: "👑", minPts: 2500, color: "#c084fc" }
];
var CROWN_TIER_META = {
  bronze: { label: "Bronze Regular (30+ pts)", color: "#cd7f32" },
  silver: { label: "Silver Regular (150+ pts)", color: "#cbd5e1" },
  gold: { label: "Gold Regular (450+ pts)", color: "#fbbf24" },
  diamond: { label: "Diamond VIP (1,200+ pts)", color: "#38bdf8" },
  purple: { label: "Royal Legend (2,500+ pts)", color: "#c084fc" }
};
function translateProfileMoodLabel(moodKeyOrLabel) {
  if (!moodKeyOrLabel) return "";
  const raw = String(moodKeyOrLabel).trim();
  const byKey = PROFILE_MOOD_OPTIONS.find(m => m.key === raw || m.label === raw);
  if (byKey) {
    return window.t ? window.t("profile.mood_" + byKey.key, byKey.label) : byKey.label;
  }
  return window.translateUiText ? window.translateUiText(raw) : raw;
}
function translateProfileInterestLabel(rawInterest) {
  if (!rawInterest) return "";
  const idx = PROFILE_INTEREST_OPTIONS.indexOf(String(rawInterest).trim());
  if (idx !== -1) {
    return window.t ? window.t("profile.interest_" + idx, rawInterest) : rawInterest;
  }
  return rawInterest;
}
var ALL_PROFILE_AVATAR_EMOJIS = PROFILE_AVATAR_CATEGORIES.flatMap(c => c.emojis);
var DEFAULT_USER_PROFILE = {
  avatarEmoji: null,
  mood: "chilling",
  languages: ["English"],
  interests: ["🎬 Movies", "🎵 Music"]
};
let clientSessionDeployId = null;
let isAppShellReloading = false;
let pendingAppShellReload = false;
window.isAppShellReloading = false;
window.pendingAppShellReload = false;
window.clientSessionDeployId = null;

// ============================================================================
// Auto Greeting WebP Stickers & Helpers (100% Gender-Neutral, Hello Only, HD Quality)
// ============================================================================
const GREETING_REGEX = /^(hi+|hello+|hai+|hey+|你好|您好|నమస్కారం|నమస్తే|नमस्ते|नमस्कार|مرحبا|مرحباً|أهلا|hola|olá|bonjour|hallo|ciao|merhaba|привет|こんにちは|안녕|halo|নমস্কার|ನಮಸ್ಕಾರ|നമസ്കാരം|வணக்கம்)\s*(!*|\.*)$/i;

const GREETING_STICKERS_POOL = [
  "https://media1.giphy.com/media/w1OBpBd7kJqHrJnJ13/200.webp", // Official 3D Emoji Waving Hand 👋
  "https://media.giphy.com/media/KGMzZvWa5su2O5LCVR/200.webp",  // Animated Emoji Hand Wave 👋 (100% Gender-Neutral)
  "https://media3.giphy.com/media/FQxpCWS4ZyvNFCTKHJ/200.webp", // Stitch Waving Hello (Disney Mascot)
  "https://media4.giphy.com/media/mDLek2Pl1Q9PwH0dXd/200.webp", // Smileyworld Happy Face Waving Hello 😊👋
  "https://media2.giphy.com/media/yAivTEw2nVOw9R5G0Z/200.webp", // Cute White Kitten Hello 🐱
  "https://media4.giphy.com/media/hDSGolpaNZTK9OQJqk/200.webp", // Fun Yellow Cartoon Hand Wave 👋
  "https://media2.giphy.com/media/ujrj9aoOdNvXO/200.webp",       // Digg Cute Rabbit Waving 🐰
  "https://media2.giphy.com/media/gdAjJVguYwM0NL0BZN/200.webp", // Smiling Cat Wave 😺
  "https://media2.giphy.com/media/Q7LHmoFwVP6Yc1swZs/200.webp", // Pop Style Hello Yellow Hand 👋
  "https://media2.giphy.com/media/pr1dbVONbGeVvSiECh/200.webp", // Friendly Hello Hand Wave 👋
  "https://media.giphy.com/media/jUQnMvjMiKdgVblLrX/200.webp", // Yeamoji Animated Emoji Hand Wave 👋 (100% Gender-Neutral)
  "https://media4.giphy.com/media/F9tGaJZqP4Dsw34rHb/200.webp", // Friendly Waving Hand 👋
  "https://media1.giphy.com/media/INWvHtY18ElyvtEdS2/200.webp", // Happy Fun Kennymays (Neutral Doodle)
  "https://media1.giphy.com/media/Bl8HBenE3yTfl8bGuz/200.webp"  // Happy Dance Neil Sanders (Neutral Doodle)
];

let lastGreetingStickerIdx = -1;
function getNextGreetingSticker() {
  let nextIdx;
  do {
    nextIdx = Math.floor(Math.random() * GREETING_STICKERS_POOL.length);
  } while (GREETING_STICKERS_POOL.length > 1 && nextIdx === lastGreetingStickerIdx);
  lastGreetingStickerIdx = nextIdx;
  return GREETING_STICKERS_POOL[nextIdx];
}

function decodeHtmlEntities(str) {
  if (!str || typeof str !== "string") return "";
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
}

function formatGroupMentions(escapedText, myNick) {
  if (!escapedText) return "";
  return escapedText.replace(/@([a-zA-Z0-9_\u0900-\u0D7F]+)/g, (match, nick) => {
    const isMe = myNick && (nick.toLowerCase() === myNick.toLowerCase());
    return `<span class="v2-mention-tag${isMe ? ' is-me' : ''}">@${escapeHtml(nick)}</span>`;
  });
}

function parseNumericVersion(v) {
  if (!v || typeof v !== "string") return 0;
  const match = v.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

// ============================================================================
// Zero-Cost Static Root Version Sync Engine (/version.json)
// 100% Decoupled from Node.js Backend — Zero API Hits, Zero Cloud VM Costs!
// ============================================================================
let isCheckingVersion = false;
async function checkFrontendVersion() {
  if (isCheckingVersion) return;
  isCheckingVersion = true;
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`, {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache"
      }
    });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !data.version) return;

    const remoteVerNum = parseNumericVersion(data.version);
    const localVerNum = parseNumericVersion(APP_CLIENT_VERSION);

    if (remoteVerNum > localVerNum) {
      // Prevent repeated reloads for the exact same target version in the same browser session
      try {
        const attemptedVer = sessionStorage.getItem("hg_attempted_update_ver");
        if (attemptedVer === data.version) {
          console.warn(`⏳ [Static Version Sync] Already attempted update to ${data.version}. Suppressing duplicate reload.`);
          return;
        }
        sessionStorage.setItem("hg_attempted_update_ver", data.version);
      } catch (e) { }

      console.log(`🚀 [Static Version Sync] New frontend update deployed! (${APP_CLIENT_VERSION} -> ${data.version})`);

      // Check if user is in an active 1v1 private call
      const activePeer = (typeof currentMatchTargetId !== "undefined" && currentMatchTargetId) || window.currentMatchTargetId;
      const isDisc = (typeof isDisconnectedHandled !== "undefined" ? isDisconnectedHandled : false) || window.isDisconnectedHandled;
      const inActiveCall = !!(activePeer && !isDisc);
      if (inActiveCall) {
        console.log(`⏳ [Static Version Sync] User in active 1v1 call. Reload deferred until return to lounge.`);
        pendingAppShellReload = true;
        window.pendingAppShellReload = true;
        return;
      }

      if (typeof v2ShowToast === "function") {
        v2ShowToast("🚀 New HashGANG update deployed! Refreshing with latest features...", 2200);
      }
      setTimeout(() => {
        reloadAppShellSafely(`version.json update (${APP_CLIENT_VERSION} -> ${data.version})`);
      }, 500);
    }
  } catch (e) {
    // Fail silently on offline or temporary network hiccups
  } finally {
    isCheckingVersion = false;
  }
}
window.checkFrontendVersion = checkFrontendVersion;

function handleAppVersionSync(data) {
  // Legacy stub: Versioning is now 100% static via /version.json.
  // Node.js backend is completely decoupled to prevent unnecessary server deploys & costs.
  checkFrontendVersion();
}

function reloadAppShellSafely(reason) {
  if (isAppShellReloading) return;
  const activePeer = (typeof currentMatchTargetId !== "undefined" && currentMatchTargetId) || window.currentMatchTargetId;
  const isDisc = (typeof isDisconnectedHandled !== "undefined" ? isDisconnectedHandled : false) || window.isDisconnectedHandled;
  const inActiveCall = !!(activePeer && !isDisc);

  // Check if user is typing in group input field
  const groupInput = document.getElementById("v2-group-input-field");
  const isTyping = (document.activeElement === groupInput) || (groupInput && groupInput.value.trim().length > 0);

  // Check if user is actively in a Ludo game
  const ludoStage = document.getElementById("v2-ludo-stage");
  const inLudo = (typeof isLudoGameActive === "function" && isLudoGameActive()) || (ludoStage && !ludoStage.classList.contains("hidden"));

  if (inActiveCall || isTyping || inLudo) {
    console.log(`⚡ [HashGANG v2] App shell update detected (${reason}), but user is actively engaged (call: ${inActiveCall}, typing: ${isTyping}, ludo: ${inLudo}). Deferring reload until idle...`);
    pendingAppShellReload = true;
    window.pendingAppShellReload = true;

    // If user was typing, attach an idle handler to reload once message is sent or blurred
    if (isTyping && groupInput && !groupInput._pendingReloadBound) {
      groupInput._pendingReloadBound = true;
      const onInputIdle = () => {
        if (!groupInput.value.trim() && !inActiveCall && !inLudo) {
          groupInput.removeEventListener("blur", onInputIdle);
          setTimeout(() => reloadAppShellSafely("deferred after input idle"), 1200);
        }
      };
      groupInput.addEventListener("blur", onInputIdle);
    }
    return;
  }

  // PWA & Mobile WebAPK Anti-Reload Loop Protection:
  // If a reload occurred less than 15 seconds ago, suppress further auto-reloads.
  try {
    const now = Date.now();
    const lastReload = parseInt(sessionStorage.getItem("hg_last_reload_time") || "0", 10);
    const reloadCount = parseInt(sessionStorage.getItem("hg_reload_loop_count") || "0", 10);
    if (now - lastReload < 15000) {
      if (reloadCount >= 1) {
        console.warn(`🛑 [HashGANG v2] Auto-reload loop suppressed! (${reason}) Last reloaded ${now - lastReload}ms ago.`);
        return;
      }
      sessionStorage.setItem("hg_reload_loop_count", (reloadCount + 1).toString());
    } else {
      sessionStorage.setItem("hg_reload_loop_count", "1");
    }
    sessionStorage.setItem("hg_last_reload_time", now.toString());
  } catch (e) { }

  isAppShellReloading = true;
  window.isAppShellReloading = true;
  console.log(`⚡ [HashGANG v2] App shell update detected (${reason})! Refreshing app shell...`);

  // Pre-reload cleanup: blur active element so keyboard collapses before reload
  if (document.activeElement && typeof document.activeElement.blur === "function") {
    try { document.activeElement.blur(); } catch (e) { }
  }
  window.scrollTo(0, 0);

  setTimeout(() => {
    window.location.reload();
  }, 120);
}

function registerV2ServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      const swPath = `./sw.js?v=${APP_CLIENT_VERSION}`;
      let swRefreshing = false;

      navigator.serviceWorker
        .register(swPath, { updateViaCache: "none" })
        .then((reg) => {
          if (!reg) return;
          console.log("⚡ [PWA v2] ServiceWorker registered with updateViaCache:none", reg.scope || "");
          // Check for fresh deployment on server
          try { reg.update(); } catch (e) { }
        })
        .catch((err) => {
          console.warn("⚠️ [PWA v2] ServiceWorker registration notice:", err);
        });

      const hadPreviousController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        // If there was no controller when the page initially loaded, this is the first SW installation.
        // DO NOT reload the page, as it resets user state and wipes query parameters on first visit!
        if (!hadPreviousController || swRefreshing) {
          console.log("⚡ [PWA v2] Initial Service Worker activated (skipping reload).");
          return;
        }
        swRefreshing = true;
        reloadAppShellSafely("controller changed");
      });

      // Mobile & Desktop Tab Wake-Up Check:
      // When the user unlocks their phone or switches back to this tab, check for static updates & resume connection!
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          if (socket && !socket.connected) {
            console.log("🔄 [v2 Wake-Up] Tab visible & socket disconnected. Reconnecting...");
            try { socket.connect(); } catch (e) { }
          }
          ensureInputFieldsVisibility();
          try {
            if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
              navigator.serviceWorker.getRegistration().then((reg) => {
                if (reg) reg.update();
              });
            }
          } catch (e) { }
          checkFrontendVersion();
        }
      });

      // Background Static Version Checks (initial check + periodic heartbeat every 5 mins)
      setTimeout(checkFrontendVersion, 6000);
      setInterval(() => {
        if (document.visibilityState !== "hidden") checkFrontendVersion();
      }, 300000);
    });
  }
}

function startBrandTitleAnimation() {
  const defaultTitles = ["HashGANG", "#GANG"];
  let index = 0;

  if (window._brandAnimTimer) clearInterval(window._brandAnimTimer);
  if (window._brandAnimFadeTimer) {
    clearTimeout(window._brandAnimFadeTimer);
    window._brandAnimFadeTimer = null;
  }

  window.refreshBrandTitleNow = function () {
    if (window._brandAnimFadeTimer) {
      clearTimeout(window._brandAnimFadeTimer);
      window._brandAnimFadeTimer = null;
    }
    index = 0;
    const brandEl = document.getElementById("v2-brand-title-text");
    if (brandEl) {
      const targetName = (window.currentGangMeta && window.currentGangMeta.isCustomGang && window.currentGangMeta.gangName)
        ? window.currentGangMeta.gangName
        : "HashGANG";
      brandEl.textContent = targetName;
      brandEl.style.opacity = "1";
      brandEl.style.transform = "translateY(0)";
    }
  };

  window._brandAnimTimer = setInterval(() => {
    if (document.visibilityState === "hidden") return;
    const activeTitles = (window.currentGangMeta && window.currentGangMeta.isCustomGang && window.currentGangMeta.gangName)
      ? [window.currentGangMeta.gangName, "#GANG"]
      : defaultTitles;
    index = (index + 1) % activeTitles.length;
    const currentName = activeTitles[index];
    const brandEl = document.getElementById("v2-brand-title-text");

    if (brandEl) {
      brandEl.style.transition = "opacity 0.25s ease-in-out, transform 0.25s ease-in-out";
      brandEl.style.opacity = "0";
      brandEl.style.transform = "translateY(-3px)";
      if (window._brandAnimFadeTimer) clearTimeout(window._brandAnimFadeTimer);
      window._brandAnimFadeTimer = setTimeout(() => {
        window._brandAnimFadeTimer = null;
        const liveEl = document.getElementById("v2-brand-title-text");
        if (!liveEl) return;
        const liveTitles = (window.currentGangMeta && window.currentGangMeta.isCustomGang && window.currentGangMeta.gangName)
          ? [window.currentGangMeta.gangName, "#GANG"]
          : defaultTitles;
        liveEl.textContent = liveTitles[index % liveTitles.length];
        liveEl.style.opacity = "1";
        liveEl.style.transform = "translateY(0)";
      }, 250);
    }
  }, 3000);
}

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", () => {
    unlockAudioContextOnGesture();
    initV2App();
  });
} else {
  unlockAudioContextOnGesture();
  initV2App();
}

// Top-Level Application Helper Functions
let globalAudioCtx = null;
function getSharedAudioContext() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!globalAudioCtx) {
      globalAudioCtx = new AudioCtx();
    }
    if (globalAudioCtx.state === "suspended") {
      globalAudioCtx.resume().catch(() => { });
    }
    return globalAudioCtx;
  } catch (e) {
    return null;
  }
}

function unlockAudioContextOnGesture() {
  const unlock = () => {
    const ctx = getSharedAudioContext();
    if (ctx && ctx.state === "running") {
      document.removeEventListener("click", unlock);
      document.removeEventListener("touchstart", unlock);
      document.removeEventListener("keydown", unlock);
    }
  };
  document.addEventListener("click", unlock, { passive: true });
  document.addEventListener("touchstart", unlock, { passive: true });
  document.addEventListener("keydown", unlock, { passive: true });
}

function triggerHapticPulse(pattern) {
  try {
    if (typeof localStorage !== "undefined" && localStorage.getItem("hg_sound_muted") === "true") return;
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch (e) { }
}
window.triggerHapticPulse = triggerHapticPulse;

function playAudioChime(type) {
  try {
    if (typeof localStorage !== "undefined" && localStorage.getItem("hg_sound_muted") === "true") return;
    const ctx = getSharedAudioContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => { });
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "connect") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === "disconnect") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } else if (type === "join") {
      // Gentle 2-tone soft chime for newcomer arrival
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    } else if (type === "msg" || type === "pop") {
      // Crisp, subtle organic bubble pop / tap (WhatsApp/Telegram style)
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.045);
      gain.gain.setValueAtTime(0.09, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } else if (type === "star" || type === "favorite") {
      // Sparkling magical star chime (ascending 3-tone twinkle: G5 -> C6 -> E6)
      osc.type = "triangle";
      osc.frequency.setValueAtTime(783.99, ctx.currentTime);
      osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.08);
      osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    }
  } catch (err) {
    console.warn("Audio chime playback error:", err);
  }
}

const recentUserJoinMap = new Map(); // nickKey -> timestamp
let lastJoinChimeTime = 0;
function triggerUserJoinNotification(nickname) {
  if (!nickname) return;
  const cleanNick = escapeHtml(nickname || "Stranger");
  const nickKey = String(nickname).trim().toLowerCase();
  const now = Date.now();
  const lastSeen = recentUserJoinMap.get(nickKey) || 0;
  if (now - lastSeen < 6000) {
    console.log(`🛡️ [Join Notification] Suppressed duplicate join pill for ${nickname} within 6s`);
    return;
  }
  recentUserJoinMap.set(nickKey, now);

  const feed = document.getElementById("v2-group-messages-feed");
  if (feed) {
    const lastEl = feed.lastElementChild;
    if (lastEl && lastEl.classList.contains("v2-group-join-pill")) {
      const existingText = lastEl.textContent || "";
      if (existingText.includes(nickname)) {
        console.log(`🛡️ [Join Notification] Feed already ends with join pill for ${nickname}`);
        return;
      }
    }

    const isNearBottom = isGroupFeedNearBottom(120);
    const joinPill = document.createElement("div");
    joinPill.className = "v2-group-join-pill";
    const isSelf = Boolean(currentNickname && nickname === currentNickname);
    if (isSelf) {
      joinPill.innerHTML = `<span>👋 ${window.t ? window.t("chat.you_joined_group", "You joined the group") : "You joined the group"}</span>`;
    } else {
      joinPill.innerHTML = `
        <span>👋 ${window.t ? window.t("chat.user_joined_group", "<strong>{{name}}</strong> joined the group", { name: cleanNick }) : `<strong>${cleanNick}</strong> joined the group`}</span>
        <button type="button" class="v2-join-greet-btn" onclick="handleGreetNewUser(this, '${encodeURIComponent(nickname || "Stranger")}')">
          <span class="v2-wave-hand">👋</span> ${window.t ? window.t("chat.say_hi", "Say Hi") : "Say Hi"}
        </button>
      `;
    }
    feed.appendChild(joinPill);
    if (isNearBottom) {
      feed.scrollTop = feed.scrollHeight;
    }
  }

  // Throttle sound with 4-second cooldown to prevent audio fatigue
  if (now - lastJoinChimeTime > 4000) {
    lastJoinChimeTime = now;
    playAudioChime("join");
  }
}

function handleJoinFavoriteRoom(encodedGangCode) {
  const code = encodedGangCode ? decodeURIComponent(encodedGangCode) : "";
  if (code) {
    if (typeof joinCustomGangByCode === "function") joinCustomGangByCode(code);
  } else {
    if (typeof switchToPublicLounge === "function") switchToPublicLounge();
  }
}
window.handleJoinFavoriteRoom = handleJoinFavoriteRoom;

function triggerFavoriteOnlineNotification(targetNick, meta = null) {
  const cleanNick = escapeHtml(targetNick || "Friend");
  const targetGangCode = (meta && meta.gangCode) ? String(meta.gangCode) : null;
  const myGangCode = window.currentGangCode ? String(window.currentGangCode) : null;
  const isSameRoom = targetGangCode === myGangCode;
  const targetRoomLabel = targetGangCode ? escapeHtml((meta && meta.gangName) || ("#" + targetGangCode)) : "HashGANG";

  const feed = document.getElementById("v2-group-messages-feed");
  if (feed) {
    const isNearBottom = isGroupFeedNearBottom(120);
    const favPill = document.createElement("div");
    favPill.className = "v2-group-fav-online-pill";
    if (isSameRoom) {
      favPill.innerHTML = `
        <span>🟢 ${window.t ? window.t("follow.online_pill", "<strong>{{name}}</strong> (Following) is online!", { name: cleanNick }) : `<strong>${cleanNick}</strong> (Following) is online!`}</span>
        <button type="button" class="v2-fav-greet-btn" onclick="handleGreetNewUser(this, '${encodeURIComponent(targetNick || "Friend")}')">
          <span class="v2-wave-hand">👋</span> ${window.t ? window.t("chat.say_hi", "Say Hi") : "Say Hi"}
        </button>
      `;
    } else {
      favPill.innerHTML = `
        <span>🟢 ${window.t ? window.t("follow.online_in_gang", "<strong>{{name}}</strong> (Following) is online in <strong>{{gang}}</strong>!", { name: cleanNick, gang: targetRoomLabel }) : `<strong>${cleanNick}</strong> (Following) is online in <strong>${targetRoomLabel}</strong>!`}</span>
        <button type="button" class="v2-fav-greet-btn" onclick="handleJoinFavoriteRoom('${encodeURIComponent(targetGangCode || "")}')">
          🚪 ${window.t ? window.t("follow.join_gang", "Join GANG") : "Join GANG"}
        </button>
      `;
    }
    feed.appendChild(favPill);
    if (isNearBottom) {
      feed.scrollTop = feed.scrollHeight;
    }
  }

  // Play Sparkling Star Magic Chime & trigger haptic pulse
  playAudioChime("star");
  triggerHapticPulse([40, 60, 40]);
}
window.triggerFavoriteOnlineNotification = triggerFavoriteOnlineNotification;

let dockHintTimeout = null;
function showDockHint(message, type = "warn", duration = 4000) {
  const is1v1 = (typeof inCall !== "undefined" && inCall) || (typeof currentChatMode !== "undefined" && currentChatMode !== "group");
  const targetId = (is1v1 && typeof currentMatchTargetId !== "undefined" && currentMatchTargetId) ? "v2-chat-dock-hint" : "v2-group-dock-hint";
  const el = document.getElementById(targetId) || document.getElementById("v2-group-dock-hint");
  if (!el) return;
  if (dockHintTimeout) clearTimeout(dockHintTimeout);

  if (typeof window.translateUiText === "function" && typeof message === "string") {
    message = window.translateUiText(message);
  }
  el.textContent = message;
  el.className = `v2-dock-hint ${type}`;
  el.classList.remove("hidden");
  el.style.opacity = "1";
  el.style.transform = "translateX(-50%)";

  dockHintTimeout = setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(-50%) translateY(6px) scale(0.96)";
    setTimeout(() => {
      el.classList.add("hidden");
      el.style.opacity = "";
      el.style.transform = "";
    }, 250);
  }, duration);
}
window.showDockHint = showDockHint;

function hideDockHint() {
  if (dockHintTimeout) clearTimeout(dockHintTimeout);
  ["v2-group-dock-hint", "v2-chat-dock-hint"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.add("hidden");
      el.style.opacity = "";
      el.style.transform = "";
    }
  });
}
window.hideDockHint = hideDockHint;

function setNickInlineError(errorElId, inputId, msg) {
  const errEl = document.getElementById(errorElId);
  const input = document.getElementById(inputId);
  if (errEl) {
    errEl.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> <span>${escapeHtml(msg)}</span>`;
    errEl.classList.remove("hidden");
  }
  if (input) {
    const wrap = input.closest(".v2-nick-input-wrap") || input.closest(".v2-settings-row") || input;
    wrap.classList.remove("error-shake");
    void wrap.offsetWidth;
    wrap.classList.add("error-shake");
    input.focus();
  }
}
window.setNickInlineError = setNickInlineError;

function clearNickInlineError(errorElId) {
  const errEl = document.getElementById(errorElId);
  if (errEl) {
    errEl.classList.add("hidden");
    errEl.innerHTML = "";
  }
}
window.clearNickInlineError = clearNickInlineError;

function getMediaDisplayMode() {
  return "tap_to_view";
}

function setMediaDisplayMode(mode) {
  localStorage.setItem("hg_media_display_mode", "tap_to_view");
}

let pendingAudioUploadIsViewOnce = false;

function openV2CallAttachModal() {
  if (typeof isGroupLocked === "function" && isGroupLocked()) return;
  const modal = document.getElementById("v2-call-attach-modal");
  if (modal) modal.classList.remove("hidden");
}

function closeV2CallAttachModal(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) {
    return;
  }
  const modal = document.getElementById("v2-call-attach-modal");
  if (modal) modal.classList.add("hidden");
}

function selectCallMediaMode(isViewOnce = true) {
  closeV2CallAttachModal();
  triggerV2AudioMediaUpload(true);
}

function triggerV2AudioMediaUpload(isViewOnce = true) {
  if (!currentMatchTargetId) {
    v2ShowToast("⚠️ Connect to a stranger first to share photos/videos!");
    return;
  }
  pendingAudioUploadIsViewOnce = true;
  let audioInput = document.getElementById("v2-audio-file-input");
  if (!audioInput) {
    audioInput = document.createElement("input");
    audioInput.type = "file";
    audioInput.id = "v2-audio-file-input";
    audioInput.accept = "image/*,video/*";
    audioInput.style.cssText = "position:fixed; top:-9999px; left:-9999px; opacity:0;";
    document.body.appendChild(audioInput);
  }
  audioInput.onchange = (e) => v2HandleMediaUpload(e, pendingAudioUploadIsViewOnce);
  audioInput.click();
}

let currentStageAudioMedia = null;
let currentStageVideoMedia = null;

function dismissV2AudioSharedMedia() {
  const stage = document.getElementById("v2-audio-shared-media-stage");
  const content = document.getElementById("v2-audio-media-content");
  if (stage) stage.classList.add("hidden");
  if (content) content.innerHTML = "";
  currentStageAudioMedia = null;
}

function renderSharedAudioMedia(mediaType, dataUrl, isViewOnce = true, isSender = false) {
  const stage = document.getElementById("v2-audio-shared-media-stage");
  const content = document.getElementById("v2-audio-media-content");
  if (!stage || !content) return;

  playAudioChime("msg");
  content.innerHTML = "";
  currentStageAudioMedia = { mediaType, dataUrl, isViewOnce: true, isSender };

  const label = isSender
    ? (mediaType === 'image' ? (window.t ? window.t("media.photo_sent", "Photo sent") : "Photo sent") : (window.t ? window.t("media.video_sent", "Video sent") : "Video sent"))
    : (mediaType === 'image' ? (window.t ? window.t("media.photo_received", "Photo received") : "Photo received") : (window.t ? window.t("media.video_received", "Video received") : "Video received"));
  const iconHtml = `<span class="v2-view-once-badge-icon">1</span>`;
  content.innerHTML = `
    <div class="v2-stage-media-privacy-card" id="v2-audio-stage-card">
      <div class="v2-stage-media-icon">${iconHtml}</div>
      <div class="v2-stage-media-label">${label}</div>
      ${!isSender ? `
      <button type="button" class="v2-stage-reveal-btn" onclick="revealAudioStageMedia()">
        <i class="fa-solid fa-eye"></i> ${mediaType === 'image' ? (window.t ? window.t("media.view_photo", "View Photo") : "View Photo") : (window.t ? window.t("media.view_video", "View Video") : "View Video")}
      </button>
      ` : `
      <div style="font-size:0.75rem; color:#94a3b8; margin-top:4px;"><i class="fa-solid fa-shield-halved text-emerald-400"></i> ${window.t ? window.t("media.view_once_protected", "View Once Protected") : "View Once Protected"}</div>
      `}
    </div>
  `;

  stage.classList.remove("hidden");
  v2ShowToast(isSender ? "📸 Photo / video sent!" : "📸 Media received from stranger!");
}

function revealAudioStageMedia(paramMediaType, paramDataUrl, paramIsViewOnce) {
  const content = document.getElementById("v2-audio-media-content");
  if (!content) return;
  const item = (paramDataUrl ? { mediaType: paramMediaType, dataUrl: paramDataUrl, isViewOnce: true } : currentStageAudioMedia);
  if (!item || !item.dataUrl) return;

  openV2Lightbox(item.mediaType, item.dataUrl, true, () => {
    currentStageAudioMedia = null;
    if (content) {
      content.innerHTML = `
        <div class="v2-stage-media-privacy-card">
          <div class="v2-stage-media-icon"><span class="v2-view-once-badge-icon">1</span></div>
          <div class="v2-stage-media-label"><i class="fa-solid fa-circle-check text-emerald-400"></i> ${window.t ? window.t("media.opened", "Opened") : "Opened"}</div>
        </div>
      `;
      setTimeout(dismissV2AudioSharedMedia, 2200);
    }
  });
}

function hideAudioStageMedia() {
  if (!currentStageAudioMedia) return;
  const stage = document.getElementById("v2-audio-shared-media-stage");
  const content = document.getElementById("v2-audio-media-content");
  if (!stage || !content) return;
  const { mediaType, isViewOnce, isSender } = currentStageAudioMedia;
  const label = isSender
    ? (mediaType === 'image' ? (window.t ? window.t("media.photo_sent", "Photo sent") : "Photo sent") : (window.t ? window.t("media.video_sent", "Video sent") : "Video sent"))
    : (mediaType === 'image' ? (window.t ? window.t("media.photo_received", "Photo received") : "Photo received") : (window.t ? window.t("media.video_received", "Video received") : "Video received"));
  const iconHtml = isViewOnce
    ? `<span class="v2-view-once-badge-icon">1</span>`
    : `<i class="${mediaType === 'image' ? 'fa-solid fa-image' : 'fa-solid fa-video'}"></i>`;
  content.innerHTML = `
    <div class="v2-stage-media-privacy-card" id="v2-audio-stage-card">
      <div class="v2-stage-media-icon">${iconHtml}</div>
      <div class="v2-stage-media-label">${label}</div>
      <button type="button" class="v2-stage-reveal-btn" onclick="revealAudioStageMedia()">
        <i class="fa-solid fa-eye"></i> ${window.t ? window.t("chat.tap_to_view", "Tap to View") : "Tap to View"}
      </button>
    </div>
  `;
}

function dismissV2VideoSharedMedia() {
  const stage = document.getElementById("v2-video-shared-media-stage");
  const content = document.getElementById("v2-video-media-content");
  const viewport = document.querySelector(".v2-viewport-area");
  if (viewport) viewport.classList.remove("has-video-media");
  if (stage) stage.classList.add("hidden");
  if (content) content.innerHTML = "";
  currentStageVideoMedia = null;
}

function renderSharedVideoMedia(mediaType, dataUrl, isViewOnce = false, isSender = false) {
  const stage = document.getElementById("v2-video-shared-media-stage");
  const content = document.getElementById("v2-video-media-content");
  const viewport = document.querySelector(".v2-viewport-area");
  if (!stage || !content) return;

  playAudioChime("msg");
  content.innerHTML = "";
  currentStageVideoMedia = { mediaType, dataUrl, isViewOnce: true, isSender };

  const label = isSender
    ? (mediaType === 'image' ? (window.t ? window.t("media.photo_sent", "Photo sent") : "Photo sent") : (window.t ? window.t("media.video_sent", "Video sent") : "Video sent"))
    : (mediaType === 'image' ? (window.t ? window.t("media.photo_received", "Photo received") : "Photo received") : (window.t ? window.t("media.video_received", "Video received") : "Video received"));
  const iconHtml = `<span class="v2-view-once-badge-icon">1</span>`;
  content.innerHTML = `
    <div class="v2-stage-media-privacy-card" id="v2-video-stage-card">
      <div class="v2-stage-media-icon">${iconHtml}</div>
      <div class="v2-stage-media-label">${label}</div>
      ${!isSender ? `
      <button type="button" class="v2-stage-reveal-btn" onclick="revealVideoStageMedia()">
        <i class="fa-solid fa-eye"></i> ${mediaType === 'image' ? (window.t ? window.t("media.view_photo", "View Photo") : "View Photo") : (window.t ? window.t("media.view_video", "View Video") : "View Video")}
      </button>
      ` : `
      <div style="font-size:0.75rem; color:#94a3b8; margin-top:4px;"><i class="fa-solid fa-shield-halved text-emerald-400"></i> ${window.t ? window.t("media.view_once_protected", "View Once Protected") : "View Once Protected"}</div>
      `}
    </div>
  `;

  if (viewport) viewport.classList.add("has-video-media");
  stage.classList.remove("hidden");
  v2ShowToast(isSender ? "📸 Photo / video sent!" : "📸 Media received from stranger!");
}

function revealVideoStageMedia(paramMediaType, paramDataUrl, paramIsViewOnce) {
  const content = document.getElementById("v2-video-media-content");
  if (!content) return;
  const item = (paramDataUrl ? { mediaType: paramMediaType, dataUrl: paramDataUrl, isViewOnce: true } : currentStageVideoMedia);
  if (!item || !item.dataUrl) return;

  openV2Lightbox(item.mediaType, item.dataUrl, true, () => {
    currentStageVideoMedia = null;
    if (content) {
      content.innerHTML = `
        <div class="v2-stage-media-privacy-card">
          <div class="v2-stage-media-icon"><span class="v2-view-once-badge-icon">1</span></div>
          <div class="v2-stage-media-label"><i class="fa-solid fa-circle-check text-emerald-400"></i> ${window.t ? window.t("media.opened", "Opened") : "Opened"}</div>
        </div>
      `;
      setTimeout(dismissV2VideoSharedMedia, 2200);
    }
  });
}

function hideVideoStageMedia() {
  if (!currentStageVideoMedia) return;
  const stage = document.getElementById("v2-video-shared-media-stage");
  const content = document.getElementById("v2-video-media-content");
  const viewport = document.querySelector(".v2-viewport-area");
  if (!stage || !content) return;
  const { mediaType, isViewOnce, isSender } = currentStageVideoMedia;
  const label = isSender
    ? (mediaType === 'image' ? (window.t ? window.t("media.photo_sent", "Photo sent") : "Photo sent") : (window.t ? window.t("media.video_sent", "Video sent") : "Video sent"))
    : (mediaType === 'image' ? (window.t ? window.t("media.photo_received", "Photo received") : "Photo received") : (window.t ? window.t("media.video_received", "Video received") : "Video received"));
  const iconHtml = isViewOnce
    ? `<span class="v2-view-once-badge-icon">1</span>`
    : `<i class="${mediaType === 'image' ? 'fa-solid fa-image' : 'fa-solid fa-video'}"></i>`;
  content.innerHTML = `
    <div class="v2-stage-media-privacy-card" id="v2-video-stage-card">
      <div class="v2-stage-media-icon">${iconHtml}</div>
      <div class="v2-stage-media-label">${label}</div>
      <button type="button" class="v2-stage-reveal-btn" onclick="revealVideoStageMedia()">
        <i class="fa-solid fa-eye"></i> ${window.t ? window.t("chat.tap_to_view", "Tap to View") : "Tap to View"}
      </button>
    </div>
  `;
}

let isDisconnectedHandled = false;

function setAudioDisconnectedUI(isDisconnected) {
  const circle = document.getElementById("v2-audio-circle");
  const pulse = document.getElementById("v2-pulse-ring");
  const icon = document.getElementById("v2-audio-avatar-icon");
  const eq = document.getElementById("v2-equalizer-bars");
  const label = document.getElementById("v2-audio-label");

  if (isDisconnected) {
    dismissV2AudioSharedMedia();
    if (circle) circle.classList.add("disconnected");
    if (pulse) pulse.classList.add("disconnected");
    if (icon) icon.className = "fa-solid fa-user-slash text-rose-400";
    if (eq) eq.classList.add("stopped");
    if (label) label.innerHTML = `<span class="text-rose-400 font-bold">🔴 ${window.t ? window.t("call.voice_disc", "Voice Stranger Disconnected") : "Voice Stranger Disconnected"}</span>
      <div style="margin-top: 12px; display: flex; gap: 8px; justify-content: center; flex-wrap: wrap;">
        <button class="v2-btn-disc-back-group" onclick="v2ReturnToGroupChat(false)" style="padding: 7px 14px; font-size: 0.85rem; border-radius: 8px; background: rgba(153, 17, 238, 0.4); border: 1px solid #c084fc; color: #fff; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;"><i class="fa-solid fa-comments"></i> ${window.t ? window.t("share.back_to_group", "Back to Group") : "Back to Group"}</button>
      </div>`;
  } else {
    dismissV2AudioSharedMedia();
    if (circle) circle.classList.remove("disconnected");
    if (pulse) pulse.classList.remove("disconnected");
    if (icon) icon.className = "fa-solid fa-user-astronaut";
    if (eq) eq.classList.remove("stopped");
    if (label) label.innerHTML = `<span class="text-emerald-400 font-bold">🟢 ${window.t ? window.t("call.voice_conn", "Voice Stranger Connected") : "Voice Stranger Connected"}</span>`;
  }
}

function setVideoDisconnectedUI(isDisconnected) {
  const discOverlay = document.getElementById("v2-video-disc-overlay");
  if (isDisconnected) {
    if (discOverlay) discOverlay.classList.remove("hidden");
  } else {
    if (discOverlay) discOverlay.classList.add("hidden");
  }
}

function handleStrangerDisconnected(force = false) {
  if (isDisconnectedHandled && !force) return;
  isDisconnectedHandled = true;

  console.log("❌ [v2 Engine] Stranger Disconnected.");
  const leavingPeerId = currentMatchTargetId;
  if (leavingPeerId) {
    lastReportablePeerId = leavingPeerId;
    window.lastReportablePeerId = leavingPeerId;
    if (window.currentSessionTraceCode) {
      lastReportableTraceCode = window.currentSessionTraceCode;
      window.lastReportableTraceCode = lastReportableTraceCode;
    }
    skippedPeersCooldownMapV2.delete(leavingPeerId);
  }
  stopInChatHeartbeat();
  dismissV2AudioSharedMedia();
  dismissV2VideoSharedMedia();
  if (typeof dismiss1v1GameDock === "function") dismiss1v1GameDock(false);
  if (typeof dismiss1v1GamePrompt === "function") dismiss1v1GamePrompt(true);
  cleanupPeerConnection(false);
  playAudioChime("disconnect");
  triggerHapticPulse(200);
  updateStatus("disconnected", "🔴 " + (window.t ? window.t("call.stranger_disc_short", "Stranger Disconnected") : "Stranger Disconnected"));
  if (currentChatMode === "text") {
    appendSystemCard("disconnect", "🔴 " + (window.t ? window.t("call.stranger_has_disc", "Stranger has disconnected.") : "Stranger has disconnected."), true);
    const chatInputRow = document.getElementById("v2-chat-input-row");
    const discBar = document.getElementById("v2-chat-disconnected-bar");
    if (chatInputRow) chatInputRow.style.display = "none";
    if (discBar) discBar.classList.remove("hidden");
    const peerDot = document.getElementById("v2-chat-peer-dot");
    const peerStatus = document.getElementById("v2-chat-peer-status-text");
    if (peerDot) peerDot.classList.add("disc");
    if (peerStatus) peerStatus.textContent = "🔴 " + (window.t ? window.t("call.disc_short", "Disconnected") : "Disconnected");
  } else if (currentChatMode === "audio") {
    setAudioDisconnectedUI(true);
  } else if (currentChatMode === "video") {
    setVideoDisconnectedUI(true);
  }
  // KEEP Report Button VISIBLE: User must still be able to report an abusive stranger even after they disconnect!
  updateTopHeaderRightIcons(true);
  if (el.chatInput) el.chatInput.blur();
}

// Primary v2ReportAndBlockStranger is implemented canonically below

let isV2VideoSwapped = false;
function toggleV2VideoSwap() {
  const remoteVideo = document.getElementById("v2-remote-video");
  const localVideo = document.getElementById("v2-local-video");
  if (!remoteVideo || !localVideo) return;

  isV2VideoSwapped = !isV2VideoSwapped;
  const tempStream = remoteVideo.srcObject;
  remoteVideo.srcObject = localVideo.srcObject;
  localVideo.srcObject = tempStream;
  v2ShowToast(isV2VideoSwapped ? "🔄 Video Swapped: Showing local video full size" : "🔄 Video Swapped: Showing stranger video full size");
}

let deferredPwaPromptV2 = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPwaPromptV2 = e;
  const pwaMenu = document.getElementById("v2-menu-pwa-install");
  if (pwaMenu) pwaMenu.classList.remove("hidden");
  updatePwaInstallStateUI();
});

let lastAppInstallBroadcastTime = 0;
function broadcastAppInstalledToServer(nick) {
  const now = Date.now();
  if (now - lastAppInstallBroadcastTime < 15000) {
    console.log("🛡️ [PWA Install] Suppressed duplicate user_installed_app broadcast within 15s");
    return;
  }
  lastAppInstallBroadcastTime = now;
  if (socket && socket.connected) {
    socket.emit("user_installed_app", {
      nick: nick || currentNickname || localStorage.getItem("hg_user_nickname") || "Stranger"
    });
  }
}
window.broadcastAppInstalledToServer = broadcastAppInstalledToServer;

window.addEventListener("appinstalled", () => {
  try {
    localStorage.setItem("hg_is_pwa_installed", "true");
    if (typeof trackV2Event === "function") {
      trackV2Event("pwa_installed", { source: "browser_appinstalled" });
    }
  } catch (err) { }
  v2ShowToast("🎉 #GANG installed successfully to your device!");
  updatePwaInstallStateUI();
  broadcastAppInstalledToServer(currentNickname);
});

function isPwaInstalled() {
  try {
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
    if (window.navigator && window.navigator.standalone) return true;
    if (localStorage.getItem("hg_is_pwa_installed") === "true") return true;
  } catch (e) { }
  return false;
}

function updatePwaInstallStateUI() {
  const installText = document.getElementById("v2-settings-install-text");
  const installBtn = document.getElementById("v2-settings-btn-install");
  if (isPwaInstalled()) {
    if (installText) installText.textContent = window.t ? window.t("settings.installed_btn", "Installed") : "Installed";
    if (installBtn) {
      installBtn.classList.remove("primary");
      installBtn.style.opacity = "0.75";
    }
  } else {
    if (installText) installText.textContent = window.t ? window.t("settings.install_btn", "Install") : "Install";
  }
}

function handlePwaInstallPrompt(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (isPwaInstalled()) {
    v2ShowToast("✅ #GANG is already installed on your device!");
    return;
  }
  if (deferredPwaPromptV2) {
    deferredPwaPromptV2.prompt();
    deferredPwaPromptV2.userChoice.then((choiceResult) => {
      if (choiceResult && choiceResult.outcome === "accepted") {
        try {
          localStorage.setItem("hg_is_pwa_installed", "true");
          if (typeof trackV2Event === "function") {
            trackV2Event("pwa_installed", { source: "in_app_prompt_accepted" });
          }
        } catch (e) { }
        v2ShowToast("🎉 Thank you for installing #GANG!");
        updatePwaInstallStateUI();
        broadcastAppInstalledToServer(currentNickname);
      }
      deferredPwaPromptV2 = null;
    });
  } else {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    if (isIOS) {
      v2ShowToast("📲 On iPhone Safari: Tap Share (📤) > 'Add to Home Screen'");
    } else {
      v2ShowToast(window.t ? window.t("install.tap_menu", "📲 Tap browser menu (⋮) > 'Install' or 'Add to Home screen'") : "📲 Tap browser menu (⋮) > 'Install' or 'Add to Home screen'");
    }
  }
}

function switchCamera() {
  if (!localStream) {
    v2ShowToast("⚠️ Camera not active!");
    return;
  }
  v2ShowToast("🔄 Switching camera...");
}



async function v2RetryMediaPermission() {
  v2ShowToast("🎙️ Retrying microphone & camera access...");
  const granted = await initLocalMedia(currentChatMode);
  if (granted) {
    if (el.permGuideBox) el.permGuideBox.classList.add("hidden");
    v2ShowToast("✅ Permission granted! Starting chat...");
    v2HandleStartOrNext();
  } else {
    v2ShowToast("⚠️ Permission denied. Please allow mic/camera in browser settings!");
  }
}

function getBackendOrigin() {
  if (typeof window !== "undefined" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1" && !window.location.hostname.startsWith("192.168.")) {
    return "https://api.hashgang.com";
  }
  if (typeof BACKEND_API_BASE !== "undefined" && BACKEND_API_BASE) {
    try {
      return new URL(BACKEND_API_BASE).origin;
    } catch (e) {
      console.warn("⚠️ [v2] Failed to parse BACKEND_API_BASE from ads.js:", e);
    }
  }
  return "http://localhost:5000";
}

/**
 * Socket.io Connection to Signaling Server
 */
function initSocketConnection() {
  if (typeof isDevicePermanentlyBannedSync === "function" && isDevicePermanentlyBannedSync()) {
    console.warn("⛔ [Security Vault] Device is permanently banned. Aborting socket connection.");
    if (typeof showPermanentLockoutUI === "function") {
      showPermanentLockoutUI(localStorage.getItem("hg_ban_reason"));
    }
    return;
  }
  const hostOrigin = getBackendOrigin();
  const socketHost = window.SIGNALING_SERVER_URL || (hostOrigin + "/omegle");
  console.log("⚡ [v2 Socket Matchmaker] Connecting to signaling server:", socketHost);

  try {
    if (typeof io === "undefined") {
      console.warn("⚠️ Socket.io client not loaded yet, retrying in 500ms...");
      setTimeout(initSocketConnection, 500);
      return;
    }

    let clientGraceDisconnectTimeout = null;
    let inChatHeartbeatInterval = null;

    socket = io(socketHost, {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 15,
      reconnectionDelay: 1000
    });
    window.socket = socket;

    socket.on("connect", () => {
      console.log("🌐 [Socket.io v2] Connected to Signaling Server:", socket.id);
      clearTimeout(clientGraceDisconnectTimeout);
      const prevSocketId = window.lastActiveSocketId;
      window.lastActiveSocketId = socket.id;

      // Register Anonymous User Hardware Session with Backend Forensics Audit
      try {
        const myUid = getOrCreateAnonUserId();
        socket.emit("register_user_session", {
          anonUserId: myUid,
          nickname: currentNickname || "Stranger",
          browserLangs: Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : (navigator.language ? [navigator.language] : []),
          appLang: typeof window.getAppLanguage === "function" ? window.getAppLanguage() : "en",
          hardware: (typeof getClientHardwareTelemetry === "function") ? getClientHardwareTelemetry() : null
        });
        if (typeof syncSavedProfileOnConnect === "function") {
          syncSavedProfileOnConnect(myUid);
        }
        if (typeof syncFavoritesOnConnect === "function") {
          syncFavoritesOnConnect(myUid);
        }
      } catch (e) { }

      // In-Call Session Resume: If reconnected during active 1v1 private chat, resume with server!
      if (inCall && currentMatchTargetId && prevSocketId && prevSocketId !== socket.id) {
        console.log(`🔄 [v2 Recovery] Resuming 1v1 session (New Socket: ${socket.id}, Prev: ${prevSocketId}, Target: ${currentMatchTargetId})...`);
        v2ShowToast("🔄 Signal restored! Reconnecting...", 2000);
        socket.emit("resume_1v1_session", {
          previousSocketId: prevSocketId,
          targetId: currentMatchTargetId,
          traceCode: window.currentSessionTraceCode
        });
        const peerDot = document.getElementById("v2-chat-peer-dot");
        const peerStatus = document.getElementById("v2-chat-peer-status-text");
        if (peerDot) peerDot.classList.remove("disc");
        if (peerStatus) peerStatus.textContent = window.t ? window.t("call.private_chat", "Private Chat") : "Private Chat";
        return;
      }

      socket.on("geo_room_suggestion", (sug) => {
        if (!sug || !sug.gangCode) return;
        window._ageGateSuggestedGang = sug;
        if (typeof initAgeGateRoomSuggestion === "function") initAgeGateRoomSuggestion(sug);
      });

      if (is18Confirmed) {
        let codeToJoin = window.pendingV2InviteCode;
        if (!codeToJoin) {
          try {
            const stored = sessionStorage.getItem("hg_pending_invite");
            if (stored) {
              const parsed = JSON.parse(stored);
              if (parsed && parsed.code && (Date.now() - parsed.ts < 15 * 60 * 1000)) {
                codeToJoin = parsed.code;
                if (parsed.mode) currentChatMode = parsed.mode;
              }
            }
          } catch (e) { }
        }
        if (codeToJoin || window.isJoiningPrivateInvite) {
          if (codeToJoin) {
            console.log(`🤝 [v2 Personal Invite] Auto-joining private invite room on connect: ${codeToJoin}`);
            window.pendingV2InviteCode = null;
            window.isJoiningPrivateInvite = true;
            v2ShowToast(window.t ? window.t("call.connecting_private", "🤝 Connecting to private {{mode}} chat...", { mode: currentChatMode.toUpperCase() }) : `🤝 Connecting to private ${currentChatMode.toUpperCase()} chat...`);
            socket.emit("join_invite_room", { inviteCode: codeToJoin, mode: currentChatMode, clientVersion: "v2", nickname: currentNickname });
            return;
          }
        }
        updateStatus("idle", window.t ? window.t("call.in_group_chat", "In Group Chat") : "In Group Chat");
        joinGroupChatOnConnect();
      }
    });

    socket.on("disconnect", (reason) => {
      console.warn("🔌 [Socket.io v2] Disconnected from Signaling Server. Reason:", reason);
      stopInChatHeartbeat();

      if (inCall && currentMatchTargetId) {
        // Update header indicator during grace window
        const peerDot = document.getElementById("v2-chat-peer-dot");
        const peerStatus = document.getElementById("v2-chat-peer-status-text");
        if (peerDot) peerDot.classList.add("disc");
        if (peerStatus) peerStatus.textContent = `🟡 ${window.t ? window.t("settings.reconnecting", "Reconnecting...") : "Reconnecting..."}`;

        clearTimeout(clientGraceDisconnectTimeout);
        // If client fails to reconnect within 22 seconds (matching server 20s grace + 2s tolerance):
        clientGraceDisconnectTimeout = setTimeout(() => {
          if (inCall && (!socket || !socket.connected)) {
            console.warn("❌ [v2 Recovery] Reconnect grace expired. Finalizing disconnect.");
            handleStrangerDisconnected(true);
          }
        }, 22000);
      } else {
        updateStatus("idle", window.t ? window.t("call.connecting", "Connecting...") : "Connecting...");
      }
    });

    socket.on("1v1_session_resumed", (data) => {
      console.log("✅ [v2 Recovery] 1v1 session resumed with partner:", data.targetId);
      clearTimeout(clientGraceDisconnectTimeout);
      const peerDot = document.getElementById("v2-chat-peer-dot");
      const peerStatus = document.getElementById("v2-chat-peer-status-text");
      if (peerDot) peerDot.classList.remove("disc");
      if (peerStatus) peerStatus.textContent = window.t ? window.t("call.private_chat", "Private Chat") : "Private Chat";
    });

    socket.on("peer_reconnecting", (data) => {
      console.log("⏳ [Socket.io v2] Stranger connection flickered, waiting for reconnect (Grace:", data.graceMs, "ms)");
      const peerDot = document.getElementById("v2-chat-peer-dot");
      const peerStatus = document.getElementById("v2-chat-peer-status-text");
      if (peerDot) peerDot.classList.add("disc");
      if (peerStatus) peerStatus.textContent = `🟡 ${window.t ? window.t("settings.reconnecting", "Reconnecting...") : "Reconnecting..."}`;
    });

    socket.on("peer_reconnected", (data) => {
      console.log("🟢 [Socket.io v2] Stranger reconnected with new socket ID:", data.newPeerId);
      if (data.newPeerId) {
        currentMatchTargetId = data.newPeerId;
        window.currentMatchTargetId = currentMatchTargetId;
      }
      const peerDot = document.getElementById("v2-chat-peer-dot");
      const peerStatus = document.getElementById("v2-chat-peer-status-text");
      if (peerDot) peerDot.classList.remove("disc");
      if (peerStatus) peerStatus.textContent = window.t ? window.t("call.private_chat", "Private Chat") : "Private Chat";
    });

    socket.on("chat_message_error", (data) => {
      if (data && data.reason === "unpaired") {
        console.warn("❌ [v2 Chat Error] Partner is no longer paired. Finalizing disconnect.");
        handleStrangerDisconnected(true);
        v2ShowToast(data.message || "🔴 Stranger has disconnected.", 3500);
      } else if (data && data.message) {
        v2ShowToast(data.message, 3500);
      }
    });

    socket.on("banned", (data) => {
      const reasonMsg = (data && data.reason) ? data.reason : "Access suspended due to multiple user reports.";
      console.warn("⛔ [Socket.io Ban Notice]", data);
      if (typeof markDevicePermanentlyBanned === "function") {
        markDevicePermanentlyBanned(reasonMsg, getOrCreateAnonUserId());
      } else {
        alert(`🔴 Account Suspended\n\n${reasonMsg}`);
      }
      v2ShowToast(`🔴 ${reasonMsg}`);
      updateStatus("idle", "Access Suspended");
      v2StopCall();
    });

    socket.on("report_acknowledged", (data) => {
      console.log("🚩 [Omegle Report] Server report result:", data);
    });

    socket.on("online_count", (data) => {
      if (data && data.count) {
        updateOnlineUsersDisplay(data.count);
      }
    });

    // Version synchronization is now 100% static via /version.json (zero-cost static sync)

    socket.on("matched", async (data) => {
      console.log("⚡ [Socket.io v2] Match Found with Stranger:", data);

      const targetId = data.peerId || data.targetSocketId;
      const now = Date.now();
      const cooldownUntil = skippedPeersCooldownMapV2.get(targetId);

      const isDirectOrGroupInvite = !!(
        data.isGroupInvite ||
        data.isInviteMatch ||
        data.isInvite ||
        data.inviteCode ||
        window.pendingV2InviteCode
      );

      // Direct & Group Invites: Bypass cooldown completely & delete any lingering cooldown entry
      if (isDirectOrGroupInvite) {
        skippedPeersCooldownMapV2.delete(targetId);
        isCurrentAdsterraImpressionV2 = false;
        console.log("🤝 [v2 Direct/Group Call] Consensual invite match confirmed: Bypassing cooldown and ad dwell lock for instant connection.");
      } else if (cooldownUntil && now < cooldownUntil) {
        // Client-Side Cooling Period Guard: ONLY for random strangers in queue within 60s
        console.warn("⏳ [v2 Cooling Period] Recently skipped stranger matched (" + targetId + "). Auto-requesting next stranger...");
        if (socket && socket.connected) {
          socket.emit("skip_peer", { targetId });
          socket.emit("join_queue", { mode: currentChatMode });
        }
        return;
      }

      clearSearchTimeout();

      const executeMatchTransition = async () => {
        isDisconnectedHandled = false;
        closeV2ShareModal();
        closeV2CallDrawer();
        window.pendingV2InviteCode = null;
        window.isJoiningPrivateInvite = false;
        try { sessionStorage.removeItem("hg_pending_invite"); } catch (e) { }
        dismissV2AudioSharedMedia();
        dismissV2VideoSharedMedia();
        v2HideEngagedOverlay();
        currentMatchTargetId = targetId;
        window.currentMatchTargetId = currentMatchTargetId;
        lastReportablePeerId = targetId;
        window.lastReportablePeerId = targetId;
        lastReportableTraceCode = data.traceCode || window.currentSessionTraceCode || "N/A";
        window.lastReportableTraceCode = lastReportableTraceCode;
        window.currentSessionTraceCode = lastReportableTraceCode;
        inCall = true;
        window.inCall = inCall;
        window.socket = socket;
        acquireScreenWakeLock(); // Hold wake lock during 1v1 chat so mobile screen does not sleep

        // Start lightweight in-chat keepalive heartbeat (every 15s)
        stopInChatHeartbeat();
        inChatHeartbeatInterval = setInterval(() => {
          if (inCall && currentMatchTargetId && socket && socket.connected) {
            socket.emit("signal", {
              targetId: currentMatchTargetId,
              signal: { type: "heartbeat" },
              clientVersion: "v2"
            });
          } else if (!inCall) {
            stopInChatHeartbeat();
          }
        }, 15000);

        updateStatus("connected", "🟢 Live Chat");
        currentCallStartTime = Date.now();
        trackV2Event("v2_matched", { mode: currentChatMode, targetId: targetId });
        if (el.searchStage) el.searchStage.classList.add("hidden");
        const groupStage = document.getElementById("v2-group-chat-stage");
        if (groupStage) groupStage.classList.add("hidden");

        // Cleanly stop & dismiss any group solo balloon game so it never runs during 1v1 chat
        if (typeof stopBalloonGame === "function" && typeof balloonGameState !== "undefined" && balloonGameState && balloonGameState.isActive) {
          stopBalloonGame();
        }
        const groupSlot = document.getElementById("v2-group-pinned-game-slot");
        if (groupSlot) {
          groupSlot.classList.add("hidden");
          groupSlot.innerHTML = "";
        }
        window.balloonGameDismissed = true;

        if (data.mode) {
          currentChatMode = data.mode;
        }
        window.currentChatMode = currentChatMode;
        if (currentChatMode !== "text" && !localStream) {
          const hasPerm = await initLocalMedia(currentChatMode);
          if (!hasPerm) {
            showMediaPermissionModal(currentChatMode, "denied");
          }
        }
        updateTopHeaderRightIcons(true);

        const peerDot = document.getElementById("v2-chat-peer-dot");
        const peerStatus = document.getElementById("v2-chat-peer-status-text");
        if (peerDot) peerDot.classList.remove("disc");
        if (peerStatus) peerStatus.textContent = "Private Chat";

        const chatInputRow = document.getElementById("v2-chat-input-row");
        const discBar = document.getElementById("v2-chat-disconnected-bar");
        if (chatInputRow) chatInputRow.style.display = "";
        if (discBar) discBar.classList.add("hidden");

        // Clear previous stranger messages & display connection system badge
        clearChatHistory();
        const isFromGroup = !!(data && (data.isGroupInvite || data.isInviteMatch || data.inviteCode || window.pendingV2InviteCode));
        const partnerName = (data && data.partnerName) ? data.partnerName : (isFromGroup ? "Group Member" : "Stranger");
        currentStrangerPartnerName = partnerName;
        is1v1CallInitiator = !!(data && data.initiator);
        window.is1v1CallInitiator = is1v1CallInitiator;

        appendSystemCard("connect", isFromGroup
          ? `🟢 ${window.t ? window.t("call.connected_private", "Connected in Private {{mode}} with {{name}}! Say Hi 👋", { mode: window.t("invite.mode_" + currentChatMode, currentChatMode.toUpperCase()), name: escapeHtml(partnerName) }) : `Connected in Private ${currentChatMode.toUpperCase()} with ${escapeHtml(partnerName)}! Say Hi 👋`}`
          : ("🟢 " + (window.t ? window.t("call.connected_stranger", "Connected with stranger! Say Hi 👋") : "Connected with stranger! Say Hi 👋"))
        );
        appendSafetyWarningCard();
        if (currentChatMode === "text" && el.chatMessages) {
          injectWaterfallAdBanner(el.chatMessages, "private");
        }
        updateToolbarForMode("active");
        playAudioChime("connect");
        triggerHapticPulse([100, 50, 100]);

        // Generate Session Trace Watermark Code (Server Authoritative)
        const sessionTraceCode = (data && data.traceCode) ? data.traceCode : ((targetId || "HG" + Math.random().toString(36).substring(2, 8)).slice(-8).toUpperCase());
        window.currentSessionTraceCode = sessionTraceCode;
        if (el.videoTraceWatermark) {
          el.videoTraceWatermark.textContent = sessionTraceCode;
          el.videoTraceWatermark.classList.remove("hidden");
        }
        if (el.audioTraceWatermark) {
          el.audioTraceWatermark.textContent = sessionTraceCode;
          el.audioTraceWatermark.classList.remove("hidden");
        }
        if (el.textTraceWatermark) {
          el.textTraceWatermark.textContent = sessionTraceCode;
        }

        if (currentChatMode === "text") {
          if (el.chatDrawer) el.chatDrawer.classList.remove("closed");
          if (el.chatInput) {
            if (!el.chatInput.value) el.chatInput.value = "Hi 👋";
            setTimeout(() => {
              if (typeof autoGrowChatInput === "function") autoGrowChatInput();
            }, 60);
          }
        } else if (currentChatMode === "audio") {
          if (el.audioVisualizer) el.audioVisualizer.classList.remove("hidden");
          setAudioDisconnectedUI(false);
          v2ShowToast(isFromGroup ? `🎙️ Connected to Private Voice Call with ${partnerName}!` : "🎙️ Connected to Voice Stranger!");
        } else if (currentChatMode === "video") {
          if (el.localPip) el.localPip.classList.remove("hidden");
          setVideoDisconnectedUI(false);
          v2ShowToast(isFromGroup ? `🎥 Connected to Private Video Call with ${partnerName}!` : "🎥 Connected to Video Stranger!");
        }

        if (data.initiator && currentChatMode !== "text") {
          await createWebRTCPeerConnection(currentMatchTargetId, true);
        }

        // Pre-fetch next Adsterra ad in background during conversation for instant display on next skip
        setTimeout(prefetchV2AdsterraAd, 2000);
      };

      // Adsterra 4.2s Guaranteed Impression Safety Gate
      if (isCurrentAdsterraImpressionV2) {
        const elapsed = Date.now() - searchingStartTimeV2;
        const remaining = MIN_SEARCHING_DWELL_MS_V2 - elapsed;
        if (remaining > 0) {
          setTimeout(executeMatchTransition, remaining);
        } else {
          executeMatchTransition();
        }
      } else {
        // Internal self-brand ad: instant (0ms) transition!
        executeMatchTransition();
      }
    });

    socket.on("invite_fallback", (data) => {
      const msg = (data && data.message) ? data.message : "🤝 Inviter unavailable.";
      console.log(`🔄 [v2 Invite Fallback] ${msg}`);
      v2ShowToast(`ℹ️ ${msg}`, 4500);

      window.pendingV2InviteCode = null;
      window.isJoiningPrivateInvite = false;
      try { sessionStorage.removeItem("hg_pending_invite"); } catch (e) { }
      joinGroupChatOnConnect();
    });

    socket.on("signal", async (data) => {
      if (!data || !data.signal) return;

      // Handle 1v1 Mini-Game Signals (Invite, RPS moves, Balloon taps, End)
      if (data.signal.type && data.signal.type.startsWith("1v1_game_")) {
        if (typeof handleIncoming1v1GameSignal === "function") {
          handleIncoming1v1GameSignal(data.signal);
        }
        return;
      }

      // Handle Instant Peer Left / Disconnect Signal
      if (data.signal.type === "peer_left") {
        console.log("❌ [Socket.io v2] Received peer_left signal from stranger.");
        handleStrangerDisconnected();
        return;
      }

      // Handle Text Chat Signals
      if (data.signal.type === "chat") {
        if (data.signal.gif && data.signal.gif.url) {
          appendMediaMessage("Stranger", data.signal.gif.type || "gif", data.signal.gif.url, "stranger", data.signal.replyTo, data.signal.msgId, false, Boolean(data.signal.gif?.isGreeting));
        } else {
          appendChatMessage("Stranger", data.signal.text, "stranger", data.signal.replyTo, data.signal.msgId);
        }
        if (el.chatDrawer) el.chatDrawer.classList.remove("closed");
        return;
      }

      // Handle Chat Emoji Reaction Signal
      if (data.signal.type === "chat_reaction") {
        applyV2MessageReaction(data.signal.msgId, data.signal.emoji, "stranger");
        return;
      }

      // Handle Media Transfer Start Progress Alert
      if (data.signal.type === "media_transfer_start") {
        if (currentChatMode === "text") {
          const transferCardId = "media-progress-loader";
          removeElementById(transferCardId);

          const msgDiv = document.createElement("div");
          msgDiv.id = transferCardId;
          msgDiv.className = "v2-chat-msg stranger media-loader";
          msgDiv.style.cssText = "background: rgba(6,182,212,0.18); border: 1px solid rgba(6,182,212,0.4); padding: 10px 14px; border-radius: 12px; font-size: 0.85rem; margin-bottom: 6px; color: #67e8f9;";
          msgDiv.innerHTML = `⏳ Sending ${data.signal.mediaType || "attachment"}... Please wait!`;
          el.chatMessages.appendChild(msgDiv);
          el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
          if (el.chatDrawer) el.chatDrawer.classList.remove("closed");
        }
        return;
      }

      // Handle Image/Video Media Signals (Strictly View-Once & Forensically Shielded)
      if (data.signal.type === "media") {
        removeElementById("media-progress-loader");
        const isViewOnce = true;
        if (currentChatMode === "audio") {
          renderSharedAudioMedia(data.signal.mediaType, data.signal.dataUrl, isViewOnce, false);
        } else if (currentChatMode === "video") {
          renderSharedVideoMedia(data.signal.mediaType, data.signal.dataUrl, isViewOnce, false);
        } else {
          appendMediaMessage("Stranger", data.signal.mediaType, data.signal.dataUrl, "stranger", data.signal.replyTo, data.signal.msgId, isViewOnce);
          if (el.chatDrawer) el.chatDrawer.classList.remove("closed");
        }
        return;
      }

      // Handle In-Call Mode Upgrade Invite (Text -> Audio / Video)
      if (data.signal.type === "in_call_upgrade_invite") {
        const upgradeMode = data.signal.mode || "video";
        const inviterName = data.signal.senderName ? escapeHtml(data.signal.senderName) : "Stranger";
        const promptDiv = document.createElement("div");
        promptDiv.className = "v2-chat-upgrade-prompt";
        promptDiv.innerHTML = `
          <div class="v2-upgrade-prompt-icon"><i class="fa-solid fa-${upgradeMode === 'video' ? 'video' : 'microphone'}"></i></div>
          <div class="v2-upgrade-prompt-text">
            ${window.t ? window.t("call.invited_you_switch", "<strong>{{name}}</strong> invited you to switch to a <strong>{{mode}} Call</strong>!", { name: inviterName, mode: upgradeMode.toUpperCase() }) : `<strong>${inviterName}</strong> invited you to switch to a <strong>${upgradeMode.toUpperCase()} Call</strong>!`}
          </div>
          <div class="v2-upgrade-prompt-btns">
            <button class="v2-btn-accept-upgrade" onclick="respondInCallModeUpgrade('${upgradeMode}', true, this)">${upgradeMode === 'video' ? (window.t ? window.t("call.accept_video", "Accept Video") : "Accept Video") : (window.t ? window.t("call.accept_voice", "Accept Voice") : "Accept Voice")}</button>
            <button class="v2-btn-decline-upgrade" onclick="respondInCallModeUpgrade('${upgradeMode}', false, this)">${window.t ? window.t("call.decline", "Decline") : "Decline"}</button>
          </div>
        `;
        if (el.chatMessages) {
          el.chatMessages.appendChild(promptDiv);
          el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
        }
        if (el.chatDrawer) el.chatDrawer.classList.remove("closed");
        playAudioChime("msg");
        return;
      }

      // Handle in-chat keepalive heartbeat silently
      if (data.signal && data.signal.type === "heartbeat") {
        return;
      }

      // Handle In-Call Mode Upgrade Response
      if (data.signal.type === "in_call_upgrade_response") {
        const upgradeMode = data.signal.mode || "video";
        if (data.signal.accepted) {
          v2ShowToast(`🎉 Stranger accepted! Switching to ${upgradeMode.toUpperCase()} Call...`);
          executeInCallModeUpgrade(upgradeMode, true);
        } else {
          const stayMsg = window.t ? window.t("call.preferred_text", "Stranger preferred to continue in Text Chat.") : "Stranger preferred to continue in Text Chat.";
          v2ShowToast(stayMsg);
          appendSystemCard("connect", stayMsg);
        }
        return;
      }


      // Handle WebRTC Peer Connection Signals (Audio / Video Modes)
      if (!currentPeerConnection && currentChatMode !== "text") {
        await createWebRTCPeerConnection(data.senderId || currentMatchTargetId, false);
      }

      if (currentPeerConnection) {
        if (data.signal.sdp) {
          await currentPeerConnection.setRemoteDescription(new RTCSessionDescription(data.signal.sdp));
          if (data.signal.sdp.type === "offer") {
            const answer = await currentPeerConnection.createAnswer();
            await currentPeerConnection.setLocalDescription(answer);
            socket.emit("signal", { targetId: data.senderId, signal: { sdp: answer }, clientVersion: "v2" });
          }
        } else if (data.signal.candidate) {
          await currentPeerConnection.addIceCandidate(new RTCIceCandidate(data.signal.candidate));
        }
      }
    });

    socket.on("peer_left", () => {
      console.log("❌ [Socket.io v2] Stranger left the call.");
      handleStrangerDisconnected();
    });

    socket.on("peer_disconnected", () => {
      console.log("❌ [Socket.io v2] Stranger disconnected.");
      handleStrangerDisconnected();
    });

    socket.on("safety_notice", (data) => {
      if (data && data.noticeText) {
        appendSafetyPillMessage(data.noticeText);
        if (el.chatDrawer) el.chatDrawer.classList.remove("closed");
      }
    });

    // ==========================================
    // GROUP CHAT & DUAL-TRACK 1v1 CALL HANDLERS
    // ==========================================

    socket.on("custom_gang_created", (data) => {
      const btn = document.getElementById("v2-gang-create-submit-btn");
      if (btn) { btn.disabled = false; btn.textContent = window.t ? window.t("gangs.submit", "Create GANG") : "Create GANG"; }
      if (!data || !data.gangCode) return;
      const nameInput = document.getElementById("v2-gang-create-name");
      if (nameInput) nameInput.value = "";
      v2ShowToast(window.t ? window.t("gangs.created_toast", '🔥 GANG "{{name}}" created!', { name: data.name }) : `🔥 GANG "${data.name}" created!`, 3200);
      closeV2GangsModal();
      joinCustomGangByCode(data.gangCode);
    });

    socket.on("custom_gang_updated", (data) => {
      const btn = document.getElementById("v2-gang-create-submit-btn");
      if (btn) { btn.disabled = false; btn.textContent = window.t ? window.t("gangs.save_changes", "Save Changes") : "Save Changes"; }
      if (!data || !data.gangCode) return;
      v2ShowToast(window.t ? window.t("gangs.updated_toast", '✅ GANG "{{name}}" updated!', { name: data.name }) : `✅ GANG "${data.name}" updated!`, 3000);
      if (typeof toggleCreateGangPane === "function") toggleCreateGangPane(false);
      if (typeof refreshMyAndJoinedGangs === "function") refreshMyAndJoinedGangs();
    });

    socket.on("custom_gang_reported", (data) => {
      v2ShowToast((data && data.message) || "🚩 GANG reported to safety moderation.", 3200);
    });

    socket.on("custom_gang_error", (data) => {
      const btn = document.getElementById("v2-gang-create-submit-btn");
      if (btn) {
        btn.disabled = false;
        btn.textContent = window._editingGangCode ? (window.t ? window.t("gangs.save_changes", "Save Changes") : "Save Changes") : (window.t ? window.t("gangs.submit", "Create GANG") : "Create GANG");
      }
      const msg = (data && data.i18nKey && window.t) ? window.t(data.i18nKey, data.message || "GANG action failed.", data.i18nParams) : ((window.translateUiText && data && data.message) ? window.translateUiText(data.message) : ((data && data.message) || "GANG action failed."));
      if (typeof showGangFormError === "function" && !document.getElementById("v2-gangs-pane-create")?.classList.contains("hidden")) {
        showGangFormError(msg);
      } else {
        v2ShowToast(msg, 3800);
      }
    });

    socket.on("public_gangs_list", (data) => {
      renderPublicGangsList(data && Array.isArray(data.gangs) ? data.gangs : []);
    });

    socket.on("my_gangs_list", (data) => {
      const list = data && Array.isArray(data.gangs) ? data.gangs : [];
      const officialList = data && Array.isArray(data.officialRegionalGangs) ? data.officialRegionalGangs : [];
      window._lastMyGangsList = list;
      window._lastOfficialRegionalGangs = officialList;
      renderPublicGangsList(list, officialList);
    });

    socket.on("gang_logo_uploaded", (data) => {
      v2ShowToast((data && data.message) || "Logo uploaded for review!", 3500);
      if (socket && socket.connected && typeof refreshMyAndJoinedGangs === "function") {
        refreshMyAndJoinedGangs();
      }
    });

    socket.on("custom_gang_renamed", (data) => {
      if (!data || !data.gangCode || !data.name) return;
      if (window.currentGangMeta && window.currentGangMeta.gangCode === data.gangCode) {
        window.currentGangMeta.gangName = data.name;
        updateActiveGangBannerUI(window.currentGangMeta);
        const welcomeH4 = document.querySelector("#v2-feed-welcome-card h4");
        if (welcomeH4) welcomeH4.textContent = `👋 ${window.t ? window.t("gangs.welcome_to", "Welcome to {{name}}", { name: data.name }) : `Welcome to ${data.name}`} ✨`;
      }
      v2ShowToast(window.t ? window.t("gangs.renamed_toast", '✏️ GANG renamed to "{{name}}"!', { name: data.name }) : `✏️ GANG renamed to "${data.name}"!`, 3000);
      if (socket && socket.connected && typeof refreshMyAndJoinedGangs === "function") {
        refreshMyAndJoinedGangs();
      }
    });

    socket.on("gang_room_busy", (data) => {
      showGangBusyModal(data || {});
    });

    socket.on("gang_logo_updated", (data) => {
      if (!data || !data.gangCode) return;
      if (window.currentGangMeta && window.currentGangMeta.gangCode === data.gangCode) {
        window.currentGangMeta.logoStatus = data.logoStatus;
        window.currentGangMeta.logoUrl = data.logoUrl || null;
        if (typeof updateActiveGangBannerUI === "function") {
          updateActiveGangBannerUI(window.currentGangMeta);
        }
        if (data.logoStatus === "approved") {
          v2ShowToast("✅ GANG logo approved & updated!", 3200);
        }
      }
    });

    socket.on("group_joined", (data) => {
      console.log("💬 [Group Chat] Successfully joined group room:", data.roomId);
      activeGroupRoomId = data.roomId;
      activeGroupRoomNumber = data.roomNumber || 1;
      window.activeGroupRoomId = activeGroupRoomId;
      window.activeGroupRoomNumber = activeGroupRoomNumber;
      window._detectedRegionalLanguage = data.detectedRegionalLanguage || null;
      if (data.detectedRegionalLanguage && typeof applyAutoDetectedRegionalLanguage === "function") {
        applyAutoDetectedRegionalLanguage(data.detectedRegionalLanguage);
      }
      liveGroupMsgCounter = 0;
      acquireScreenWakeLock();

      if (data.gangFallback && data.gangFallbackReason) {
        window.currentGangCode = null;
        v2ShowToast(`ℹ️ ${data.gangFallbackReason}`, 4500);
      } else if (data.isCustomGang && data.gangCode) {
        window.currentGangCode = data.gangCode;
        if (typeof recordJoinedGangCode === "function") recordJoinedGangCode(data.gangCode);
      } else {
        window.currentGangCode = null;
      }
      updateActiveGangBannerUI(data);

      if (data.requestedRoomFull) {
        v2ShowToast(window.t ? window.t("chat.room_full_toast", "ℹ️ Group #{{full}} is at full capacity (25/25). Joined Group #{{joined}}!", { full: window.pendingV2RequestedRoom || 1, joined: activeGroupRoomNumber }) : `ℹ️ Group #${window.pendingV2RequestedRoom || 1} is at full capacity (25/25). Joined Group #${activeGroupRoomNumber}!`, 4500);
      }
      window.pendingV2RequestedRoom = null;

      const badge = document.getElementById("v2-group-room-badge");
      if (badge) badge.innerHTML = `<i class="fa-solid fa-comments"></i> ${window.t ? window.t("chat.group_n", "Group #{{n}}", { n: data.roomNumber || 1 }) : `Group #${data.roomNumber || 1}`}`;

      const counter = document.getElementById("v2-group-online-count");
      if (counter) counter.textContent = data.memberCount || 1;

      if (data.nickname) {
        currentNickname = data.nickname;
        localStorage.setItem("hg_user_nickname", currentNickname);
        updateNicknameDisplay(currentNickname);
      }

      // Render initial messages feed
      const feed = document.getElementById("v2-group-messages-feed");
      if (feed) {
        feed.innerHTML = "";
        resetRoomColorMap();

        const welcomeSlot = document.getElementById("v2-group-welcome-slot");
        if (welcomeSlot) {
          welcomeSlot.innerHTML = "";
        }

        const messages = Array.isArray(data.messages) ? data.messages : [];

        let adInjected = false;
        const totalMsgs = messages.length;
        const renderedInviteIds = new Set();

        let lastSenderId = null;
        let lastMsgTime = 0;

        messages.forEach((msg, idx) => {
          try {
            if (msg.type === "call_invite") {
              renderedInviteIds.add(msg.inviteId);
              feed.appendChild(renderCallInviteCard(msg));
              lastSenderId = null;
            } else if (msg.type === "ludo_invite") {
              renderedInviteIds.add(msg.inviteId);
              feed.appendChild(renderLudoInviteCard(msg));
              lastSenderId = null;
            } else if (msg.type === "ludo_winner" || msg.isLudoWinner) {
              feed.appendChild(renderLudoWinnerFeedCard(msg));
              lastSenderId = null;
            } else if (msg.type === "favorite_pill") {
              feed.appendChild(renderFavoritePillRow(msg));
              lastSenderId = null;
            } else if (msg.type === "report_pill") {
              feed.appendChild(renderCommunityReportPillRow(msg));
              lastSenderId = null;
            } else if (msg.type === "app_install_pill") {
              feed.appendChild(renderAppInstallPillRow(msg));
              lastSenderId = null;
            } else if (msg.type === "old_messages_notice") {
              feed.appendChild(renderOldMessagesNoticeRow(msg));
              lastSenderId = null;
            } else if (msg.type === "house_promo_card") {
              feed.appendChild(renderHousePromoFeedCard());
              lastSenderId = null;
            } else {
              const currentSender = msg.nickname || "Stranger";
              const msgTime = msg.timestamp || msg.time || 0;
              const isConsecutive = (
                idx > 0 &&
                lastSenderId !== null &&
                lastSenderId === currentSender &&
                !msg.replyTo &&
                (msgTime === 0 || lastMsgTime === 0 || Math.abs(msgTime - lastMsgTime) < 120000)
              );
              feed.appendChild(renderGroupMessageRow(msg, isConsecutive));
              lastSenderId = currentSender;
              lastMsgTime = msgTime;
            }
            if (messages.length >= 6 && idx === Math.floor(messages.length / 2)) {
              feed.appendChild(renderGroupSafetyCard());
            }
          } catch (errItem) {
            console.warn("⚠️ [Group Chat] Skipped item due to render error:", errItem);
          }
        });

        // 1. Render all active open invites right after the 50 messages + pills
        if (Array.isArray(data.activeInvites)) {
          data.activeInvites.forEach((inv) => {
            try {
              if (!renderedInviteIds.has(inv.inviteId)) {
                feed.appendChild(renderCallInviteCard(inv));
              }
            } catch (errInv) {
              console.warn("⚠️ [Group Chat] Skipped invite render error:", errInv);
            }
          });
        }

        // 2. Inline Welcome Card placed at bottom of feed on every launch (Safety Notice lives in message flow)
        try {
          feed.appendChild(renderWelcomeKnowledgeCard(activeGroupRoomNumber));
        } catch (eCard) {
          console.warn("⚠️ [Group Chat] Welcome card render notice:", eCard);
        }

        // Auto-post invite if user requested upon return, now that room is 100% active
        if (window.pendingAutoInviteMode) {
          const modeToInvite = window.pendingAutoInviteMode;
          window.pendingAutoInviteMode = null;
          request1v1CallInvite(modeToInvite);
        }

        const scrollFeedToBottom = () => {
          if (feed) {
            feed.scrollTop = feed.scrollHeight;
          }
        };
        scrollFeedToBottom();
        requestAnimationFrame(scrollFeedToBottom);
        setTimeout(scrollFeedToBottom, 100);
        setTimeout(scrollFeedToBottom, 300);
        initGroupFeedScrollListener();
        hideGroupScrollBottomBtn();
        ensureInputFieldsVisibility();

        // Auto-start Balloon Pop Mini-Game after 6.5s delay
        if (typeof scheduleBalloonGameAutoStart === "function") {
          scheduleBalloonGameAutoStart();
        }
      }
    });

    socket.on("group_resumed", (data) => {
      console.log("💬 [Group Chat] Resumed group broadcast channel:", data.roomId);
      activeGroupRoomId = data.roomId;
      activeGroupRoomNumber = data.roomNumber || 1;
      window.activeGroupRoomId = activeGroupRoomId;
      window.activeGroupRoomNumber = activeGroupRoomNumber;

      const badge = document.getElementById("v2-group-room-badge");
      if (badge) badge.innerHTML = `<i class="fa-solid fa-comments"></i> Group #${data.roomNumber || 1}`;

      const counter = document.getElementById("v2-group-online-count");
      if (counter && data.memberCount) counter.textContent = data.memberCount;

      const feed = document.getElementById("v2-group-messages-feed");
      if (feed && Array.isArray(data.messages)) {
        feed.innerHTML = "";
        resetRoomColorMap();

        const renderedInviteIds = new Set();
        data.messages.forEach((msg) => {
          if (msg.type === "call_invite") {
            renderedInviteIds.add(msg.inviteId);
            feed.appendChild(renderCallInviteCard(msg));
          } else if (msg.type === "ludo_invite") {
            renderedInviteIds.add(msg.inviteId);
            feed.appendChild(renderLudoInviteCard(msg));
          } else if (msg.type === "ludo_winner" || msg.isLudoWinner) {
            feed.appendChild(renderLudoWinnerFeedCard(msg));
          } else if (msg.type === "favorite_pill") {
            feed.appendChild(renderFavoritePillRow(msg));
          } else if (msg.type === "report_pill") {
            feed.appendChild(renderCommunityReportPillRow(msg));
          } else if (msg.type === "app_install_pill") {
            feed.appendChild(renderAppInstallPillRow(msg));
          } else if (msg.type === "old_messages_notice") {
            feed.appendChild(renderOldMessagesNoticeRow(msg));
          } else if (msg.type === "house_promo_card") {
            feed.appendChild(renderHousePromoFeedCard());
          } else {
            const row = renderGroupMessageRow(msg, false);
            feed.appendChild(row);
          }
        });

        if (Array.isArray(data.activeInvites)) {
          data.activeInvites.forEach((inv) => {
            if (!renderedInviteIds.has(inv.inviteId)) {
              feed.appendChild(renderCallInviteCard(inv));
            }
          });
        }

        feed.appendChild(renderWelcomeKnowledgeCard(activeGroupRoomNumber));
        feed.scrollTop = feed.scrollHeight;
        hideGroupScrollBottomBtn();
        ensureInputFieldsVisibility();
      }
    });

    socket.on("group_member_count", (data) => {
      const counter = document.getElementById("v2-group-online-count");
      if (counter && data && data.memberCount) {
        counter.textContent = data.memberCount;
      }
      if (data && typeof data.memberCount === "number" && typeof updatePrivateGangInviteGate === "function") {
        updatePrivateGangInviteGate(data.memberCount, null);
      }
    });

    socket.on("user_joined_group", (data) => {
      // Join notification pill replaced by server-side Auto-Hi greeting message (10m cooldown / 3h activity guard)
      return;
    });

    socket.on("nickname_updated", (data) => {
      if (data && data.nickname) {
        const pendingSrc = window.__pendingNickChangeSource || null;
        window.__pendingNickChangeSource = null;
        if (pendingSrc && !data.autoAdjusted) {
          localStorage.setItem("hg_nick_last_changed", String(data.lastChangedAt || Date.now()));
        }
        currentNickname = data.nickname;
        localStorage.setItem("hg_user_nickname", currentNickname);
        updateNicknameDisplay(currentNickname);
        if (pendingSrc === "modal") {
          closeNicknameModal();
        } else if (pendingSrc === "settings") {
          showDockHint(window.t ? window.t("nick.saved_as", "✨ Account Name saved as: {{name}}", { name: currentNickname }) : `✨ Account Name saved as: ${currentNickname}`, "info", 3000);
          closeV2SettingsModal();
        }
        if (data.autoAdjusted) {
          v2ShowToast(window.t ? window.t("nick.taken_adjusted", 'ℹ️ "{{orig}}" was taken, so your name was set to "{{name}}".', { orig: data.originalNickname || "Name", name: data.nickname }) : `ℹ️ "${data.originalNickname || 'Name'}" was taken, so your name was set to "${data.nickname}".`);
        }
      }
    });

    socket.on("nickname_error", (data) => {
      const pendingSrc = window.__pendingNickChangeSource || null;
      window.__pendingNickChangeSource = null;
      if (data && (data.lastChangedAt || data.cooldownRemainingMs)) {
        const syncedLastChanged = data.lastChangedAt || (Date.now() - Math.max(0, NICKNAME_CHANGE_COOLDOWN_MS - data.cooldownRemainingMs));
        localStorage.setItem("hg_nick_last_changed", String(syncedLastChanged));
        if (typeof updateNickModalCooldownUI === "function") updateNickModalCooldownUI();
        if (typeof updateSettingsNickCooldownUI === "function") updateSettingsNickCooldownUI();
        if (typeof updateNicknameDisplay === "function") updateNicknameDisplay(currentNickname);
      }
      if (data && data.message) {
        const nickErrMsg = (data.i18nKey && window.t) ? window.t(data.i18nKey, data.message, data.i18nParams) : data.message;
        if (pendingSrc === "modal") {
          setNickInlineError("v2-nick-inline-error", "v2-input-new-nick", nickErrMsg);
        } else if (pendingSrc === "settings") {
          setNickInlineError("v2-settings-nick-error", "v2-settings-nick-input", nickErrMsg);
        }
        v2ShowToast(data.message);
      }
    });

    socket.on("user_profile_updated", (data) => {
      if (data && typeof handleUserProfileUpdated === "function") {
        handleUserProfileUpdated(data);
      }
    });

    socket.on("user_profile_card_data", (data) => {
      if (!data) return;
      const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
      if (myUid && data.targetUid === myUid) {
        window.__myLatestCrownData = {
          crownTier: data.crownTier || "none",
          isVip: Boolean(data.isVip),
          favoritesCap: data.favoritesCap || 5,
          crownPoints: typeof data.crownPoints === "number" ? data.crownPoints : 0
        };
        if (typeof renderSettingsCrownLadder === "function") {
          renderSettingsCrownLadder(window.__myLatestCrownData.crownTier, window.__myLatestCrownData.crownPoints, window.__myLatestCrownData.isVip);
        }
        if (typeof updateFavoritesUI === "function") {
          updateFavoritesUI();
        }
      }
      const profileModal = document.getElementById("v2-user-profile-modal");
      if (profileModal && !profileModal.classList.contains("hidden") && typeof renderUserProfileCardModal === "function") {
        renderUserProfileCardModal(data);
      }
    });

    socket.on("crown_level_up", (data) => {
      if (!data) return;
      window.__myLatestCrownData = {
        crownTier: data.newTier || "none",
        isVip: Boolean(data.isVip),
        favoritesCap: data.favoritesCap || 5,
        crownPoints: typeof data.crownPoints === "number" ? data.crownPoints : 0
      };
      if (typeof renderSettingsCrownLadder === "function") {
        renderSettingsCrownLadder(window.__myLatestCrownData.crownTier, window.__myLatestCrownData.crownPoints, window.__myLatestCrownData.isVip);
      }
      if (typeof updateFavoritesUI === "function") updateFavoritesUI();
      if (typeof showCrownLevelUpPill === "function") showCrownLevelUpPill(data);
    });

    socket.on("daily_streak_reward", (data) => {
      if (!data) return;
      window.__myLatestCrownData = Object.assign({}, window.__myLatestCrownData || {}, {
        crownTier: data.crownTier || (window.__myLatestCrownData && window.__myLatestCrownData.crownTier) || "none",
        crownPoints: typeof data.crownPoints === "number" ? data.crownPoints : 0
      });
      if (typeof showDailyStreakPill === "function") showDailyStreakPill(data);
    });

    socket.on("favorite_online_alert", (data) => {
      if (data && (data.targetNick || data.message)) {
        const savedNick = data.targetNick || "Friend";
        triggerFavoriteOnlineNotification(savedNick, data);
      }
    });

    socket.on("favorite_success", (data) => {
      if (data && data.targetUid) {
        updateAllStarButtonsInDom(data.targetUid, true);
      }
    });

    socket.on("favorite_error", (data) => {
      if (data && data.message) {
        v2ShowToast(data.message);
      }
    });

    socket.on("unfavorite_success", (data) => {
      if (data && data.targetUid) {
        updateAllStarButtonsInDom(data.targetUid, false);
      }
    });

    socket.on("clear_all_favorites_success", () => {
      console.log("⭐ [Favorites] All favorites successfully cleared from server.");
    });

    socket.on("new_group_msg", (msg) => {
      if (inCall) return;
      const feed = document.getElementById("v2-group-messages-feed");
      if (feed) {
        // Anti-Duplication Defense: Drop consecutive identical install pills
        if (msg && msg.type === "app_install_pill") {
          const installNick = (msg.nickname || msg.nick || "").trim().toLowerCase();
          const lastEl = feed.lastElementChild;
          if (lastEl && lastEl.classList.contains("v2-group-install-pill-wrap")) {
            const existingText = (lastEl.textContent || "").toLowerCase();
            if (installNick && existingText.includes(installNick)) {
              console.log(`🛡️ [Feed] Dropped duplicate incoming install pill for ${msg.nickname}`);
              return;
            }
          }
        }

        // Anti-Duplication Defense: Drop consecutive identical favorite pills
        if (msg && msg.type === "favorite_pill") {
          const targetNick = (msg.targetNick || msg.nickname || msg.nick || "").trim().toLowerCase();
          const lastEl = feed.lastElementChild;
          if (lastEl && lastEl.classList.contains("v2-group-favorite-pill-wrap")) {
            const existingText = (lastEl.textContent || "").toLowerCase();
            if (targetNick && existingText.includes(targetNick)) {
              console.log(`🛡️ [Feed] Dropped duplicate incoming favorite pill for ${targetNick}`);
              return;
            }
          }
        }

        const isNearBottom = isGroupFeedNearBottom(180);
        const isSelf = (socket && socket.id && msg.senderId === socket.id) || (msg.nickname === currentNickname);

        // If user was locked waiting for a reply and someone else replied, release the lock immediately!
        if (!isSelf && groupLockTimer && groupLockType === "consecutive") {
          clearGroupLock();
        }

        // Check if previous element in feed was a message from the same sender
        let isConsecutive = false;
        const lastRow = feed.lastElementChild;
        if (lastRow && lastRow.classList.contains("v2-group-msg-row") && !lastRow.classList.contains("game-challenge") && !msg.replyTo) {
          const lastSender = lastRow.getAttribute("data-sender-id");
          const currentSender = msg.nickname || "Stranger";
          const lastTime = parseInt(lastRow.getAttribute("data-msg-time"), 10) || 0;
          const now = Date.now();
          if (lastSender && currentSender && lastSender === currentSender && (lastTime === 0 || Math.abs(now - lastTime) < 120000)) {
            isConsecutive = true;
          }
        }

        const row = renderGroupMessageRow(msg, isConsecutive);
        feed.appendChild(row);
        if (!inCall) {
          if (msg && msg.type === "favorite_pill") {
            playAudioChime("star");
            triggerHapticPulse([40, 60, 40]);
          } else {
            playAudioChime("msg");
          }
        }
        if (!msg || (!msg.type || msg.type === "text" || msg.type === "sticker" || msg.type === "gif")) {
          liveGroupMsgCounter++;
          console.log(`💬 [In-Feed Pacing] Message count: ${liveGroupMsgCounter}`);
          // Every 10 messages: Inject Safety & Fraud Advisory Card
          if (liveGroupMsgCounter % 10 === 0) {
            feed.appendChild(renderGroupSafetyCard());
            console.log(`🛡️ [Group Feed Safety] Injected Safety Advisory at message ${liveGroupMsgCounter}`);
          }
          if (liveGroupMsgCounter % 15 === 0) {
            handleInFeedPacingInjection(feed, liveGroupMsgCounter);
          }
        }

        if (isNearBottom) {
          while (feed.children.length > 100 && feed.firstElementChild) {
            feed.removeChild(feed.firstElementChild);
          }
        }

        const scrollToLatest = (smooth = false) => {
          if (isSelf || isNearBottom) {
            if (smooth) {
              feed.scrollTo({ top: feed.scrollHeight, behavior: "smooth" });
            } else {
              feed.scrollTop = feed.scrollHeight;
            }
            hideGroupScrollBottomBtn();
          } else {
            showGroupScrollBottomBtn();
          }
        };

        // Immediate scroll to bottom
        scrollToLatest(true);
        requestAnimationFrame(() => scrollToLatest(false));
        setTimeout(() => scrollToLatest(true), 60);
        setTimeout(() => scrollToLatest(false), 200);

        // For stickers/images, also ensure exact bottom scroll when loaded
        const mediaImg = row.querySelector("img");
        if (mediaImg) {
          mediaImg.addEventListener("load", () => {
            if (isSelf || isNearBottom) {
              feed.scrollTop = feed.scrollHeight;
              hideGroupScrollBottomBtn();
            }
          }, { once: true });
        }
      }
    });

    socket.on("new_group_reaction", (data) => {
      if (inCall) return;
      const msgRow = document.getElementById(`msg-${data.messageId}`);
      if (msgRow) {
        let reactionsRow = msgRow.querySelector(".v2-msg-reactions-row");
        if (!reactionsRow) {
          reactionsRow = document.createElement("div");
          reactionsRow.className = "v2-msg-reactions-row";
          msgRow.appendChild(reactionsRow);
        }
        let found = false;
        reactionsRow.querySelectorAll(".v2-reaction-chip").forEach((chip) => {
          if (chip.textContent.includes(data.emoji)) {
            const count = parseInt(chip.textContent.replace(data.emoji, "").trim()) || 0;
            chip.textContent = `${data.emoji} ${count + 1}`;
            chip.style.transform = "scale(1.25)";
            setTimeout(() => { chip.style.transform = "scale(1)"; }, 200);
            found = true;
          }
        });
        if (!found) {
          const newChip = document.createElement("span");
          newChip.className = "v2-reaction-chip";
          newChip.textContent = `${data.emoji} 1`;
          newChip.onclick = () => quickSendReaction(data.messageId, data.emoji);
          reactionsRow.appendChild(newChip);
        }
      }
    });

    socket.on("new_call_invite", (invite) => {
      if (inCall) return;
      let isSelf = (socket && socket.id && invite.inviterSocketId === socket.id);
      if (typeof isMyRecentInviteId === "function" && isMyRecentInviteId(invite.inviteId)) {
        isSelf = true;
      }
      if (isSelf) {
        if (typeof saveMyRecentInviteId === "function") {
          saveMyRecentInviteId(invite.inviteId);
        } else {
          try { sessionStorage.setItem("hg_my_recent_invite", invite.inviteId); } catch (e) { }
        }
        if (typeof startActiveInviteCooldown === "function") {
          startActiveInviteCooldown(invite.inviteId, invite.createdAt || Date.now(), invite.mode);
        }
        const modeUpper = window.t ? window.t("invite.mode_" + invite.mode, invite.mode.toUpperCase()) : invite.mode.toUpperCase();
        v2ShowToast(window.t ? window.t("invite.live_toast", "🚀 Private {{mode}} Invite live in group!", { mode: modeUpper }) : `🚀 Private ${invite.mode.toUpperCase()} Invite live in group!`);
      }
      const feed = document.getElementById("v2-group-messages-feed");
      if (feed) {
        if (!document.getElementById(`card-${invite.inviteId}`)) {
          const isNearBottom = isGroupFeedNearBottom(120);
          feed.appendChild(renderCallInviteCard(invite));
          if (!inCall) playAudioChime("msg");
          if (isNearBottom) {
            feed.scrollTop = feed.scrollHeight;
            hideGroupScrollBottomBtn();
          } else {
            showGroupScrollBottomBtn();
          }
        }
      }
    });

    socket.on("call_invite_taken", (data) => {
      const card = document.getElementById(`card-${data.inviteId}`);
      if (card) {
        markInviteBubbleAsJoined(card, data.takerName);
      }
      if (typeof isMyRecentInviteId === "function" && isMyRecentInviteId(data.inviteId)) {
        // Clear lingering mode/duration so 40s audio or 60s video does not carry over to return cooldown
        try {
          sessionStorage.removeItem("hg_active_invite_mode");
          sessionStorage.removeItem("hg_active_invite_duration_ms");
        } catch (e) { }
      }
    });

    socket.on("call_invite_cancelled", (data) => {
      const card = document.getElementById(`card-${data.inviteId}`);
      if (card) {
        let isSelf = (socket && socket.id && data.inviterSocketId === socket.id);
        if (typeof isMyRecentInviteId === "function" && isMyRecentInviteId(data.inviteId)) {
          isSelf = true;
        } else {
          try {
            const mySaved = sessionStorage.getItem("hg_my_recent_invite");
            if (mySaved && mySaved === data.inviteId) isSelf = true;
          } catch (e) { }
        }
        const mode = card.getAttribute("data-invite-mode") || "text";
        handleExpiredInviteBubble(card, data.inviteId, mode, isSelf);
      }
    });

    // Ludo Multiplayer Socket Listeners for Group Lobby
    socket.on("new_ludo_invite", (invite) => {
      if (!invite || !invite.inviteId) return;
      const feed = document.getElementById("v2-group-messages-feed");
      if (feed && !document.getElementById(`ludo-card-${invite.inviteId}`)) {
        const isNearBottom = isGroupFeedNearBottom(120);
        feed.appendChild(renderLudoInviteCard(invite));
        if (!inCall) playAudioChime("msg");
        if (isNearBottom) {
          feed.scrollTop = feed.scrollHeight;
          hideGroupScrollBottomBtn();
        } else {
          showGroupScrollBottomBtn();
        }
      }
    });

    socket.on("ludo_slot_updated", (data) => {
      if (!data || !data.inviteId) return;
      const card = document.getElementById(`ludo-card-${data.inviteId}`);
      if (card) {
        const invData = card.__ludoInviteData || {};
        invData.joinedPlayers = data.joinedPlayers;
        invData.maxPlayers = data.maxPlayers;
        const newCard = renderLudoInviteCard(invData);
        card.replaceWith(newCard);
      }
    });

    socket.on("ludo_invite_filled", (data) => {
      if (!data || !data.inviteId) return;
      const card = document.getElementById(`ludo-card-${data.inviteId}`);
      if (card) {
        // Game started: fade out and hide from group feed ("hide avvaali")
        card.classList.add("fade-out");
        setTimeout(() => { if (card.parentNode) card.remove(); }, 350);
      }
    });

    socket.on("ludo_invite_expired", (data) => {
      if (!data || !data.inviteId) return;
      const card = document.getElementById(`ludo-card-${data.inviteId}`);
      if (card) {
        card.classList.add("expired");
        const actionArea = card.querySelector(".v2-ludo-card-action-area");
        if (actionArea) {
          actionArea.innerHTML = `<div class="v2-btn-join-ludo-action disabled"><i class="fa-solid fa-clock"></i> ${window.t ? window.t("ludo.expired_no_players", "Expired: No players joined") : "Expired: No players joined"}</div>`;
        }
      }
    });

    socket.on("ludo_turn_missed", (data) => {
      if (typeof v2ShowToast === "function") {
        const who = data.nickname || data.color;
        v2ShowToast(window.t ? window.t("ludo.turn_missed", "⚠️ {{name}} missed their turn! (Strike {{n}}/{{max}})", { name: who, n: data.missedTurns, max: data.maxMisses }) : `⚠️ ${who} missed their turn! (Strike ${data.missedTurns}/${data.maxMisses})`);
      }
    });

    socket.on("ludo_invite_cancelled", (data) => {
      if (!data || !data.inviteId) return;
      const card = document.getElementById(`ludo-card-${data.inviteId}`);
      if (card) {
        card.classList.add("fade-out");
        setTimeout(() => { if (card.parentNode) card.remove(); }, 400);
      }
    });

    socket.on("call_invite_error", (data) => {
      v2ShowToast(`⚠️ ${data.message || "Invite error"}`);
      if (data && typeof data.remainingSec === "number") {
        if (typeof syncClientCooldownRemaining === "function") {
          syncClientCooldownRemaining(data.remainingSec);
        }
      }
    });

    socket.on("group_message_error", (data) => {
      const msg = data?.message || "⚠️ Message error";
      if (msg.includes("consecutive messages") || msg.includes("wait 20s")) {
        // Direct core input lock - stops directly at the input field without redundant floating popups
        startGroupLockCountdown(20, false);
      } else {
        showDockHint(msg, "warn", 4000);
      }
    });

    socket.on("chat_message_error", (data) => {
      showDockHint(data?.message || "⚠️ Message error", "warn", 4000);
    });

    socket.on("group_rate_limited", (data) => {
      showDockHint(`⏳ ${data.message || "Slow down!"}`, "warn", 2500);
    });

    socket.on("group_muted", (data) => {
      const sec = data?.remainingSec || 120;
      window.__groupMutedUntil = Date.now() + (sec * 1000);
      const isCommunity = Boolean(data?.isCommunityMute);
      startGroupLockCountdown(sec, true, isCommunity);
      if (data?.message) {
        const muteMsg = (data.i18nKey && window.t) ? window.t(data.i18nKey, data.message, data.i18nParams) : data.message;
        showDockHint(muteMsg, "warn", 6000);
        v2ShowToast(muteMsg);
      }
    });

    socket.on("group_message_hidden", (data) => {
      if (!data || !data.id) return;
      const msgRow = document.getElementById(`msg-${data.id}`);
      if (msgRow) {
        const bubble = msgRow.querySelector(".v2-msg-bubble");
        if (bubble) {
          const reply = bubble.querySelector(".v2-bubble-reply-quote");
          const replyHtml = reply ? reply.outerHTML : "";
          bubble.innerHTML = `${replyHtml}<span class="v2-msg-hidden-notice"><i class="fa-solid fa-eye-slash"></i> ${window.t ? window.t("chat.msg_removed_reports", "Message removed by community reports") : "Message removed by community reports"}</span>`;
          bubble.style.opacity = "0.7";
        }
      }
    });

    socket.on("group_report_ack", (data) => {
      if (!data || !data.messageId) return;
      const btn = document.getElementById(`group-report-btn-${data.messageId}`);
      if (btn) {
        btn.classList.add("reported");
        btn.title = window.t ? window.t("chat.reported", "Reported") : "Reported";
      }
    });

    socket.on("group_report_warning", (data) => {
      if (!data || !data.message) return;
      v2ShowToast(data.message, 6000);
      showDockHint(data.message, "danger", 7000);
      updateGroupStrikeIndicator(data.strike || 1, data.maxStrikes || 3);
    });

    socket.on("my_pending_poll", (data) => {
      window._myPendingPoll = data && data.poll ? data.poll : null;
      if (typeof renderGroupPollModalState === "function") renderGroupPollModalState();
    });

    socket.on("group_poll_submitted", (data) => {
      if (!data) return;
      if (data.status === "pending" && data.poll) {
        window._myPendingPoll = data.poll;
      } else {
        window._myPendingPoll = null;
      }
      if (typeof closeGroupPollModal === "function") closeGroupPollModal();
      v2ShowToast(data.message || "📊 Poll submitted!", 4500);
    });

    socket.on("group_poll_deleted", (data) => {
      window._myPendingPoll = null;
      if (typeof renderGroupPollModalState === "function") renderGroupPollModalState();
      if (typeof loadMyPollsInSettings === "function" && !document.getElementById("v2-settings-modal")?.classList.contains("hidden")) {
        loadMyPollsInSettings();
      }
      v2ShowToast((data && data.message) || "🗑️ Pending poll deleted.", 3000);
    });

    socket.on("geo_language_detected", (data) => {
      if (!data || !data.language) return;
      window._detectedRegionalLanguage = data.language;
      if (typeof applyAutoDetectedRegionalLanguage === "function") {
        applyAutoDetectedRegionalLanguage(data.language);
      }
    });

    socket.on("my_polls_list", (data) => {
      if (typeof renderMyPollsInSettings === "function") {
        renderMyPollsInSettings((data && data.polls) || []);
      }
    });

    socket.on("user_public_polls_list", (data) => {
      if (typeof renderUserPublicPollsAccordion === "function") {
        renderUserPublicPollsAccordion(data);
      }
    });

    socket.on("group_poll_reposted", (data) => {
      v2ShowToast((data && data.message) || "🔁 Poll reposted to chat with existing votes!", 3500);
      if (typeof loadMyPollsInSettings === "function" && !document.getElementById("v2-settings-modal")?.classList.contains("hidden")) {
        loadMyPollsInSettings();
      }
    });

    socket.on("group_poll_error", (data) => {
      const errMsg = (data && data.i18nKey && window.t) ? window.t(data.i18nKey, data.message || "Failed to submit poll.", data.i18nParams) : ((window.translateUiText && data && data.message) ? window.translateUiText(data.message) : ((data && data.message) || "Failed to submit poll."));
      const errEl = document.getElementById("v2-poll-error-msg");
      if (errEl && !document.getElementById("v2-group-poll-modal")?.classList.contains("hidden")) {
        errEl.textContent = errMsg;
        errEl.classList.remove("hidden");
      } else {
        v2ShowToast(errMsg, 4000);
      }
    });

    socket.on("group_poll_updated", (data) => {
      if (!data || !data.pollId) return;
      if (typeof updateRenderedPollCard === "function") updateRenderedPollCard(data);
    });

    socket.on("group_poll_reviewed", (data) => {
      if (!data) return;
      window._myPendingPoll = null;
      if (data.status === "approved") {
        v2ShowToast(window.t ? window.t("poll.approved_toast", '🎉 Your poll "{{q}}" was approved! +{{pts}} Crown pts', { q: data.question, pts: data.bonusPts || 15 }) : `🎉 Your poll "${data.question}" was approved! +${data.bonusPts || 15} Crown pts`, 5000);
      } else if (data.status === "rejected") {
        const reason = data.rejectReason || (window.t ? window.t("poll.rejected_default", "Did not meet guidelines") : "Did not meet guidelines");
        v2ShowToast(window.t ? window.t("poll.rejected_toast", "⚠️ Poll declined: {{reason}}", { reason }) : `⚠️ Poll declined: ${reason}`, 5000);
      }
    });

    socket.on("group_poll_report_ack", (data) => {
      if (!data || !data.pollId) return;
      const btn = document.getElementById(`group-poll-report-btn-${data.pollId}`);
      if (btn) {
        btn.classList.add("reported");
        btn.title = window.t ? window.t("chat.reported", "Reported") : "Reported";
      }
      v2ShowToast(data.autoRemoved ? (window.t ? window.t("poll.auto_removed_toast", "🛡️ Poll removed after community reports.") : "🛡️ Poll removed after community reports.") : (window.t ? window.t("poll.reported_toast", "🚩 Poll reported for review.") : "🚩 Poll reported for review."), 3500);
    });
  } catch (err) {
    console.error("Socket.io initialization error:", err);
    if (typeof window.logAppError === "function") {
      window.logAppError(err.message || String(err), "socket_init_error", 0);
    }
  }
}

function formatRemainingLockTime(sec) {
  if (sec >= 3600) {
    const h = Math.floor(sec / 3600);
    const m = Math.ceil((sec % 3600) / 60);
    return `${h}h ${m}m`;
  } else if (sec >= 60) {
    return `${Math.ceil(sec / 60)}m`;
  } else {
    return `${sec}s`;
  }
}

let groupLockTimer = null;
let groupLockType = null; // 'mute' | 'consecutive'
let groupIsCommunityMute = false;

function startGroupLockCountdown(initialSec, isHardMute = false, isCommunityMute = false) {
  if (groupLockTimer) {
    clearInterval(groupLockTimer);
    groupLockTimer = null;
  }
  groupLockType = isHardMute ? "mute" : "consecutive";
  groupIsCommunityMute = Boolean(isCommunityMute);

  const input = document.getElementById("v2-group-input-field");
  const sendBtn = document.getElementById("v2-btn-group-send");
  const attachBtn = document.getElementById("v2-btn-open-1v1-drawer");
  const defaultPlaceholder = "Share your thoughts, feelings or day...";

  let remaining = Math.max(1, Math.round(initialSec));

  const updatePlaceholder = () => {
    if (!input) return;
    if (groupIsCommunityMute) {
      input.placeholder = window.t ? window.t("chat.restricted_community", "🔇 Restricted by community ({{time}})...", { time: formatRemainingLockTime(remaining) }) : `🔇 Restricted by community (${formatRemainingLockTime(remaining)})...`;
    } else if (isHardMute) {
      input.placeholder = window.t ? window.t("chat.muted_spam", "🔇 Muted for spamming ({{time}})...", { time: formatRemainingLockTime(remaining) }) : `🔇 Muted for spamming (${formatRemainingLockTime(remaining)})...`;
    } else {
      input.placeholder = window.t ? window.t("chat.wait_reply", "⏳ Please wait for reply ({{sec}}s)...", { sec: remaining }) : `⏳ Please wait for reply (${remaining}s)...`;
    }
  };

  if (input) {
    input.disabled = true;
    updatePlaceholder();
  }
  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.style.opacity = "0.5";
    sendBtn.style.cursor = "not-allowed";
  }
  if (attachBtn) {
    attachBtn.disabled = true;
  }
  if (typeof closeV2CallDrawer === "function") {
    closeV2CallDrawer();
  }

  groupLockTimer = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      clearGroupLock();
      if (isHardMute || groupIsCommunityMute) {
        showDockHint("🔊 You are unmuted. Please chat politely!", "info", 3000);
      }
    } else {
      updatePlaceholder();
    }
  }, 1000);
}

function clearGroupLock() {
  if (groupLockTimer) {
    clearInterval(groupLockTimer);
    groupLockTimer = null;
  }
  groupLockType = null;
  groupIsCommunityMute = false;
  window.__groupMutedUntil = 0;

  const input = document.getElementById("v2-group-input-field");
  const sendBtn = document.getElementById("v2-btn-group-send");
  const attachBtn = document.getElementById("v2-btn-open-1v1-drawer");
  const defaultPlaceholder = "Share your thoughts, feelings or day...";

  if (input) {
    input.disabled = false;
    input.placeholder = defaultPlaceholder;
  }
  if (sendBtn) {
    sendBtn.disabled = false;
    sendBtn.style.opacity = "";
    sendBtn.style.cursor = "";
  }
  if (attachBtn) {
    attachBtn.disabled = false;
  }
}

function startGroupMuteCountdown(initialSec) {
  startGroupLockCountdown(initialSec, true);
}

function removeElementById(id) {
  const elem = document.getElementById(id);
  if (elem) elem.remove();
}

let privateChatMsgCounter = 0;
let privateChatPwaInjected = false;
let privateChatAdInjected = false;
let privateChatPromoInjected = false;
let currentStrangerPartnerName = "Stranger";
let is1v1CallInitiator = false;
let v2GamesPrompted = { rps: false, balloon: false };
let last15CardInjectedAtMsg = -1;
let last12CardInjectedAtMsg = -1;
let v2RpsDeclined = false;
let v2RpsMatchCompleted = false;
let v2RpsCompletedAtMsg = -1;
let v21v1BalloonResultPosted = false;

if (typeof window !== "undefined") {
  Object.defineProperty(window, "privateChatMsgCounter", {
    get() { return privateChatMsgCounter; },
    set(v) { privateChatMsgCounter = v; },
    configurable: true
  });
  Object.defineProperty(window, "v2GamesPrompted", {
    get() { return v2GamesPrompted; },
    set(v) { v2GamesPrompted = v; },
    configurable: true
  });
  Object.defineProperty(window, "last12CardInjectedAtMsg", {
    get() { return last12CardInjectedAtMsg; },
    set(v) { last12CardInjectedAtMsg = v; },
    configurable: true
  });
  Object.defineProperty(window, "v2RpsMatchCompleted", {
    get() { return v2RpsMatchCompleted; },
    set(v) { v2RpsMatchCompleted = v; },
    configurable: true
  });
  Object.defineProperty(window, "v2RpsDeclined", {
    get() { return v2RpsDeclined; },
    set(v) { v2RpsDeclined = v; },
    configurable: true
  });
}

/**
 * Clear Chat History for New Stranger Match
 */
function clearChatHistory() {
  if (el.chatMessages) {
    el.chatMessages.innerHTML = '<div class="v2-chat-spacer"></div>';
  }
  privateChatMsgCounter = 0;
  privateChatPwaInjected = false;
  privateChatAdInjected = false;
  privateChatPromoInjected = false;
  last15CardInjectedAtMsg = -1;
  last12CardInjectedAtMsg = -1;
  v2RpsDeclined = false;
  v2RpsMatchCompleted = false;
  v2RpsCompletedAtMsg = -1;
  v21v1BalloonResultPosted = false;
  if (typeof reset1v1GamePacing === "function") reset1v1GamePacing();
  if (typeof cancelV2ChatReply === "function") cancelV2ChatReply();
  if (el.chatInput) {
    el.chatInput.value = "Hi 👋";
    if (typeof autoGrowChatInput === "function") autoGrowChatInput();
  }
}

/**
 * Contextual Mode-Specific Footer Toolbar Controller
 */
function updateToolbarForMode(stageState) {
  if (!el.toolbar) initDOMElements();
  if (!el.toolbar) return;

  const btnMute = document.getElementById("v2-btn-mute");
  const btnCam = document.getElementById("v2-btn-cam");
  const btnSettings = document.getElementById("v2-btn-settings");
  const btnEnd = document.getElementById("v2-btn-end");
  const btnChatNext = document.getElementById("v2-btn-chat-next");

  const voiceBar = document.getElementById("v2-voice-selector-bar");

  if (stageState === "idle" || stageState === "searching" || currentChatMode === "text") {
    // In Text Mode, idle, or searching stages, hide the floating bottom toolbar completely!
    // Text Mode uses integrated inline action buttons inside the chat input bar.
    el.toolbar.classList.add("hidden");
    if (voiceBar) voiceBar.classList.add("hidden");

    if (currentChatMode === "text" && (stageState === "active" || stageState === "connected")) {
      if (btnChatNext) btnChatNext.classList.remove("hidden");
    } else {
      if (btnChatNext) btnChatNext.classList.add("hidden");
    }
    return;
  }

  // Audio / Video Modes: Show floating toolbar with Mic/Cam controls
  el.toolbar.classList.remove("hidden");
  if (voiceBar) {
    // Voice Persona bar is ONLY for Audio Mode (anonymous 1v1 audio calls). Never show on Video Call screen!
    if (currentChatMode === "audio") {
      voiceBar.classList.remove("hidden");
    } else {
      voiceBar.classList.add("hidden");
    }
  }
  if (btnChatNext) btnChatNext.classList.add("hidden");

  if (currentChatMode === "audio") {
    // Audio Mode: Show Mic, hide Cam & End!
    if (btnMute) btnMute.classList.remove("hidden");
    if (btnCam) btnCam.classList.add("hidden");
    if (btnEnd) btnEnd.classList.add("hidden");
  } else {
    // Video Mode: Show Mic & Cam controls, hide End!
    if (btnMute) btnMute.classList.remove("hidden");
    if (btnCam) btnCam.classList.remove("hidden");
    if (btnEnd) btnEnd.classList.add("hidden");
  }

  // Ensure button visual state accurately mirrors active media track status
  syncAudioMuteUI();
  syncVideoCamUI();
}

/**
 * Stage 1: Mode Selection & 1-Click Launch
 */
function v2SelectModeAndStart(mode) {
  currentChatMode = mode;
  console.log(`🌐 [v2 Mode Selected]: ${mode}`);
  trackV2Event("v2_mode_selected", { mode: mode });


  v2HandleStartOrNext();
}

/**
 * System Chat Stream Connection & Disconnection Card Renderer
 */
function appendSystemCard(type, text) {
  if (!el.chatMessages) initDOMElements();
  if (!el.chatMessages) return;

  const wrapper = document.createElement("div");
  wrapper.className = "v2-sys-msg-wrapper";

  const card = document.createElement("div");
  card.className = `v2-sys-card ${type}`;
  card.innerHTML = `<span>${text}</span>`;

  wrapper.appendChild(card);
  el.chatMessages.appendChild(wrapper);
  setTimeout(() => {
    if (el.chatMessages) el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
  }, 30);
}

/**
 * 1v1 Legal Advisory & Anti-Doxxing Warning Card
 */
function appendSafetyWarningCard() {
  if (!el.chatMessages) initDOMElements();
  if (!el.chatMessages) return;

  const wrapper = document.createElement("div");
  wrapper.className = "v2-sys-msg-wrapper";

  const card = document.createElement("div");
  card.className = "v2-sys-card safety-warning";
  card.setAttribute("role", "alert");
  card.innerHTML = `
    <div class="v2-safety-header">
      <div class="v2-safety-badge">
        <i class="fa-solid fa-shield-halved text-amber-400"></i> ${window.t ? window.t("safety.title", "Safety Notice") : "Safety Notice"}
      </div>
    </div>
    <div class="v2-safety-body">
      <div class="v2-safety-notice-line">
        <span class="v2-safety-bullet">•</span>
        <span>${window.t ? window.t("safety.line1", "<strong>Do Not Trust:</strong> Phone numbers and social media IDs shared by strangers may be fake.") : "<strong>Do Not Trust:</strong> Phone numbers and social media IDs shared by strangers may be fake."}</span>
      </div>
      <div class="v2-safety-notice-line">
        <span class="v2-safety-bullet">•</span>
        <span>${window.t ? window.t("safety.line2", "<strong>Stay Safe:</strong> Calling or messaging them can pull you into scams or police/legal trouble.") : "<strong>Stay Safe:</strong> Calling or messaging them can pull you into scams or police/legal trouble."}</span>
      </div>
    </div>
  `;

  wrapper.appendChild(card);
  el.chatMessages.appendChild(wrapper);
  setTimeout(() => {
    if (el.chatMessages) el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
  }, 40);
}
window.appendSafetyWarningCard = appendSafetyWarningCard;

let matchCount = 0;
const ADSTERRA_TIMESTAMPS_KEY_V2 = "v2_adsterra_impression_timestamps";

function recordV2AdsterraImpression() {
  try {
    const raw = localStorage.getItem(ADSTERRA_TIMESTAMPS_KEY_V2);
    const arr = raw ? JSON.parse(raw) : [];
    const now = Date.now();
    const valid = Array.isArray(arr) ? arr.filter((ts) => now - ts < 3600000) : [];
    valid.push(now);
    localStorage.setItem(ADSTERRA_TIMESTAMPS_KEY_V2, JSON.stringify(valid));
  } catch (e) { }
}

const MIN_SEARCHING_DWELL_MS_V2 = 5000; // 5.0s Minimum Display Lock for Adsterra eCPM viewability
const MAX_ADSTERRA_PER_HOUR_V2 = 4; // Maximum 4 Adsterra impressions per 1-hour window per user
const ADSTERRA_HOURLY_TRACKER_KEY_V2 = "v2_adsterra_hourly_tracker";
const ADSTERRA_MAX_DISPLAY_TIME_MS_V2 = 8000; // 8.0s Maximum Adsterra display time before auto-swapping to MyLeader promo

let searchingStartTimeV2 = 0;
let isCurrentAdsterraImpressionV2 = false;
let adsterraAutoSwapTimerV2 = null;
let sessionSearchCountV2 = 0; // Session search counter for 1st search 0-delay rule

function getV2HourlyAdsterraStatus() {
  try {
    const raw = localStorage.getItem(ADSTERRA_HOURLY_TRACKER_KEY_V2);
    const now = Date.now();
    if (!raw) return { canShow: true, count: 0 };
    const data = JSON.parse(raw);
    if (!data || typeof data.count !== "number" || typeof data.windowStart !== "number") {
      return { canShow: true, count: 0 };
    }
    if (now - data.windowStart > 3600000) {
      localStorage.removeItem(ADSTERRA_HOURLY_TRACKER_KEY_V2);
      return { canShow: true, count: 0 };
    }
    return { canShow: data.count < MAX_ADSTERRA_PER_HOUR_V2, count: data.count };
  } catch (e) {
    return { canShow: true, count: 0 };
  }
}

function incrementV2HourlyAdsterraCount() {
  try {
    const now = Date.now();
    const status = getV2HourlyAdsterraStatus();
    const raw = localStorage.getItem(ADSTERRA_HOURLY_TRACKER_KEY_V2);
    let windowStart = now;
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.windowStart && (now - parsed.windowStart <= 3600000)) {
          windowStart = parsed.windowStart;
        }
      } catch (e) { }
    }
    const newCount = status.count + 1;
    localStorage.setItem(ADSTERRA_HOURLY_TRACKER_KEY_V2, JSON.stringify({ count: newCount, windowStart }));
  } catch (e) { }
}

function clearV2AdsterraAutoSwapTimer() {
  if (adsterraAutoSwapTimerV2) {
    clearTimeout(adsterraAutoSwapTimerV2);
    adsterraAutoSwapTimerV2 = null;
  }
}

// Skipped Peers Cooling Period Management (60 Seconds Cooldown)
const SKIPPED_PEERS_COOLDOWN_MS_V2 = 60000; // 60s Cooling Period per skipped stranger
const skippedPeersCooldownMapV2 = new Map();

function recordSkippedPeerV2(peerId) {
  if (!peerId) return;
  const now = Date.now();
  skippedPeersCooldownMapV2.set(peerId, now + SKIPPED_PEERS_COOLDOWN_MS_V2);
  for (const [id, expireTime] of skippedPeersCooldownMapV2.entries()) {
    if (now >= expireTime) {
      skippedPeersCooldownMapV2.delete(id);
    }
  }
}

function getActiveSkippedPeersV2() {
  const now = Date.now();
  const activeSkipped = [];
  for (const [peerId, expireTime] of skippedPeersCooldownMapV2.entries()) {
    if (now < expireTime) {
      activeSkipped.push(peerId);
    } else {
      skippedPeersCooldownMapV2.delete(peerId);
    }
  }
  return activeSkipped;
}

const MIN_AD_INTERVAL_MS_V2 = 40000; // 40 seconds minimum deduplication & rapid-skip protection interval
const PREFETCH_STALE_EXPIRATION_MS_V2 = 60000; // 60 seconds stale prefetch buffer expiration

function getLastV2AdsterraStart() {
  try {
    const raw = localStorage.getItem(ADSTERRA_TIMESTAMPS_KEY_V2);
    if (!raw) return 0;
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return arr[arr.length - 1];
  } catch (e) {
    return 0;
  }
}

let prefetchedAdElementV2 = null;
let prefetchedAdTimestampV2 = 0;

function prefetchV2AdsterraAd() {
  const buffer = document.getElementById("v2-ad-prefetch-buffer");
  if (!buffer) return;

  const isLocalhost = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  const mediationConfig = window.AD_MEDIATION_CONFIG || {};
  const skipLocal = mediationConfig.settings && mediationConfig.settings.skipOnLocalhost;

  if (isLocalhost && skipLocal) return;

  const now = Date.now();
  // Discard stale pre-fetched iframe if older than 60 seconds
  if (prefetchedAdElementV2 && prefetchedAdTimestampV2 > 0 && (now - prefetchedAdTimestampV2 > PREFETCH_STALE_EXPIRATION_MS_V2)) {
    try { buffer.innerHTML = ""; } catch (e) { }
    prefetchedAdElementV2 = null;
    prefetchedAdTimestampV2 = 0;
  }

  // Don't overwrite if buffer already has a fresh pre-fetched ad ready
  if (prefetchedAdElementV2 && buffer.contains(prefetchedAdElementV2)) return;

  try {
    buffer.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.style.width = "300px";
    iframe.style.height = "250px";
    iframe.style.border = "none";
    iframe.style.borderRadius = "12px";
    iframe.style.overflow = "hidden";
    iframe.style.background = "transparent";
    iframe.scrolling = "no";
    iframe.title = window.t ? window.t("ad.sponsored_ad", "Sponsored Ad") : "Sponsored Ad";

    buffer.appendChild(iframe);

    const htmlString = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            html, body, iframe, div {
              margin: 0;
              padding: 0;
              display: flex;
              justify-content: center;
              align-items: center;
              background: transparent !important;
              background-color: transparent !important;
              color-scheme: dark !important;
              overflow: hidden;
              height: 100vh;
            }
          </style>
        </head>
        <body>
          <script type="text/javascript">
            atOptions = {
              'key' : '${(window.AD_MEDIATION_CONFIG?.providers?.[0]?.invokeKey) || "ede40fc4ab13bf9c6140311ae9860f4f"}',
              'format' : 'iframe',
              'height' : 250,
              'width' : 300,
              'params' : {}
            };
          </script>
          <script data-cfasync="false" src="${(window.AD_MEDIATION_CONFIG?.providers?.[0]?.scriptUrl) || "https://bicea.org/22/ede40fc4ab13bf9c6140311ae9860f4f"}"></script>
        </body>
      </html>
    `;

    if ("srcdoc" in iframe) {
      iframe.srcdoc = htmlString;
    }
    if (iframe.contentWindow) {
      try {
        const doc = iframe.contentWindow.document;
        doc.open();
        doc.write(htmlString);
        doc.close();
      } catch (e) { }
    }

    prefetchedAdElementV2 = iframe;
    prefetchedAdTimestampV2 = Date.now();
    console.log("⚡ [v2 Ad Engine] Pre-fetched Adsterra banner ad in background buffer.");
  } catch (e) {
    console.warn("⚠️ [v2 Ad Engine] Pre-fetch notice:", e);
  }
}

function renderSearchingAd() {
  const adBox = document.getElementById("v2-searching-ad-container");
  if (!adBox) return;

  clearV2AdsterraAutoSwapTimer();
  matchCount++;
  sessionSearchCountV2++;

  const isLocalhost = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  const mediationConfig = window.AD_MEDIATION_CONFIG || {};
  const skipLocal = mediationConfig.settings && mediationConfig.settings.skipOnLocalhost;

  // Step 1: ALWAYS render rotating Partner Brand Ad Banner immediately at 0ms (NO white box space!)
  const promoOffer = typeof getNextHouseAd === "function" ? getNextHouseAd("1v1_search") : null;
  adBox.innerHTML = typeof buildPartnerAdBannerHtml === "function"
    ? buildPartnerAdBannerHtml(promoOffer, "1v1_search", true)
    : "";

  // Rule: 1st connection of session ALWAYS shows MyLeader internal ad (0-delay instant connect!)
  if (sessionSearchCountV2 === 1) {
    isCurrentAdsterraImpressionV2 = false;
    console.log("⚡ [v2 Ad Engine] 1st Search of session: Serving MyLeader Internal Ad with 0-delay instant connect.");
    return;
  }

  // Step 2: Check 1-Hour Cap (Max 4 Adsterra ads/hr) & Rapid-Skip deduplication (40s min interval)
  const now = Date.now();
  const lastAdTime = getLastV2AdsterraStart();
  const elapsedSinceLastAd = now - lastAdTime;
  const isRapidSkip = lastAdTime > 0 && elapsedSinceLastAd < MIN_AD_INTERVAL_MS_V2;

  const hourlyStatus = getV2HourlyAdsterraStatus();
  const isHourlyQuotaAvailable = hourlyStatus.canShow;

  const shouldShowAdsterra = (!isLocalhost || !skipLocal) && !isRapidSkip && isHourlyQuotaAvailable;
  const buffer = document.getElementById("v2-ad-prefetch-buffer");

  // Step 3: If pre-fetched fresh iframe exists and rapid skip guard is clear, attach it over internal promo smoothly
  if (shouldShowAdsterra && prefetchedAdElementV2 && buffer && buffer.contains(prefetchedAdElementV2)) {
    isCurrentAdsterraImpressionV2 = true;
    recordV2AdsterraImpression();
    incrementV2HourlyAdsterraCount();

    const adWrap = document.createElement("div");
    adWrap.id = "v2-adsterra-active-wrap";
    adWrap.style.position = "absolute";
    adWrap.style.top = "0";
    adWrap.style.left = "0";
    adWrap.style.transform = "none";
    adWrap.style.width = "300px";
    adWrap.style.height = "250px";
    adWrap.style.borderRadius = "12px";
    adWrap.style.overflow = "hidden";
    adWrap.style.opacity = "0";
    adWrap.style.transition = "opacity 0.4s ease";
    adWrap.style.background = "transparent";
    adWrap.style.zIndex = "30";

    adWrap.appendChild(prefetchedAdElementV2);
    adBox.appendChild(adWrap);

    prefetchedAdElementV2 = null;
    prefetchedAdTimestampV2 = 0;

    // Smoothly reveal Adsterra banner after network render window (no white flash!)
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (adWrap) adWrap.style.opacity = "1";
      }, 1200);
    });

    // AdBlocker / Load Failure Fallback Guard: Remove adWrap if AdBlocker blocks iframe
    setTimeout(() => {
      try {
        if (!adWrap || !adWrap.parentNode) return;
        const iframeEl = adWrap.querySelector("iframe");
        if (!iframeEl || iframeEl.offsetHeight === 0 || iframeEl.offsetWidth === 0) {
          console.warn("🛡️ [v2 Ad Engine] AdBlocker or load failure detected. Falling back to MyLeader Internal Promo.");
          try { adWrap.remove(); } catch (e) { }
        }
      } catch (e) { }
    }, 1500);

    // 8-Second Maximum Display Auto-Swap Rule: Swap back to MyLeader AI Platform at 8s if search is still ongoing
    adsterraAutoSwapTimerV2 = setTimeout(() => {
      if (adWrap && adWrap.parentNode) {
        console.log("⏱️ [v2 Ad Engine] 8s Adsterra Max Display Limit reached. Auto-swapping to MyLeader Internal Promo.");
        adWrap.style.opacity = "0";
        setTimeout(() => {
          try { adWrap.remove(); } catch (e) { }
        }, 400);
      }
    }, ADSTERRA_MAX_DISPLAY_TIME_MS_V2);

    // Queue pre-fetch for subsequent search in background
    setTimeout(prefetchV2AdsterraAd, 1500);
  } else if (shouldShowAdsterra) {
    isCurrentAdsterraImpressionV2 = true;
    recordV2AdsterraImpression();
    incrementV2HourlyAdsterraCount();

    // Trigger immediate pre-fetch so it is ready during search
    prefetchV2AdsterraAd();
  } else {
    isCurrentAdsterraImpressionV2 = false;
    if (!isHourlyQuotaAvailable) {
      console.log(`🛡️ [v2 Ad Engine] Adsterra 1-hour quota reached (${hourlyStatus.count}/${MAX_ADSTERRA_PER_HOUR_V2}). Serving MyLeader Internal Promotion.`);
    } else if (isRapidSkip) {
      console.log(`🛡️ [v2 Ad Engine] Rapid skip detected (${Math.round(elapsedSinceLastAd / 1000)}s since last ad). Serving MyLeader Internal Promotion.`);
    }
  }
}

let searchTimeoutTimer = null;
let searchingSecondsInterval = null;
let searchingElapsedSeconds = 0;
let v2TimeoutInviteUrl = "";

function clearSearchTimeout() {
  if (searchTimeoutTimer) {
    clearTimeout(searchTimeoutTimer);
    searchTimeoutTimer = null;
  }
  clearV2AdsterraAutoSwapTimer();
  stopSearchingTicker();
}

function startSearchingTicker() {
  stopSearchingTicker();
  searchingElapsedSeconds = 0;
  updateSearchingTimerDisplay();

  searchingSecondsInterval = setInterval(() => {
    searchingElapsedSeconds++;
    updateSearchingTimerDisplay();
  }, 1000);
}

function stopSearchingTicker() {
  if (searchingSecondsInterval) {
    clearInterval(searchingSecondsInterval);
    searchingSecondsInterval = null;
  }
}

function updateSearchingTimerDisplay() {
  const searchSub = document.getElementById("v2-search-sub");
  if (!searchSub) return;

  const isEngaged = searchingElapsedSeconds >= 12;
  const timeBadge = `<span class="v2-search-timer-pill"><i class="fa-solid fa-clock"></i> ${searchingElapsedSeconds}s</span>`;

  if (!isEngaged) {
    searchSub.innerHTML = `${window.t ? window.t("search.matching_worldwide", "Matching you with random online users worldwide") : "Matching you with random online users worldwide"} ${timeBadge}`;
  } else {
    searchSub.innerHTML = `${window.t ? window.t("search.everyone_busy", "Everyone is busy chatting. Searching for a real stranger... Please wait or invite friends!") : "Everyone is busy chatting. Searching for a real stranger... Please wait or invite friends!"} ${timeBadge}`;
  }
}

function v2ShowEngagedOverlay() {
  const box = document.getElementById("v2-engaged-box");
  const switchBtn = document.getElementById("v2-btn-engaged-switch");
  const radarSpinner = document.getElementById("v2-radar-spinner");
  const searchTitle = document.getElementById("v2-search-title");

  if (radarSpinner) {
    radarSpinner.classList.remove("hidden");
    radarSpinner.classList.add("engaged");
  }

  if (searchTitle) {
    searchTitle.innerHTML = window.t ? window.t("search.humans_only", "⚡ 100% Humans • Zero AI Bots") : "⚡ 100% Humans • Zero AI Bots";
    searchTitle.classList.remove("hidden");
  }

  updateSearchingTimerDisplay();

  if (box) {
    if (switchBtn) {
      if (currentChatMode === "text" || currentChatMode === "audio") {
        switchBtn.innerHTML = `<i class="fa-solid fa-video"></i> ${window.t ? window.t("search.switch_video", "Switch to Video Mode 📹") : "Switch to Video Mode 📹"}`;
      } else {
        switchBtn.innerHTML = `<i class="fa-solid fa-comments"></i> ${window.t ? window.t("search.switch_text", "Switch to Text Mode 💬") : "Switch to Text Mode 💬"}`;
      }
    }
    box.classList.remove("hidden");
  }
}

function v2HideEngagedOverlay() {
  const box = document.getElementById("v2-engaged-box");
  const switchBtn = document.getElementById("v2-btn-engaged-switch");
  const radarSpinner = document.getElementById("v2-radar-spinner");
  const searchTitle = document.getElementById("v2-search-title");

  if (box) {
    if (switchBtn) {
      if (currentChatMode === "text" || currentChatMode === "audio") {
        switchBtn.innerHTML = `<i class="fa-solid fa-video"></i> ${window.t ? window.t("search.switch_video", "Switch to Video Mode 📹") : "Switch to Video Mode 📹"}`;
      } else {
        switchBtn.innerHTML = `<i class="fa-solid fa-comments"></i> ${window.t ? window.t("search.switch_text", "Switch to Text Mode 💬") : "Switch to Text Mode 💬"}`;
      }
    }
    box.classList.remove("hidden");
  }

  if (radarSpinner) {
    radarSpinner.classList.remove("hidden");
    radarSpinner.classList.remove("engaged");
  }

  if (searchTitle) {
    searchTitle.innerHTML = window.t ? window.t("search.finding_stranger", "✨ Finding a Stranger...") : "✨ Finding a Stranger...";
    searchTitle.classList.remove("hidden");
  }

  updateSearchingTimerDisplay();
}

function v2SwitchModeAndSearch() {
  v2HideEngagedOverlay();
  const nextMode = (currentChatMode === "text" || currentChatMode === "audio") ? "video" : "text";
  v2SelectModeAndStart(nextMode);
}

/**
 * Handle Start / Next Stranger Chat
 */
async function v2HandleStartOrNext() {
  if (!el.searchStage) initDOMElements();
  isStoppedByUser = false;
  cleanupPeerConnection(true);
  clearChatHistory();
  clearSearchTimeout();
  v2HideEngagedOverlay();
  updateTopHeaderRightIcons(false);
  startSearchingTicker();

  // Record searching start timestamp for 4.2s Adsterra impression gate
  searchingStartTimeV2 = Date.now();

  // Release or request media tracks based on mode
  if (currentChatMode !== "text") {
    const hasPerm = await initLocalMedia(currentChatMode);
    if (!hasPerm) {
      showMediaPermissionModal(currentChatMode, "denied");
      if (el.searchStage) el.searchStage.classList.remove("hidden");
      if (el.permGuideBox) el.permGuideBox.classList.remove("hidden");

      const searchTitle = document.getElementById("v2-search-title");
      const searchSub = document.getElementById("v2-search-sub");
      const radarSpinner = document.getElementById("v2-radar-spinner");
      const searchAdContainer = document.getElementById("v2-searching-ad-container");
      const btnStopSearchLabel = document.getElementById("v2-btn-stop-search-label");
      const btnStopSearchIcon = document.getElementById("v2-btn-stop-search-icon");
      const btnEngagedSwitch = document.getElementById("v2-btn-engaged-switch");
      const engagedBox = document.getElementById("v2-engaged-box");

      if (searchTitle) searchTitle.classList.add("hidden");
      if (searchSub) searchSub.classList.add("hidden");
      if (radarSpinner) radarSpinner.classList.add("hidden");
      if (searchAdContainer) searchAdContainer.classList.add("hidden");

      // Change bottom action button from "Stop Searching" to "Select Mode"
      if (btnStopSearchLabel) btnStopSearchLabel.textContent = window.t ? window.t("search.select_mode", "Select Mode") : "Select Mode";
      if (btnStopSearchIcon) btnStopSearchIcon.className = "fa-solid fa-arrow-left text-purple-400";

      // Show "Switch to Text Mode" button (Text mode requires no permissions)
      if (engagedBox) engagedBox.classList.remove("hidden");
      if (btnEngagedSwitch) {
        btnEngagedSwitch.innerHTML = `<i class="fa-solid fa-comments text-cyan-400"></i> ${window.t ? window.t("search.switch_text", "Switch to Text Mode 💬") : "Switch to Text Mode 💬"}`;
        btnEngagedSwitch.onclick = () => v2SelectModeAndStart("text");
      }

      stopSearchingTicker();
      return;
    }
  } else {
    // If text mode, ensure drawer is open and input focused
    if (el.chatDrawer) el.chatDrawer.classList.remove("closed");
  }

  const searchTitle = document.getElementById("v2-search-title");
  const searchSub = document.getElementById("v2-search-sub");
  const radarSpinner = document.getElementById("v2-radar-spinner");
  const searchAdContainer = document.getElementById("v2-searching-ad-container");
  const btnStopSearchLabel = document.getElementById("v2-btn-stop-search-label");
  const btnStopSearchIcon = document.getElementById("v2-btn-stop-search-icon");
  const btnEngagedSwitch = document.getElementById("v2-btn-engaged-switch");

  if (searchTitle) searchTitle.classList.remove("hidden");
  if (searchSub) searchSub.classList.remove("hidden");
  if (radarSpinner) radarSpinner.classList.remove("hidden");
  if (searchAdContainer) searchAdContainer.classList.remove("hidden");

  if (btnStopSearchLabel) btnStopSearchLabel.textContent = window.t ? window.t("search.stop_searching", "Stop Searching") : "Stop Searching";
  if (btnStopSearchIcon) btnStopSearchIcon.className = "fa-solid fa-stop text-rose-400";

  if (btnEngagedSwitch) {
    const nextMode = (currentChatMode === "text" || currentChatMode === "audio") ? "video" : "text";
    const modeIcon = nextMode === "video" ? '<i class="fa-solid fa-video"></i>' : '<i class="fa-solid fa-comments"></i>';
    btnEngagedSwitch.innerHTML = `${modeIcon} ${nextMode === "video" ? (window.t ? window.t("search.switch_video_plain", "Switch to VIDEO Mode") : "Switch to VIDEO Mode") : (window.t ? window.t("search.switch_text_plain", "Switch to TEXT Mode") : "Switch to TEXT Mode")}`;
    btnEngagedSwitch.onclick = v2SwitchModeAndSearch;
  }

  if (el.permGuideBox) el.permGuideBox.classList.add("hidden");
  const groupStage = document.getElementById("v2-group-chat-stage");
  if (groupStage) groupStage.classList.add("hidden");
  if (el.searchStage) el.searchStage.classList.remove("hidden");

  // Render Searching Ad (Adsterra 3s Countdown or Fast Internal Ad)
  renderSearchingAd();

  updateStatus("searching", window.t ? window.t("search.searching_mode", "Searching for {{mode}} Stranger...", { mode: currentChatMode.toUpperCase() }) : `Searching for ${currentChatMode.toUpperCase()} Stranger...`);
  updateToolbarForMode("searching");

  if (el.btnNextLabel) el.btnNextLabel.textContent = window.t ? window.t("search.next_stranger", "Next Stranger") : "Next Stranger";

  // Set 12s timeout to display No Strangers Engaged Card if queue is quiet
  searchTimeoutTimer = setTimeout(() => {
    if (!isStoppedByUser && el.searchStage && !el.searchStage.classList.contains("hidden")) {
      v2ShowEngagedOverlay();
    }
  }, 12000);

  const queuePayload = {
    mode: currentChatMode
  };

  const emitJoinQueueWhenReady = (attemptsLeft = 30) => {
    if (socket && socket.connected) {
      if (window.pendingV2InviteCode) {
        console.log(`🤝 [v2 Personal Invite] Joining private invite room: ${window.pendingV2InviteCode}`);
        socket.emit("join_invite_room", { inviteCode: window.pendingV2InviteCode, mode: currentChatMode, clientVersion: "v2" });
        window.pendingV2InviteCode = null;
      } else {
        socket.emit("join_queue", queuePayload);
      }
    } else if (attemptsLeft > 0) {
      setTimeout(() => emitJoinQueueWhenReady(attemptsLeft - 1), 300);
    }
  };

  emitJoinQueueWhenReady();
}

/**
 * Stop Call & Reset to Group Chat
 */
function v2StopCall() {
  isStoppedByUser = true;
  clearSearchTimeout();
  v2HideEngagedOverlay();
  cleanupPeerConnection();
  clearChatHistory();
  stopLocalMedia();
  const voiceBar = document.getElementById("v2-voice-selector-bar");
  if (voiceBar) voiceBar.classList.add("hidden");
  if (el.searchStage) el.searchStage.classList.add("hidden");
  const groupStage = document.getElementById("v2-group-chat-stage");
  if (groupStage) groupStage.classList.remove("hidden");
  if (el.chatDrawer) el.chatDrawer.classList.add("closed");
  updateTopHeaderRightIcons(false);
  if (el.localPip) el.localPip.classList.add("hidden");
  if (el.audioVisualizer) el.audioVisualizer.classList.add("hidden");
  if (el.videoTraceWatermark) el.videoTraceWatermark.classList.add("hidden");
  if (el.audioTraceWatermark) el.audioTraceWatermark.classList.add("hidden");
  if (el.btnNextLabel) el.btnNextLabel.textContent = window.t ? window.t("search.start_chat", "Start Chat") : "Start Chat";
  updateStatus("idle", window.t ? window.t("call.in_group_chat", "In Group Chat") : "In Group Chat");
  updateToolbarForMode("idle");
  ensureInputFieldsVisibility();
  if (socket && socket.connected) {
    socket.emit("leave_queue", { clientVersion: "v2" });
    const returnPayload = { nickname: currentNickname, anonUserId: getOrCreateAnonUserId() };
    if (window.currentGangCode) returnPayload.gangCode = window.currentGangCode;
    socket.emit("join_group_chat", returnPayload);
  }
}

/**
 * WebRTC PeerConnection Setup
 */
async function createWebRTCPeerConnection(targetId, isInitiator) {
  const iceServers = {
    iceServers: [
      {
        urls: [
          "stun:stun.l.google.com:19302",
          "stun:stun1.l.google.com:19302",
          "stun:stun2.l.google.com:19302",
          "stun:stun3.l.google.com:19302",
          "stun:stun4.l.google.com:19302",
          "stun:stun.services.mozilla.com:3478",
          "stun:stun.global.stun.twilio.com:3478"
        ]
      }
    ],
    iceCandidatePoolSize: 10
  };

  currentPeerConnection = new RTCPeerConnection(iceServers);

  if (localStream) {
    localStream.getTracks().forEach(track => {
      console.log(`🎙️ [WebRTC Track Add]: ${track.kind}, readyState: ${track.readyState}, enabled: ${track.enabled}`);
      currentPeerConnection.addTrack(track, localStream);
    });
  }

  currentPeerConnection.ontrack = (event) => {
    console.log(`🎧 [WebRTC Remote Track Received]: ${event.track.kind}, id: ${event.track.id}`);
    if (el.remoteVideo) {
      if (event.streams && event.streams[0]) {
        el.remoteVideo.srcObject = event.streams[0];
      } else {
        let inboundStream = el.remoteVideo.srcObject;
        if (!inboundStream) {
          inboundStream = new MediaStream();
          el.remoteVideo.srcObject = inboundStream;
        }
        inboundStream.addTrack(event.track);
      }
      el.remoteVideo.play().catch(e => console.warn("Remote video play notice:", e));
    }
  };

  let iceReconnectTimeoutV2 = null;
  currentPeerConnection.oniceconnectionstatechange = () => {
    const state = currentPeerConnection ? currentPeerConnection.iceConnectionState : "";
    console.log(`🧊 [WebRTC ICE State v2]: ${state}`);
    if (state === "disconnected") {
      const peerDot = document.getElementById("v2-chat-peer-dot");
      const peerStatus = document.getElementById("v2-chat-peer-status-text");
      if (peerDot) peerDot.classList.add("disc");
      if (peerStatus) peerStatus.textContent = "🟡 Reconnecting...";
      clearTimeout(iceReconnectTimeoutV2);
      iceReconnectTimeoutV2 = setTimeout(() => {
        if (currentPeerConnection && (currentPeerConnection.iceConnectionState === "disconnected" || currentPeerConnection.iceConnectionState === "failed")) {
          setAudioDisconnectedUI(true);
          playAudioChime("disconnect");
          updateStatus("disconnected", "🔴 Stranger Disconnected");
        }
      }, 10000);
    } else if (state === "connected" || state === "completed") {
      clearTimeout(iceReconnectTimeoutV2);
    } else if (state === "failed" || state === "closed") {
      clearTimeout(iceReconnectTimeoutV2);
      setAudioDisconnectedUI(true);
      playAudioChime("disconnect");
      updateStatus("disconnected", "🔴 Stranger Disconnected");
    }
  };

  currentPeerConnection.onicecandidate = (event) => {
    if (event.candidate && socket) {
      socket.emit("signal", { targetId: targetId, signal: { candidate: event.candidate }, clientVersion: "v2" });
    }
  };

  if (isInitiator) {
    const offer = await currentPeerConnection.createOffer();
    await currentPeerConnection.setLocalDescription(offer);
    socket.emit("signal", { targetId: targetId, signal: { sdp: offer }, clientVersion: "v2" });
  }
}

function stopInChatHeartbeat() {
  if (typeof inChatHeartbeatInterval !== "undefined" && inChatHeartbeatInterval) {
    clearInterval(inChatHeartbeatInterval);
    inChatHeartbeatInterval = null;
  }
}

function cleanupPeerConnection(isStrangerSkip = false) {
  stopInChatHeartbeat();
  dismissV2AudioSharedMedia();
  dismissV2VideoSharedMedia();
  const startTs = currentCallStartTime || window.currentCallStartTime || 0;
  if (startTs > 0) {
    const durationSec = Math.round((Date.now() - startTs) / 1000);
    if (typeof trackV2Event === "function") {
      if (isStrangerSkip) {
        trackV2Event("peer_skipped", { mode: currentChatMode, duration_seconds: durationSec, who: "stranger" });
      } else {
        trackV2Event("call_ended", { mode: currentChatMode, duration_seconds: durationSec });
      }
    }
    currentCallStartTime = 0;
    window.currentCallStartTime = 0;
  }
  if (currentMatchTargetId && isStrangerSkip) {
    recordSkippedPeerV2(currentMatchTargetId);
  }
  if (currentPeerConnection) {
    try {
      currentPeerConnection.ontrack = null;
      currentPeerConnection.onicecandidate = null;
      currentPeerConnection.onconnectionstatechange = null;
      currentPeerConnection.oniceconnectionstatechange = null;
      currentPeerConnection.close();
    } catch (e) { }
    currentPeerConnection = null;
  }
  if (currentMatchTargetId) {
    lastReportablePeerId = currentMatchTargetId;
    window.lastReportablePeerId = currentMatchTargetId;
  }
  if (window.currentSessionTraceCode) {
    lastReportableTraceCode = window.currentSessionTraceCode;
    window.lastReportableTraceCode = lastReportableTraceCode;
  }
  currentMatchTargetId = null;
  window.currentMatchTargetId = null;
  if (el.remoteVideo) el.remoteVideo.srcObject = null;
  stopLocalMedia();
}

/* ==========================================================================
   Voice Persona Masking & Audio DSP Engine (Zero Server Cost)
   ========================================================================== */
let voiceAudioCtx = null;
let voiceSourceNode = null;
let voiceDestinationNode = null;
let voiceRubberBandNode = null;
let voiceSoundTouchNode = null;
let voicePitchShifter = null;
let voiceBypassGain = null;
let voiceFxGain = null;
let voiceGirlHighpass = null;
let voiceGirlWarmth = null;
let voiceGirlDeMumble = null;
let voiceGirlFormant = null;
let voiceGirlAir = null;
let voiceGirlDeMetallic = null;
let voiceCompressor = null;
let voiceBoyLowshelf = null;
let voiceBoyLowpass = null;
let rawLocalStream = null;
let isVoiceTesting = false;
let voiceTestRecorder = null;
let voiceTestAudio = null;

function createFadeBuffer(context, activeTime, fadeTime) {
  const length1 = Math.floor(activeTime * context.sampleRate);
  const length2 = Math.floor((activeTime - 2 * fadeTime) * context.sampleRate);
  const length = length1 + length2;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const p = buffer.getChannelData(0);
  const fadeLength = Math.floor(fadeTime * context.sampleRate);
  const fadeIndex1 = fadeLength;
  const fadeIndex2 = length1 - fadeLength;

  // Raised-Cosine (Hann) Crossfade Window: Guarantees constant linear power
  // sum = 1.0 everywhere, eliminating amplitude flutter, tremolo, and flanger twist
  for (let i = 0; i < length1; ++i) {
    let value;
    if (i < fadeIndex1) {
      value = 0.5 * (1 - Math.cos((Math.PI * i) / fadeLength));
    } else if (i >= fadeIndex2) {
      value = 0.5 * (1 + Math.cos((Math.PI * (i - fadeIndex2)) / fadeLength));
    } else {
      value = 1;
    }
    p[i] = value;
  }
  for (let i = length1; i < length; ++i) {
    p[i] = 0;
  }
  return buffer;
}

function createDelayTimeBuffer(context, activeTime, fadeTime, shiftUp) {
  const length1 = Math.floor(activeTime * context.sampleRate);
  const length2 = Math.floor((activeTime - 2 * fadeTime) * context.sampleRate);
  const length = length1 + length2;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const p = buffer.getChannelData(0);

  for (let i = 0; i < length1; ++i) {
    if (shiftUp) {
      p[i] = (length1 - i) / length;
    } else {
      p[i] = i / length1;
    }
  }
  for (let i = length1; i < length; ++i) {
    p[i] = 0;
  }
  return buffer;
}

function createJunglePitchShifter(context) {
  // Voicemod / Clownfish speech grain duration: 100ms buffer, 50ms crossfade, 75ms delay
  // Eliminates metallic delay flutter, comb-filtering twist, and 25Hz motorboat buzzing
  const bufferTime = 0.100;
  const fadeTime = 0.050;
  const delayTime = 0.075;

  const input = context.createGain();
  const output = context.createGain();

  const shiftDownBuffer = createDelayTimeBuffer(context, bufferTime, fadeTime, false);
  const shiftUpBuffer = createDelayTimeBuffer(context, bufferTime, fadeTime, true);

  const mod1 = context.createBufferSource();
  const mod2 = context.createBufferSource();
  const mod3 = context.createBufferSource();
  const mod4 = context.createBufferSource();

  mod1.buffer = shiftDownBuffer;
  mod2.buffer = shiftDownBuffer;
  mod3.buffer = shiftUpBuffer;
  mod4.buffer = shiftUpBuffer;

  mod1.loop = true;
  mod2.loop = true;
  mod3.loop = true;
  mod4.loop = true;

  const mod1Gain = context.createGain();
  const mod2Gain = context.createGain();
  const mod3Gain = context.createGain();
  const mod4Gain = context.createGain();

  mod3Gain.gain.value = 0;
  mod4Gain.gain.value = 0;

  mod1.connect(mod1Gain);
  mod2.connect(mod2Gain);
  mod3.connect(mod3Gain);
  mod4.connect(mod4Gain);

  const modGain1 = context.createGain();
  const modGain2 = context.createGain();

  const delay1 = context.createDelay();
  const delay2 = context.createDelay();

  mod1Gain.connect(modGain1);
  mod2Gain.connect(modGain2);
  mod3Gain.connect(modGain1);
  mod4Gain.connect(modGain2);

  modGain1.connect(delay1.delayTime);
  modGain2.connect(delay2.delayTime);

  const fade1 = context.createBufferSource();
  const fade2 = context.createBufferSource();
  const fadeBuffer = createFadeBuffer(context, bufferTime, fadeTime);

  fade1.buffer = fadeBuffer;
  fade2.buffer = fadeBuffer;
  fade1.loop = true;
  fade2.loop = true;

  const mix1 = context.createGain();
  const mix2 = context.createGain();
  mix1.gain.value = 0;
  mix2.gain.value = 0;

  fade1.connect(mix1.gain);
  fade2.connect(mix2.gain);

  input.connect(delay1);
  input.connect(delay2);

  delay1.connect(mix1);
  delay2.connect(mix2);

  mix1.connect(output);
  mix2.connect(output);

  const t = context.currentTime + 0.050;
  const t2 = t + bufferTime - fadeTime;
  mod1.start(t);
  mod2.start(t2);
  mod3.start(t);
  mod4.start(t2);
  fade1.start(t);
  fade2.start(t2);

  function setPitchOffset(mult) {
    if (mult > 0) {
      mod1Gain.gain.value = 0;
      mod2Gain.gain.value = 0;
      mod3Gain.gain.value = 1;
      mod4Gain.gain.value = 1;
    } else {
      mod1Gain.gain.value = 1;
      mod2Gain.gain.value = 1;
      mod3Gain.gain.value = 0;
      mod4Gain.gain.value = 0;
    }
    const d = delayTime * Math.abs(mult);
    modGain1.gain.setTargetAtTime(0.5 * d, context.currentTime, 0.010);
    modGain2.gain.setTargetAtTime(0.5 * d, context.currentTime, 0.010);
  }

  return {
    input,
    output,
    setPitchOffset
  };
}

function getPitchMultiplier(semitones) {
  // Symmetrical linear pitch multiplier for Jungle fallback:
  // For Girl (+2.2 semitones): mult = +0.183 -> natural adult female pitch (~160-170 Hz)
  // For Boy (-4.0 semitones): mult = -0.3333 -> 100% UNTOUCHED, preserves praised depth
  return semitones / 12;
}

async function initVoiceEngine(stream) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      console.warn("Web Audio API not supported on this device.");
      return stream.getAudioTracks()[0] || null;
    }

    if (!voiceAudioCtx) {
      voiceAudioCtx = new AudioContextClass({ latencyHint: "interactive" });
    }
    if (voiceAudioCtx.state === "suspended") {
      await voiceAudioCtx.resume().catch(() => { });
    }

    if (voiceSourceNode) {
      try { voiceSourceNode.disconnect(); } catch (e) { }
      voiceSourceNode = null;
    }

    const audioTrack = stream.getAudioTracks()[0];
    if (!audioTrack) {
      return null;
    }

    voiceSourceNode = voiceAudioCtx.createMediaStreamSource(stream);

    const destTrack = voiceDestinationNode ? voiceDestinationNode.stream.getAudioTracks()[0] : null;
    const isDestDead = !voiceDestinationNode || !destTrack || destTrack.readyState === "ended";

    if (isDestDead) {
      voiceDestinationNode = voiceAudioCtx.createMediaStreamDestination();
      if (voiceBypassGain) {
        try { voiceBypassGain.disconnect(); } catch (e) { }
        voiceBypassGain.connect(voiceDestinationNode);
      }
      if (voiceFxGain) {
        try { voiceFxGain.disconnect(); } catch (e) { }
        voiceFxGain.connect(voiceDestinationNode);
      }
    }

    if (!voiceBypassGain) {
      // Direct bypass path (for Normal voice)
      voiceBypassGain = voiceAudioCtx.createGain();
      voiceBypassGain.gain.value = activeVoicePreset === "normal" ? 1.0 : 0.0;
      voiceBypassGain.connect(voiceDestinationNode);

      // FX path (for Girl and Boy voice)
      voiceFxGain = voiceAudioCtx.createGain();
      voiceFxGain.gain.value = activeVoicePreset === "girl" ? 1.22 : (activeVoicePreset === "normal" ? 0.0 : 1.0);

      // RubberBand Real-Time Formant Preservation AudioWorklet:
      // Shifts pitch to natural adult female register (205-215 Hz) with authentic
      // anatomical vocal tract scaling (1.18) - eliminating androgynous/hijra artifacts!
      let useWorklet = false;
      if (voiceAudioCtx.audioWorklet && typeof voiceAudioCtx.audioWorklet.addModule === "function") {
        try {
          const wasmRes = await fetch("/rubberband.wasm?v=299");
          const wasmBuf = await wasmRes.arrayBuffer();
          await voiceAudioCtx.audioWorklet.addModule("/rubberband-processor.js?v=299");
          voiceRubberBandNode = new AudioWorkletNode(voiceAudioCtx, "rubberband-processor", {
            numberOfInputs: 1,
            numberOfOutputs: 1,
            outputChannelCount: [2]
          });
          voiceRubberBandNode.port.postMessage({
            type: "init",
            wasmBytes: wasmBuf,
            sampleRate: voiceAudioCtx.sampleRate,
            pitchScale: activeVoicePreset === "boy" ? 0.7937 : 1.48,
            formantScale: activeVoicePreset === "boy" ? 1.00 : 1.18,
            preset: activeVoicePreset
          }, [wasmBuf]);
          useWorklet = true;
        } catch (e) {
          console.warn("RubberBand worklet fallback to SoundTouch/Jungle:", e);
          voiceRubberBandNode = null;
        }
      }

      if (!useWorklet && voiceAudioCtx.audioWorklet && typeof voiceAudioCtx.audioWorklet.addModule === "function") {
        try {
          await voiceAudioCtx.audioWorklet.addModule("/soundtouch-processor.js?v=299");
          voiceSoundTouchNode = new AudioWorkletNode(voiceAudioCtx, "soundtouch-processor", {
            numberOfInputs: 1,
            numberOfOutputs: 1,
            outputChannelCount: [2],
            processorOptions: { sampleBufferType: "circular" }
          });
          useWorklet = true;
        } catch (e) {
          console.warn("SoundTouch worklet fallback to Jungle:", e);
          voiceSoundTouchNode = null;
        }
      }

      if (!useWorklet) {
        voicePitchShifter = createJunglePitchShifter(voiceAudioCtx);
      }

      // 1. Sub-Bass Highpass (175Hz eliminates male 100-170Hz chest boom completely)
      voiceGirlHighpass = voiceAudioCtx.createBiquadFilter();
      voiceGirlHighpass.type = "highpass";
      voiceGirlHighpass.frequency.value = activeVoicePreset === "girl" ? 175 : 20;
      voiceGirlHighpass.Q.value = 0.707;

      // 2. Chest Cut (250Hz -3.5dB cuts male throat thickness and muddy weight)
      voiceGirlWarmth = voiceAudioCtx.createBiquadFilter();
      voiceGirlWarmth.type = "peaking";
      voiceGirlWarmth.frequency.value = 250;
      voiceGirlWarmth.gain.value = activeVoicePreset === "girl" ? -3.5 : 0;
      voiceGirlWarmth.Q.value = 1.2;

      // 3. Transparent mid (flat 0dB)
      voiceGirlDeMumble = voiceAudioCtx.createBiquadFilter();
      voiceGirlDeMumble.type = "peaking";
      voiceGirlDeMumble.frequency.value = 850;
      voiceGirlDeMumble.gain.value = 0;
      voiceGirlDeMumble.Q.value = 1.0;

      // 4. Feminine Articulation (3.2kHz +2.5dB adds natural female vocal clarity and sweetness)
      voiceGirlFormant = voiceAudioCtx.createBiquadFilter();
      voiceGirlFormant.type = "peaking";
      voiceGirlFormant.frequency.value = 3200;
      voiceGirlFormant.gain.value = activeVoicePreset === "girl" ? 2.5 : 0;
      voiceGirlFormant.Q.value = 1.0;

      // 5. Transparent air (flat 0dB)
      voiceGirlAir = voiceAudioCtx.createBiquadFilter();
      voiceGirlAir.type = "highshelf";
      voiceGirlAir.frequency.value = 6500;
      voiceGirlAir.gain.value = 0;

      // 6. Clean high frequencies (8.5kHz studio lowpass cuts mic hiss cleanly)
      voiceGirlDeMetallic = voiceAudioCtx.createBiquadFilter();
      voiceGirlDeMetallic.type = "lowpass";
      voiceGirlDeMetallic.frequency.value = activeVoicePreset === "girl" ? 8500 : 20000;
      voiceGirlDeMetallic.Q.value = 0.707;

      // 7. Lowshelf (Boy baritone resonance - UNTOUCHED, user confirmed depth is great)
      voiceBoyLowshelf = voiceAudioCtx.createBiquadFilter();
      voiceBoyLowshelf.type = "lowshelf";
      voiceBoyLowshelf.frequency.value = 140;
      voiceBoyLowshelf.gain.value = activeVoicePreset === "boy" ? 4.5 : 0;

      // 8. Lowpass (Boy high harmonic filter - UNTOUCHED)
      voiceBoyLowpass = voiceAudioCtx.createBiquadFilter();
      voiceBoyLowpass.type = "lowpass";
      voiceBoyLowpass.frequency.value = activeVoicePreset === "boy" ? 5200 : 20000;
      voiceBoyLowpass.Q.value = 0.7;

      // 9. Dynamics Compressor (Transparent studio vocal presence - NO volume drop!)
      voiceCompressor = voiceAudioCtx.createDynamicsCompressor();
      voiceCompressor.threshold.value = activeVoicePreset === "girl" ? -14 : 0;
      voiceCompressor.knee.value = 18;
      voiceCompressor.ratio.value = 1.7;
      voiceCompressor.attack.value = 0.015;
      voiceCompressor.release.value = 0.180;

      // Connect FX chain:
      // (voiceRubberBandNode || voiceSoundTouchNode || voicePitchShifter.output) -> Highpass -> Warmth -> DeMumble -> Formant -> Air -> DeMetallic -> BoyLowshelf -> BoyLowpass -> Compressor -> FxGain -> Destination
      const pitchOut = voiceRubberBandNode || voiceSoundTouchNode || voicePitchShifter.output;
      pitchOut.connect(voiceGirlHighpass);
      voiceGirlHighpass.connect(voiceGirlWarmth);
      voiceGirlWarmth.connect(voiceGirlDeMumble);
      voiceGirlDeMumble.connect(voiceGirlFormant);
      voiceGirlFormant.connect(voiceGirlAir);
      voiceGirlAir.connect(voiceGirlDeMetallic);
      voiceGirlDeMetallic.connect(voiceBoyLowshelf);
      voiceBoyLowshelf.connect(voiceBoyLowpass);
      voiceBoyLowpass.connect(voiceCompressor);
      voiceCompressor.connect(voiceFxGain);
      voiceFxGain.connect(voiceDestinationNode);
    }

    voiceSourceNode.connect(voiceBypassGain);
    if (voiceRubberBandNode) {
      voiceSourceNode.connect(voiceRubberBandNode);
    } else if (voiceSoundTouchNode) {
      voiceSourceNode.connect(voiceSoundTouchNode);
    } else if (voicePitchShifter) {
      voiceSourceNode.connect(voicePitchShifter.input);
    }

    applyVoicePresetToEngine(activeVoicePreset);

    return voiceDestinationNode.stream.getAudioTracks()[0] || null;
  } catch (err) {
    console.warn("Failed to init voice engine, falling back to raw mic:", err);
    return stream.getAudioTracks()[0] || null;
  }
}

function applyVoicePresetToEngine(preset) {
  if (!voiceAudioCtx || !voiceBypassGain || !voiceFxGain) return;

  if (voiceAudioCtx.state === "suspended") {
    voiceAudioCtx.resume().catch(() => { });
  }

  const now = voiceAudioCtx.currentTime;

  if (preset === "girl") {
    // 🌸 Natural Mature Adult Female Voice with Formant Preservation:
    // pitchScale: 1.48 (+6.5 semitones -> ~205-215 Hz natural conversational adult female)
    // formantScale: 1.18 (Anatomical male-to-female vocal tract scaling ~17cm -> ~14.4cm)
    // 175Hz Highpass + -3.5dB @ 250Hz removes male chest weight completely!
    if (voiceRubberBandNode) {
      voiceRubberBandNode.port.postMessage({
        type: "setPitch",
        pitchScale: 1.48,
        formantScale: 1.18,
        preset: "girl"
      });
    } else if (voiceSoundTouchNode) {
      const p = voiceSoundTouchNode.parameters.get("pitchSemitones");
      if (p) p.setValueAtTime(6.5, now);
    } else if (voicePitchShifter) {
      voicePitchShifter.setPitchOffset(getPitchMultiplier(6.5));
    }

    if (voiceGirlHighpass) {
      voiceGirlHighpass.frequency.setTargetAtTime(175, now, 0.01);
      voiceGirlHighpass.Q.setTargetAtTime(0.707, now, 0.01);
    }
    if (voiceGirlWarmth) {
      voiceGirlWarmth.frequency.setTargetAtTime(250, now, 0.01);
      voiceGirlWarmth.gain.setTargetAtTime(-3.5, now, 0.01);
      voiceGirlWarmth.Q.setTargetAtTime(1.2, now, 0.01);
    }
    if (voiceGirlDeMumble) {
      voiceGirlDeMumble.frequency.setTargetAtTime(850, now, 0.01);
      voiceGirlDeMumble.gain.setTargetAtTime(0, now, 0.01);
      voiceGirlDeMumble.Q.setTargetAtTime(1.0, now, 0.01);
    }
    if (voiceGirlFormant) {
      voiceGirlFormant.frequency.setTargetAtTime(3200, now, 0.01);
      voiceGirlFormant.gain.setTargetAtTime(2.5, now, 0.01);
      voiceGirlFormant.Q.setTargetAtTime(1.0, now, 0.01);
    }
    if (voiceGirlAir) {
      voiceGirlAir.frequency.setTargetAtTime(6500, now, 0.01);
      voiceGirlAir.gain.setTargetAtTime(0, now, 0.01);
    }
    if (voiceGirlDeMetallic) {
      voiceGirlDeMetallic.frequency.setTargetAtTime(8500, now, 0.01);
      voiceGirlDeMetallic.Q.setTargetAtTime(0.707, now, 0.01);
    }
    if (voiceCompressor) {
      voiceCompressor.threshold.setTargetAtTime(-14, now, 0.01);
      voiceCompressor.knee.setTargetAtTime(18, now, 0.01);
      voiceCompressor.ratio.setTargetAtTime(1.7, now, 0.01);
      voiceCompressor.attack.setTargetAtTime(0.015, now, 0.01);
      voiceCompressor.release.setTargetAtTime(0.180, now, 0.01);
    }

    // Reset Boy filters
    if (voiceBoyLowshelf) {
      voiceBoyLowshelf.gain.setTargetAtTime(0, now, 0.01);
    }
    if (voiceBoyLowpass) {
      voiceBoyLowpass.frequency.setTargetAtTime(20000, now, 0.01);
    }

    voiceBypassGain.gain.setTargetAtTime(0, now, 0.02);
    // 🌸 +1.7 dB Studio Makeup Gain: natural conversational volume
    voiceFxGain.gain.setTargetAtTime(1.22, now, 0.02);

  } else if (preset === "boy") {
    // 👨 Deep Man Voice (Preserved 100% untouched)
    if (voiceRubberBandNode) {
      voiceRubberBandNode.port.postMessage({
        type: "setPitch",
        pitchScale: 0.7937,
        formantScale: 1.00,
        preset: "boy"
      });
    } else if (voiceSoundTouchNode) {
      const p = voiceSoundTouchNode.parameters.get("pitchSemitones");
      if (p) p.setValueAtTime(-4.0, now);
    } else if (voicePitchShifter) {
      voicePitchShifter.setPitchOffset(getPitchMultiplier(-4.0));
    }

    if (voiceBoyLowshelf) {
      voiceBoyLowshelf.frequency.setTargetAtTime(140, now, 0.01);
      voiceBoyLowshelf.gain.setTargetAtTime(4.5, now, 0.01);
    }
    if (voiceBoyLowpass) {
      voiceBoyLowpass.frequency.setTargetAtTime(5200, now, 0.01);
      voiceBoyLowpass.Q.setTargetAtTime(0.7, now, 0.01);
    }

    // Reset Girl filters, de-metallic, and compressor
    if (voiceGirlHighpass) voiceGirlHighpass.frequency.setTargetAtTime(20, now, 0.01);
    if (voiceGirlWarmth) voiceGirlWarmth.gain.setTargetAtTime(0, now, 0.01);
    if (voiceGirlDeMumble) voiceGirlDeMumble.gain.setTargetAtTime(0, now, 0.01);
    if (voiceGirlFormant) voiceGirlFormant.gain.setTargetAtTime(0, now, 0.01);
    if (voiceGirlAir) voiceGirlAir.gain.setTargetAtTime(0, now, 0.01);
    if (voiceGirlDeMetallic) voiceGirlDeMetallic.frequency.setTargetAtTime(20000, now, 0.01);
    if (voiceCompressor) voiceCompressor.threshold.setTargetAtTime(0, now, 0.01);

    voiceBypassGain.gain.setTargetAtTime(0, now, 0.02);
    voiceFxGain.gain.setTargetAtTime(1, now, 0.02);

  } else {
    // 🎙️ Normal / Bypass (100% natural mic pass-through)
    voiceBypassGain.gain.setTargetAtTime(1, now, 0.02);
    voiceFxGain.gain.setTargetAtTime(0, now, 0.02);

    if (voiceGirlHighpass) voiceGirlHighpass.frequency.setTargetAtTime(20, now, 0.01);
    if (voiceGirlWarmth) voiceGirlWarmth.gain.setTargetAtTime(0, now, 0.01);
    if (voiceGirlDeMumble) voiceGirlDeMumble.gain.setTargetAtTime(0, now, 0.01);
    if (voiceGirlFormant) voiceGirlFormant.gain.setTargetAtTime(0, now, 0.01);
    if (voiceGirlAir) voiceGirlAir.gain.setTargetAtTime(0, now, 0.01);
    if (voiceGirlDeMetallic) voiceGirlDeMetallic.frequency.setTargetAtTime(20000, now, 0.01);
    if (voiceBoyLowshelf) voiceBoyLowshelf.gain.setTargetAtTime(0, now, 0.01);
    if (voiceBoyLowpass) voiceBoyLowpass.frequency.setTargetAtTime(20000, now, 0.01);
    if (voiceCompressor) voiceCompressor.threshold.setTargetAtTime(0, now, 0.01);
  }
}

function updateVoiceUI(preset) {
  activeVoicePreset = preset;
  const chips = ["normal", "girl", "boy"];
  chips.forEach(c => {
    const btn = document.getElementById(`v2-voice-chip-${c}`);
    if (btn) {
      if (c === preset) {
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
      } else {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      }
    }
  });
}

async function setVoicePersona(preset) {
  activeVoicePreset = preset;
  try {
    localStorage.setItem("omg_voice_preset", preset);
  } catch (e) { }
  updateVoiceUI(preset);

  if (currentChatMode === "audio" && currentPeerConnection && rawLocalStream) {
    let targetTrack = null;
    if (preset === "girl" || preset === "boy") {
      targetTrack = await initVoiceEngine(rawLocalStream);
      applyVoicePresetToEngine(preset);
    } else {
      targetTrack = rawLocalStream.getAudioTracks()[0];
    }
    if (targetTrack) {
      const senders = currentPeerConnection.getSenders ? currentPeerConnection.getSenders() : [];
      const audioSender = senders.find(s => s.track && s.track.kind === "audio");
      if (audioSender && typeof audioSender.replaceTrack === "function") {
        audioSender.replaceTrack(targetTrack).catch(e => console.warn("replaceTrack notice:", e));
      }
    }
  } else {
    applyVoicePresetToEngine(preset);
  }

  if (typeof v2ShowToast === "function") {
    const names = { normal: "🎙️ Normal Voice Active", girl: "🌸 Girl Voice Active", boy: "👨 Boy Voice Active" };
    v2ShowToast(names[preset] || "Voice Mask Updated");
  }

  if (typeof trackV2Event === "function") {
    trackV2Event("voice_changer_used", { preset: preset });
  }
}
window.setVoicePersona = setVoicePersona;

function initVoiceUI() {
  const saved = localStorage.getItem("omg_voice_preset") || "normal";
  updateVoiceUI(saved);
}

async function triggerVoiceSelfTest() {
  if (isVoiceTesting) {
    // If currently recording, clicking again stops immediately to listen
    if (voiceTestRecorder && voiceTestRecorder.state === "recording") {
      voiceTestRecorder.stop();
      return;
    }
    return;
  }

  const testBtn = document.getElementById("v2-voice-test-btn");
  const testLabel = document.getElementById("v2-voice-test-label");
  const testIcon = document.getElementById("v2-voice-test-icon");

  const setTestBtn = document.getElementById("v2-set-voice-test-btn");
  const setTestLabel = document.getElementById("v2-set-voice-test-label");
  const setTestIcon = document.getElementById("v2-set-voice-test-icon");

  let tempStream = null;
  if (!rawLocalStream || !voiceDestinationNode) {
    try {
      tempStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        },
        video: false
      });
      await initVoiceEngine(tempStream);
    } catch (e) {
      if (typeof v2ShowToast === "function") {
        v2ShowToast("⚠️ Mic permission needed to test voice!");
      }
      return;
    }
  }

  if (voiceAudioCtx && voiceAudioCtx.state === "suspended") {
    await voiceAudioCtx.resume().catch(() => { });
  }

  // Ensure currently selected voice preset is applied to the engine
  const currentPreset = activeVoicePreset || localStorage.getItem("omg_voice_preset") || "normal";
  if (typeof applyVoicePresetToEngine === "function") {
    applyVoicePresetToEngine(currentPreset);
  }

  if (voiceRubberBandNode && voiceRubberBandNode.port) {
    voiceRubberBandNode.port.postMessage({ type: "reset" });
  }

  isVoiceTesting = true;
  if (testBtn) testBtn.classList.add("testing-record");
  if (testLabel) testLabel.textContent = window.t ? window.t("voice.speaking_click", "Speaking... (Click to stop)") : "Speaking... (Click to stop)";
  if (testIcon) testIcon.className = "fa-solid fa-microphone text-rose-400";

  if (setTestBtn) setTestBtn.classList.add("testing-record");
  if (setTestLabel) setTestLabel.textContent = window.t ? window.t("voice.speaking_tap", "Speaking... (Tap to stop)") : "Speaking... (Tap to stop)";
  if (setTestIcon) setTestIcon.className = "fa-solid fa-microphone text-rose-400";

  const chunks = [];
  try {
    voiceTestRecorder = new MediaRecorder(voiceDestinationNode.stream);
    voiceTestRecorder.ondataavailable = e => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    voiceTestRecorder.onstop = () => {
      if (!isVoiceTesting) return;
      if (testBtn) {
        testBtn.classList.remove("testing-record");
        testBtn.classList.add("testing-play");
      }
      if (testLabel) testLabel.textContent = window.t ? window.t("voice.listening", "Listening...") : "Listening...";
      if (testIcon) testIcon.className = "fa-solid fa-volume-high text-emerald-400";

      if (setTestBtn) {
        setTestBtn.classList.remove("testing-record");
        setTestBtn.classList.add("testing-play");
      }
      if (setTestLabel) setTestLabel.textContent = window.t ? window.t("voice.listening", "Listening...") : "Listening...";
      if (setTestIcon) setTestIcon.className = "fa-solid fa-volume-high text-emerald-400";

      const blob = new Blob(chunks, { type: "audio/webm" });
      const audioUrl = URL.createObjectURL(blob);
      if (voiceTestAudio) {
        try { voiceTestAudio.pause(); } catch (e) { }
      }
      voiceTestAudio = new Audio(audioUrl);
      voiceTestAudio.play().catch(e => console.warn("Self test playback:", e));

      voiceTestAudio.onended = () => {
        URL.revokeObjectURL(audioUrl);
        resetTestUI();
      };
      voiceTestAudio.onerror = () => {
        resetTestUI();
      };
    };

    voiceTestRecorder.start();
    // 🌸 5.5 Seconds full window allows speaking complete sentences without cut-off
    setTimeout(() => {
      if (voiceTestRecorder && voiceTestRecorder.state === "recording") {
        voiceTestRecorder.stop();
      }
    }, 5500);

  } catch (err) {
    console.warn("Self test record error:", err);
    resetTestUI();
    if (typeof v2ShowToast === "function") {
      v2ShowToast("⚠️ Mic test unavailable");
    }
  }

  function resetTestUI() {
    isVoiceTesting = false;
    if (tempStream) {
      try { tempStream.getTracks().forEach(t => t.stop()); } catch (e) { }
      tempStream = null;
    }
    if (testBtn) {
      testBtn.classList.remove("testing-record", "testing-play");
    }
    if (testLabel) testLabel.textContent = window.t ? window.t("voice.test_short", "Test") : "Test";
    if (testIcon) testIcon.className = "fa-solid fa-headphones";

    if (setTestBtn) {
      setTestBtn.classList.remove("testing-record", "testing-play");
    }
    if (setTestLabel) setTestLabel.textContent = window.t ? window.t("voice.test_voice", "Test Voice") : "Test Voice";
    if (setTestIcon) setTestIcon.className = "fa-solid fa-headphones";
  }
}
window.triggerVoiceSelfTest = triggerVoiceSelfTest;
window._getVoiceState = () => ({
  voiceRubberBandNode,
  voiceSoundTouchNode,
  activeVoicePreset,
  isVoiceTesting
});

function stopLocalMedia() {
  if (voiceSourceNode) {
    try { voiceSourceNode.disconnect(); } catch (e) { }
    voiceSourceNode = null;
  }
  if (rawLocalStream) {
    try { rawLocalStream.getTracks().forEach(track => track.stop()); } catch (e) { }
    rawLocalStream = null;
  }
  if (localStream) {
    try { localStream.getTracks().forEach(track => track.stop()); } catch (e) { }
    localStream = null;
  }
  if (el.localVideo) el.localVideo.srcObject = null;
  if (el.remoteAudio) el.remoteAudio.srcObject = null;
  voiceDestinationNode = null;
  if (voiceAudioCtx && voiceAudioCtx.state === "running") {
    voiceAudioCtx.suspend().catch(() => { });
  }
  resetMediaControlStates();
}

/**
 * Hardware Camera & Microphone Media Permission Handler
 */
async function initLocalMedia(mode) {
  try {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      console.warn("navigator.mediaDevices.getUserMedia is unavailable (HTTPS required).");
      showMediaPermissionModal(mode, "unsupported");
      return false;
    }

    const mediaConstraintsHierarchy = mode === "audio"
      ? [
        { audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false },
        { audio: true, video: false }
      ]
      : [
        {
          video: { width: { ideal: 1280, min: 640 }, height: { ideal: 720, min: 480 }, facingMode: "user" },
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        },
        { video: true, audio: true }
      ];

    let acquiredStream = null;
    let lastMediaError = null;

    for (const constraints of mediaConstraintsHierarchy) {
      try {
        acquiredStream = await navigator.mediaDevices.getUserMedia(constraints);
        if (acquiredStream) break;
      } catch (err) {
        lastMediaError = err;
      }
    }

    if (!acquiredStream) {
      if (lastMediaError) throw lastMediaError;
      return false;
    }

    stopLocalMedia();
    rawLocalStream = acquiredStream;

    // Route audio based on call mode & active voice persona:
    // When preset is "normal" (default real voice), ALWAYS use rawLocalStream directly.
    // 100% native mic fidelity, 0ms Web Audio latency, zero dropouts or voice cuts!
    if (mode === "audio" && (activeVoicePreset === "girl" || activeVoicePreset === "boy")) {
      const processedAudioTrack = await initVoiceEngine(rawLocalStream);
      if (processedAudioTrack && processedAudioTrack.readyState === "live") {
        localStream = new MediaStream([processedAudioTrack]);
      } else {
        localStream = rawLocalStream;
      }
    } else {
      localStream = rawLocalStream;
    }

    if (el.localVideo && mode === "video") {
      el.localVideo.muted = true;
      el.localVideo.srcObject = localStream;
      el.localVideo.play().catch(e => console.warn("Local video play notice:", e));
    }
    resetMediaControlStates();
    return true;
  } catch (err) {
    console.warn("Media permissions denied or unavailable:", err);
    return false;
  }
}

let currentV2ReplyTarget = null;

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function autoGrowChatInput() {
  if (!el.chatInput) return;
  el.chatInput.style.height = "auto";
  const newHeight = Math.max(Math.min(el.chatInput.scrollHeight, 140), 36);
  el.chatInput.style.height = newHeight + "px";
  if (el.chatInput.scrollHeight > 140) {
    el.chatInput.style.overflowY = "auto";
  } else {
    el.chatInput.style.overflowY = "hidden";
  }
}

function initiateV2ChatReply(msgId, sender) {
  const msgElem = document.getElementById(msgId);
  if (!msgElem) return;

  let snippet = "";
  const textContent = msgElem.querySelector(".v2-msg-text-content");
  if (textContent) {
    snippet = textContent.dataset.fullText || textContent.innerText;
  } else if (msgElem.querySelector(".v2-msg-gif-container.is-sticker") || msgElem.classList.contains("is-sticker-msg")) {
    snippet = "🏷️ [Sticker]";
  } else if (msgElem.querySelector(".v2-chat-gif-img")) {
    snippet = "🎬 [GIF]";
  } else if (msgElem.querySelector(".v2-chat-media-img")) {
    snippet = "📷 Photo";
  } else if (msgElem.querySelector(".v2-chat-media-video")) {
    snippet = "🎥 Video";
  } else {
    snippet = msgElem.innerText.replace("😊", "").replace("↩️", "").trim();
  }

  if (snippet.length > 60) snippet = snippet.substring(0, 60) + "...";

  currentV2ReplyTarget = { msgId, sender, snippet };

  const previewBox = document.getElementById("v2-chat-reply-preview");
  const previewLabel = document.getElementById("v2-reply-preview-label");
  const previewText = document.getElementById("v2-reply-preview-text");

  if (previewLabel) previewLabel.textContent = window.t ? window.t("chat.replying_to_user", "Replying to {{name}}", { name: sender }) : `Replying to ${sender}`;
  if (previewText) previewText.textContent = `"${snippet}"`;
  if (previewBox) previewBox.classList.remove("hidden");

  if (el.chatInput) el.chatInput.focus();
}

function cancelV2ChatReply() {
  currentV2ReplyTarget = null;
  const previewBox = document.getElementById("v2-chat-reply-preview");
  if (previewBox) previewBox.classList.add("hidden");
}

function toggleV2ReadMore(btn) {
  const container = btn.closest(".v2-msg-text-content");
  if (!container) return;
  const isExpanded = container.dataset.expanded === "true";
  const fullText = container.dataset.fullText;
  const truncText = container.dataset.truncText;

  if (isExpanded) {
    container.dataset.expanded = "false";
    container.innerHTML = `${escapeHtml(truncText)}... <span class="v2-read-more-btn" onclick="toggleV2ReadMore(this)">${window.t ? window.t("chat.read_more", "Read More") : "Read More"}</span>`;
  } else {
    container.dataset.expanded = "true";
    container.innerHTML = `${escapeHtml(fullText)} <span class="v2-read-more-btn" onclick="toggleV2ReadMore(this)">${window.t ? window.t("chat.read_less", "Read Less") : "Read Less"}</span>`;
  }
}

function toggleV2ReactionPicker(msgId, event) {
  if (event) event.stopPropagation();

  const msgElem = document.getElementById(msgId);
  // User messages are read-only for reactions (user cannot click/change reactions on their own message)
  if (msgElem && msgElem.classList.contains("user")) {
    return;
  }

  const oldPicker = document.querySelector(".v2-reaction-picker");
  if (oldPicker) {
    const parentMsgId = oldPicker.dataset.forMsgId;
    oldPicker.remove();
    if (parentMsgId === msgId) return;
  }

  const btn = document.getElementById(`react-btn-${msgId}`);
  if (!btn) return;

  const rect = btn.getBoundingClientRect();

  const picker = document.createElement("div");
  picker.className = "v2-reaction-picker";
  picker.dataset.forMsgId = msgId;

  // Calculate position in viewport to prevent any overflow/clipping
  const pickerWidth = 210;
  let leftPos = rect.left - 40;
  if (leftPos < 12) leftPos = 12;
  if (leftPos + pickerWidth > window.innerWidth - 12) {
    leftPos = window.innerWidth - pickerWidth - 12;
  }
  let topPos = rect.top - 46;
  if (topPos < 10) topPos = rect.bottom + 8;

  picker.style.cssText = `position: fixed !important; top: ${topPos}px !important; left: ${leftPos}px !important; z-index: 9999 !important;`;

  const emojis = ["❤️", "👍", "😂", "🔥", "😮", "😢"];
  emojis.forEach(emoji => {
    const item = document.createElement("span");
    item.className = "v2-reaction-emoji-item";
    item.textContent = emoji;
    item.onclick = (e) => {
      e.stopPropagation();
      sendV2Reaction(msgId, emoji);
      picker.remove();
    };
    picker.appendChild(item);
  });

  document.body.appendChild(picker);

  const closeHandler = (e) => {
    if (!picker.contains(e.target)) {
      picker.remove();
      document.removeEventListener("click", closeHandler);
    }
  };
  setTimeout(() => document.addEventListener("click", closeHandler), 50);
}

function sendV2Reaction(msgId, emoji) {
  applyV2MessageReaction(msgId, emoji, "user");
  if (socket && currentMatchTargetId) {
    socket.emit("signal", {
      targetId: currentMatchTargetId,
      signal: { type: "chat_reaction", msgId: msgId, emoji: emoji },
      clientVersion: "v2"
    });
  }
}

function applyV2MessageReaction(msgId, emoji, senderType) {
  const btn = document.getElementById(`react-btn-${msgId}`);
  if (!btn) return;
  btn.textContent = emoji;
  btn.classList.remove("hidden");
  btn.classList.add("active-reaction");

  const msgElem = document.getElementById(msgId);
  if (msgElem && msgElem.classList.contains("user")) {
    btn.style.pointerEvents = "none";
    btn.style.cursor = "default";
    btn.title = window.t ? window.t("chat.stranger_reacted", "Stranger reacted {{emoji}}", { emoji }) : `Stranger reacted ${emoji}`;
  }
}

let activeLightboxCloseCallback = null;
let currentLightboxIsViewOnce = false;
let currentLightboxMediaType = "image";
let lightboxCountdownInterval = null;
let lightboxVideoAnimFrame = null;
let isLightboxActive = false;

function renderCanvasWatermark(ctx, width, height, viewerNick, traceCode, timeStr) {
  ctx.save();

  const padX = Math.max(14, Math.min(24, Math.floor(width * 0.045)));
  const padY = Math.max(12, Math.min(22, Math.floor(height * 0.045)));

  // Responsive typography
  const cornerFontSize = Math.max(11, Math.min(15, Math.floor(width / 26)));
  const centerNickSize = Math.max(12, Math.min(17, Math.floor(width / 24)));
  const centerTraceSize = Math.max(11, Math.min(14, Math.floor(width / 28)));

  // Soft dark halo shadow for readability on any background
  ctx.shadowColor = "rgba(0, 0, 0, 0.88)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 1;

  // 1. Top-Left: Brand Name "HashGANG"
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.font = `bold ${cornerFontSize}px system-ui, -apple-system, sans-serif`;
  ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
  ctx.fillText("HashGANG", padX, padY);

  // 2. Bottom-Right: Date & Time (e.g. "17 Nov, 01:20 PM")
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.font = `600 ${cornerFontSize - 1}px system-ui, -apple-system, sans-serif`;
  ctx.fillStyle = "rgba(255, 255, 255, 0.70)";
  ctx.fillText(timeStr, width - padX, height - padY);

  // 3. Center: Username & Trace ID only (no extra labels, crystal clear & transparent)
  const centerX = width / 2;
  const centerY = height / 2;

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Center Line 1: Viewer Username
  ctx.font = `bold ${centerNickSize}px system-ui, -apple-system, sans-serif`;
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.fillText(viewerNick || "Stranger", centerX, centerY - (centerNickSize * 0.65));

  // Center Line 2: Trace ID (no label, soft mint tint)
  ctx.font = `700 ${centerTraceSize}px system-ui, -apple-system, sans-serif`;
  ctx.fillStyle = "rgba(200, 255, 230, 0.82)";
  ctx.fillText(traceCode || "HG-LIVE", centerX, centerY + (centerTraceSize * 0.65));

  ctx.restore();
}

function onLightboxSecurityBlur() {
  if (!isLightboxActive) return;
  triggerLightboxSecurityBlackout("blur");
}

function onLightboxSecurityVisibility() {
  if (!isLightboxActive) return;
  if (document.hidden) {
    triggerLightboxSecurityBlackout("visibility");
  }
}

function onLightboxSecurityKeyup(e) {
  if (!isLightboxActive) return;
  if (e.key === "Escape") {
    closeV2Lightbox();
    return;
  }
  if (e.key === "PrintScreen" || (e.ctrlKey && (e.key === "p" || e.key === "s"))) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText("⚠️ Screenshots are strictly prohibited on HashGANG Private Media.");
      }
    } catch (err) { }
    triggerLightboxSecurityBlackout("screenshot_key");
    v2ShowToast("⚠️ Screenshot attempt detected! Media destroyed.", 3500);
  }
}

let isHoldingMedia = false;
let hasStartedHoldingMedia = false;

function onLightboxTouchStart(e) {
  if (!isLightboxActive) return;
  // Multi-Touch Screen Capture Gesture Defense (3-finger / 2-finger swipe)
  if (e.touches && e.touches.length > 1) {
    if (e.cancelable) e.preventDefault();
    triggerLightboxSecurityBlackout("multi_touch_gesture");
  }
}

function onLightboxTouchMove(e) {
  if (!isLightboxActive) return;
  if (e.touches && e.touches.length > 1) {
    if (e.cancelable) e.preventDefault();
    triggerLightboxSecurityBlackout("multi_touch_gesture");
  }
}

function onLightboxHoldStart(e) {
  if (!isLightboxActive) return;
  if (e.type === "mousedown" && e.button !== 0) return; // Only primary mouse button

  if (e.touches && e.touches.length > 1) {
    if (e.cancelable) e.preventDefault();
    triggerLightboxSecurityBlackout("multi_touch_gesture");
    return;
  }

  const holdOverlay = document.getElementById("v2-lightbox-hold-overlay");
  const canvas = document.getElementById("v2-lightbox-canvas");
  const hiddenVideo = document.getElementById("v2-lightbox-hidden-video");
  const countdownBadge = document.getElementById("v2-lightbox-countdown-badge");
  const countdownText = document.getElementById("v2-countdown-text");
  const countdownCircle = document.getElementById("v2-countdown-circle-progress");

  if (!isHoldingMedia) {
    isHoldingMedia = true;
    hasStartedHoldingMedia = true;

    if (holdOverlay) holdOverlay.classList.add("hidden");
    if (canvas) canvas.style.filter = "none";

    if (currentLightboxMediaType === "video") {
      // Start Video Playback & Real-time Canvas Rendering Loop
      if (hiddenVideo) {
        hiddenVideo.play().catch(e => console.warn("Auto video play err:", e));

        const viewerNick = (typeof currentNickname !== "undefined" && currentNickname) ? currentNickname : "Stranger";
        const rawTrace = window.currentSessionTraceCode || window.lastReportableTraceCode || (currentMatchTargetId ? "HG" + currentMatchTargetId.slice(-6).toUpperCase() : (socket && socket.id ? "HG" + socket.id.slice(-6).toUpperCase() : "HG-LIVE"));
        const traceCode = String(rawTrace);
        const now = new Date();
        const datePart = now.toLocaleDateString([], { day: "2-digit", month: "short", year: "numeric" });
        const timePart = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const timeStr = `${datePart}, ${timePart}`;
        const ctx = canvas ? canvas.getContext("2d") : null;

        function drawVideoFrame() {
          if (!isLightboxActive) return;
          if (!hiddenVideo.paused && !hiddenVideo.ended && ctx) {
            ctx.drawImage(hiddenVideo, 0, 0, canvas.width, canvas.height);
            renderCanvasWatermark(ctx, canvas.width, canvas.height, viewerNick, traceCode, timeStr);

            if (currentLightboxIsViewOnce) {
              const dur = (hiddenVideo.duration && !isNaN(hiddenVideo.duration) && hiddenVideo.duration > 0) ? hiddenVideo.duration : 0;
              const cur = hiddenVideo.currentTime || 0;
              if (dur > 0) {
                const rem = Math.max(0, Math.ceil(dur - cur));
                if (countdownText) countdownText.textContent = `${rem}s`;
                if (countdownCircle) {
                  const off = (cur / dur) * 100;
                  countdownCircle.style.strokeDashoffset = String(off);
                }
              }
            }
          }
          lightboxVideoAnimFrame = requestAnimationFrame(drawVideoFrame);
        }
        if (lightboxVideoAnimFrame) cancelAnimationFrame(lightboxVideoAnimFrame);
        lightboxVideoAnimFrame = requestAnimationFrame(drawVideoFrame);
      }
    } else {
      // Start 10s countdown for Photos now that holding has begun!
      if (currentLightboxIsViewOnce && !lightboxCountdownInterval) {
        if (countdownBadge) countdownBadge.classList.remove("hidden");
        const totalMs = 10000;
        if (countdownText) countdownText.textContent = "10s";
        if (countdownCircle) countdownCircle.style.strokeDashoffset = "0";

        const startTime = Date.now();
        lightboxCountdownInterval = setInterval(() => {
          if (!isLightboxActive) {
            if (lightboxCountdownInterval) clearInterval(lightboxCountdownInterval);
            lightboxCountdownInterval = null;
            return;
          }
          const elapsed = Date.now() - startTime;
          const remaining = Math.max(0, totalMs - elapsed);
          const secs = Math.ceil(remaining / 1000);
          if (countdownText) countdownText.textContent = `${secs}s`;
          if (countdownCircle) {
            const offset = ((totalMs - remaining) / totalMs) * 100;
            countdownCircle.style.strokeDashoffset = String(offset);
          }

          if (remaining <= 0) {
            if (lightboxCountdownInterval) clearInterval(lightboxCountdownInterval);
            lightboxCountdownInterval = null;
            v2ShowToast("🔒 Photo expired and was destroyed.", 3000);
            closeV2Lightbox();
          }
        }, 100);
      }
    }
  }
}

function onLightboxHoldEnd(e) {
  if (!isLightboxActive) return;
  if (hasStartedHoldingMedia) {
    isHoldingMedia = false;
    hasStartedHoldingMedia = false;
    const isVid = (currentLightboxMediaType === "video");
    const video = document.getElementById("v2-lightbox-hidden-video");
    if (video) {
      try { video.pause(); } catch (err) { }
    }
    // User released finger / mouse while viewing ephemeral media -> immediately burn and close!
    v2ShowToast(isVid ? "🔒 Video closed and destroyed after viewing." : "🔒 Photo closed and destroyed after viewing.", 3000);
    closeV2Lightbox();
  }
}

function triggerLightboxSecurityBlackout(reason) {
  const blackout = document.getElementById("v2-lightbox-blackout");
  if (blackout) blackout.classList.remove("hidden");

  const video = document.getElementById("v2-lightbox-hidden-video");
  if (video) {
    try { video.pause(); } catch (e) { }
  }

  // If viewing confidential / view-once media, window switch, gesture or screenshot attempt permanently burns the media!
  if (currentLightboxIsViewOnce) {
    if (lightboxCountdownInterval) clearInterval(lightboxCountdownInterval);
    setTimeout(() => {
      closeV2Lightbox();
      v2ShowToast("⚠️ Privacy protection: Media closed because screen capture or gesture was detected.", 4000);
    }, 600);
  }
}

function openV2Lightbox(mediaType, dataUrl, isViewOnce = false, onClosed = null) {
  const modal = document.getElementById("v2-lightbox-modal");
  const canvas = document.getElementById("v2-lightbox-canvas");
  const hiddenVideo = document.getElementById("v2-lightbox-hidden-video");
  const titleEl = document.getElementById("v2-lightbox-header-title");
  const countdownBadge = document.getElementById("v2-lightbox-countdown-badge");
  const countdownText = document.getElementById("v2-countdown-text");
  const countdownCircle = document.getElementById("v2-countdown-circle-progress");
  const blackoutEl = document.getElementById("v2-lightbox-blackout");

  if (!modal || !canvas) return;

  isLightboxActive = true;
  currentLightboxIsViewOnce = Boolean(isViewOnce);
  currentLightboxMediaType = mediaType;
  activeLightboxCloseCallback = typeof onClosed === "function" ? onClosed : null;

  if (blackoutEl) blackoutEl.classList.add("hidden");

  // Determine viewer credentials using existing active chat/call trace code
  const viewerNick = (typeof currentNickname !== "undefined" && currentNickname) ? currentNickname : "Stranger";
  const rawTrace = window.currentSessionTraceCode || window.lastReportableTraceCode || (currentMatchTargetId ? "HG" + currentMatchTargetId.slice(-6).toUpperCase() : (socket && socket.id ? "HG" + socket.id.slice(-6).toUpperCase() : "HG-LIVE"));
  const traceCode = String(rawTrace);
  const now = new Date();
  const datePart = now.toLocaleDateString([], { day: "2-digit", month: "short", year: "numeric" });
  const timePart = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const timeStr = `${datePart}, ${timePart}`;

  // Header Title & Forensic Badge
  if (titleEl) {
    if (isViewOnce) {
      titleEl.innerHTML = `<span class="v2-view-once-badge-icon">1</span> <span>${mediaType === 'video' ? (window.t ? window.t("media.video_lbl", "Video") : "Video") : (window.t ? window.t("media.photo_lbl", "Photo") : "Photo")}</span> <span class="v2-forensic-pill"><i class="fa-solid fa-shield"></i> ${window.t ? window.t("media.trace_lbl", "Trace") : "Trace"}</span>`;
    } else {
      titleEl.innerHTML = `<i class="fa-solid fa-${mediaType === 'video' ? 'video' : 'image'} text-purple-400"></i> <span>${window.t ? window.t("media.preview_title", "Media Preview") : "Media Preview"}</span>`;
    }
  }

  const ctx = canvas.getContext("2d");

  const holdOverlay = document.getElementById("v2-lightbox-hold-overlay");
  const holdTitle = document.getElementById("v2-hold-title");
  const holdSub = document.getElementById("v2-hold-sub");
  const holdBadgeText = document.getElementById("v2-hold-badge-text");

  // Multi-target binding for seamless touch anywhere (overlay, body, canvas)
  if (holdOverlay) {
    holdOverlay.onmousedown = onLightboxHoldStart;
    holdOverlay.ontouchstart = onLightboxHoldStart;
    holdOverlay.oncontextmenu = (e) => e.preventDefault();
  }
  if (canvas) {
    canvas.onmousedown = onLightboxHoldStart;
    canvas.ontouchstart = onLightboxHoldStart;
    canvas.oncontextmenu = (e) => e.preventDefault();
    canvas.ondragstart = (e) => e.preventDefault();
  }

  // Attach Security & Gesture Listeners (blur, visibilitychange, keyup, touch gestures)
  window.addEventListener("blur", onLightboxSecurityBlur);
  document.addEventListener("visibilitychange", onLightboxSecurityVisibility);
  window.addEventListener("keyup", onLightboxSecurityKeyup);
  window.addEventListener("touchstart", onLightboxTouchStart, { passive: false });
  window.addEventListener("touchmove", onLightboxTouchMove, { passive: false });
  window.addEventListener("touchend", onLightboxHoldEnd);
  window.addEventListener("touchcancel", onLightboxHoldEnd);
  window.addEventListener("mouseup", onLightboxHoldEnd);

  if (mediaType === "image") {
    if (hiddenVideo) {
      hiddenVideo.pause();
      hiddenVideo.removeAttribute("src");
      hiddenVideo.style.display = "none";
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!isLightboxActive) return;
      const maxW = Math.min(window.innerWidth * 0.92, 780);
      const maxH = Math.min(window.innerHeight * 0.70, 620);
      let w = img.naturalWidth || img.width || 400;
      let h = img.naturalHeight || img.height || 300;

      const scale = Math.min(maxW / w, maxH / h, 1);
      const scaledW = Math.round(w * scale);
      const scaledH = Math.round(h * scale);

      canvas.width = scaledW;
      canvas.height = scaledH;
      ctx.drawImage(img, 0, 0, scaledW, scaledH);
      renderCanvasWatermark(ctx, scaledW, scaledH, viewerNick, traceCode, timeStr);
    };
    img.src = dataUrl;

    if (isViewOnce) {
      if (countdownBadge) countdownBadge.classList.remove("hidden");
      if (countdownText) countdownText.textContent = "10s";
      if (countdownCircle) countdownCircle.style.strokeDashoffset = "0";
      if (holdOverlay) holdOverlay.classList.remove("hidden");
      if (holdTitle) holdTitle.textContent = window.t ? window.t("media.touch_hold_view", "Touch & Hold to View") : "Touch & Hold to View";
      if (holdSub) holdSub.textContent = window.t ? window.t("media.hold_view_sub", "Hold down to view • Lifting finger destroys it") : "Hold down to view • Lifting finger destroys it";
      if (holdBadgeText) holdBadgeText.textContent = window.t ? window.t("media.view_once_10s", "View Once (10s)") : "View Once (10s)";
      canvas.style.filter = "blur(22px)";

      if (lightboxCountdownInterval) {
        clearInterval(lightboxCountdownInterval);
        lightboxCountdownInterval = null;
      }
      // Note: Countdown begins in onLightboxHoldStart when user presses and holds!
    } else {
      if (countdownBadge) countdownBadge.classList.add("hidden");
      if (holdOverlay) holdOverlay.classList.add("hidden");
      canvas.style.filter = "none";
    }
  } else {
    // Video Handling
    if (hiddenVideo) {
      hiddenVideo.pause();
      hiddenVideo.src = dataUrl;
      hiddenVideo.currentTime = 0;
      hiddenVideo.muted = false;
      hiddenVideo.playsInline = true;
      hiddenVideo.style.display = "none";

      const setupVideoCanvas = () => {
        if (!isLightboxActive) return;
        const maxW = Math.min(window.innerWidth * 0.92, 720);
        const maxH = Math.min(window.innerHeight * 0.68, 540);
        const vw = hiddenVideo.videoWidth || 480;
        const vh = hiddenVideo.videoHeight || 360;
        const scale = Math.min(maxW / vw, maxH / vh, 1);
        canvas.width = Math.round(vw * scale);
        canvas.height = Math.round(vh * scale);

        if (hiddenVideo.duration && !isNaN(hiddenVideo.duration) && hiddenVideo.duration > 0) {
          const durSec = Math.ceil(hiddenVideo.duration);
          if (countdownText) countdownText.textContent = `${durSec}s`;
          if (holdBadgeText) holdBadgeText.textContent = window.t ? window.t("media.view_once_ns", "View Once ({{s}}s)", { s: durSec }) : `View Once (${durSec}s)`;
        }

        // Draw preview frame onto canvas with watermark
        try {
          ctx.drawImage(hiddenVideo, 0, 0, canvas.width, canvas.height);
          renderCanvasWatermark(ctx, canvas.width, canvas.height, viewerNick, traceCode, timeStr);
        } catch (e) { }
      };

      hiddenVideo.onloadedmetadata = setupVideoCanvas;
      if (hiddenVideo.readyState >= 1) {
        setupVideoCanvas();
      }

      hiddenVideo.onended = () => {
        if (currentLightboxIsViewOnce) {
          v2ShowToast("🔒 Video finished and was destroyed.", 3000);
          closeV2Lightbox();
        }
      };

      if (isViewOnce) {
        if (countdownBadge) countdownBadge.classList.remove("hidden");
        if (countdownText) countdownText.textContent = "...";
        if (countdownCircle) countdownCircle.style.strokeDashoffset = "0";
        if (holdOverlay) holdOverlay.classList.remove("hidden");
        if (holdTitle) holdTitle.textContent = window.t ? window.t("media.touch_hold_play", "Touch & Hold to Play") : "Touch & Hold to Play";
        if (holdSub) holdSub.textContent = window.t ? window.t("media.hold_play_sub", "Hold down to play • Lifting finger destroys it") : "Hold down to play • Lifting finger destroys it";
        if (holdBadgeText) holdBadgeText.textContent = window.t ? window.t("media.view_once_video", "View Once (Video)") : "View Once (Video)";
        canvas.style.filter = "blur(22px)";
      } else {
        if (countdownBadge) countdownBadge.classList.add("hidden");
        if (holdOverlay) holdOverlay.classList.add("hidden");
        canvas.style.filter = "none";
        canvas.style.cursor = "pointer";
        canvas.onclick = () => {
          if (hiddenVideo.paused) hiddenVideo.play();
          else hiddenVideo.pause();
        };
      }
    }
  }

  modal.classList.remove("hidden");

  // Push history state so Android / mobile hardware back button closes lightbox instead of dropping the call!
  try {
    history.pushState({ modal: "lightbox" }, "", window.location.href);
  } catch (e) { }
}

function closeV2Lightbox(fromPopstate = false) {
  isLightboxActive = false;
  currentLightboxIsViewOnce = false;
  currentLightboxMediaType = "image";

  window.removeEventListener("blur", onLightboxSecurityBlur);
  document.removeEventListener("visibilitychange", onLightboxSecurityVisibility);
  window.removeEventListener("keyup", onLightboxSecurityKeyup);
  window.removeEventListener("touchstart", onLightboxTouchStart);
  window.removeEventListener("touchmove", onLightboxTouchMove);
  window.removeEventListener("touchend", onLightboxHoldEnd);
  window.removeEventListener("touchcancel", onLightboxHoldEnd);
  window.removeEventListener("mouseup", onLightboxHoldEnd);

  isHoldingMedia = false;
  hasStartedHoldingMedia = false;

  if (lightboxCountdownInterval) {
    clearInterval(lightboxCountdownInterval);
    lightboxCountdownInterval = null;
  }
  if (lightboxVideoAnimFrame) {
    cancelAnimationFrame(lightboxVideoAnimFrame);
    lightboxVideoAnimFrame = null;
  }

  const modal = document.getElementById("v2-lightbox-modal");
  const canvas = document.getElementById("v2-lightbox-canvas");
  const hiddenVideo = document.getElementById("v2-lightbox-hidden-video");
  const blackoutEl = document.getElementById("v2-lightbox-blackout");
  const holdOverlay = document.getElementById("v2-lightbox-hold-overlay");

  if (blackoutEl) blackoutEl.classList.add("hidden");

  if (holdOverlay) {
    holdOverlay.classList.add("hidden");
    holdOverlay.onmousedown = null;
    holdOverlay.ontouchstart = null;
    holdOverlay.oncontextmenu = null;
  }

  if (hiddenVideo) {
    try {
      hiddenVideo.pause();
      hiddenVideo.removeAttribute("src");
      hiddenVideo.load();
    } catch (e) { }
  }

  if (canvas) {
    canvas.onclick = null;
    canvas.onmousedown = null;
    canvas.ontouchstart = null;
    canvas.oncontextmenu = null;
    canvas.ondragstart = null;
    canvas.style.filter = "none";
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.width = 0;
    canvas.height = 0;
  }

  if (modal) modal.classList.add("hidden");

  if (typeof activeLightboxCloseCallback === "function") {
    const cb = activeLightboxCloseCallback;
    activeLightboxCloseCallback = null;
    try { cb(); } catch (e) { }
  }

  // If closed via UI click (not popstate), pop the history entry cleanly
  if (!fromPopstate && window.history.state && window.history.state.modal === "lightbox") {
    try {
      history.back();
    } catch (e) { }
  }
}

window.initiateV2ChatReply = initiateV2ChatReply;
window.cancelV2ChatReply = cancelV2ChatReply;
window.toggleV2ReadMore = toggleV2ReadMore;
window.toggleV2ReactionPicker = toggleV2ReactionPicker;
window.sendV2Reaction = sendV2Reaction;
window.applyV2MessageReaction = applyV2MessageReaction;
window.openV2Lightbox = openV2Lightbox;
window.closeV2Lightbox = closeV2Lightbox;
window.sendChatMessage = sendChatMessage;

/**
 * Event Listeners & UI Helpers
 */
function setupEventListeners() {
  if (el.btnSendChat) {
    el.btnSendChat.addEventListener("click", sendChatMessage);
  }
  if (el.chatInput) {
    el.chatInput.addEventListener("input", () => {
      autoGrowChatInput();
    });
    el.chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
      }
    });
  }

  const groupInput = document.getElementById("v2-group-input-field");
  if (groupInput) {
    groupInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendGroupMessage();
      }
    });
    groupInput.addEventListener("input", () => {
      hideDockHint();
      groupInput.style.height = "auto";
      const newHeight = Math.min(groupInput.scrollHeight, 110);
      groupInput.style.height = (newHeight > 36 ? newHeight : 36) + "px";
    });
  }

  const inputNewNick = document.getElementById("v2-input-new-nick");
  if (inputNewNick) {
    inputNewNick.addEventListener("input", (e) => {
      clearNickInlineError("v2-nick-inline-error");
      // Disallow spaces (auto-replace with _), allow alphanumeric and safe separators (_ - .)
      const filtered = e.target.value.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_\-\.]/g, "").slice(0, 20);
      if (filtered !== e.target.value) {
        e.target.value = filtered;
      }
      if (typeof containsUnparliamentaryWords === "function" && containsUnparliamentaryWords(filtered)) {
        setNickInlineError("v2-nick-inline-error", "v2-input-new-nick", "⚠️ Nickname contains unparliamentary words. Please choose another.");
      }
    });
    inputNewNick.addEventListener("paste", (e) => {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData)?.getData("text") || "";
      const filtered = pasted.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_\-\.]/g, "");
      const start = inputNewNick.selectionStart || 0;
      const end = inputNewNick.selectionEnd || 0;
      const current = inputNewNick.value || "";
      const updated = (current.slice(0, start) + filtered + current.slice(end)).slice(0, 20);
      inputNewNick.value = updated;
      const newCursorPos = Math.min(start + filtered.length, updated.length);
      inputNewNick.setSelectionRange(newCursorPos, newCursorPos);
      if (typeof containsUnparliamentaryWords === "function" && containsUnparliamentaryWords(updated)) {
        setNickInlineError("v2-nick-inline-error", "v2-input-new-nick", "⚠️ Nickname contains unparliamentary words. Please choose another.");
      }
    });
    inputNewNick.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        saveNewNickname();
      }
    });
  }

  // Close Top Dropdown Popover Menu when clicking outside
  document.addEventListener("click", (e) => {
    const menuBtn = document.getElementById("v2-btn-menu-toggle");
    if (el.popoverMenu && !el.popoverMenu.classList.contains("hidden")) {
      if (!el.popoverMenu.contains(e.target) && (!menuBtn || !menuBtn.contains(e.target))) {
        el.popoverMenu.classList.add("hidden");
      }
    }
  });

  // Window Focus Blur Privacy Shield (Active ONLY during live Video Call Mode)
  window.addEventListener("blur", () => {
    if (currentChatMode === "video" && !isStoppedByUser && currentMatchTargetId && el.privacyShield) {
      el.privacyShield.classList.remove("hidden");
    }
  });
  window.addEventListener("focus", () => {
    if (el.privacyShield) el.privacyShield.classList.add("hidden");
  });

  // Screen-Wide Mouse Wheel Scrolling for Chat Messages Feed
  window.addEventListener("wheel", (e) => {
    if (currentChatMode === "text" && el.chatDrawer && !el.chatDrawer.classList.contains("closed") && el.chatMessages) {
      el.chatMessages.scrollTop += e.deltaY;
    }
  }, { passive: true });

  // Screen-Wide Touch Drag Scrolling for Mobile Devices
  let touchStartY = 0;
  window.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches[0]) {
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (currentChatMode === "text" && el.chatDrawer && !el.chatDrawer.classList.contains("closed") && el.chatMessages) {
      if (e.touches && e.touches[0]) {
        const currentY = e.touches[0].clientY;
        const deltaY = touchStartY - currentY;
        touchStartY = currentY;
        el.chatMessages.scrollTop += deltaY;
      }
    }
  }, { passive: true });

  // Pagehide & Beforeunload Media Cleanup to prevent camera/mic leaks on tab close / minimize
  const cleanupMediaOnUnload = () => {
    try {
      cleanupPeerConnection();
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        localStream = null;
      }
      if (socket && socket.connected) {
        socket.emit("leave_queue", { clientVersion: "v2" });
        if (currentMatchTargetId) {
          socket.emit("disconnect_peer", { targetId: currentMatchTargetId });
        }
        // Note: Do not call socket.disconnect() on pagehide!
        // Pagehide fires whenever mobile users switch apps, minimize the PWA, or lock their phone.
        // Calling disconnect() kills auto-reconnection and bricks real-time communication on resume.
      }
    } catch (e) { }
  };

  window.addEventListener("pagehide", cleanupMediaOnUnload);
  window.addEventListener("beforeunload", () => {
    cleanupMediaOnUnload();
    try {
      if (socket && socket.connected) {
        socket.disconnect();
      }
    } catch (e) { }
  });

  // Mobile Virtual Keyboard Viewport Height Adjustment for Chat Drawer and Group Chat Dock
  if (window.visualViewport) {
    const handleVisualViewportChange = () => {
      const vHeight = window.visualViewport.height;
      const wHeight = window.innerHeight;
      const groupInput = document.getElementById("v2-group-input-field");
      const isTypingInGroup = groupInput && (document.activeElement === groupInput);
      const isTypingInChat = el.chatInput && (document.activeElement === el.chatInput);
      const groupStage = document.getElementById("v2-group-chat-stage");
      const groupDock = document.getElementById("v2-group-dock");

      // 1. Private Chat Drawer Keyboard Adjust
      if (currentChatMode === "text" && el.chatDrawer && !el.chatDrawer.classList.contains("closed")) {
        const keyboardHeight = Math.max(0, wHeight - vHeight);
        if (keyboardHeight > 80 && isTypingInChat) {
          el.chatDrawer.style.paddingBottom = `${keyboardHeight}px`;
          if (el.chatMessages) el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
        } else {
          el.chatDrawer.style.paddingBottom = "0px";
        }
      }

      // 2. Group Chat Input Dock Keyboard Adjust
      if (groupStage && !groupStage.classList.contains("hidden") && (!inCall || !currentMatchTargetId)) {
        if (isTypingInGroup) {
          if (groupDock) {
            groupDock.classList.add("keyboard-open");
            groupDock.style.transform = ""; // Never translateY! Pure flexbox layout
          }
          // Check if browser resized the layout viewport automatically (Android Chrome/WebAPK with resizes-content)
          const isLayoutResized = Math.abs(wHeight - vHeight) < 25;
          if (isLayoutResized) {
            // Android Chrome / WebAPK with interactive-widget=resizes-content:
            // Layout viewport is ALREADY resized by browser. Zero offset needed!
            groupStage.style.bottom = "0px";
          } else {
            // iOS Safari or browsers where window.innerHeight does not resize:
            // Constrain stage bottom to stop directly above virtual keyboard
            const keyboardHeight = Math.max(0, wHeight - vHeight);
            groupStage.style.bottom = `${keyboardHeight}px`;
          }
          scrollGroupFeedToBottom(false);
        } else {
          // Keyboard closed
          if (groupDock) {
            groupDock.classList.remove("keyboard-open");
            groupDock.style.transform = "";
            groupDock.style.paddingBottom = "";
          }
          groupStage.style.bottom = "0px";
          if (window.scrollY !== 0 || window.scrollX !== 0) {
            window.scrollTo(0, 0);
          }
        }
      }
    };

    window.visualViewport.addEventListener("resize", handleVisualViewportChange);
    window.visualViewport.addEventListener("scroll", () => {
      if (window.scrollY !== 0 || window.scrollX !== 0) {
        window.scrollTo(0, 0);
      }
    });
  }

  // Bind focus & blur listeners on group input to guarantee clean transitions
  const groupInputCandidate = document.getElementById("v2-group-input-field");
  if (groupInputCandidate) {
    groupInputCandidate.addEventListener("focus", () => {
      const dock = document.getElementById("v2-group-dock");
      if (dock) dock.classList.add("keyboard-open");
      requestAnimationFrame(() => {
        if (window.scrollY !== 0 || window.scrollX !== 0) {
          window.scrollTo(0, 0);
        }
        scrollGroupFeedToBottom(false);
      });
    });

    groupInputCandidate.addEventListener("blur", () => {
      const stage = document.getElementById("v2-group-chat-stage");
      if (stage) stage.style.bottom = "0px";
      const dock = document.getElementById("v2-group-dock");
      if (dock) {
        dock.style.transform = "";
        dock.style.paddingBottom = "";
        dock.classList.remove("keyboard-open");
      }
      window.scrollTo(0, 0);
      setTimeout(() => {
        if (window.scrollY !== 0 || window.scrollX !== 0) {
          window.scrollTo(0, 0);
        }
      }, 100);
    });
  }

  // Prevent unwanted page scrolling across mobile browsers
  window.addEventListener("scroll", () => {
    if (window.scrollY !== 0 || window.scrollX !== 0) {
      window.scrollTo(0, 0);
    }
  }, { passive: true });

  // Continuous Input Rescue Watchdog for Standalone PWAs & Mobile Browsers
  window.addEventListener("pageshow", () => {
    if (socket && !socket.connected && !socket.active) {
      console.log("🔄 [pageshow] Reconnecting socket...");
      try { socket.connect(); } catch (e) { }
    }
    ensureInputFieldsVisibility();
    window.scrollTo(0, 0);
  });
  window.addEventListener("focus", () => {
    if (socket && !socket.connected && !socket.active) {
      console.log("🔄 [focus] Reconnecting socket...");
      try { socket.connect(); } catch (e) { }
    }
    ensureInputFieldsVisibility();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      if (socket && !socket.connected && !socket.active) {
        console.log("🔄 [visibilitychange] Reconnecting socket...");
        try { socket.connect(); } catch (e) { }
      }
      ensureInputFieldsVisibility();
      window.scrollTo(0, 0);
    }
  });
  window.addEventListener("resize", () => {
    ensureInputFieldsVisibility();
  });
  window.addEventListener("orientationchange", () => {
    setTimeout(() => {
      ensureInputFieldsVisibility();
      window.scrollTo(0, 0);
    }, 150);
  });

  // Post-launch staggered watchdog: enforces dock visibility as Android splash screen and system insets settle
  [100, 300, 600, 1200, 2500].forEach((delay) => {
    setTimeout(ensureInputFieldsVisibility, delay);
  });
}

function sendChatMessage() {
  if (!el.chatInput) return;
  const text = el.chatInput.value.trim();
  const targetId = currentMatchTargetId || window.currentMatchTargetId;
  if (!text || !socket || !targetId) return;

  // Single-word Greeting ("Hi", "Hello", "Hey", "Hai") -> Auto Animated WebP Sticker
  if (GREETING_REGEX.test(text)) {
    const greetingStickerUrl = getNextGreetingSticker();
    const msgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const replyData = currentV2ReplyTarget ? { ...currentV2ReplyTarget } : null;

    appendMediaMessage("You", "sticker", greetingStickerUrl, "user", replyData, msgId, false, true);

    socket.emit("signal", {
      targetId: targetId,
      signal: {
        type: "chat",
        text: text,
        gif: { url: greetingStickerUrl, type: "sticker", isGreeting: true },
        mediaType: "sticker",
        dataUrl: greetingStickerUrl,
        msgId: msgId,
        replyTo: replyData
      },
      clientVersion: "v2"
    });

    el.chatInput.value = "";
    autoGrowChatInput();
    cancelV2ChatReply();
    return;
  }

  // Link / URL blocking: Prevent external links, phishing, IP loggers, and spam in 1v1 private chat
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)|(\b[a-zA-Z0-9-]+\.(com|org|net|xyz|online|site|app|io|co|link|live|fun|store|club|ai|gg|ru|cn|cc|to|is)\b)|(\b[a-zA-Z0-9-]+\.(in|me|ly)\/[^\s]+)|(t\.me\/[^\s]+)|(wa\.me\/[^\s]+)|(iplogger\.[^\s]+)|(grabify\.[^\s]+)|(bit\.ly\/[^\s]+)|(tinyurl\.com\/[^\s]+)/i;
  if (urlRegex.test(text)) {
    showDockHint("⚠️ Links are blocked in private chat to protect against scams.", "warn", 4000);
    return;
  }

  const msgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
  const replyData = currentV2ReplyTarget ? { ...currentV2ReplyTarget } : null;

  appendChatMessage("You", text, "user", replyData, msgId);

  socket.emit("signal", {
    targetId: targetId,
    signal: { type: "chat", text: text, msgId: msgId, replyTo: replyData },
    clientVersion: "v2"
  });

  el.chatInput.value = "";
  autoGrowChatInput();
  cancelV2ChatReply();
}

/**
 * Client-Side Auto Compression for High-Res Camera Images
 */
function compressImageBeforeSend(file, maxDim = 1200, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

let pendingPrivateUploadIsViewOnce = false;

/**
 * Safe Compressed Media Upload & Progress Notification
 */
async function v2HandleMediaUpload(event, isViewOnce = true) {
  const finalIsViewOnce = true; // All 1v1 private photos & videos are strictly View-Once & Forensically Shielded
  pendingPrivateUploadIsViewOnce = false;

  const file = event.target.files && event.target.files[0];
  if (!file || !socket || !currentMatchTargetId) {
    if (!currentMatchTargetId) v2ShowToast("⚠️ Connect to a stranger first!");
    return;
  }

  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");
  if (!isImage && !isVideo) {
    v2ShowToast("⚠️ Please select an Image or Video file.");
    return;
  }

  // Safety Limit: 800KB for video base64 payload to prevent Socket.io 1MB maxHttpBufferSize disconnects
  if (isVideo && file.size > 800 * 1024) {
    v2ShowToast("⚠️ Video file is too large (Max 800KB). Please pick a smaller clip!");
    return;
  }
  if (isImage && file.size > 10 * 1024 * 1024) {
    v2ShowToast("⚠️ Image size exceeds 10MB limit.");
    return;
  }

  const mediaType = isImage ? "image" : "video";

  // Notify partner that file transfer has started
  socket.emit("signal", {
    targetId: currentMatchTargetId,
    signal: { type: "media_transfer_start", mediaType: mediaType },
    clientVersion: "v2"
  });

  v2ShowToast(isImage ? "⏳ Sending Photo..." : "⏳ Sending Video...");

  try {
    let dataUrl = "";
    if (isImage) {
      // Auto compress phone camera photos (e.g. 6MB -> 150KB) to prevent socket frame overflow!
      dataUrl = await compressImageBeforeSend(file);
    } else {
      dataUrl = await new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = e => res(e.target.result);
        r.onerror = rej;
        r.readAsDataURL(file);
      });
    }

    const msgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
    const replyData = currentV2ReplyTarget ? { ...currentV2ReplyTarget } : null;

    if (currentChatMode === "audio") {
      renderSharedAudioMedia(mediaType, dataUrl, finalIsViewOnce, true);
    } else if (currentChatMode === "video") {
      renderSharedVideoMedia(mediaType, dataUrl, finalIsViewOnce, true);
    } else {
      appendMediaMessage("You", mediaType, dataUrl, "user", replyData, msgId, finalIsViewOnce);
    }

    socket.emit("signal", {
      targetId: currentMatchTargetId,
      signal: {
        type: "media",
        mediaType: mediaType,
        dataUrl: dataUrl,
        msgId: msgId,
        replyTo: replyData,
        isViewOnce: Boolean(finalIsViewOnce)
      },
      clientVersion: "v2"
    });
    cancelV2ChatReply();
  } catch (err) {
    console.error("Media compression/upload error:", err);
    v2ShowToast("⚠️ Failed to process file attachment.");
  }

  event.target.value = "";
}

function appendChatMessage(sender, text, type, replyTo = null, msgId = null) {
  if (!el.chatMessages) initDOMElements();
  if (!el.chatMessages) el.chatMessages = document.getElementById("v2-chat-messages") || document.getElementById("chat-messages");
  if (!el.chatMessages) return;

  playAudioChime("msg");

  if (!msgId) msgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

  const isReplyToMe = Boolean(replyTo && replyTo.sender === "You" && type === "stranger");
  const msgDiv = document.createElement("div");
  msgDiv.id = msgId;
  msgDiv.className = `v2-chat-msg ${type}${isReplyToMe ? " is-reply-to-me" : ""}`;

  let replyHtml = "";
  if (replyTo) {
    let quotedAuthor = replyTo.sender;
    if (type === "stranger") {
      if (replyTo.sender === "You") quotedAuthor = "Stranger";
      else if (replyTo.sender === "Stranger") quotedAuthor = "You";
    }
    const safeAuthor = escapeHtml(quotedAuthor);
    const cleanSnippet = decodeHtmlEntities(replyTo.snippet || "");
    const safeSnippet = escapeHtml(cleanSnippet);
    const safeMsgId = escapeHtml(String(replyTo.msgId || ""));
    const replyBadgeHtml = isReplyToMe ? `<div class="v2-reply-to-me-badge"><i class="fa-solid fa-reply"></i> ${window.t ? window.t("chat.replied_to_you", "Replied to You") : "Replied to You"}</div>` : "";
    replyHtml = `${replyBadgeHtml}<div class="v2-quoted-bubble" onclick="handleQuotedReplyClick(this)" data-target-id="${safeMsgId}" data-reply-nick="${safeAuthor}" data-reply-snippet="${safeSnippet}" title="${window.t ? window.t("chat.view_original", "Click to view original message") : "Click to view original message"}"><span class="v2-quoted-author">${safeAuthor === "You" ? (window.t ? window.t("game.you_lbl", "You") : "You") : (safeAuthor === "Stranger" ? (window.t ? window.t("call.stranger", "Stranger") : "Stranger") : safeAuthor)}</span><span class="v2-quoted-text">${safeSnippet}</span></div>`;
  }

  let textHtml = "";
  const lines = text.split("\n");
  if (text.length > 320 || lines.length > 6) {
    let truncatedText = text;
    if (lines.length > 6) {
      truncatedText = lines.slice(0, 5).join("\n");
    }
    if (truncatedText.length > 320) {
      truncatedText = truncatedText.substring(0, 320);
    }
    textHtml = `<span class="v2-msg-text-content" dir="auto" data-expanded="false" data-full-text="${escapeHtml(text)}" data-trunc-text="${escapeHtml(truncatedText)}">${escapeHtml(truncatedText)}... <span class="v2-read-more-btn" onclick="toggleV2ReadMore(this)">${window.t ? window.t("chat.read_more", "Read More") : "Read More"}</span></span>`;
  } else {
    textHtml = `<span class="v2-msg-text-content" dir="auto">${escapeHtml(text)}</span>`;
  }

  let actionsHtml = "";
  if (type === "user") {
    actionsHtml = `<div class="v2-msg-external-actions"><button class="v2-ext-act-btn hidden" id="react-btn-${msgId}" title="${window.t ? window.t("chat.reaction", "Reaction") : "Reaction"}" style="pointer-events: none; cursor: default;">😊</button><button class="v2-ext-act-btn" title="${window.t ? window.t("chat.reply", "Reply") : "Reply"}" onclick="initiateV2ChatReply('${msgId}', 'You')">↩️</button></div>`;
  } else {
    actionsHtml = `<div class="v2-msg-external-actions"><button class="v2-ext-act-btn" title="${window.t ? window.t("chat.reply", "Reply") : "Reply"}" onclick="initiateV2ChatReply('${msgId}', 'Stranger')">↩️</button><button class="v2-ext-act-btn" id="react-btn-${msgId}" title="${window.t ? window.t("chat.react", "React") : "React"}" onclick="toggleV2ReactionPicker('${msgId}', event)">😊</button></div>`;
  }

  const isNearBottom = el.chatMessages ? ((el.chatMessages.scrollHeight - el.chatMessages.scrollTop - el.chatMessages.clientHeight) <= 120) : true;

  msgDiv.innerHTML = `${replyHtml}${textHtml}${actionsHtml}`;
  el.chatMessages.appendChild(msgDiv);

  privateChatMsgCounter++;
  if (typeof handlePrivateChatPacing === "function") {
    handlePrivateChatPacing();
  }

  setTimeout(() => {
    if (el.chatMessages && (type === "user" || isNearBottom)) {
      el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
    }
  }, 30);
}

function appendSafetyPillMessage(noticeText) {
  if (!el.chatMessages) initDOMElements();
  if (!el.chatMessages) el.chatMessages = document.getElementById("v2-chat-messages") || document.getElementById("chat-messages");
  if (!el.chatMessages) return;

  const pillDiv = document.createElement("div");
  pillDiv.className = "v2-chat-safety-pill";
  pillDiv.innerHTML = `<i class="fa-solid fa-shield-halved"></i> <span>${escapeHtml(noticeText)}</span>`;

  const isNearBottom = el.chatMessages ? ((el.chatMessages.scrollHeight - el.chatMessages.scrollTop - el.chatMessages.clientHeight) <= 120) : true;
  el.chatMessages.appendChild(pillDiv);

  setTimeout(() => {
    if (el.chatMessages && isNearBottom) {
      el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
    }
  }, 30);
}
window.appendSafetyPillMessage = appendSafetyPillMessage;

const v2PendingChatMedia = {};
window.v2PendingChatMedia = v2PendingChatMedia;

function appendMediaMessage(sender, mediaType, dataUrl, type, replyTo = null, msgId = null, isViewOnce = false, isGreeting = false) {
  if (!el.chatMessages) initDOMElements();
  if (!el.chatMessages) el.chatMessages = document.getElementById("v2-chat-messages") || document.getElementById("chat-messages");
  if (!el.chatMessages) return;

  const isNearBottom = el.chatMessages ? ((el.chatMessages.scrollHeight - el.chatMessages.scrollTop - el.chatMessages.clientHeight) <= 120) : true;

  playAudioChime("msg");

  if (!msgId) msgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

  const isReplyToMe = Boolean(replyTo && replyTo.sender === "You" && type === "stranger");
  const msgDiv = document.createElement("div");
  msgDiv.id = msgId;
  const isSticker = mediaType === "sticker";
  msgDiv.className = `v2-chat-msg ${type}${isSticker ? " is-sticker-msg" : ""}${isReplyToMe ? " is-reply-to-me" : ""}`;

  let replyHtml = "";
  if (replyTo) {
    let quotedAuthor = replyTo.sender;
    if (type === "stranger") {
      if (replyTo.sender === "You") quotedAuthor = "Stranger";
      else if (replyTo.sender === "Stranger") quotedAuthor = "You";
    }
    const safeAuthor = escapeHtml(quotedAuthor);
    const cleanSnippet = decodeHtmlEntities(replyTo.snippet || "");
    const safeSnippet = escapeHtml(cleanSnippet);
    const safeMsgId = escapeHtml(String(replyTo.msgId || ""));
    const replyBadgeHtml = isReplyToMe ? `<div class="v2-reply-to-me-badge"><i class="fa-solid fa-reply"></i> ${window.t ? window.t("chat.replied_to_you", "Replied to You") : "Replied to You"}</div>` : "";
    replyHtml = `${replyBadgeHtml}<div class="v2-quoted-bubble" onclick="handleQuotedReplyClick(this)" data-target-id="${safeMsgId}" data-reply-nick="${safeAuthor}" data-reply-snippet="${safeSnippet}" title="${window.t ? window.t("chat.view_original", "Click to view original message") : "Click to view original message"}"><span class="v2-quoted-author">${safeAuthor === "You" ? (window.t ? window.t("game.you_lbl", "You") : "You") : (safeAuthor === "Stranger" ? (window.t ? window.t("call.stranger", "Stranger") : "Stranger") : safeAuthor)}</span><span class="v2-quoted-text">${safeSnippet}</span></div>`;
  }

  let mediaHtml = "";
  if (mediaType === "gif" || mediaType === "sticker") {
    const isSticker = mediaType === "sticker";
    const displayMode = getMediaDisplayMode();
    if (isGreeting || displayMode !== "tap_to_view") {
      const stickerAttrs = isSticker ? 'width="120" height="120" loading="eager"' : 'loading="lazy"';
      mediaHtml = `
        <div class="v2-msg-gif-container ${isSticker ? 'is-sticker' : ''}">
          <img src="${escapeHtml(dataUrl)}" class="v2-chat-gif-img" alt="${isSticker ? 'Sticker' : 'GIF'}" ${stickerAttrs} />
        </div>
      `;
    } else {
      v2PendingChatMedia[msgId] = { mediaType, dataUrl, isViewOnce: false, isUser: (type === 'user') };
      const isUser = (type === "user");
      const iconClass = isSticker ? "fa-solid fa-note-sticky" : "fa-solid fa-film";
      const label = isSticker
        ? (isUser ? (window.t ? window.t("media.sticker_sent", "Sticker sent") : "Sticker sent") : (window.t ? window.t("media.sticker_received", "Sticker received") : "Sticker received"))
        : (isUser ? (window.t ? window.t("media.gif_sent", "GIF sent") : "GIF sent") : (window.t ? window.t("media.gif_received", "GIF received") : "GIF received"));
      mediaHtml = `
        <div class="v2-media-privacy-card" id="privacy-card-${msgId}">
          <div class="v2-media-privacy-header">
            <i class="${iconClass}"></i>
            <span>${label}</span>
          </div>
          <button type="button" class="v2-media-reveal-btn" onclick="revealMediaCard('${msgId}')">
            <i class="fa-solid fa-eye"></i> ${window.t ? window.t("chat.tap_to_view", "Tap to View") : "Tap to View"}
          </button>
        </div>
      `;
    }
  } else if (type === "user") {
    mediaHtml = `
      <div class="v2-media-privacy-card">
        <div class="v2-media-privacy-header">
          <span class="v2-view-once-badge-icon">1</span>
          <span>${mediaType === 'image' ? (window.t ? window.t("media.photo_sent", "Photo sent") : "Photo sent") : (window.t ? window.t("media.video_sent", "Video sent") : "Video sent")}</span>
        </div>
      </div>
    `;
  } else {
    // Incoming Stranger Media: Strictly View-Once & Forensically Shielded
    v2PendingChatMedia[msgId] = { mediaType, dataUrl, isViewOnce: true, isUser: false };
    mediaHtml = `
      <div class="v2-media-privacy-card" id="privacy-card-${msgId}">
        <div class="v2-media-privacy-header">
          <span class="v2-view-once-badge-icon">1</span>
          <span>${mediaType === 'image' ? (window.t ? window.t("media.photo_received", "Photo received") : "Photo received") : (window.t ? window.t("media.video_received", "Video received") : "Video received")}</span>
        </div>
        <button type="button" class="v2-media-reveal-btn" onclick="revealMediaCard('${msgId}')">
          <i class="fa-solid fa-eye"></i> ${mediaType === 'image' ? (window.t ? window.t("media.view_photo", "View Photo") : "View Photo") : (window.t ? window.t("media.view_video", "View Video") : "View Video")}
        </button>
      </div>
    `;
  }

  let waveBackHtml = "";
  const isGreetingSticker = Boolean(isSticker && (isGreeting || (typeof GREETING_STICKERS_POOL !== "undefined" && GREETING_STICKERS_POOL.includes(dataUrl))));
  if (isGreetingSticker && type === "stranger") {
    waveBackHtml = `
      <div class="v2-wave-back-wrap">
        <button type="button" class="v2-wave-back-btn" onclick="handlePrivateWaveBack('${msgId}')">
          <span class="v2-wave-hand">👋</span> ${window.t ? window.t("chat.wave_back", "Wave Back") : "Wave Back"}
        </button>
      </div>
    `;
  }

  let actionsHtml = "";
  if (type === "user") {
    actionsHtml = `<div class="v2-msg-external-actions"><button class="v2-ext-act-btn hidden" id="react-btn-${msgId}" title="${window.t ? window.t("chat.reaction", "Reaction") : "Reaction"}" style="pointer-events: none; cursor: default;">😊</button><button class="v2-ext-act-btn" title="${window.t ? window.t("chat.reply", "Reply") : "Reply"}" onclick="initiateV2ChatReply('${msgId}', 'You')">↩️</button></div>`;
  } else {
    actionsHtml = `<div class="v2-msg-external-actions"><button class="v2-ext-act-btn" title="${window.t ? window.t("chat.reply", "Reply") : "Reply"}" onclick="initiateV2ChatReply('${msgId}', 'Stranger')">↩️</button><button class="v2-ext-act-btn" id="react-btn-${msgId}" title="${window.t ? window.t("chat.react", "React") : "React"}" onclick="toggleV2ReactionPicker('${msgId}', event)">😊</button></div>`;
  }

  msgDiv.innerHTML = `${replyHtml}${mediaHtml}${waveBackHtml}${actionsHtml}`;
  el.chatMessages.appendChild(msgDiv);

  privateChatMsgCounter++;
  if (typeof handlePrivateChatPacing === "function") {
    handlePrivateChatPacing();
  }

  const doPrivateScroll = (smooth = true) => {
    if (el.chatMessages && (type === "user" || isNearBottom)) {
      if (smooth) {
        el.chatMessages.scrollTo({ top: el.chatMessages.scrollHeight, behavior: "smooth" });
      } else {
        el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
      }
    }
  };

  doPrivateScroll(true);
  requestAnimationFrame(() => doPrivateScroll(false));
  setTimeout(() => doPrivateScroll(true), 60);
  setTimeout(() => doPrivateScroll(false), 200);

  const mediaImg = msgDiv.querySelector("img, video");
  if (mediaImg) {
    mediaImg.addEventListener("load", () => doPrivateScroll(false), { once: true });
  }
}

function revealMediaCard(msgId) {
  const item = v2PendingChatMedia[msgId];
  if (!item) return;
  const card = document.getElementById(`privacy-card-${msgId}`);
  if (!card) return;

  if (typeof trackV2Event === "function") {
    trackV2Event("media_shield_action", { action: "reveal", media_type: item.mediaType });
  }

  const isPhotoOrVideo = (item.mediaType === "image" || item.mediaType === "video");
  if (item.isViewOnce || isPhotoOrVideo) {
    openV2Lightbox(item.mediaType, item.dataUrl, true, () => {
      delete v2PendingChatMedia[msgId];
      if (card) {
        card.className = "v2-media-privacy-card opened";
        card.innerHTML = `<span class="v2-view-once-badge-icon">1</span> <span><i class="fa-solid fa-check"></i> ${window.t ? window.t("media.opened", "Opened") : "Opened"}</span>`;
      }
    });
  } else {
    const wrap = document.createElement("div");
    wrap.className = "v2-media-revealed-wrap";
    wrap.id = `revealed-media-${msgId}`;

    let mediaElem;
    if (item.mediaType === "image") {
      mediaElem = document.createElement("img");
      mediaElem.src = item.dataUrl;
      mediaElem.className = "v2-chat-media-img";
      mediaElem.alt = "Shared Photo";
      mediaElem.onclick = () => openV2Lightbox("image", item.dataUrl);
    } else if (item.mediaType === "video") {
      mediaElem = document.createElement("video");
      mediaElem.src = item.dataUrl;
      mediaElem.className = "v2-chat-media-video";
      mediaElem.controls = true;
      mediaElem.playsInline = true;
      mediaElem.onclick = () => openV2Lightbox("video", item.dataUrl);
    } else {
      const isStk = item.mediaType === "sticker";
      mediaElem = document.createElement("img");
      mediaElem.src = item.dataUrl;
      mediaElem.className = `v2-chat-gif-img${isStk ? " is-sticker" : ""}`;
      mediaElem.alt = isStk ? "Sticker" : "GIF";
      if (isStk) {
        mediaElem.width = 120;
        mediaElem.height = 120;
      }
    }

    const hideBtn = document.createElement("button");
    hideBtn.type = "button";
    hideBtn.className = "v2-media-hide-btn";
    hideBtn.title = "Hide media for privacy";
    hideBtn.onclick = () => hideMediaCard(msgId);
    hideBtn.innerHTML = `<i class="fa-solid fa-eye-slash"></i> Tap to Hide`;

    wrap.appendChild(mediaElem);
    wrap.appendChild(hideBtn);

    card.replaceWith(wrap);
  }
}

function hideMediaCard(msgId) {
  const item = v2PendingChatMedia[msgId];
  if (!item) return;
  const wrap = document.getElementById(`revealed-media-${msgId}`);
  if (!wrap) return;

  if (typeof trackV2Event === "function") {
    trackV2Event("media_shield_action", { action: "hide", media_type: item.mediaType });
  }

  const isUser = Boolean(item.isUser);
  const isStk = item.mediaType === "sticker";
  const isGif = item.mediaType === "gif";
  let iconClass = "fa-solid fa-image";
  let label = isUser ? "Photo sent" : "Photo received";

  if (item.mediaType === "video") {
    iconClass = "fa-solid fa-video";
    label = isUser ? "Video sent" : "Video received";
  } else if (isStk) {
    iconClass = "fa-solid fa-note-sticky";
    label = isUser ? "Sticker sent" : "Sticker received";
  } else if (isGif) {
    iconClass = "fa-solid fa-film";
    label = isUser ? "GIF sent" : "GIF received";
  }

  const card = document.createElement("div");
  card.className = "v2-media-privacy-card";
  card.id = `privacy-card-${msgId}`;
  card.innerHTML = `
    <div class="v2-media-privacy-header">
      <i class="${iconClass}"></i>
      <span>${label}</span>
    </div>
    <button type="button" class="v2-media-reveal-btn" onclick="revealMediaCard('${msgId}')">
      <i class="fa-solid fa-eye"></i> Tap to View
    </button>
  `;

  wrap.replaceWith(card);
}

function updateStatus(state, text) {
  if (el.statusDot) el.statusDot.className = `v2-status-dot ${state}`;
  if (el.statusText) el.statusText.textContent = text;
}

function updateUIState(state) {
  if (state === "idle") {
    if (el.groupChatStage) el.groupChatStage.classList.remove("hidden");
    if (el.searchStage) el.searchStage.classList.add("hidden");
    if (typeof renderLoungeSkeletonLoader === "function") renderLoungeSkeletonLoader();
    ensureInputFieldsVisibility();
    updateToolbarForMode("idle");
  }
}

/* UI Popover Toggles & Global Window Bindings */
function toggleV2Menu(e) {
  if (e) e.stopPropagation();
  if (el.popoverMenu) el.popoverMenu.classList.toggle("hidden");
}

let currentV2InviteCode = null;
let currentV2InviteUrl = null;

function generateV2InviteCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

let activeModalOrigin = "hero";
let currentShare1v1Mode = "video";

function handleMenuShareClick(event) {
  if (event) {
    try { event.preventDefault(); event.stopPropagation(); } catch (e) { }
  }
  if (el.popoverMenu) el.popoverMenu.classList.add("hidden");
  openV2ShareModal("direct_1v1", "text");
}
window.handleMenuShareClick = handleMenuShareClick;

function copySettingsShareLink(btn) {
  const shareUrl = "https://chat.hashgang.com";
  const doFeedback = () => {
    if (btn) {
      const origHtml = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check" style="color: #4ade80;"></i> <span>Copied!</span>';
      setTimeout(() => {
        btn.innerHTML = origHtml;
      }, 2500);
    }
    v2ShowToast("📋 HashGANG Chat link copied to clipboard!");
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).then(doFeedback).catch(() => {
      doFeedback();
    });
  } else {
    doFeedback();
  }
}
window.copySettingsShareLink = copySettingsShareLink;

function handleSettingsPrivateInvite() {
  closeV2SettingsModal();
  openV2ShareModal("direct_1v1", "text");
}
window.handleSettingsPrivateInvite = handleSettingsPrivateInvite;

function handleShareApp(event) {
  if (event) {
    try { event.preventDefault(); event.stopPropagation(); } catch (e) { }
  }
  if (el.popoverMenu) el.popoverMenu.classList.add("hidden");
  openV2ShareModal("direct_1v1", "text");
}
window.handleShareApp = handleShareApp;

function openV2ShareModal(context = "invite", selectedMode = null) {
  const mode = selectedMode || (context === "direct_1v1" ? "video" : currentChatMode || "text");
  currentShare1v1Mode = mode;
  currentV2InviteCode = generateV2InviteCode();
  const baseUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}`;
  const timestamp = Date.now();
  currentV2InviteUrl = `${baseUrl}?invite=${currentV2InviteCode}&mode=${mode}&t=${timestamp}`;
  v2TimeoutInviteUrl = currentV2InviteUrl;
  window.v2TimeoutInviteUrl = v2TimeoutInviteUrl;
  window.currentV2InviteCode = currentV2InviteCode;
  window.currentV2InviteUrl = currentV2InviteUrl;

  if (socket && socket.connected) {
    socket.emit("create_invite_room", { inviteCode: currentV2InviteCode, mode: mode, clientVersion: "v2" });
  }

  if (context === "viral_card") {
    activeModalOrigin = "viral_card";
  } else if (context === "direct_1v1") {
    activeModalOrigin = "direct_1v1";
  } else {
    activeModalOrigin = "search_early";
  }

  // Dynamic DOM Text Updates
  const badgeEl = document.getElementById("v2-timeout-badge-text");
  const headingEl = document.getElementById("v2-timeout-status-heading");
  const subtextEl = document.getElementById("v2-timeout-subtext-para");
  const retryBtnText = document.getElementById("v2-btn-timeout-retry-text");
  const retryBtnIcon = document.getElementById("v2-btn-timeout-retry-icon");
  const modeSelector = document.getElementById("v2-share-mode-selector");
  const linkInputBox = document.getElementById("v2-share-link-input-box");
  const linkInput = document.getElementById("v2-share-link-input");
  const trustBox = document.getElementById("v2-timeout-trust-box");
  const protipBox = document.getElementById("v2-timeout-protip-box");

  if (activeModalOrigin === "direct_1v1") {
    const modeLabel = (mode === "video")
      ? (window.t ? window.t("drawer.video_call", "Video Call") : "Video Call")
      : (mode === "audio")
        ? (window.t ? window.t("drawer.audio_call", "Audio Call") : "Audio Call")
        : (window.t ? window.t("drawer.text_chat", "Text Chat") : "Text Chat");
    if (badgeEl) badgeEl.innerHTML = `<i class="fa-solid fa-lock text-purple-400"></i> ${window.t ? window.t("share.private_link_badge", "Private Link") : "Private Link"}`;
    if (headingEl) {
      headingEl.className = "v2-timeout-status-badge invite-mode";
      headingEl.innerHTML = `🔒 ${window.t ? window.t("share.private_mode_link", "Private {{mode}} Link", { mode: modeLabel }) : `Private ${modeLabel} Link`}`;
    }
    if (subtextEl) subtextEl.innerHTML = window.t ? window.t("share.private_link_desc", "Share this private link with anyone. They click to connect directly with you in private {{mode}} (No phone number or login needed).", { mode: modeLabel.toLowerCase() }) : `Share this private link with anyone. They click to connect directly with you in private ${modeLabel.toLowerCase()} (No phone number or login needed).`;
    if (retryBtnText) retryBtnText.textContent = window.t ? window.t("share.back_to_group", "Back to Group") : "Back to Group";
    if (retryBtnIcon) retryBtnIcon.className = "fa-solid fa-arrow-left";

    // Show mode selector & direct link input
    if (modeSelector) modeSelector.classList.remove("hidden");
    if (linkInputBox) linkInputBox.classList.remove("hidden");
    if (linkInput) linkInput.value = currentV2InviteUrl;
    updateShareModePillUI(mode);

    // Hide unnecessary marketing text boxes
    if (trustBox) trustBox.classList.add("hidden");
    if (protipBox) protipBox.classList.add("hidden");
  } else {
    // Normal share modes (Timeout, Group Room invite, or Hero)
    if (modeSelector) modeSelector.classList.add("hidden");
    if (linkInputBox) linkInputBox.classList.add("hidden");
    if (trustBox) trustBox.classList.remove("hidden");
    if (protipBox) protipBox.classList.remove("hidden");

    if (activeModalOrigin === "viral_card") {
      const rNum = activeGroupRoomNumber || 1;
      if (badgeEl) badgeEl.innerHTML = `<i class="fa-solid fa-user-group text-emerald-400"></i> ${window.t ? window.t("share.group_invite_badge", "Group #{{n}} Invite", { n: rNum }) : `Group #${rNum} Invite`}`;
      if (headingEl) {
        headingEl.className = "v2-timeout-status-badge invite-mode";
        headingEl.innerHTML = `👥 ${window.t ? window.t("share.bring_friends", "Bring Friends into Group #{{n}}!", { n: rNum }) : `Bring Friends into Group #${rNum}!`}`;
      }
      if (subtextEl) subtextEl.innerHTML = window.t ? window.t("share.bring_friends_sub", "Share the link on WhatsApp! Friends join this room anonymously with secret random nicknames.") : "Share the link on WhatsApp! Friends join this room anonymously with secret random nicknames.";
      if (retryBtnText) retryBtnText.textContent = window.t ? window.t("share.back_to_chat", "Back to Chat") : "Back to Chat";
      if (retryBtnIcon) retryBtnIcon.className = "fa-solid fa-arrow-left";
    } else {
      if (badgeEl) badgeEl.innerHTML = `<i class="fa-solid fa-paper-plane text-purple-400"></i> ${window.t ? window.t("share.instant_connect", "Instant Direct Connect") : "Instant Direct Connect"}`;
      if (headingEl) {
        headingEl.className = "v2-timeout-status-badge invite-mode";
        headingEl.innerHTML = `🚀 ${window.t ? window.t("share.invite_friends_title", "Invite Friends to HashGANG!") : "Invite Friends to HashGANG!"}`;
      }
      if (subtextEl) subtextEl.innerHTML = window.t ? window.t("share.invite_friends_sub", "Share your personal room link below to jump directly into a private chat or match instantly with active online users!") : "Share your personal room link below to jump directly into a private chat or match instantly with active online users!";
      if (retryBtnText) retryBtnText.textContent = window.t ? window.t("share.back_to_search", "Back to Search") : "Back to Search";
      if (retryBtnIcon) retryBtnIcon.className = "fa-solid fa-magnifying-glass";
    }
  }

  const modal = document.getElementById("v2-share-modal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.style.display = "flex";
  }
}

function switchShare1v1Mode(newMode) {
  if (!["video", "audio", "text"].includes(newMode)) return;
  currentShare1v1Mode = newMode;
  updateShareModePillUI(newMode);

  const baseUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}`;
  const timestamp = Date.now();
  currentV2InviteUrl = `${baseUrl}?invite=${currentV2InviteCode}&mode=${newMode}&t=${timestamp}`;
  v2TimeoutInviteUrl = currentV2InviteUrl;
  window.v2TimeoutInviteUrl = v2TimeoutInviteUrl;

  const headingEl = document.getElementById("v2-timeout-status-heading");
  const subtextEl = document.getElementById("v2-timeout-subtext-para");
  const linkInput = document.getElementById("v2-share-link-input");
  const modeLabel = (newMode === "video")
    ? (window.t ? window.t("drawer.video_call", "Video Call") : "Video Call")
    : (newMode === "audio")
      ? (window.t ? window.t("drawer.audio_call", "Audio Call") : "Audio Call")
      : (window.t ? window.t("drawer.text_chat", "Text Chat") : "Text Chat");

  if (headingEl) headingEl.innerHTML = `🔒 ${window.t ? window.t("share.private_mode_link", "Private {{mode}} Link", { mode: modeLabel }) : `Private ${modeLabel} Link`}`;
  if (subtextEl) subtextEl.innerHTML = window.t ? window.t("share.private_link_desc", "Share this private link with anyone. They click to connect directly with you in private {{mode}} (No phone number or login needed).", { mode: modeLabel.toLowerCase() }) : `Share this private link with anyone. They click to connect directly with you in private ${modeLabel.toLowerCase()} (No phone number or login needed).`;
  if (linkInput) linkInput.value = currentV2InviteUrl;

  if (socket && socket.connected && currentV2InviteCode) {
    socket.emit("create_invite_room", { inviteCode: currentV2InviteCode, mode: newMode, clientVersion: "v2" });
  }

  v2ShowToast(window.t ? window.t("share.switched_link", "Switched to {{mode}} link!", { mode: modeLabel }) : `Switched to ${modeLabel} link!`);
}

function updateShareModePillUI(mode) {
  const pills = {
    video: document.getElementById("v2-share-pill-video"),
    audio: document.getElementById("v2-share-pill-audio"),
    text: document.getElementById("v2-share-pill-text")
  };
  Object.keys(pills).forEach((k) => {
    if (pills[k]) {
      if (k === mode) {
        pills[k].classList.add("active");
      } else {
        pills[k].classList.remove("active");
      }
    }
  });
}

function handleDynamicModalAction() {
  closeV2ShareModal();
}

function closeV2ShareModal(e) {
  const modal = document.getElementById("v2-share-modal");
  if (e && e.target !== modal && !e.target.classList.contains("v2-close-btn")) return;

  const origin = activeModalOrigin;
  if (modal) {
    modal.classList.add("hidden");
    modal.style.display = "none";
  }
}

function closeV2TimeoutModal(e) {
  closeV2ShareModal(e);
}

function copyV2Link() {
  copyV2TimeoutInviteLink();
}

function triggerV2TimeoutNativeShare(platform) {
  let shareText = `🔥 Hey! Join me on HashGANG (100% Real Humans, No Bots). Click to connect directly with me: ${v2TimeoutInviteUrl || window.location.href}`;
  if (activeModalOrigin === "viral_card") {
    shareText = `🔥 Hey! Join me in Group #${activeGroupRoomNumber || 1} on HashGANG! Everyone chats anonymously with secret nicknames: ${v2TimeoutInviteUrl || window.location.href}`;
  } else if (activeModalOrigin === "direct_1v1") {
    const modeLabel = (currentShare1v1Mode === "video") ? "Private Video Call" : (currentShare1v1Mode === "audio") ? "Private Audio Call" : "Private Text Chat";
    shareText = `🔒 Join my ${modeLabel} on HashGANG (100% Free & Anonymous, No App Download):\n\n${currentV2InviteUrl}`;
  }

  if (platform === "telegram") {
    const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(v2TimeoutInviteUrl || window.location.href)}&text=${encodeURIComponent(shareText)}`;
    window.open(tgUrl, "_blank");
    v2ShowToast("Opening Telegram Share... ✈️");
    return;
  }

  // Default WhatsApp / Web Share
  if (navigator.share) {
    navigator.share({
      title: "HashGANG",
      text: shareText,
      url: v2TimeoutInviteUrl || window.location.href
    }).then(() => {
      v2ShowToast("Shared! Waiting for friend to connect... 🚀");
    }).catch((err) => {
      if (err.name !== "AbortError") {
        const encodedMsg = encodeURIComponent(shareText);
        window.open(`https://api.whatsapp.com/send?text=${encodedMsg}`, "_blank");
      }
    });
  } else {
    const encodedMsg = encodeURIComponent(shareText);
    window.open(`https://api.whatsapp.com/send?text=${encodedMsg}`, "_blank");
    v2ShowToast("Opening WhatsApp Share... 🚀");
  }
}

function copyV2TimeoutInviteLink() {
  let shareText = v2TimeoutInviteUrl || window.location.href;
  if (activeModalOrigin === "direct_1v1") {
    shareText = currentV2InviteUrl;
  } else if (activeModalOrigin === "viral_card") {
    shareText = `🔥 Hey! Join me in Group #${activeGroupRoomNumber || 1} on HashGANG: ${v2TimeoutInviteUrl || window.location.href}`;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareText).then(() => {
      v2ShowToast("Link copied to clipboard! 📋");
    }).catch(() => {
      fallbackCopyText(shareText);
    });
  } else {
    fallbackCopyText(shareText);
  }
}

function fallbackCopyText(text) {
  const tempInput = document.createElement("textarea");
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand("copy");
    v2ShowToast("Invite Link Copied! Share in your groups 🚀");
  } catch (err) {
    v2ShowToast("Failed to copy link.");
  }
  document.body.removeChild(tempInput);
}

function v2StartCall() {
  v2SelectModeAndStart(currentChatMode || "text");
}

function retryV2SearchFromTimeout() {
  closeV2ShareModal();
  v2StartCall();
}

function checkV2UrlInviteParameters() {
  const urlParams = new URLSearchParams(window.location.search);
  const rawInviteCode = urlParams.get("invite");
  const modeParam = urlParams.get("mode");
  const timestampParam = urlParams.get("t");

  // Sanitize inviteCode to alphanumeric characters only (max 12 chars)
  const inviteCode = rawInviteCode ? rawInviteCode.replace(/[^a-zA-Z0-9]/g, "").slice(0, 12) : null;

  if (modeParam && ["video", "audio", "text"].includes(modeParam)) {
    currentChatMode = modeParam;
  }

  if (inviteCode) {
    // 15-Minute Link Expiry Check
    const parsedTs = parseInt(timestampParam, 10);
    const isExpired = !isNaN(parsedTs) && (Date.now() - parsedTs > 15 * 60 * 1000);
    if (isExpired) {
      console.log("⏰ [v2 Url Invite] Invite link expired. Falling back to group chat.");
      v2ShowToast("⏰ This private link has expired. Welcome to Group Chat!");
      try { sessionStorage.removeItem("hg_pending_invite"); } catch (e) { }
      window.pendingV2InviteCode = null;
      window.isJoiningPrivateInvite = false;
    } else {
      window.pendingV2InviteCode = inviteCode;
      window.isJoiningPrivateInvite = true;
      try {
        sessionStorage.setItem("hg_pending_invite", JSON.stringify({
          code: inviteCode,
          mode: currentChatMode,
          ts: !isNaN(parsedTs) ? parsedTs : Date.now()
        }));
      } catch (e) { }
      console.log(`🔗 [v2 Url Invite] Found personal invite code: ${inviteCode} [Mode: ${currentChatMode}]`);
      v2ShowToast(`🤝 Connecting to private ${currentChatMode.toUpperCase()} chat...`, 4000);
    }
  } else {
    // Normal visit or page refresh (no ?invite=... query param):
    // Clear any lingering pending invite so reload never hijacks user into private invite limbo
    try {
      sessionStorage.removeItem("hg_pending_invite");
    } catch (e) { }
    window.pendingV2InviteCode = null;
    window.isJoiningPrivateInvite = false;
  }

  // Parse Group Room URL Parameter (e.g. ?room=2)
  const roomParam = urlParams.get("room");
  if (roomParam) {
    const parsedRoom = parseInt(roomParam, 10);
    if (!isNaN(parsedRoom) && parsedRoom > 0 && parsedRoom <= 1000) {
      window.pendingV2RequestedRoom = parsedRoom;
      console.log(`👥 [v2 Group Invite] Found requested group room: #${parsedRoom}`);
    }
  }

  // Clean address bar so user never retains or re-shares stale query parameters
  if (urlParams.has("invite") || urlParams.has("room") || urlParams.has("mode") || urlParams.has("t")) {
    try {
      if (window.history && window.history.replaceState) {
        const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
      }
    } catch (e) { }
  }
}

function shareToSocial(platform) {
  const textInput = document.getElementById("v2-share-text-input");
  const messageText = textInput ? textInput.value : `🔥 Hey! Connect with me on HashGANG!\n💬 Free HD Video, Audio & Text Chat (No Signup required).\nJoin directly: ${currentV2InviteUrl || "https://chat.hashgang.com"}`;
  const encodedText = encodeURIComponent(messageText);
  const rawUrl = currentV2InviteUrl || "https://chat.hashgang.com";
  const encodedUrl = encodeURIComponent(rawUrl);

  if (platform === "whatsapp") {
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`);
  } else if (platform === "telegram") {
    window.open(`https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent("🔥 Hey! Connect with me on HashGANG!\n💬 Free HD Video, Audio & Text Chat (No Signup required).\nJoin directly:")}`);
  } else if (platform === "twitter") {
    window.open(`https://twitter.com/intent/tweet?text=${encodedText}`);
  } else if (platform === "facebook") {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`);
  } else if (platform === "snapchat") {
    navigator.clipboard.writeText(messageText);
    v2ShowToast("Message & private link copied! Paste in Snapchat Story or DM 👻");
  } else if (platform === "instagram") {
    navigator.clipboard.writeText(messageText);
    v2ShowToast("Message & private link copied! Paste in Instagram DM, Bio or Story 📸");
  }
}

function syncAudioMuteUI() {
  const btnMute = document.getElementById("v2-btn-mute");
  const audioTrack = localStream ? localStream.getAudioTracks()[0] : null;
  const isMuted = audioTrack ? !audioTrack.enabled : false;
  isAudioMuted = isMuted;

  if (btnMute) {
    if (isMuted) {
      btnMute.classList.add("muted");
      btnMute.innerHTML = `<i class="fa-solid fa-microphone-slash text-rose-400"></i>`;
      btnMute.title = window.t ? window.t("call.unmute_mic", "Unmute Mic") : "Unmute Mic";
    } else {
      btnMute.classList.remove("muted");
      btnMute.innerHTML = `<i class="fa-solid fa-microphone"></i>`;
      btnMute.title = window.t ? window.t("call.mute_mic", "Mute Mic") : "Mute Mic";
    }
  }

  const avatarLabel = document.getElementById("v2-audio-label");
  if (avatarLabel && currentChatMode === "audio") {
    avatarLabel.innerHTML = isMuted
      ? `<span class="text-rose-400">🔇 ${window.t ? window.t("call.mic_muted", "Microphone Muted") : "Microphone Muted"}</span>`
      : `<span class="text-emerald-400">🟢 ${window.t ? window.t("call.voice_conn", "Voice Stranger Connected") : "Voice Stranger Connected"}</span>`;
  }
}

function syncVideoCamUI() {
  const btnCam = document.getElementById("v2-btn-cam");
  const videoTrack = localStream ? localStream.getVideoTracks()[0] : null;
  const isOff = videoTrack ? !videoTrack.enabled : false;
  isVideoOff = isOff;

  if (btnCam) {
    if (isOff) {
      btnCam.classList.add("off");
      btnCam.innerHTML = `<i class="fa-solid fa-video-slash text-rose-400"></i>`;
      btnCam.title = window.t ? window.t("call.turn_on_cam", "Turn On Camera") : "Turn On Camera";
    } else {
      btnCam.classList.remove("off");
      btnCam.innerHTML = `<i class="fa-solid fa-video"></i>`;
      btnCam.title = window.t ? window.t("call.turn_off_cam", "Turn Off Camera") : "Turn Off Camera";
    }
  }
}

function resetMediaControlStates() {
  isAudioMuted = false;
  isVideoOff = false;
  syncAudioMuteUI();
  syncVideoCamUI();
}

function toggleAudio() {
  if (!localStream) {
    v2ShowToast("⚠️ Connect to a call first to toggle microphone!");
    return;
  }
  const audioTrack = localStream.getAudioTracks()[0];
  if (!audioTrack) {
    v2ShowToast("⚠️ No audio track found.");
    return;
  }

  audioTrack.enabled = !audioTrack.enabled;
  const isMuted = !audioTrack.enabled;
  isAudioMuted = isMuted;
  if (rawLocalStream) {
    const rawTrack = rawLocalStream.getAudioTracks()[0];
    if (rawTrack) rawTrack.enabled = audioTrack.enabled;
  }

  syncAudioMuteUI();
  v2ShowToast(isMuted ? "🔇 Microphone Muted" : "🎙️ Microphone Active");
}

function toggleVideo() {
  if (!localStream) {
    v2ShowToast("⚠️ Connect to a video call first to toggle camera!");
    return;
  }
  const videoTrack = localStream.getVideoTracks()[0];
  if (!videoTrack) {
    v2ShowToast("⚠️ No video track found.");
    return;
  }

  videoTrack.enabled = !videoTrack.enabled;
  const isOff = !videoTrack.enabled;
  isVideoOff = isOff;

  syncVideoCamUI();
  v2ShowToast(isOff ? "📹 Camera Turned Off" : "🎥 Camera Active");
}

/**
 * Toggle Collapsible Footer SEO Links Section
 */
function toggleV2SeoLinks() {
  const container = document.getElementById("v2-seo-links-container");
  const chevron = document.getElementById("v2-seo-chevron");
  if (!container) return;
  const isHidden = container.classList.toggle("hidden");
  if (chevron) {
    chevron.style.transform = isHidden ? "rotate(0deg)" : "rotate(180deg)";
  }
}
window.toggleV2SeoLinks = toggleV2SeoLinks;


// Bind all global click handler functions to window object
window.v2SelectModeAndStart = v2SelectModeAndStart;
window.v2HandleStartOrNext = v2HandleStartOrNext;
window.v2StartCall = v2StartCall;
window.v2StopCall = v2StopCall;
window.toggleV2Menu = toggleV2Menu;
window.openV2ShareModal = openV2ShareModal;
window.closeV2ShareModal = closeV2ShareModal;
window.copyV2Link = copyV2Link;
window.toggleAudio = toggleAudio;
window.toggleVideo = toggleVideo;
window.toggleV2VideoSwap = toggleV2VideoSwap;
window.v2RetryMediaPermission = v2RetryMediaPermission;
window.v2SwitchModeAndSearch = v2SwitchModeAndSearch;
window.shareToSocial = shareToSocial;
window.v2HandleMediaUpload = v2HandleMediaUpload;
window.v2ShowToast = v2ShowToast;
window.triggerV2AudioMediaUpload = triggerV2AudioMediaUpload;
window.dismissV2AudioSharedMedia = dismissV2AudioSharedMedia;
window.dismissV2VideoSharedMedia = dismissV2VideoSharedMedia;
window.handlePwaInstallPrompt = handlePwaInstallPrompt;
window.switchCamera = switchCamera;
window.closeV2TimeoutModal = closeV2TimeoutModal;
window.triggerV2TimeoutNativeShare = triggerV2TimeoutNativeShare;
window.copyV2TimeoutInviteLink = copyV2TimeoutInviteLink;
window.retryV2SearchFromTimeout = retryV2SearchFromTimeout;
window.handleDynamicModalAction = handleDynamicModalAction;

/**
 * Canonical Report & Block Stranger Action
 * Works both during active call AND after stranger abruptly disconnects
 * Always redirects user back to the safe Group Chat lobby
 */
function v2ReportAndBlockStranger() {
  const targetId = currentMatchTargetId || lastReportablePeerId;
  const traceCode = window.currentSessionTraceCode || lastReportableTraceCode || "N/A";

  if (!targetId && (!traceCode || traceCode === "N/A")) {
    v2ShowToast("⚠️ No recent stranger to report.");
    return;
  }

  const confirmReport = confirm(window.t ? window.t("call.confirm_report", "🚩 Report this stranger for inappropriate behavior / nudity?\n\nSession Trace Code: {{code}}\nThey will be immediately blocked and reported.", { code: traceCode }) : `🚩 Report this stranger for inappropriate behavior / nudity?\n\nSession Trace Code: ${traceCode}\nThey will be immediately blocked and reported.`);
  if (!confirmReport) return;

  if (targetId) {
    recordSkippedPeerV2(targetId);
  }

  // Auto-copy Session Trace Code to user's clipboard for legal/police audit references
  if (traceCode && traceCode !== "N/A" && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(`HashGANG Session Trace Code: ${traceCode}`).catch(() => { });
  }

  if (socket && socket.connected && targetId) {
    socket.emit("report_peer", { targetId: targetId, traceCode: traceCode, reason: "inappropriate" });
  }

  if (typeof trackV2Event === "function") {
    trackV2Event("peer_reported", { traceCode: traceCode, mode: currentChatMode, reason: "inappropriate" });
  }

  v2ShowToast(`🚩 Reported! Trace Code: ${traceCode} (Copied to Clipboard)`);

  // Clear reportable session after reporting
  currentMatchTargetId = null;
  window.currentMatchTargetId = null;
  lastReportablePeerId = null;
  window.lastReportablePeerId = null;
  lastReportableTraceCode = null;
  window.lastReportableTraceCode = null;

  // USER REQUIREMENT: Return to Group Chat instead of restarting 1v1 search!
  v2ReturnToGroupChat(false);
}
window.v2ReportAndBlockStranger = v2ReportAndBlockStranger;

/**
 * Stranger Chat Backend API Telemetry & Analytics Integration
 */
function updateOnlineUsersDisplay(count) {
  const badge = document.getElementById("v2-online-count-text") || document.getElementById("online-users-count");
  if (badge && typeof count === "number") {
    badge.textContent = window.t ? window.t("chat.online_users_n", "{{n}} Online Users", { n: count.toLocaleString() }) : `${count.toLocaleString()} Online Users`;
  }
}
window.updateOnlineUsersDisplay = updateOnlineUsersDisplay;

function getVisitorId() {
  let vid = localStorage.getItem("sc_visitor_id");
  if (!vid) {
    vid = "v_" + Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
    localStorage.setItem("sc_visitor_id", vid);
  }
  return vid;
}

async function recordVisitBackend() {
  if (typeof BACKEND_API_BASE === "undefined") return;
  try {
    const visitorId = getVisitorId();
    const device = window.innerWidth <= 768 ? "mobile" : "desktop";
    fetch(`${BACKEND_API_BASE}/analytics/visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId, country: "UNKNOWN", device }),
    }).catch(() => { });
  } catch (e) { }
}

async function recordSessionTimeBackend(durationSeconds = 30) {
  if (typeof BACKEND_API_BASE === "undefined") return;
  try {
    const visitorId = getVisitorId();
    fetch(`${BACKEND_API_BASE}/analytics/session-time`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId, durationSeconds }),
    }).catch(() => { });
  } catch (e) { }
}

async function fetchActiveUsersBackend() {
  if (typeof BACKEND_API_BASE === "undefined") return;
  try {
    const res = await fetch(`${BACKEND_API_BASE}/active-users`);
    const data = await res.json();
    if (data && data.success && typeof data.activeUsers === "number") {
      updateOnlineUsersDisplay(data.activeUsers);
    }
  } catch (e) { }
}

async function fetchSelfBrandAdsFromBackend() {
  const mergeMediationPreservingHouse = (incoming) => {
    const cur = window.AD_MEDIATION_CONFIG || {};
    const merged = Object.assign({}, cur, incoming || {});
    if (Array.isArray(cur.providers) && Array.isArray(incoming && incoming.providers)) {
      const incMap = new Map(incoming.providers.filter((p) => p && p.id).map((p) => [p.id, p]));
      const mergedProviders = cur.providers.map((p) => (p && p.id && incMap.has(p.id) ? Object.assign({}, p, incMap.get(p.id)) : p));
      incoming.providers.forEach((p) => {
        if (p && p.id && !mergedProviders.some((mp) => mp && mp.id === p.id)) {
          mergedProviders.push(p);
        }
      });
      merged.providers = mergedProviders;
    } else if (Array.isArray(cur.providers)) {
      merged.providers = cur.providers;
    }
    if (incoming && incoming.hasDynamicAds && Array.isArray(incoming.houseAds) && incoming.houseAds.length > 0) {
      merged.houseAds = incoming.houseAds;
      if (incoming.selfBrandFallback) merged.selfBrandFallback = incoming.selfBrandFallback;
    } else {
      if (Array.isArray(cur.houseAds) && cur.houseAds.length) {
        merged.houseAds = cur.houseAds;
      }
      if (cur.selfBrandFallback) {
        merged.selfBrandFallback = cur.selfBrandFallback;
      }
    }
    window.AD_MEDIATION_CONFIG = merged;
    return merged;
  };

  try {
    const cached = localStorage.getItem("v2_cached_ad_mediation_config");
    if (cached) {
      mergeMediationPreservingHouse(JSON.parse(cached));
    }
  } catch (e) { }

  if (typeof BACKEND_API_BASE === "undefined") return;
  try {
    fetch(`${BACKEND_API_BASE}/ads/mediation-config`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.config) {
          const merged = mergeMediationPreservingHouse(data.config);
          try {
            localStorage.setItem("v2_cached_ad_mediation_config", JSON.stringify(merged));
          } catch (e) { }
          if (data.config.hasDynamicAds && typeof renderHousePromoFeedCard === "function") {
            document
              .querySelectorAll('#v2-group-messages-feed [data-house-promo-slot="group_feed"][data-is-fallback-ad="true"]')
              .forEach((slotEl) => {
                slotEl.replaceWith(renderHousePromoFeedCard());
              });
          }
          console.log("Ad mediation config synced dynamically from backend server & cached in localStorage");
        }
      })
      .catch(() => { });
  } catch (e) { }
}

// ==========================================
// GROUP CHAT (MULTIPLAYER FALLBACK) ENGINE
// ==========================================

function sanitizeStoredNickname(storedNick) {
  if (!storedNick || typeof storedNick !== "string") {
    return generateCoolNickname();
  }
  let clean = storedNick.trim();

  // 1. Strip duplicate suffix loop (e.g. Hanu_2_2_2_2_2_2 -> Hanu)
  clean = clean.replace(/(?:_\d+){2,}$/, "");

  // 2. Replace non [a-zA-Z0-9_] with underscore
  clean = clean.replace(/[^a-zA-Z0-9_]/g, "_");

  // 3. Collapse multiple underscores to single underscore
  clean = clean.replace(/_+/g, "_");

  // 4. Strip leading and trailing underscores
  clean = clean.replace(/^_+|_+$/g, "");

  // 5. Must start with an alphabet letter: strip leading non-letters
  if (/^[^a-zA-Z]/.test(clean)) {
    clean = clean.replace(/^[^a-zA-Z]+/, "");
  }

  // 6. Max 4 digits allowed total across entire nickname
  const digits = clean.match(/\d/g) || [];
  if (digits.length > 4) {
    let count = 0;
    let allowedChars = [];
    for (const char of clean) {
      if (/\d/.test(char)) {
        count++;
        if (count <= 4) allowedChars.push(char);
      } else {
        allowedChars.push(char);
      }
    }
    clean = allowedChars.join("").replace(/_+/g, "_").replace(/^_+|_+$/g, "");
  }

  // 7. Enforce maximum length 15
  if (clean.length > 15) {
    clean = clean.slice(0, 15).replace(/_+$/, "");
  }

  // 8. Standard regex validation: 3-15 chars, start with alphabet, single underscore, not restricted
  const standardPattern = /^[a-zA-Z][a-zA-Z0-9]*(?:_[a-zA-Z0-9]+)*$/;
  if (
    clean.length < 3 ||
    clean.length > 15 ||
    !standardPattern.test(clean) ||
    (typeof containsUnparliamentaryWords === "function" && containsUnparliamentaryWords(clean)) ||
    (typeof isRestrictedNickname === "function" && isRestrictedNickname(clean))
  ) {
    return generateCoolNickname();
  }

  return clean;
}
window.sanitizeStoredNickname = sanitizeStoredNickname;

function checkAgeConfirmationOnLoad() {
  const stored = localStorage.getItem("hg_user_nickname") || currentNickname;
  currentNickname = sanitizeStoredNickname(stored);
  try {
    localStorage.setItem("hg_user_nickname", currentNickname);
  } catch (e) { }
  updateNicknameDisplay(currentNickname);

  const ageModal = document.getElementById("v2-age-modal");
  if (!is18Confirmed) {
    if (ageModal) ageModal.classList.remove("hidden");
  } else {
    if (ageModal) ageModal.classList.add("hidden");
    if (socket && socket.connected) {
      if (window.pendingV2InviteCode || window.isJoiningPrivateInvite) {
        let codeToJoin = window.pendingV2InviteCode;
        if (!codeToJoin) {
          try {
            const stored = sessionStorage.getItem("hg_pending_invite");
            if (stored) {
              const parsed = JSON.parse(stored);
              if (parsed && parsed.code && (Date.now() - parsed.ts < 15 * 60 * 1000)) codeToJoin = parsed.code;
            }
          } catch (e) { }
        }
        if (codeToJoin) {
          console.log(`🤝 [v2 Personal Invite] Auto-joining private invite room: ${codeToJoin}`);
          window.pendingV2InviteCode = null;
          window.isJoiningPrivateInvite = true;
          v2ShowToast("🤝 Connecting directly to your friend's private call...");
          socket.emit("join_invite_room", { inviteCode: codeToJoin, mode: currentChatMode, clientVersion: "v2", nickname: currentNickname });
          return;
        }
      }
      joinGroupChatOnConnect();
    }
  }
}

window._ageGateRoomChoice = "regional";
function initAgeGateRoomSuggestion(sug) {
  if (window.currentGangCode) return;
  const picker = document.getElementById("v2-age-room-picker");
  const regNameEl = document.getElementById("v2-age-room-regional-name");
  if (!picker || !regNameEl || !sug || !sug.gangCode) return;
  window._ageGateSuggestedGang = sug;
  regNameEl.textContent = sug.gangName || sug.language || sug.gangCode;
  picker.classList.remove("hidden");
  selectAgeGateRoom(window._ageGateRoomChoice || "regional");
}
function selectAgeGateRoom(mode) {
  window._ageGateRoomChoice = mode === "global" ? "global" : "regional";
  const gBtn = document.getElementById("v2-age-room-global-btn");
  const rBtn = document.getElementById("v2-age-room-regional-btn");
  if (gBtn) gBtn.classList.toggle("active", window._ageGateRoomChoice === "global");
  if (rBtn) rBtn.classList.toggle("active", window._ageGateRoomChoice === "regional");
}
window.initAgeGateRoomSuggestion = initAgeGateRoomSuggestion;
window.selectAgeGateRoom = selectAgeGateRoom;

function confirmAgeAndEnter() {
  is18Confirmed = true;
  localStorage.setItem("hg_18_confirmed", "true");
  if (!window.currentGangCode && window._ageGateSuggestedGang && window._ageGateSuggestedGang.gangCode) {
    if (window._ageGateRoomChoice === "global") {
      try {
        localStorage.setItem("hg_explicit_global_choice", "1");
        localStorage.setItem("hg_launch_gang", "GLOBAL");
      } catch (e) { }
    } else {
      try {
        localStorage.removeItem("hg_explicit_global_choice");
        if (localStorage.getItem("hg_launch_gang") === "GLOBAL") {
          localStorage.setItem("hg_launch_gang", "auto");
        }
      } catch (e) { }
      window.currentGangCode = window._ageGateSuggestedGang.gangCode;
    }
  }
  if (typeof trackV2Event === "function") {
    trackV2Event("age_confirmed_18plus");
  }
  const ageModal = document.getElementById("v2-age-modal");
  if (ageModal) ageModal.classList.add("hidden");
  acquireScreenWakeLock();

  let codeToJoin = window.pendingV2InviteCode;
  if (!codeToJoin) {
    try {
      const stored = sessionStorage.getItem("hg_pending_invite");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.code && (Date.now() - parsed.ts < 15 * 60 * 1000)) {
          codeToJoin = parsed.code;
          if (parsed.mode) currentChatMode = parsed.mode;
        }
      }
    } catch (e) { }
  }

  if (codeToJoin || window.isJoiningPrivateInvite) {
    window.isJoiningPrivateInvite = true;
    window.pendingV2InviteCode = codeToJoin;
    v2ShowToast(`🤝 Connecting to private ${currentChatMode.toUpperCase()} chat...`);
    if (socket && socket.connected) {
      console.log(`🤝 [v2 Personal Invite] Joining private invite room directly: ${codeToJoin}`);
      window.pendingV2InviteCode = null;
      socket.emit("join_invite_room", { inviteCode: codeToJoin, mode: currentChatMode, clientVersion: "v2", nickname: currentNickname });
    } else {
      console.log(`⏳ [v2 Personal Invite] Socket connecting, invite code ${codeToJoin} will auto-join on connect.`);
    }
    return;
  }
  updateStatus("idle", "In Group Chat");
  updateUIState("idle");
  ensureInputFieldsVisibility();
  joinGroupChatOnConnect();
}

function generateCoolNickname() {
  const langPools = {
    zh: ["XiaoLong", "MeiMei", "BaiHu", "QingLong", "XingXing", "YunHai", "FengWu", "MingYue", "TianKong", "LanHua"],
    ar: ["Zayd", "Noor", "Tariq", "Layla", "Kareem", "Amira", "Sami", "Faris", "Rami", "Yasmin"],
    es: ["Mateo", "Luna", "Diego", "Sofia", "Carlos", "Valeria", "Lucas", "Camila", "Leo", "Elena"],
    pt: ["Gabriel", "Bia", "Lucas", "Clara", "Rafael", "Sofia", "Pedro", "Julia", "Thiago", "Lia"],
    ja: ["Haru", "Sora", "Ren", "Yuki", "Kaito", "Hana", "Riku", "Aoi", "Kenji", "Sakura"],
    ko: ["Minho", "Jisoo", "Harin", "Taeyang", "Nari", "Jiwon", "Hyun", "Sora", "Seojun", "Yuna"],
    id: ["Raka", "Sari", "Bima", "Putri", "Bagas", "Nadia", "Dika", "Tari", "Andi", "Citra"],
    ru: ["Ivan", "Katya", "Dmitry", "Anya", "Maxim", "Dasha", "Nikita", "Alina", "Sasha", "Misha"],
    fr: ["Theo", "Chloe", "Lucas", "Emma", "Hugo", "Lea", "Jules", "Manon", "Louis", "Camille"],
    de: ["Lukas", "Mia", "Jonas", "Hannah", "Felix", "Lea", "Moritz", "Clara", "Ben", "Emilia"],
    tr: ["Emre", "Elif", "Can", "Zeynep", "Kaan", "Defne", "Mert", "Selin", "Arda", "Ece"],
    it: ["Marco", "Giulia", "Luca", "Chiara", "Matteo", "Sofia", "Andrea", "Elena", "Leo", "Sara"],
    ur: ["Zain", "Hina", "Bilal", "Anum", "Hamza", "Sana", "Umar", "Maha", "Saad", "Zoya"],
    hi: ["Aarav", "Ananya", "Kabir", "Meera", "Rohan", "Diya", "Vikram", "Tara", "Arjun", "Kavya"],
    te: ["Nani", "Keerthi", "Vijay", "Siri", "Karthik", "Divya", "Sai", "Anu", "Chaitu", "Lakshmi"],
    ta: ["Kavin", "Nila", "Surya", "Yazhini", "Aravind", "Janani", "Vikram", "Priya", "Dhanush", "Meena"],
    kn: ["Darshan", "Spoorthi", "Yash", "Sahana", "Rakshith", "Ananya", "Pranav", "Kavya", "Chetan", "Deepa"],
    ml: ["Nivin", "Aiswarya", "Dulquer", "Meera", "Arjun", "Anjali", "Pranav", "Nayana", "Karthik", "Revathy"],
    bn: ["Ayan", "Riya", "Soumya", "Tania", "Arko", "Puja", "Subho", "Ankita", "Ritam", "Mousumi"],
    mr: ["Omkar", "Sayali", "Sanket", "Prajakta", "Rohan", "Aditi", "Siddharth", "Mugdha", "Tejas", "Gauri"]
  };
  const appLang = typeof window.getAppLanguage === "function" ? window.getAppLanguage() : "en";
  if (appLang && appLang !== "en" && Array.isArray(langPools[appLang])) {
    const pool = langPools[appLang];
    const picked = pool[Math.floor(Math.random() * pool.length)];
    const num = Math.floor(10 + Math.random() * 90);
    return `${picked.slice(0, 12)}_${num}`;
  }

  const maleCharacters = [
    "Batman", "SpiderMan", "IronMan", "Deadpool", "Wolverine",
    "Thor", "Hanuman", "Baahubali", "Bheem", "Vikram",
    "Karna", "JonSnow", "MrBean", "Sherlock", "JackSparrow",
    "WalterWhite", "HarryPotter", "JamesBond", "Krrish", "Shaktimaan",
    "Joker", "DoctorStrange", "CaptainAmerica", "Tarzan", "Hulk",
    "Superman", "BlackPanther", "Mario", "ThomasShelby", "PercyJackson",
    "JohnWick", "Daredevil", "Luffy", "Goku", "Naruto",
    "Zoro", "Kakashi", "Neo", "Aragorn", "Gandalf",
    "OptimusPrime", "MadMax", "Rocky", "Rambo", "Kratos",
    "Aladdin", "Simba", "RobinHood", "Hercules", "Achilles"
  ];

  const femaleCharacters = [
    "WonderWoman", "BlackWidow", "HarleyQuinn", "AryaStark", "SansaStark",
    "Daenerys", "Hermione", "Wednesday", "Barbie", "Catwoman",
    "LaraCroft", "ScarletWitch", "Starfire", "Raven", "Gamora",
    "Katniss", "Mulan", "Elsa", "Cleopatra", "Ahsoka",
    "Rey", "Trinity", "CaptainMarvel", "Padme", "GwenStacy",
    "Moana", "Rapunzel", "SheHulk", "EnolaHolmes", "PrincessLeia",
    "Nami", "Mikasa", "Hinata", "Tsunade", "Katara",
    "Toph", "Korra", "Cinderella", "SnowWhite", "Jasmine",
    "Merida", "Vesper", "Buffy", "Xena", "Elektra",
    "Storm", "JeanGrey", "Rogue", "Nebula", "Valkyrie"
  ];

  const neutralCharacters = [
    "Eleven", "Loki", "Groot", "Yoda", "BabyYoda",
    "Pikachu", "Sonic", "Baymax", "Toothless", "Stitch",
    "WallE", "Kirby", "Minion", "Casper", "Phoenix",
    "Charizard", "Mewtwo", "Bulbasaur", "Squirtle", "Eevee",
    "Gengar", "Snorlax", "Shrek", "Dobby", "Nemo",
    "Dory", "Olaf", "Pumba", "Timon", "Mickey",
    "Pooh", "ScoobyDoo", "Garfield", "Snoopy", "Kermit",
    "PatrickStar", "SpongeBob", "Gizmo", "Shadow", "Zero"
  ];

  const allCharacters = [...maleCharacters, ...femaleCharacters, ...neutralCharacters];
  const chosen = allCharacters[Math.floor(Math.random() * allCharacters.length)];
  const num = Math.floor(10 + Math.random() * 90);
  return `${chosen.slice(0, 12)}_${num}`;
}

let lastGroupJoinEmitTime = 0;
function joinGroupChatOnConnect() {
  if (typeof is18Confirmed !== "undefined" && !is18Confirmed) {
    const ageModal = document.getElementById("v2-age-modal");
    if (ageModal) ageModal.classList.remove("hidden");
    return;
  }
  if (window.isJoiningPrivateInvite || window.pendingV2InviteCode) {
    console.log("🛡️ [Group Chat] Prevented auto-join: 1-on-1 private invite is active.");
    return;
  }
  if ((typeof inCall !== "undefined" && inCall) || currentMatchTargetId) {
    console.log("🛡️ [Group Chat] Prevented auto-join: Already active in a 1-on-1 call.");
    return;
  }

  // Ensure Lounge skeleton or content is displayed immediately so screen is never blank
  if (typeof renderLoungeSkeletonLoader === "function") {
    renderLoungeSkeletonLoader();
  }

  if (!socket || !socket.connected) {
    console.log("⏳ [Group Chat] Socket not connected yet. Waiting for socket connect event...");
    if (!socket) {
      if (typeof initSocketConnection === "function") initSocketConnection();
    } else if (!socket.connected && !socket.active) {
      try { socket.connect(); } catch (e) { }
    }
    // Listen for next connect event once instead of polling & hammering socket.connect() in a loop
    if (socket && typeof socket.once === "function") {
      if (typeof socket.off === "function") socket.off("connect", handlePendingGroupChatJoin);
      socket.once("connect", handlePendingGroupChatJoin);
    }
    return;
  }

  const now = Date.now();
  if (now - lastGroupJoinEmitTime < 1500) {
    console.log("🛡️ [Group Chat] Suppressed rapid join_group_chat emit within 1.5s");
    return;
  }
  lastGroupJoinEmitTime = now;
  // Sanitize stored nickname to guarantee no spaces or bad words ever reach signaling
  currentNickname = sanitizeStoredNickname(currentNickname || localStorage.getItem("hg_user_nickname"));
  try {
    localStorage.setItem("hg_user_nickname", currentNickname);
  } catch (e) { }
  updateNicknameDisplay(currentNickname);

  console.log("💬 [Group Chat] Emitting join_group_chat with nickname:", currentNickname);
  ensureInputFieldsVisibility();
  const profForJoin = typeof getSavedUserProfile === "function" ? getSavedUserProfile() : { languages: [] };
  const payload = {
    nickname: currentNickname,
    anonUserId: getOrCreateAnonUserId(),
    browserLangs: Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : (navigator.language ? [navigator.language] : []),
    appLang: typeof window.getAppLanguage === "function" ? window.getAppLanguage() : "en",
    profileLangs: Array.isArray(profForJoin.languages) ? profForJoin.languages : [],
  };
  if (window.currentGangCode) {
    payload.gangCode = window.currentGangCode;
  } else {
    const launchPref = typeof getLaunchGangPreference === "function" ? getLaunchGangPreference() : "auto";
    if (window._sessionExplicitGlobal || launchPref === "GLOBAL") {
      payload.explicitGlobal = true;
    } else if (launchPref && launchPref !== "auto" && !window.pendingV2RequestedRoom) {
      payload.launchGangCode = launchPref;
    }
    if (window.pendingV2RequestedRoom) {
      payload.requestedRoomNumber = window.pendingV2RequestedRoom;
    }
  }
  socket.emit("join_group_chat", payload);

  // Watchdog retry if #v2-lounge-skeleton remains stuck after reload / PWA SW switch
  if (window._loungeSkeletonWatchdog) clearTimeout(window._loungeSkeletonWatchdog);
  window._loungeSkeletonRetryCount = window._loungeSkeletonRetryCount || 0;
  window._loungeSkeletonWatchdog = setTimeout(() => {
    const skel = document.getElementById("v2-lounge-skeleton");
    if (
      skel &&
      is18Confirmed &&
      !inCall &&
      !window.isJoiningPrivateInvite &&
      window._loungeSkeletonRetryCount < 3
    ) {
      window._loungeSkeletonRetryCount++;
      console.warn(`🔄 [Group Chat Watchdog] Skeleton still visible after 3.5s, retrying join (${window._loungeSkeletonRetryCount}/3)...`);
      lastGroupJoinEmitTime = 0;
      if (socket && !socket.connected) {
        try { socket.connect(); } catch (e) { }
      }
      joinGroupChatOnConnect();
    }
  }, 3500);
}

function handlePendingGroupChatJoin() {
  console.log("⚡ [Group Chat] Pending join triggered on socket connect!");
  joinGroupChatOnConnect();
}

function getNicknameCooldownRemainingMs() {
  const lastChanged = parseInt(localStorage.getItem("hg_nick_last_changed") || "0", 10);
  if (!lastChanged || isNaN(lastChanged)) return 0;
  const elapsed = Date.now() - lastChanged;
  return Math.max(0, NICKNAME_CHANGE_COOLDOWN_MS - elapsed);
}

function formatNicknameCooldown(ms) {
  const totalSeconds = Math.max(1, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}

let nickCooldownInterval = null;
function updateNickModalCooldownUI() {
  const remainingMs = getNicknameCooldownRemainingMs();
  const hintEl = document.getElementById("v2-nick-cooldown-hint");
  const saveBtn = document.getElementById("v2-btn-nickname-save");
  const input = document.getElementById("v2-input-new-nick");

  if (remainingMs > 0 && !window.__E2E_BYPASS_NICK_COOLDOWN__) {
    const timeFormatted = formatNicknameCooldown(remainingMs);
    if (hintEl) {
      hintEl.className = "v2-nick-cooldown-hint active-cooldown";
      hintEl.innerHTML = `<i class="fa-solid fa-clock"></i> <span>Change name in <strong>${timeFormatted}</strong></span>`;
    }
    if (input) {
      input.disabled = true;
      input.readOnly = true;
    }
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.classList.add("disabled");
      saveBtn.title = window.t ? window.t("nick.cooldown_active", "Cooldown active ({{time}})", { time: timeFormatted }) : `Cooldown active (${timeFormatted})`;
    }
  } else {
    if (hintEl) {
      hintEl.className = "v2-nick-cooldown-hint";
      hintEl.innerHTML = `<i class="fa-solid fa-clock"></i> <span>${window.t ? window.t("nick.cooldown", "Can be changed once every 12 hours") : "Can be changed once every 12 hours"}</span>`;
    }
    if (input) {
      input.disabled = false;
      input.readOnly = false;
    }
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.classList.remove("disabled");
      saveBtn.title = window.t ? window.t("nick.save_name", "Save Name") : "Save Name";
    }
    if (nickCooldownInterval) {
      clearInterval(nickCooldownInterval);
      nickCooldownInterval = null;
    }
  }
}

function promptEditNickname() {
  const modal = document.getElementById("v2-nickname-modal");
  const input = document.getElementById("v2-input-new-nick");
  if (modal && input) {
    clearNickInlineError("v2-nick-inline-error");
    input.value = currentNickname || "";
    updateNickModalCooldownUI();
    if (getNicknameCooldownRemainingMs() > 0) {
      if (nickCooldownInterval) clearInterval(nickCooldownInterval);
      nickCooldownInterval = setInterval(updateNickModalCooldownUI, 1000);
    }
    modal.classList.remove("hidden");
    if (getNicknameCooldownRemainingMs() === 0) {
      input.focus();
    }
  }
}

function closeNicknameModal() {
  const modal = document.getElementById("v2-nickname-modal");
  if (modal) modal.classList.add("hidden");
  clearNickInlineError("v2-nick-inline-error");
  if (nickCooldownInterval) {
    clearInterval(nickCooldownInterval);
    nickCooldownInterval = null;
  }
  const input = document.getElementById("v2-input-new-nick");
  if (input) {
    input.disabled = false;
    input.readOnly = false;
  }
}

function isRestrictedNickname(name) {
  if (!name || typeof name !== "string") return true;
  const clean = name.trim().toLowerCase();
  const normalized = clean.replace(/[_\-\. ]/g, "");

  // 1. Length rule: 3 to 15 characters
  if (clean.length < 3 || clean.length > 15) return true;

  // 2. Strict character whitelist: only a-z, 0-9, and single underscore.
  // Must start with an alphabet [a-z], cannot end with underscore, no consecutive __
  if (!/^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/i.test(clean)) return true;

  // 3. Digit limit: Maximum 4 digits allowed total across entire nickname
  const digitCount = (clean.match(/\d/g) || []).length;
  if (digitCount > 4) return true;

  // 4. Max 4 consecutive digits (allows 4-digit birth years, blocks 5+ digits)
  if (/\d{5,}/.test(clean)) return true;

  // 5. Social media handle prefixes (e.g. insta_, ig_, tg_, snap_, wa_, fb_, call_)
  if (/^(?:insta|instagram|ig|tg|tele|telegram|snap|snapchat|wa|whatsapp|fb|call|dm)_[a-z0-9_]+/i.test(clean)) return true;

  // Exact reserved UI tokens (Stranger itself is reserved, but Stranger99 is allowed)
  if (/^(you|stranger|anonymous|null|undefined)$/i.test(clean)) return true;

  // Normalized exact impersonation / platform tokens (Mod allowed, Moderator restricted)
  if (/^(admin|administrator|moderator|system|support|staff|official|owner|hashgang)$/i.test(normalized)) return true;

  // Impersonation patterns (admin, moderator, system, support, staff, official, owner)
  const impersonation = /(?:^|[_\-\. ])(admin|administrator|moderator|system|support|staff|official|owner)(?:[_\-\. ]|[0-9]|$)/i;
  if (impersonation.test(clean)) return true;

  // Platform identity
  if (/hashgang/i.test(clean) || /hashgang/i.test(normalized)) return true;

  // Social media handle promotions
  const social = /(?:^|[_\-\. ])(instagram|insta|telegram|snapchat|whatsapp|facebook)(?:[_\-\. ]|[0-9]|$)/i;
  if (social.test(clean)) return true;

  // Abusive / Vulgar keywords
  const vulgar = /(?:^|[_\-\. ])(nude|sex|porn|horny|boobs|pussy|dick|bitch|slut|asshole|whore|fucker|fuck|bastard|madarchod|bhenchod|lodu|chutiya)(?:[_\-\. ]|[0-9]|$)/i;
  if (vulgar.test(clean)) return true;
  if (typeof containsUnparliamentaryWords === "function" && containsUnparliamentaryWords(clean)) return true;

  // Gender keywords / identifiers
  if (/(boy|boys|girl|girls|female|females|uncle|uncles|aunty|aunties)/i.test(normalized)) {
    return true;
  }
  const genderMale = /(?:^|[_\-\. ]|\d)(male|males)(?:[_\-\. ]|\d|$)|^(male|males)|(male|males)$/i;
  if (genderMale.test(clean) || genderMale.test(normalized)) {
    return true;
  }

  return false;
}

function validateNicknameInput(rawInput, errId, inputId) {
  const raw = String(rawInput || "").trim().slice(0, 20);
  if (!raw || raw.length < 3) {
    setNickInlineError(errId, inputId, window.t ? window.t("nick.invalid_format", "⚠️ 3-15 chars (letters, numbers, single _), must start with a letter.") : "⚠️ Name must be 3-15 characters long.");
    return null;
  }
  const clean = raw.replace(/\s+/g, "_");
  const nickRegex = /^[a-zA-Z][a-zA-Z0-9]*(?:_[a-zA-Z0-9]+)*$/;
  if (!nickRegex.test(clean) || clean.length > 15) {
    setNickInlineError(errId, inputId, window.t ? window.t("nick.invalid_format", "⚠️ 3-15 chars (letters, numbers, single _), must start with a letter.") : "⚠️ 3-15 chars (letters, numbers, single _), must start with a letter.");
    return null;
  }
  const digitCount = (clean.match(/\d/g) || []).length;
  if (digitCount > 4 || /\d{5,}/.test(clean)) {
    setNickInlineError(errId, inputId, window.t ? window.t("nick.invalid_format", "⚠️ 3-15 chars (letters, numbers, single _), must start with a letter.") : "⚠️ Maximum 4 numbers allowed in nickname.");
    return null;
  }
  if (typeof containsUnparliamentaryWords === "function" && containsUnparliamentaryWords(clean)) {
    setNickInlineError(errId, inputId, window.t ? window.t("nick.unparliamentary_err", "⚠️ Nickname contains unparliamentary words. Please choose another.") : "⚠️ Nickname contains unparliamentary words. Please choose another.");
    return null;
  }
  if (isRestrictedNickname(clean)) {
    setNickInlineError(errId, inputId, window.t ? window.t("nick.reserved_err", "⚠️ That nickname is reserved or restricted. Please choose another!") : "⚠️ That nickname is reserved or restricted. Please choose another!");
    return null;
  }
  return clean;
}

function saveNewNickname() {
  const remainingMs = getNicknameCooldownRemainingMs();
  if (remainingMs > 0 && !window.__E2E_BYPASS_NICK_COOLDOWN__) {
    const timeFormatted = formatNicknameCooldown(remainingMs);
    const cdMsg = window.t ? `⏳ ${window.t("nick.cooldown_active", "Cooldown ({{time}})", { time: timeFormatted })}` : `⏳ Name change is on cooldown (${timeFormatted})`;
    setNickInlineError("v2-nick-inline-error", "v2-input-new-nick", cdMsg);
    return;
  }
  const input = document.getElementById("v2-input-new-nick");
  if (!input) return;
  const clean = validateNicknameInput(input.value, "v2-nick-inline-error", "v2-input-new-nick");
  if (!clean) return;
  clearNickInlineError("v2-nick-inline-error");
  if (clean && clean !== currentNickname) {
    if (socket && socket.connected) {
      window.__pendingNickChangeSource = "modal";
      socket.emit("update_nickname", {
        nickname: clean,
        anonUserId: getOrCreateAnonUserId(),
        hardware: (typeof getClientHardwareTelemetry === "function") ? getClientHardwareTelemetry() : null
      });
      return;
    }
    currentNickname = clean;
    localStorage.setItem("hg_user_nickname", currentNickname);
    localStorage.setItem("hg_nick_last_changed", Date.now().toString());
    updateNicknameDisplay(currentNickname);
  }
  closeNicknameModal();
}

function updateNicknameDisplay(name) {
  const display = document.getElementById("v2-user-nickname-display");
  if (display) {
    display.textContent = name || "Stranger";
  }
  const editBtn = document.getElementById("v2-btn-edit-nick");
  if (editBtn) {
    const remainingMs = getNicknameCooldownRemainingMs();
    if (remainingMs > 0) {
      editBtn.title = window.t ? window.t("nick.available_in_title", "Name change available in {{time}}", { time: formatNicknameCooldown(remainingMs) }) : `Name change available in ${formatNicknameCooldown(remainingMs)}`;
    } else {
      editBtn.title = window.t ? window.t("nick.tap_to_change", "Tap to Change Your Name") : "Tap to Change Your Name";
    }
  }
}

function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function extractGameChallenge(text, gameScore) {
  if (gameScore) {
    if (typeof gameScore === "object" && gameScore.score !== undefined) {
      return {
        score: parseInt(gameScore.score, 10),
        level: parseInt(gameScore.level || 1, 10),
        game: gameScore.game || "Pop Color Balloon",
        beatChallenger: gameScore.beatChallenger || null
      };
    }
    if (typeof gameScore === "number" && !isNaN(gameScore)) {
      return {
        score: parseInt(gameScore, 10),
        level: 1,
        game: "Pop Color Balloon",
        beatChallenger: null
      };
    }
  }
  if (!text || typeof text !== "string") return null;

  // Match: "Beat my score of 38" or "CHALLENGE 🎈 Pop Color Balloon: Beat my score of 38! Can you pop faster? 🎈"
  const matchChallenge = text.match(/(?:Beat my score of|score of|CHALLENGE[^\d]*)\s*(\d+)/i);
  if (matchChallenge && text.toLowerCase().includes("pop color balloon")) {
    return {
      score: parseInt(matchChallenge[1], 10),
      level: 1,
      game: "Pop Color Balloon",
      beatChallenger: null
    };
  }

  const match1 = text.match(/(?:Just scored|scored)\s+(\d+)\s+points\s+reaching\s+Level\s+(\d+)\s+in\s+Pop Color Balloon/i);
  if (match1) {
    return {
      score: parseInt(match1[1], 10),
      level: parseInt(match1[2], 10),
      game: "Pop Color Balloon",
      beatChallenger: null
    };
  }
  const match2 = text.match(/with\s+(\d+)\s+points\s+\(Level\s+(\d+)\)\s+in\s+Pop Color Balloon/i);
  if (match2) {
    return {
      score: parseInt(match2[1], 10),
      level: parseInt(match2[2], 10),
      game: "Pop Color Balloon",
      beatChallenger: null
    };
  }
  return null;
}

/**
 * Curated 30-Color High-Contrast Palette for Dark Mode (#0b0f19)
 * Evenly distributed across all color hues with L: 65-75%, S: 85-95%
 * Maximum visual separation, zero blending into dark backgrounds.
 */
const V2_ACCENT_PALETTE = [
  "#fb7185", // 0. Coral Rose
  "#f87171", // 1. Soft Crimson
  "#fb923c", // 2. Sunset Orange
  "#fbbf24", // 3. Warm Amber
  "#facc15", // 4. Canary Gold
  "#a3e635", // 5. Electric Lime
  "#4ade80", // 6. Fresh Emerald
  "#34d399", // 7. Mint Leaf
  "#2dd4bf", // 8. Bright Teal
  "#22d3ee", // 9. Vibrant Cyan
  "#38bdf8", // 10. Sky Blue
  "#60a5fa", // 11. Dodger Blue
  "#818cf8", // 12. Periwinkle
  "#a78bfa", // 13. Bright Violet
  "#c084fc", // 14. Lavender Spark
  "#e879f9", // 15. Fuchsia Neon
  "#f472b6", // 16. Flamingo Pink
  "#fca5a5", // 17. Peach Glow
  "#fdba74", // 18. Apricot
  "#fde047", // 19. Pastel Sand
  "#bef264", // 20. Light Chartreuse
  "#86efac", // 21. Pistachio
  "#6ee7b7", // 22. Seafoam Mint
  "#5eead4", // 23. Aquamarine
  "#67e8f9", // 24. Ice Blue
  "#7dd3fc", // 25. Light Sky
  "#93c5fd", // 26. Cornflower
  "#a5b4fc", // 27. Soft Iris
  "#c4b5fd", // 28. Lilac
  "#f9a8d4"  // 29. Bubblegum
];

const roomUserColorMap = new Map();
const roomUsedColors = new Set();

/**
 * Reset room color mapping when switching rooms or clearing chat
 */
function resetRoomColorMap() {
  roomUserColorMap.clear();
  roomUsedColors.clear();
}

/**
 * Deterministic Collision-Free User Accent Color Resolver (Pure Frontend)
 * - Consistency: A user (by nickname) ALWAYS receives the exact same color throughout the session.
 * - Uniqueness: Probes through the 30-color palette to guarantee DIFFERENT users receive DIFFERENT colors.
 * - Zero Backend Dependency: Handled 100% locally on the client UI.
 */
function getUserAccentColor(nickname) {
  const raw = String(nickname || "Stranger").trim();
  const key = raw.toLowerCase();

  // If this user already has an assigned color, return it immediately (100% consistency)
  if (roomUserColorMap.has(key)) {
    return roomUserColorMap.get(key);
  }

  // Calculate preferred starting index based on nickname hash
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = ((hash << 5) - hash) + key.charCodeAt(i);
    hash |= 0;
  }
  const preferredIndex = Math.abs(hash) % V2_ACCENT_PALETTE.length;

  // Collision-Free Linear Probing: Find the first available color in the palette not used by another user in this room
  let chosenColor = null;
  for (let step = 0; step < V2_ACCENT_PALETTE.length; step++) {
    const candidate = V2_ACCENT_PALETTE[(preferredIndex + step) % V2_ACCENT_PALETTE.length];
    if (!roomUsedColors.has(candidate)) {
      chosenColor = candidate;
      break;
    }
  }

  // Fallback if all 30 colors are exhausted in an unusually large room
  if (!chosenColor) {
    chosenColor = V2_ACCENT_PALETTE[preferredIndex];
  }

  roomUsedColors.add(chosenColor);
  roomUserColorMap.set(key, chosenColor);
  return chosenColor;
}

function renderGroupMessageRow(msg, isConsecutive = false) {
  if (msg && (msg.type === "ludo_winner" || msg.isLudoWinner)) {
    return renderLudoWinnerFeedCard(msg);
  }
  if (msg && msg.type === "favorite_pill") {
    return renderFavoritePillRow(msg);
  }
  if (msg && msg.type === "report_pill") {
    return renderCommunityReportPillRow(msg);
  }
  if (msg && msg.type === "app_install_pill") {
    return renderAppInstallPillRow(msg);
  }
  if (msg && msg.type === "old_messages_notice") {
    return renderOldMessagesNoticeRow(msg);
  }

  if (msg && msg.isCallConnectedMsg && msg.inviterName) {
    const modeKey = msg.mode === "video" ? "invite.mode_video" : (msg.mode === "audio" ? "invite.mode_audio" : "invite.mode_text");
    const modeWord = window.t ? window.t(modeKey, msg.mode || "chat") : (msg.mode || "chat");
    const icon = msg.mode === "video" ? "📹" : (msg.mode === "audio" ? "🎙️" : "💬");
    msg.text = `${icon} ` + (window.t
      ? window.t("invite.joined_private_msg", "I joined {{name}}'s Private {{mode}} Chat!", { name: msg.inviterName, mode: modeWord })
      : `I joined ${msg.inviterName}'s Private ${modeWord} Chat!`);
  }

  // Frontend Gender Neutralization & Explicit Keyword Masking for all messages & replies
  if (msg && typeof msg.text === "string") {
    msg.text = maskExplicitKeywords(sanitizeGroupGenderWords(msg.text));
  }
  if (msg && msg.replyTo && typeof msg.replyTo.text === "string") {
    msg.replyTo.text = maskExplicitKeywords(sanitizeGroupGenderWords(msg.replyTo.text));
  }

  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : "";
  const isPoll = Boolean(msg && msg.type === "group_poll");
  const isSelf = (socket && socket.id && msg.senderId === socket.id) || (myUid && msg.senderUid && msg.senderUid === myUid) || (msg.nickname === currentNickname);
  const isGif = !!(msg.gif && msg.gif.url) || msg.type === "gif" || msg.type === "sticker";
  const isSticker = (isGif && msg.gif && msg.gif.type === "sticker") || msg.type === "sticker" || msg.mediaType === "sticker";
  if (!msg.gif && (msg.dataUrl || msg.mediaUrl)) {
    msg.gif = {
      url: msg.dataUrl || msg.mediaUrl,
      type: isSticker ? "sticker" : "gif"
    };
  }

  const isReplyToMe = Boolean(
    msg.replyTo &&
    (msg.replyTo.nickname === currentNickname || msg.replyTo.nickname === "You") &&
    !isSelf
  );

  let isMentioned = false;
  if (currentNickname && !isSelf && msg.text) {
    const escapedNick = currentNickname.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const mentionRegex = new RegExp(`(^|\\s)@${escapedNick}(\\b|\\s|$)`, "i");
    isMentioned = mentionRegex.test(msg.text);
  }

  const row = document.createElement("div");
  row.className = `v2-group-msg-row ${isSelf ? "self" : "other"}${isSticker ? " is-sticker-msg" : ""}${isReplyToMe ? " is-reply-to-me" : ""}${isMentioned ? " is-user-mentioned" : ""}`;
  row.id = `msg-${msg.id}`;

  const senderNickRaw = msg.nickname || "Stranger";
  row.setAttribute("data-sender-id", senderNickRaw);
  row.setAttribute("data-msg-time", msg.timestamp || msg.time || Date.now());

  const senderColor = isSelf ? "#38bdf8" : getUserAccentColor(senderNickRaw);
  row.style.setProperty("--msg-sender-color", senderColor);

  const challengeInfo = extractGameChallenge(msg.text, msg.gameScore);
  if (challengeInfo) {
    row.classList.add("game-challenge");
  }

  // Consecutive grouping: Only group if from same sender and not an interactive challenge, sticker or reply
  const canGroup = isConsecutive && !challengeInfo && !msg.replyTo && !isSticker;
  if (canGroup) {
    row.classList.add("is-consecutive");
  }

  let replyHtml = "";
  if (msg.replyTo) {
    let displayReplyNick = msg.replyTo.nickname || "Stranger";
    if (msg.replyTo.nickname === "You") {
      displayReplyNick = isSelf ? "You" : (msg.nickname || "Stranger");
    } else if (msg.replyTo.nickname === currentNickname) {
      displayReplyNick = "You";
    }
    const safeReplyNick = escapeHtml(displayReplyNick);
    const cleanReplyRaw = decodeHtmlEntities(msg.replyTo.text || "");
    const safeReplyText = escapeHtml(maskSocialKeywords(maskPhoneNumbers(cleanReplyRaw)));
    const cleanReplyFullRaw = decodeHtmlEntities(msg.replyTo.fullText || msg.replyTo.text || "");
    const safeReplyFull = escapeHtml(maskSocialKeywords(maskPhoneNumbers(cleanReplyFullRaw)));
    const replyColor = (displayReplyNick === "You" || displayReplyNick === currentNickname) ? "#38bdf8" : getUserAccentColor(displayReplyNick);
    const safeParentId = escapeHtml(String(msg.replyTo.id || ""));
    const safeReplyNickDisplay = displayReplyNick === "You" ? (window.t ? window.t("game.you_lbl", "You") : "You") : (displayReplyNick === "Stranger" ? (window.t ? window.t("call.stranger", "Stranger") : "Stranger") : safeReplyNick);
    const replyBadgeHtml = isReplyToMe ? `<div class="v2-reply-to-me-badge"><i class="fa-solid fa-reply"></i> ${window.t ? window.t("chat.replied_to_you", "Replied to You") : "Replied to You"}</div>` : "";
    replyHtml = `
      ${replyBadgeHtml}
      <div class="v2-bubble-reply-quote" style="border-left-color: ${replyColor};" onclick="handleQuotedReplyClick(this)" data-target-id="${safeParentId}" data-reply-nick="${safeReplyNick}" data-reply-snippet="${safeReplyText}" data-reply-full="${safeReplyFull}" title="${window.t ? window.t("chat.view_original", "Click to view original message") : "Click to view original message"}">
        <strong style="color: ${replyColor};">${safeReplyNickDisplay}</strong>: ${safeReplyText}
      </div>
    `;
  }

  let reactionsHtml = "";
  if (msg.reactions && Object.keys(msg.reactions).length > 0) {
    reactionsHtml = `<div class="v2-msg-reactions-row">`;
    for (const [emoji, count] of Object.entries(msg.reactions)) {
      if (count > 0) {
        reactionsHtml += `<span class="v2-reaction-chip" onclick="quickSendReaction('${msg.id}', '${emoji}')">${emoji} ${count}</span>`;
      }
    }
    reactionsHtml += `</div>`;
  }

  const senderNick = escapeHtml(senderNickRaw);
  const cleanText = escapeHtml(isSelf ? (msg.text || "") : maskSocialKeywords(maskPhoneNumbers(msg.text || "")));
  const rawSnippet = isPoll ? `📊 ${msg.question || "Poll"}`.slice(0, 60) : (isSticker ? "🏷️ [Sticker]" : (isGif ? "🎬 [GIF]" : (msg.text || "").slice(0, 60)));

  let actionsHtml = "";
  let reportActionHtml = "";
  if (isSelf) {
    actionsHtml = `
      <div class="v2-msg-external-actions">
        <button class="v2-ext-act-btn hidden" id="group-react-btn-${msg.id}" title="${window.t ? window.t("chat.reaction", "Reaction") : "Reaction"}" style="pointer-events: none; cursor: default;">😊</button>
        <button class="v2-ext-act-btn" title="${window.t ? window.t("chat.reply", "Reply") : "Reply"}" data-reply-id="${msg.id}" data-reply-nick="${encodeURIComponent(senderNickRaw)}" data-reply-snippet="${encodeURIComponent(rawSnippet)}" onclick="handleGroupReplyBtn(this)">↩️</button>
      </div>
    `;
  } else {
    // Positive actions on bottom right
    actionsHtml = `
      <div class="v2-msg-external-actions">
        <button class="v2-ext-act-btn" title="${window.t ? window.t("chat.reply", "Reply") : "Reply"}" data-reply-id="${msg.id}" data-reply-nick="${encodeURIComponent(senderNickRaw)}" data-reply-snippet="${encodeURIComponent(rawSnippet)}" onclick="handleGroupReplyBtn(this)">↩️</button>
        <button class="v2-ext-act-btn" id="group-react-btn-${msg.id}" title="${window.t ? window.t("chat.react", "React") : "React"}" onclick="toggleGroupReactionPicker('${msg.id}', event)">😊</button>
      </div>
    `;
    // Negative moderation action on bottom left
    if (isPoll) {
      reportActionHtml = `
        <div class="v2-msg-report-action">
          <button class="v2-ext-act-btn report" id="group-poll-report-btn-${escapeHtml(msg.pollId)}" title="${window.t ? window.t("chat.report_poll", "Report Poll") : "Report Poll"}" onclick="reportGroupPoll('${escapeHtml(msg.pollId)}')">🚩</button>
        </div>
      `;
    } else {
      reportActionHtml = `
        <div class="v2-msg-report-action">
          <button class="v2-ext-act-btn report" id="group-report-btn-${msg.id}" title="${window.t ? window.t("chat.report_message", "Report Message") : "Report Message"}" data-report-id="${msg.id}" data-report-nick="${encodeURIComponent(senderNickRaw)}" data-report-snippet="${encodeURIComponent(rawSnippet)}" onclick="handleGroupReportBtn(this)">🚩</button>
        </div>
      `;
    }
  }

  const targetUid = msg.senderUid || ("usr_" + String(senderNickRaw).toLowerCase().replace(/[^a-z0-9]/g, ""));
  const targetDeviceHash = msg.senderDeviceHash || "";
  const isFavorited = isUserFavorited(targetUid, senderNickRaw);
  const starIconHtml = (!isSelf && targetUid) ? `
    <button type="button" class="v2-msg-star-btn ${isFavorited ? 'favorited' : ''}" 
            data-target-uid="${escapeHtml(targetUid)}" 
            data-target-device-hash="${escapeHtml(targetDeviceHash)}" 
            data-target-nick="${escapeHtml(senderNickRaw)}" 
            onclick="handleStarBtnClick(event, this)" 
            title="${isFavorited ? (window.t ? window.t("follow.following_title", "Following (Click to unfollow)") : "Following (Click to unfollow)") : (window.t ? window.t("follow.follow_title", "Follow for online alerts") : "Follow for online alerts")}">
      <i class="fa-solid ${isFavorited ? 'fa-user-minus' : 'fa-user-plus'}"></i>
    </button>
  ` : "";

  const crownHtml = getCrownIconHtml(msg.senderCrownTier);
  const avatarInitial = escapeHtml((senderNickRaw || "S").trim().charAt(0).toUpperCase() || "S");
  const myLocalProf = isSelf && typeof getSavedUserProfile === "function" ? getSavedUserProfile() : null;
  const rawAvatarChoice = msg.senderAvatarEmoji || (myLocalProf && myLocalProf.avatarEmoji) || null;
  const isLetterMode = rawAvatarChoice === "LETTER";
  const resolvedEmoji = isLetterMode ? null : (rawAvatarChoice || (typeof getDefaultAvatarEmoji === "function" ? getDefaultAvatarEmoji(targetUid) : null));
  const avatarDisplay = resolvedEmoji ? escapeHtml(resolvedEmoji) : avatarInitial;
  const avatarAccent = isSelf ? "#38bdf8" : senderColor;
  const tierCls = msg.senderCrownTier && msg.senderCrownTier !== "none" ? `tier-${escapeHtml(msg.senderCrownTier)}` : "";
  const vipSupHtml = buildPrestigeBadgeHtml(msg.senderPrestigeBadge, msg.senderIsVip);
  const vipNameCls = (msg.senderPrestigeBadge || msg.senderIsVip) ? "is-vip" : "";
  const profileBtnHtml = targetUid ? `
    <button type="button" class="v2-msg-profile-btn ${resolvedEmoji ? 'is-emoji' : ''} ${tierCls}"
            style="--avatar-accent: ${avatarAccent};"
            onclick="openUserProfileCard('${escapeHtml(targetUid)}', '${encodeURIComponent(senderNickRaw)}', event)"
            title="${window.t ? window.t("profile.view_card", "View Profile Card") : "View Profile Card"}">
      <span class="v2-avatar-initial">${avatarDisplay}</span>${crownHtml}
    </button>
  ` : "";
  const flagHtml = (!canGroup && msg.senderCountryFlag)
    ? `<div class="v2-msg-mood-tag v2-msg-flag-chip">${escapeHtml(msg.senderCountryFlag)}</div>`
    : "";
  const moodChipHtml = (!canGroup && msg.senderMood)
    ? `<div class="v2-msg-mood-tag">${escapeHtml(translateProfileMoodLabel(msg.senderMood))}</div>`
    : "";
  const hasMoodTag = Boolean(flagHtml || moodChipHtml);
  const moodTagHtml = hasMoodTag
    ? `<div class="v2-msg-meta-row">${flagHtml}${moodChipHtml}</div>`
    : "";

  const senderLabel = canGroup ? "" : (isSelf
    ? `<div class="v2-msg-author-block self ${hasMoodTag ? 'has-mood' : ''}"><span class="v2-msg-sender-wrap"><span class="v2-msg-sender-name self ${tierCls} ${vipNameCls}"><span class="v2-you-pill">${window.t ? window.t("game.you_lbl", "You") : "You"}</span> ${senderNick}${vipSupHtml}</span>${profileBtnHtml}</span></div>`
    : `<div class="v2-msg-author-block ${hasMoodTag ? 'has-mood' : ''}"><span class="v2-msg-sender-wrap">${profileBtnHtml}<span class="v2-msg-sender-name clickable-tag ${tierCls} ${vipNameCls}" style="color: ${senderColor};" onclick="tagUserInGroupInput('${encodeURIComponent(senderNickRaw)}')" title="${window.t ? window.t("chat.click_mention", "Click to mention @{{name}}", { name: senderNick }) : `Click to mention @${senderNick}`}">${senderNick}${vipSupHtml}</span>${starIconHtml}</span></div>`);

  const isMsgHidden = Boolean(
    msg.isRemoved ||
    (typeof msg.text === "string" && msg.text.includes("Message hidden due to community reports"))
  );

  let bubbleContentHtml;
  if (isMsgHidden) {
    bubbleContentHtml = `<span class="v2-msg-hidden-notice"><i class="fa-solid fa-eye-slash"></i> ${window.t ? window.t("chat.msg_removed_reports", "Message removed by community reports") : "Message removed by community reports"}</span>`;
  } else if (isPoll) {
    row.classList.add("v2-poll-card-row");
    row.setAttribute("data-poll-id", msg.pollId || "");
    row._pollMeta = { nickname: msg.nickname, question: msg.question };
    bubbleContentHtml = `<div class="v2-poll-card-body" data-poll-id="${escapeHtml(msg.pollId)}">${buildGroupPollInnerHtml(msg)}</div>`;
  } else if (challengeInfo) {
    bubbleContentHtml = `
      <div class="v2-game-challenge-bubble">
        <div class="v2-challenge-header">
          <span class="v2-challenge-badge"><i class="fa-solid fa-trophy"></i> ${window.t ? window.t("balloon.challenge", "CHALLENGE") : "CHALLENGE"}</span>
          <span class="v2-challenge-game">🎈 ${window.t ? window.t("drawer.balloon_title", "Pop Color Balloon") : "Pop Color Balloon"}</span>
        </div>
        <div class="v2-challenge-stats">
          <div class="v2-challenge-stat-item">
            <span class="v2-stat-lbl">${window.t ? window.t("balloon.score_to_beat", "SCORE TO BEAT") : "SCORE TO BEAT"}</span>
            <span class="v2-stat-val score">${challengeInfo.score}</span>
          </div>
          <div class="v2-challenge-stat-sep"></div>
          <div class="v2-challenge-stat-item">
            <span class="v2-stat-lbl">${window.t ? window.t("balloon.reached", "REACHED") : "REACHED"}</span>
            <span class="v2-stat-val level">${window.t ? window.t("balloon.lvl", "Lvl {{n}}", { n: challengeInfo.level }) : ("Lvl " + challengeInfo.level)}</span>
          </div>
        </div>
        <p class="v2-challenge-caption">
          ${isSelf ? (window.t ? window.t("balloon.self_caption", "I set this score! Think anyone here can beat it? ⚡") : "I set this score! Think anyone here can beat it? ⚡") : (window.t ? window.t("balloon.peer_caption", "Can you beat {{name}}'s high score of <strong>{{score}} pts</strong>?", { name: senderNick, score: challengeInfo.score }) : `Can you beat ${senderNick}'s high score of <strong>${challengeInfo.score} pts</strong>?`)}
        </p>
        <button class="v2-btn-challenge-play ${isSelf ? 'self-beat' : ''}" onclick="launchBalloonGameWithTarget(${challengeInfo.score}, '${senderNick}')">
          <i class="fa-solid fa-bolt"></i> ${isSelf ? (window.t ? window.t("balloon.beat_mine", "Beat My Score") : "Beat My Score") : (window.t ? window.t("balloon.beat_peer", "Beat {{name}}'s Score ({{score}})", { name: senderNick, score: challengeInfo.score }) : `Beat ${senderNick}'s Score (${challengeInfo.score})`)}
        </button>
      </div>
    `;
  } else if (msg.gif && msg.gif.url) {
    const safeGifUrl = escapeHtml(msg.gif.url);
    const isGreetingSticker = Boolean(isSticker && (msg.gif?.isGreeting || GREETING_REGEX.test(msg.text || "")));
    const displayMode = getMediaDisplayMode();

    if (isGreetingSticker || displayMode !== "tap_to_view") {
      let waveBackHtml = "";
      if (isGreetingSticker && !isSelf) {
        waveBackHtml = `
          <div class="v2-wave-back-wrap">
            <button type="button" class="v2-wave-back-btn" onclick="handleQuickWaveBack('${msg.id}', '${encodeURIComponent(senderNickRaw)}', '${encodeURIComponent(msg.text || "Hi")}')">
              <span class="v2-wave-hand">👋</span> ${window.t ? window.t("chat.wave_back", "Wave Back") : "Wave Back"}
            </button>
          </div>
        `;
      }
      const stickerAttrs = isSticker ? 'width="120" height="120" loading="eager"' : 'loading="lazy"';
      bubbleContentHtml = `
        <div class="v2-msg-gif-container ${isSticker ? 'is-sticker' : ''}">
          <img src="${safeGifUrl}" class="v2-chat-gif-img" alt="${isSticker ? 'Sticker' : 'GIF'}" ${stickerAttrs} />
        </div>
        ${waveBackHtml}
      `;
    } else {
      v2PendingChatMedia[msg.id] = {
        mediaType: isSticker ? "sticker" : "gif",
        dataUrl: msg.gif.url,
        isViewOnce: false,
        isUser: isSelf
      };
      const iconClass = isSticker ? "fa-solid fa-note-sticky" : "fa-solid fa-film";
      const label = isSticker
        ? (isSelf ? (window.t ? window.t("media.sticker_sent", "Sticker sent") : "Sticker sent") : (window.t ? window.t("media.sticker_received", "Sticker received") : "Sticker received"))
        : (isSelf ? (window.t ? window.t("media.gif_sent", "GIF sent") : "GIF sent") : (window.t ? window.t("media.gif_received", "GIF received") : "GIF received"));
      bubbleContentHtml = `
        <div class="v2-media-privacy-card" id="privacy-card-${msg.id}">
          <div class="v2-media-privacy-header">
            <i class="${iconClass}"></i>
            <span>${label}</span>
          </div>
          <button type="button" class="v2-media-reveal-btn" onclick="revealMediaCard('${msg.id}')">
            <i class="fa-solid fa-eye"></i> ${window.t ? window.t("chat.tap_to_view", "Tap to View") : "Tap to View"}
          </button>
        </div>
      `;
    }
  } else {
    const formattedText = formatGroupMentions(cleanText, currentNickname);
    const displayText = msg.isAutoGreet ? escapeHtml(window.t ? window.t("chat.auto_hi", "Hi 👋") : "Hi 👋") : formattedText;
    const mentionBadgeHtml = isMentioned ? `<div class="v2-mention-badge"><i class="fa-solid fa-at"></i> ${window.t ? window.t("chat.mentioned_you", "Mentioned You") : "Mentioned You"}</div>` : "";
    const autoGreetWaveHtml = (msg.isAutoGreet && !isSelf)
      ? `<div class="v2-wave-back-wrap"><button type="button" class="v2-wave-back-btn" onclick="handleQuickWaveBack('${msg.id}', '${encodeURIComponent(senderNickRaw)}', '${encodeURIComponent(msg.text || "Hi 👋")}')"><span class="v2-wave-hand">👋</span> ${window.t ? window.t("chat.wave_back", "Wave Back") : "Wave Back"}</button></div>`
      : "";
    bubbleContentHtml = `${mentionBadgeHtml}<span>${displayText}</span>${autoGreetWaveHtml}`;
  }

  const bubbleLeftBorder = isSelf ? "" : (isSticker ? "" : `style="border-left: 3.5px solid ${senderColor};"`);

  const hasAvatarBadge = Boolean(!canGroup && targetUid);
  const connectedCls = msg.isCallConnectedMsg ? "v2-call-connected-bubble" : "";
  row.innerHTML = `
    ${senderLabel}
    <div class="v2-msg-bubble ${connectedCls} ${hasMoodTag ? 'has-mood-tag' : ''} ${hasAvatarBadge ? 'has-avatar-badge' : ''}" ${bubbleLeftBorder}>
      ${moodTagHtml}
      ${replyHtml}
      ${bubbleContentHtml}
      ${reportActionHtml}
      ${actionsHtml}
    </div>
    ${reactionsHtml}
  `;

  return row;
}

let pendingGroupReportMsgId = null;
let selectedGroupReportReason = "abuse";

function buildGroupPollInnerHtml(poll) {
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : (localStorage.getItem("hg_anon_uid") || "");
  const myVote = poll.votesMap && myUid ? poll.votesMap[myUid] : null;
  const total = Number(poll.totalVotes || 0);
  const optsHtml = (poll.options || []).map((o) => {
    const votes = Number(o.votes || 0);
    const pct = total > 0 ? Math.round((votes / total) * 100) : 0;
    const isSel = myVote === o.id;
    return `
      <button type="button" onclick="voteGroupPoll('${escapeHtml(poll.pollId)}', '${escapeHtml(o.id)}')" style="position:relative; width:100%; text-align:left; padding:8px 10px; border-radius:9px; border:1px solid ${isSel ? "rgba(56,189,248,0.65)" : "rgba(148,163,184,0.22)"}; background:rgba(15,23,42,0.65); color:#f8fafc; overflow:hidden; cursor:pointer; display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <span style="position:absolute; left:0; top:0; bottom:0; width:${pct}%; background:${isSel ? "rgba(56,189,248,0.24)" : "rgba(148,163,184,0.14)"}; transition:width 0.25s ease; pointer-events:none;"></span>
        <span style="position:relative; z-index:1; font-size:0.82rem; font-weight:${isSel ? "700" : "500"};">${isSel ? "✓ " : ""}${escapeHtml(o.text)}</span>
        <span style="position:relative; z-index:1; font-size:0.75rem; color:#94a3b8; white-space:nowrap;">${pct}% (${votes})</span>
      </button>
    `;
  }).join("");
  return `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
      <span style="font-size:0.72rem; font-weight:700; color:#7dd3fc;">📊 Poll</span>
      <span style="font-size:0.72rem; color:#94a3b8;">${total} vote${total === 1 ? "" : "s"}</span>
    </div>
    <div style="font-size:0.9rem; font-weight:700; color:#f8fafc; margin-bottom:8px; line-height:1.35;">${escapeHtml(poll.question || "")}</div>
    <div style="display:flex; flex-direction:column; gap:6px;">${optsHtml}</div>
  `;
}

function renderGroupPollCard(poll) {
  return renderGroupMessageRow(poll, false);
}

function updateRenderedPollCard(data) {
  const body = document.querySelector(`.v2-poll-card-body[data-poll-id="${data.pollId}"]`);
  if (!body) return;
  const row = body.closest(".v2-poll-card-row");
  const meta = (row && row._pollMeta) || {};
  body.innerHTML = buildGroupPollInnerHtml({
    pollId: data.pollId,
    nickname: meta.nickname || "Stranger",
    question: meta.question || "",
    options: data.options || [],
    totalVotes: data.totalVotes || 0,
    votesMap: data.votesMap || {},
  });
}

function renderGroupPollModalState() {
  const pendingBox = document.getElementById("v2-poll-pending-box");
  const formBox = document.getElementById("v2-poll-create-form");
  const pending = window._myPendingPoll;
  const isPrivateGang = !!(window.currentGangMeta && window.currentGangMeta.isCustomGang && !window.currentGangMeta.isOfficialRegionalGang);

  if (pending && !isPrivateGang) {
    if (pendingBox) pendingBox.classList.remove("hidden");
    if (formBox) formBox.classList.add("hidden");
    const qEl = document.getElementById("v2-poll-pending-question");
    const oEl = document.getElementById("v2-poll-pending-options");
    if (qEl) qEl.textContent = pending.question;
    if (oEl) oEl.textContent = (pending.options || []).map((o) => `• ${o.text}`).join("   ");
  } else {
    if (pendingBox) pendingBox.classList.add("hidden");
    if (formBox) formBox.classList.remove("hidden");
    const noteEl = document.getElementById("v2-poll-mode-note");
    if (noteEl) {
      noteEl.textContent = isPrivateGang
        ? (window.t ? window.t("poll.private_note", "⚡ Private #GANG: Posts immediately (limit: 1 poll every 30 mins).") : "⚡ Private #GANG: Posts immediately (limit: 1 poll every 30 mins).")
        : (window.t ? window.t("poll.public_note", "⏳ Public/Official #GANG: Goes live after Admin review (1 pending request max).") : "⏳ Public/Official #GANG: Goes live after Admin review (1 pending request max).");
    }
  }
}

function addGroupPollOptionRow(initialVal = "") {
  const list = document.getElementById("v2-poll-options-list");
  if (!list) return;
  const count = list.querySelectorAll(".v2-poll-opt-row").length;
  if (count >= 5) return;
  const idx = count;
  const row = document.createElement("div");
  row.className = "v2-poll-opt-row";
  row.style.cssText = "display:flex; align-items:center; gap:6px;";
  row.innerHTML = `
    <input type="radio" name="v2-poll-creator-vote" value="${idx}" ${idx === 0 ? "checked" : ""} title="${window.t ? window.t("poll.mandatory_vote_title", "Cast your mandatory vote for this option") : "Cast your mandatory vote for this option"}" style="accent-color:#38bdf8; cursor:pointer;" />
    <input type="text" class="v2-poll-opt-input" maxlength="45" value="${escapeHtml(initialVal)}" placeholder="${window.t ? window.t("poll.option_n", "Option {{n}}", { n: idx + 1 }) : `Option ${idx + 1}`}" style="flex:1; padding:8px 10px; border-radius:9px; border:1px solid rgba(148,163,184,0.3); background:rgba(15,23,42,0.8); color:#fff; font-size:0.84rem;" />
    ${idx >= 2 ? `<button type="button" onclick="removeGroupPollOptionRow(this)" style="padding:4px 8px; border-radius:8px; border:1px solid rgba(248,113,113,0.35); background:rgba(239,68,68,0.12); color:#fca5a5; cursor:pointer;">&times;</button>` : ""}
  `;
  list.appendChild(row);
  const addBtn = document.getElementById("v2-poll-add-opt-btn");
  if (addBtn) addBtn.style.display = list.querySelectorAll(".v2-poll-opt-row").length >= 5 ? "none" : "inline-block";
}

function removeGroupPollOptionRow(btn) {
  const row = btn && btn.closest(".v2-poll-opt-row");
  const list = document.getElementById("v2-poll-options-list");
  if (!row || !list || list.querySelectorAll(".v2-poll-opt-row").length <= 2) return;
  row.remove();
  const rows = list.querySelectorAll(".v2-poll-opt-row");
  rows.forEach((r, i) => {
    const radio = r.querySelector('input[type="radio"]');
    const inp = r.querySelector(".v2-poll-opt-input");
    if (radio) radio.value = String(i);
    if (inp) inp.placeholder = window.t ? window.t("poll.option_n", "Option {{n}}", { n: i + 1 }) : `Option ${i + 1}`;
  });
  if (!list.querySelector('input[type="radio"]:checked') && rows[0]) {
    const firstRadio = rows[0].querySelector('input[type="radio"]');
    if (firstRadio) firstRadio.checked = true;
  }
  const addBtn = document.getElementById("v2-poll-add-opt-btn");
  if (addBtn) addBtn.style.display = rows.length >= 5 ? "none" : "inline-block";
}

function openGroupPollModal() {
  const modal = document.getElementById("v2-group-poll-modal");
  const qInp = document.getElementById("v2-poll-question-input");
  const list = document.getElementById("v2-poll-options-list");
  const errEl = document.getElementById("v2-poll-error-msg");
  if (errEl) errEl.classList.add("hidden");
  if (qInp) { qInp.value = ""; qInp.style.height = "auto"; }
  if (list) {
    list.innerHTML = "";
    addGroupPollOptionRow("");
    addGroupPollOptionRow("");
  }
  renderGroupPollModalState();
  if (socket && socket.connected) {
    const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : (localStorage.getItem("hg_anon_uid") || "");
    socket.emit("get_my_pending_poll", { anonUserId: myUid });
  }
  if (modal) modal.classList.remove("hidden");
}

function closeGroupPollModal() {
  const modal = document.getElementById("v2-group-poll-modal");
  if (modal) modal.classList.add("hidden");
}

function submitGroupPollForm() {
  const errEl = document.getElementById("v2-poll-error-msg");
  if (errEl) errEl.classList.add("hidden");
  const question = (document.getElementById("v2-poll-question-input")?.value || "").trim();
  const optInputs = Array.from(document.querySelectorAll("#v2-poll-options-list .v2-poll-opt-input"));
  const options = optInputs.map((i) => i.value.trim());
  const checkedRadio = document.querySelector('#v2-poll-options-list input[type="radio"]:checked');
  const creatorVoteIndex = checkedRadio ? parseInt(checkedRadio.value, 10) : -1;

  if (question.length < 5) {
    if (errEl) { errEl.textContent = window.t ? window.t("poll.err_min_q", "Question must be at least 5 characters.") : "Question must be at least 5 characters."; errEl.classList.remove("hidden"); }
    return;
  }
  if (options.length < 2 || options.length > 5 || options.some((o) => !o)) {
    if (errEl) { errEl.textContent = window.t ? window.t("poll.err_fill_opts", "Fill all 2–5 poll options.") : "Fill all 2–5 poll options."; errEl.classList.remove("hidden"); }
    return;
  }
  if (Number.isNaN(creatorVoteIndex) || creatorVoteIndex < 0 || creatorVoteIndex >= options.length) {
    if (errEl) { errEl.textContent = window.t ? window.t("poll.err_select_vote", "Please select your own vote option.") : "Please select your own vote option."; errEl.classList.remove("hidden"); }
    return;
  }
  if (!socket || !socket.connected) {
    v2ShowToast(window.t ? window.t("poll.err_disconnected", "⚠️ Disconnected. Reconnecting...") : "⚠️ Disconnected. Reconnecting...");
    return;
  }
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : (localStorage.getItem("hg_anon_uid") || "");
  socket.emit("submit_group_poll", { anonUserId: myUid, question, options, creatorVoteIndex });
}

function deleteMyPendingPoll() {
  if (!window._myPendingPoll || !socket || !socket.connected) return;
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : (localStorage.getItem("hg_anon_uid") || "");
  socket.emit("delete_my_pending_poll", { anonUserId: myUid, pollId: window._myPendingPoll.pollId });
}

function voteGroupPoll(pollId, optionId) {
  if (!socket || !socket.connected || !pollId || !optionId) return;
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : (localStorage.getItem("hg_anon_uid") || "");
  socket.emit("vote_group_poll", { anonUserId: myUid, pollId, optionId });
}

function reportGroupPoll(pollId) {
  if (!socket || !socket.connected || !pollId) return;
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : (localStorage.getItem("hg_anon_uid") || "");
  socket.emit("report_group_poll", { anonUserId: myUid, pollId, reason: "inappropriate" });
}

function handleGroupReportBtn(btn) {
  if (!btn) return;
  openGroupReportModal(
    btn.getAttribute("data-report-id") || "",
    btn.getAttribute("data-report-nick") || "Stranger",
    btn.getAttribute("data-report-snippet") || "..."
  );
}

function openGroupReportModal(msgId, senderNickRaw, rawSnippet) {
  pendingGroupReportMsgId = msgId;
  selectedGroupReportReason = "abuse";

  const modal = document.getElementById("v2-group-report-modal");
  const nickEl = document.getElementById("v2-report-target-nick");
  const snippetEl = document.getElementById("v2-report-message-snippet");

  let decodedNick = "Stranger";
  let decodedSnippet = "...";
  try {
    decodedNick = decodeURIComponent(senderNickRaw || "Stranger");
  } catch (e) {
    decodedNick = senderNickRaw || "Stranger";
  }
  try {
    decodedSnippet = decodeURIComponent(rawSnippet || "...");
  } catch (e) {
    decodedSnippet = rawSnippet || "...";
  }

  if (nickEl) nickEl.textContent = `@${decodedNick}`;
  if (snippetEl) snippetEl.textContent = `"${decodedSnippet}"`;

  // Reset reason buttons
  const btns = document.querySelectorAll(".v2-report-reason-btn");
  btns.forEach((b) => {
    if (b.getAttribute("data-reason") === "abuse") {
      b.classList.add("active");
    } else {
      b.classList.remove("active");
    }
  });

  if (modal) {
    modal.classList.remove("hidden");
  }
}

function closeGroupReportModal(event) {
  if (
    event &&
    event.target &&
    event.target !== event.currentTarget &&
    !event.target.classList.contains("v2-close-btn") &&
    !event.target.classList.contains("v2-btn-cancel-report")
  ) {
    return;
  }
  const modal = document.getElementById("v2-group-report-modal");
  if (modal) {
    modal.classList.add("hidden");
  }
  pendingGroupReportMsgId = null;
}

function selectReportReason(buttonEl) {
  if (!buttonEl) return;
  const reason = buttonEl.getAttribute("data-reason") || "abuse";
  selectedGroupReportReason = reason;

  const btns = document.querySelectorAll(".v2-report-reason-btn");
  btns.forEach((b) => b.classList.remove("active"));
  buttonEl.classList.add("active");
}

function submitGroupReport() {
  if (!pendingGroupReportMsgId) {
    closeGroupReportModal();
    return;
  }

  if (!socket || !socket.connected) {
    v2ShowToast("⚠️ Cannot report: socket disconnected");
    closeGroupReportModal();
    return;
  }

  const msgId = pendingGroupReportMsgId;
  const reason = selectedGroupReportReason || "abuse";

  socket.emit("report_group_message", {
    messageId: msgId,
    reason: reason,
  });

  // Visually disable the report button on that message immediately
  const btn = document.getElementById(`group-report-btn-${msgId}`);
  if (btn) {
    btn.classList.add("reported");
    btn.title = "Reported";
  }

  closeGroupReportModal();
  v2ShowToast("🚩 Report submitted. Thank you for keeping HashGANG safe.");
  showDockHint("🚩 Report submitted to community moderation", "info", 3500);
}

function saveMyRecentInviteId(inviteId) {
  try {
    if (!inviteId) return;
    sessionStorage.setItem("hg_my_recent_invite", inviteId);
    const raw = sessionStorage.getItem("hg_my_recent_invites");
    const list = raw ? JSON.parse(raw) : [];
    if (!list.includes(inviteId)) {
      list.push(inviteId);
      if (list.length > 25) list.shift();
      sessionStorage.setItem("hg_my_recent_invites", JSON.stringify(list));
    }
  } catch (e) { }
}

function isMyRecentInviteId(inviteId) {
  try {
    if (!inviteId) return false;
    if (sessionStorage.getItem("hg_my_recent_invite") === inviteId) return true;
    const raw = sessionStorage.getItem("hg_my_recent_invites");
    if (!raw) return false;
    const list = JSON.parse(raw);
    return Array.isArray(list) && list.includes(inviteId);
  } catch (e) {
    return false;
  }
}

// -----------------------------------------------------------------------------
// Mode-Differentiated Active Invite Cooldown & Anti-Spam Engine (Text: 20s, Audio: 40s, Video: 60s)
// -----------------------------------------------------------------------------
function getActiveInviteCooldownDurationMs() {
  try {
    const mode = sessionStorage.getItem("hg_active_invite_mode");
    if (mode && INVITE_MODE_CONFIG[mode]) {
      return INVITE_MODE_CONFIG[mode].durationMs;
    }
    const customMsStr = sessionStorage.getItem("hg_active_invite_duration_ms");
    if (customMsStr) {
      const parsed = parseInt(customMsStr, 10);
      if (parsed > 0) return parsed;
    }
  } catch (e) { }
  return DEFAULT_INVITE_COOLDOWN_MS;
}

function getActiveInviteCooldownRemaining() {
  try {
    const tsStr = sessionStorage.getItem("hg_active_invite_ts");
    if (!tsStr) return 0;
    const ts = parseInt(tsStr, 10);
    if (!ts || isNaN(ts)) return 0;
    const totalMs = getActiveInviteCooldownDurationMs();
    const elapsed = Date.now() - ts;
    const remaining = Math.ceil((totalMs - elapsed) / 1000);
    return remaining > 0 ? remaining : 0;
  } catch (e) {
    return 0;
  }
}

function startActiveInviteCooldown(inviteId, timestamp, mode) {
  try {
    const ts = timestamp ? parseInt(timestamp, 10) : Date.now();
    sessionStorage.setItem("hg_active_invite_ts", ts.toString());
    if (inviteId) {
      sessionStorage.setItem("hg_active_invite_id", inviteId);
    }
    if (mode && INVITE_MODE_CONFIG[mode]) {
      sessionStorage.setItem("hg_active_invite_mode", mode);
      sessionStorage.setItem("hg_active_invite_duration_ms", INVITE_MODE_CONFIG[mode].durationMs.toString());
    } else {
      sessionStorage.setItem("hg_active_invite_mode", "text");
      sessionStorage.setItem("hg_active_invite_duration_ms", DEFAULT_INVITE_COOLDOWN_MS.toString());
    }
  } catch (e) { }
  syncInviteButtonsCooldown();
}

function syncClientCooldownRemaining(remainingSec, mode) {
  if (typeof remainingSec !== "number" || remainingSec <= 0) {
    clearActiveInviteCooldown();
    return;
  }
  let durationMs = DEFAULT_INVITE_COOLDOWN_MS;
  if (mode && INVITE_MODE_CONFIG[mode]) {
    durationMs = INVITE_MODE_CONFIG[mode].durationMs;
  } else {
    durationMs = getActiveInviteCooldownDurationMs();
  }
  const simulatedTs = Date.now() - (durationMs - (remainingSec * 1000));
  try {
    sessionStorage.setItem("hg_active_invite_ts", simulatedTs.toString());
    if (mode) {
      sessionStorage.setItem("hg_active_invite_mode", mode);
      sessionStorage.setItem("hg_active_invite_duration_ms", durationMs.toString());
    }
  } catch (e) { }
  syncInviteButtonsCooldown();
}

function clearActiveInviteCooldown() {
  try {
    sessionStorage.removeItem("hg_active_invite_ts");
    sessionStorage.removeItem("hg_active_invite_id");
    sessionStorage.removeItem("hg_active_invite_mode");
    sessionStorage.removeItem("hg_active_invite_duration_ms");
  } catch (e) { }
  if (inviteCooldownTimerId) {
    clearInterval(inviteCooldownTimerId);
    inviteCooldownTimerId = null;
  }
  syncInviteButtonsCooldown();
}

function syncInviteButtonsCooldown() {
  const remaining = getActiveInviteCooldownRemaining();
  const selector = ".v2-welcome-mode-btn, .v2-discovery-tile, .v2-drawer-tile.video, .v2-drawer-tile.voice, .v2-drawer-tile.text, .v2-tray-btn.video, .v2-tray-btn.voice, .v2-tray-btn.text";
  const buttons = document.querySelectorAll(selector);

  // Update Drawer Cooldown Indicator Pill
  const drawerCooldownBadge = document.getElementById("v2-drawer-cooldown-indicator");
  if (drawerCooldownBadge) {
    if (remaining > 0) {
      drawerCooldownBadge.innerHTML = `<i class="fa-solid fa-hourglass-half"></i> Wait ${remaining}s`;
      drawerCooldownBadge.classList.remove("hidden");
    } else {
      drawerCooldownBadge.classList.add("hidden");
      drawerCooldownBadge.innerHTML = "";
    }
  }

  // Update Welcome Card Cooldown Indicator Pill
  const welcomeCooldownBadge = document.getElementById("v2-welcome-cooldown-indicator");
  if (welcomeCooldownBadge) {
    if (remaining > 0) {
      welcomeCooldownBadge.innerHTML = `<i class="fa-solid fa-hourglass-half"></i> Wait ${remaining}s`;
      welcomeCooldownBadge.classList.remove("hidden");
    } else {
      welcomeCooldownBadge.classList.add("hidden");
      welcomeCooldownBadge.innerHTML = "";
    }
  }

  // Remove individual pills from buttons (user requested: individual ga avasaram ledhu timer)
  document.querySelectorAll(".v2-btn-cooldown-pill").forEach((p) => p.remove());

  if (remaining > 0) {
    buttons.forEach((btn) => {
      btn.classList.add("invite-btn-in-cooldown");
      btn.setAttribute("data-cooldown-active", "true");
      btn.setAttribute("title", window.t ? window.t("invite.cooldown_wait", "⏳ Please wait {{s}}s before sending another invite!", { s: remaining }) : `⏳ Please wait ${remaining}s before sending another invite`);
    });

    if (!inviteCooldownTimerId) {
      inviteCooldownTimerId = setInterval(() => {
        const rem = getActiveInviteCooldownRemaining();
        if (rem <= 0) {
          clearActiveInviteCooldown();
        } else {
          syncInviteButtonsCooldown();
        }
      }, 1000);
    }
  } else {
    buttons.forEach((btn) => {
      btn.classList.remove("invite-btn-in-cooldown");
      btn.removeAttribute("data-cooldown-active");
      btn.removeAttribute("title");
    });
    if (inviteCooldownTimerId) {
      clearInterval(inviteCooldownTimerId);
      inviteCooldownTimerId = null;
    }
  }
}

function buildInviteJoinedBadgeHtml(takerName) {
  const taker = escapeHtml(takerName || (window.t ? window.t("invite.group_member", "Member") : "Member"));
  const joinedLbl = window.t
    ? window.t("invite.joined_by_badge", "{{name}} joined", { name: taker })
    : `${taker} joined`;
  return `<span class="v2-invite-joined-badge"><i class="fa-solid fa-circle-check"></i> ${joinedLbl}</span>`;
}

function markInviteBubbleAsJoined(cardEl, takerName) {
  if (!cardEl) return;
  cardEl.classList.remove("open", "expired");
  cardEl.classList.add("taken");
  const bubble = cardEl.querySelector(".v2-invite-msg-bubble");
  if (bubble) bubble.classList.add("v2-call-connected-bubble");
  const actionRow = cardEl.querySelector(".v2-invite-action-row");
  if (actionRow) {
    actionRow.innerHTML = buildInviteJoinedBadgeHtml(takerName);
  }
}

function handleExpiredInviteBubble(cardEl, inviteId, mode = "text", isSelf = false) {
  if (!cardEl || cardEl.classList.contains("taken")) return;
  if (isSelf) {
    if (typeof clearActiveInviteCooldown === "function") {
      clearActiveInviteCooldown();
    }
    cardEl.classList.add("expired");
    const actionRow = cardEl.querySelector(".v2-invite-action-row");
    if (actionRow && !actionRow.hasAttribute("data-expired-rendered")) {
      actionRow.setAttribute("data-expired-rendered", "true");
      const expText = window.t ? window.t("invite.expired_title", "Invite expired") : "Invite expired";
      const resendText = window.t ? window.t("invite.resend_btn", "Resend") : "Resend";
      actionRow.innerHTML = `
        <span class="v2-invite-expired-lbl">⚪ ${expText}</span>
        <button type="button" class="v2-invite-resend-btn" onclick="resendExpiredCallInvite('${escapeHtml(inviteId)}', '${escapeHtml(mode)}')">
          <i class="fa-solid fa-rotate-right"></i> ${resendText}
        </button>
      `;
      if (typeof v2ShowToast === "function") {
        v2ShowToast(`⚪ ${expText}`);
      }
    }
    if (!cardEl.hasAttribute("data-removal-scheduled")) {
      cardEl.setAttribute("data-removal-scheduled", "true");
      setTimeout(() => {
        cardEl.classList.add("fade-out");
        setTimeout(() => { if (cardEl.parentNode) cardEl.remove(); }, 400);
      }, 12000);
    }
  } else {
    cardEl.classList.add("fade-out");
    setTimeout(() => { if (cardEl.parentNode) cardEl.remove(); }, 400);
  }
}

window.resendExpiredCallInvite = function (inviteId, mode) {
  const cardEl = document.getElementById(`card-${inviteId}`);
  if (cardEl && cardEl.parentNode) {
    cardEl.remove();
  }
  if (typeof request1v1CallInvite === "function") {
    request1v1CallInvite(mode || "text");
  }
};

function renderCallInviteCard(invite) {
  let isSelf = (socket && socket.id && invite.inviterSocketId === socket.id);
  if (isMyRecentInviteId(invite.inviteId)) {
    isSelf = true;
  }

  const modeDurationMs = (invite.mode && INVITE_MODE_CONFIG[invite.mode])
    ? INVITE_MODE_CONFIG[invite.mode].durationMs
    : DEFAULT_INVITE_COOLDOWN_MS;
  const modeDurationSec = (invite.mode && INVITE_MODE_CONFIG[invite.mode])
    ? INVITE_MODE_CONFIG[invite.mode].durationSec
    : DEFAULT_INVITE_COOLDOWN_SECONDS;

  const row = document.createElement("div");
  const mode = ["video", "audio", "text"].includes(invite.mode) ? invite.mode : "text";
  const statusCls = invite.status === "open" ? "open" : (invite.status === "accepted" ? "taken" : "expired");
  row.className = `v2-group-msg-row ${isSelf ? "self" : "other"} v2-invite-msg-row ${statusCls}`;
  row.id = `card-${invite.inviteId}`;
  row.setAttribute("data-invite-mode", mode);

  const inviterNickRaw = invite.inviterName || "Member";
  const inviterNick = escapeHtml(inviterNickRaw);
  const targetUid = invite.inviterUid || (isSelf && typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null);
  const senderColor = isSelf ? "#38bdf8" : getUserAccentColor(inviterNickRaw);
  const avatarInitial = escapeHtml((inviterNickRaw || "M").trim().charAt(0).toUpperCase() || "M");
  const myLocalProf = isSelf && typeof getSavedUserProfile === "function" ? getSavedUserProfile() : null;
  const rawAvatarChoice = invite.inviterAvatarEmoji || (myLocalProf && myLocalProf.avatarEmoji) || null;
  const resolvedEmoji = rawAvatarChoice === "LETTER" ? null : (rawAvatarChoice || (typeof getDefaultAvatarEmoji === "function" ? getDefaultAvatarEmoji(targetUid || inviterNickRaw) : null));
  const avatarDisplay = resolvedEmoji ? escapeHtml(resolvedEmoji) : avatarInitial;

  const sourceGangTag = invite.sourceGangName
    ? `<span class="v2-invite-source-pill">📍 ${escapeHtml(invite.sourceGangName)}</span>`
    : "";

  const avatarBtnHtml = targetUid
    ? `<button type="button" class="v2-msg-profile-btn ${resolvedEmoji ? "is-emoji" : ""}" style="--avatar-accent: ${senderColor};" onclick="openUserProfileCard('${escapeHtml(targetUid)}', '${encodeURIComponent(inviterNickRaw)}', event)" title="${window.t ? window.t("profile.view_card", "View Profile Card") : "View Profile Card"}"><span class="v2-avatar-initial">${avatarDisplay}</span></button>`
    : `<span class="v2-msg-profile-btn ${resolvedEmoji ? "is-emoji" : ""}" style="--avatar-accent: ${senderColor}; cursor: default;"><span class="v2-avatar-initial">${avatarDisplay}</span></span>`;

  const senderLabel = isSelf
    ? `<div class="v2-msg-author-block self"><span class="v2-msg-sender-wrap"><span class="v2-msg-sender-name self"><span class="v2-you-pill">${window.t ? window.t("game.you_lbl", "You") : "You"}</span> ${inviterNick}</span>${avatarBtnHtml}</span></div>`
    : `<div class="v2-msg-author-block"><span class="v2-msg-sender-wrap">${avatarBtnHtml}<span class="v2-msg-sender-name" style="color: ${senderColor};">${inviterNick}</span>${sourceGangTag}</span></div>`;

  const modeEmoji = mode === "video" ? "📹" : (mode === "audio" ? "🎙️" : "💬");
  const promptText = mode === "video"
    ? (window.t ? window.t("invite.looking_video", "Looking for a private video call!") : "Looking for a private video call!")
    : (mode === "audio"
      ? (window.t ? window.t("invite.looking_audio", "Looking for a private voice call!") : "Looking for a private voice call!")
      : (window.t ? window.t("invite.looking_text", "Looking for a private text chat!") : "Looking for a private text chat!"));
  const joinBtnText = mode === "video"
    ? (window.t ? window.t("invite.join_video_call", "Join Video Call") : "Join Video Call")
    : (mode === "audio"
      ? (window.t ? window.t("invite.join_voice_call", "Join Voice Call") : "Join Voice Call")
      : (window.t ? window.t("invite.join_text_chat", "Join Text Chat") : "Join Text Chat"));

  let actionHtml = "";
  let extraBubbleCls = "";
  if (invite.status === "open") {
    if (isSelf) {
      const initialRemaining = Math.max(1, Math.min(modeDurationSec, Math.ceil((modeDurationMs - (Date.now() - (invite.createdAt || Date.now()))) / 1000)));
      actionHtml = `<span class="v2-invite-wait-pill"><i class="fa-solid fa-hourglass-half"></i> ${window.t ? window.t("invite.waiting_short", "Waiting") : "Waiting"} <span id="v2-timer-${invite.inviteId}">${initialRemaining}s</span></span>`;
    } else {
      actionHtml = `<button type="button" class="v2-invite-join-pill mode-${mode}" onclick="acceptCallInvite('${invite.inviteId}', '${mode}')"><i class="fa-solid fa-bolt"></i> ${joinBtnText}</button>`;
    }
  } else if (invite.status === "accepted") {
    extraBubbleCls = "v2-call-connected-bubble";
    actionHtml = buildInviteJoinedBadgeHtml(invite.takerName);
  } else {
    if (isSelf) {
      const expText = window.t ? window.t("invite.expired_title", "Invite expired") : "Invite expired";
      const resendText = window.t ? window.t("invite.resend_btn", "Resend") : "Resend";
      actionHtml = `<span class="v2-invite-expired-lbl">⚪ ${expText}</span><button type="button" class="v2-invite-resend-btn" onclick="resendExpiredCallInvite('${invite.inviteId}', '${mode}')"><i class="fa-solid fa-rotate-right"></i> ${resendText}</button>`;
      setTimeout(() => {
        row.classList.add("fade-out");
        setTimeout(() => { if (row.parentNode) row.remove(); }, 400);
      }, 12000);
    } else {
      row.style.display = "none";
      setTimeout(() => { if (row.parentNode) row.remove(); }, 0);
    }
  }

  row.innerHTML = `
    ${senderLabel}
    <div class="v2-msg-bubble has-avatar-badge v2-invite-msg-bubble mode-${mode} ${extraBubbleCls}">
      <div class="v2-invite-msg-text">${modeEmoji} ${promptText}</div>
      <div class="v2-invite-action-row">${actionHtml}</div>
    </div>
  `;

  if (invite.status === "open") {
    const elapsed = Date.now() - (invite.createdAt || Date.now());
    const remainingMs = Math.max(0, modeDurationMs - elapsed);

    if (isSelf) {
      const cardTimerInterval = setInterval(() => {
        const timerSpan = document.getElementById(`v2-timer-${invite.inviteId}`);
        const curElapsed = Date.now() - (invite.createdAt || Date.now());
        const curRemaining = Math.max(0, Math.ceil((modeDurationMs - curElapsed) / 1000));
        if (timerSpan) {
          timerSpan.textContent = `${curRemaining}s`;
        }
        if (curRemaining <= 0) {
          clearInterval(cardTimerInterval);
        }
      }, 1000);
    }

    setTimeout(() => {
      const cardEl = document.getElementById(`card-${invite.inviteId}`);
      if (cardEl && !cardEl.classList.contains("taken")) {
        handleExpiredInviteBubble(cardEl, invite.inviteId, mode, isSelf);
      }
    }, remainingMs);
  }

  return row;
}

function renderLudoWinnerFeedCard(msg) {
  const row = document.createElement("div");
  row.className = "v2-group-msg-row other is-ludo-winner";
  row.id = `msg-${msg.id}`;

  const winnerColor = msg.winner || "red";
  const winnerName = escapeHtml(msg.winnerName || "Champion");
  const rawModeName = String(msg.modeName || "Ludo");
  const modeMatch = rawModeName.match(/^(\d+)-Player Match$/i);
  const modeTitle = escapeHtml(modeMatch ? (window.t ? window.t("ludo.n_player_match", rawModeName, { n: modeMatch[1] }) : rawModeName) : rawModeName);
  const reasonText = msg.reason === "forfeit"
    ? (window.t ? window.t("ludo.win_forfeit", "Victory by Opponent Forfeit!") : "Victory by Opponent Forfeit!")
    : (window.t ? window.t("ludo.win_conquered", "Conquered the Board & Reached All 4 Tokens Home!") : "Conquered the Board & Reached All 4 Tokens Home!");

  const senderNickRaw = msg.winnerName || "Champion";
  const rawSnippet = `Won Ludo Match! (${msg.modeName || "Ludo"})`;

  let reactionsHtml = "";
  if (msg.reactions && Object.keys(msg.reactions).length > 0) {
    reactionsHtml = `<div class="v2-msg-reactions-row">`;
    for (const [emoji, count] of Object.entries(msg.reactions)) {
      if (count > 0) {
        reactionsHtml += `<span class="v2-reaction-chip" onclick="quickSendReaction('${msg.id}', '${emoji}')">${emoji} ${count}</span>`;
      }
    }
    reactionsHtml += `</div>`;
  }

  const actionsHtml = `
    <div class="v2-msg-external-actions">
      <button class="v2-ext-act-btn" title="${window.t ? window.t("chat.reply", "Reply") : "Reply"}" data-reply-id="${msg.id}" data-reply-nick="${encodeURIComponent(senderNickRaw)}" data-reply-snippet="${encodeURIComponent(rawSnippet)}" onclick="handleGroupReplyBtn(this)">↩️</button>
      <button class="v2-ext-act-btn" id="group-react-btn-${msg.id}" title="${window.t ? window.t("chat.react", "React") : "React"}" onclick="toggleGroupReactionPicker('${msg.id}', event)">😊</button>
    </div>
  `;

  row.innerHTML = `
    <div class="v2-msg-bubble v2-ludo-winner-bubble">
      <div class="v2-feed-ludo-winner-card">
        <div class="v2-ludo-winner-content-row">
          <div class="v2-ludo-winner-trophy-col">
            <span class="v2-winner-trophy">🏆</span>
          </div>
          <div class="v2-ludo-winner-body">
            <div class="v2-ludo-winner-badge-strip">
              <span class="v2-ludo-win-tag">${window.t ? window.t("ludo.champion_tag", "LUDO CHAMPION") : "LUDO CHAMPION"}</span>
              <span class="v2-ludo-win-mode">${modeTitle}</span>
            </div>
            <div class="v2-ludo-winner-headline">
              ${window.t ? window.t("ludo.won_match", '<strong class="v2-winner-name-highlight {{color}}">{{name}}</strong> Won the Match!', { color: winnerColor, name: winnerName }) : `<strong class="v2-winner-name-highlight ${winnerColor}">${winnerName}</strong> Won the Match!`}
            </div>
            <div class="v2-ludo-winner-sub">
              ${reasonText}
            </div>
          </div>
        </div>
      </div>
      ${actionsHtml}
    </div>
    ${reactionsHtml}
  `;
  return row;
}

function renderLudoInviteCard(invite) {
  const card = document.createElement("div");
  card.__ludoInviteData = { ...invite };
  const maxPlayers = 4;
  const joined = Array.isArray(invite.joinedPlayers) ? invite.joinedPlayers : [];
  const joinedCount = joined.length;
  const isHost = socket && socket.id && (invite.inviterSocketId === socket.id);
  const isJoined = joined.some(p => socket && p.socketId === socket.id);

  let statusClass = invite.status || "open";
  card.className = `v2-feed-call-card v2-feed-ludo-card ${statusClass}`;
  card.id = `ludo-card-${invite.inviteId}`;

  // 4-Player Graphical Lineup (Slot 0: Red Host, Slot 1: Green, Slot 2: Yellow, Slot 3: Blue)
  const colors = ["red", "green", "yellow", "blue"];
  const pawnIcons = ["🔴", "🟢", "🟡", "🔵"];
  const slotsHtml = `
    <div class="v2-ludo-4p-grid">
      ${colors.map((col, idx) => {
    const p = joined[idx];
    const isFilled = Boolean(p);
    const isPlayerHost = idx === 0;
    return `
          <div class="v2-ludo-4p-slot ${col} ${isFilled ? 'filled' : 'open'}">
            <span class="v2-4p-pawn">${pawnIcons[idx]}</span>
            <span class="v2-4p-nick">${isFilled ? escapeHtml(p.nickname || "Player") : (window.t ? window.t("ludo.slot_open", "Open") : "Open")}</span>
            <span class="v2-4p-status">${isFilled ? (isPlayerHost ? (window.t ? window.t("ludo.slot_host", "HOST") : "HOST") : (window.t ? window.t("ludo.slot_ready", "READY") : "READY")) : (window.t ? window.t("ludo.slot_join", "+ JOIN") : "+ JOIN")}</span>
          </div>
        `;
  }).join("")}
    </div>
  `;

  // Dynamic CTA Action Button with Host Early-Start capability:
  let actionBtnHtml = "";
  if (statusClass === "completed") {
    actionBtnHtml = `<div class="v2-btn-join-ludo-action disabled">
      <i class="fa-solid fa-trophy"></i> ${window.t ? window.t("ludo.match_completed", "Match Completed ({{n}}/4 Players)", { n: joinedCount }) : `Match Completed (${joinedCount}/4 Players)`}
    </div>`;
  } else if (statusClass === "started" || statusClass === "taken") {
    actionBtnHtml = `<div class="v2-btn-join-ludo-action disabled">
      <i class="fa-solid fa-gamepad"></i> ${window.t ? window.t("ludo.match_progress", "Match in Progress ({{n}} Players)", { n: joinedCount }) : `Match in Progress (${joinedCount} Players)`}
    </div>`;
  } else if (statusClass === "expired") {
    actionBtnHtml = `<div class="v2-btn-join-ludo-action disabled">
      <i class="fa-solid fa-clock"></i> ${window.t ? window.t("ludo.match_expired", "Expired: No players joined") : "Expired: No players joined"}
    </div>`;
  } else if (isHost) {
    if (joinedCount >= 2) {
      // Host has 2 or 3 players: can start match immediately or wait for 4
      actionBtnHtml = `<button class="v2-btn-join-ludo-action active host-start" onclick="startLudoGameNow('${invite.inviteId}')">
        <i class="fa-solid fa-play"></i> ${window.t ? window.t("ludo.start_now", "START GAME NOW ({{n}}/4) 🚀", { n: joinedCount }) : `START GAME NOW (${joinedCount}/4) 🚀`}
      </button>`;
    } else {
      actionBtnHtml = `<button class="v2-btn-join-ludo-action waiting" disabled>
        <i class="fa-solid fa-hourglass-half"></i> ${window.t ? window.t("ludo.waiting_players", "Waiting for Players to Join (1/4)...") : "Waiting for Players to Join (1/4)..."}
      </button>`;
    }
  } else if (isJoined) {
    actionBtnHtml = `<button class="v2-btn-join-ludo-action waiting" disabled>
      <i class="fa-solid fa-circle-check"></i> ${window.t ? window.t("ludo.joined_waiting", "Joined! Waiting for Host to Start ({{n}}/4)...", { n: joinedCount }) : `Joined! Waiting for Host to Start (${joinedCount}/4)...`}
    </button>`;
  } else {
    actionBtnHtml = `<button class="v2-btn-join-ludo-action active" onclick="joinLudoChallenge('${invite.inviteId}')">
      <i class="fa-solid fa-bolt"></i> ${window.t ? window.t("ludo.join_game", "JOIN GAME ({{n}}/4) 🎲", { n: joinedCount }) : `JOIN GAME (${joinedCount}/4) 🎲`}
    </button>`;
  }

  // Calculate remaining seconds for 60s countdown
  const expiresAt = invite.expiresAt || (invite.createdAt + 60000);
  const now = Date.now();
  const secondsLeft = Math.max(0, Math.ceil((expiresAt - now) / 1000));

  card.innerHTML = `
    <div class="v2-ludo-card-banner">
      <div class="v2-ludo-card-art">
        <div class="v2-ludo-mini-board-graphic">
          <span class="ludo-quad red"></span>
          <span class="ludo-quad green"></span>
          <span class="ludo-quad blue"></span>
          <span class="ludo-quad yellow"></span>
          <span class="ludo-center-star">⭐</span>
        </div>
        <div class="v2-ludo-dice-badge">
          <span class="v2-dice-icon-anim">🎲</span>
        </div>
      </div>
      <div class="v2-ludo-card-headings">
        <div class="v2-ludo-title-row">
          <span class="v2-ludo-mode-badge unified">
            <i class="fa-solid fa-dice"></i> ${window.t ? window.t("ludo.players_tag", "2 - 4 PLAYERS") : "2 - 4 PLAYERS"}
          </span>
          <span class="v2-ludo-voice-pill">
            <i class="fa-solid fa-microphone"></i> ${window.t ? window.t("ludo.live_voice", "Live Voice") : "Live Voice"}
          </span>
          <span class="v2-ludo-expiry-badge ${secondsLeft > 0 ? '' : 'expired'}" id="ludo-timer-${invite.inviteId}">
            <i class="fa-solid fa-stopwatch"></i> ${secondsLeft}s
          </span>
        </div>
        <div class="v2-ludo-card-title">
          ${window.t ? window.t("ludo.title", "Ludo Game") : "Ludo Game"}
        </div>
      </div>
    </div>

    ${slotsHtml}

    <div class="v2-ludo-card-action-area">
      ${actionBtnHtml}
    </div>
  `;

  // Start live countdown ticker if card is open
  if (statusClass === "open" && secondsLeft > 0) {
    if (card.__countdownTimer) clearInterval(card.__countdownTimer);
    card.__countdownTimer = setInterval(() => {
      const remainingSec = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
      const timerEl = card.querySelector(`#ludo-timer-${invite.inviteId}`);
      if (timerEl) {
        timerEl.innerHTML = `<i class="fa-solid fa-stopwatch"></i> ${remainingSec}s`;
        if (remainingSec <= 10) {
          timerEl.classList.add("expiring");
        }
      }
      if (remainingSec <= 0) {
        clearInterval(card.__countdownTimer);
      }
    }, 1000);
  }

  return card;
}

function hasSeenWelcomeMotiveToday() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    return localStorage.getItem("hg_welcome_motive_seen_date") === today;
  } catch (e) {
    return false;
  }
}

function markWelcomeMotiveSeenToday() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    localStorage.setItem("hg_welcome_motive_seen_date", today);
  } catch (e) { }
}

function renderWelcomeKnowledgeCard(roomNumber = 1) {
  const card = document.createElement("div");
  card.className = "v2-feed-welcome-card inline-welcome";
  card.id = "v2-feed-welcome-card";
  const nick = escapeHtml(currentNickname || "Anonymous");
  const remaining = typeof getActiveInviteCooldownRemaining === "function" ? getActiveInviteCooldownRemaining() : 0;
  const showMotiveToday = !hasSeenWelcomeMotiveToday();
  if (showMotiveToday) {
    markWelcomeMotiveSeenToday();
  }

  card.innerHTML = `
    <div class="v2-welcome-top">
      <div class="v2-welcome-headings">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
          <h4>👋 ${window.t ? window.t("welcome.title", "Welcome to {{name}}", { name: window.currentGangMeta && window.currentGangMeta.isCustomGang ? _gangEsc(window.currentGangMeta.gangName) : "HashGANG" }) : ("Welcome to " + (window.currentGangMeta && window.currentGangMeta.isCustomGang ? _gangEsc(window.currentGangMeta.gangName) : "HashGANG"))} ✨</h4>
          <span class="v2-welcome-cooldown-badge ${remaining > 0 ? '' : 'hidden'}" id="v2-welcome-cooldown-indicator">${remaining > 0 ? '<i class="fa-solid fa-hourglass-half"></i> ' + (window.t ? window.t("welcome.wait_s", "Wait {{n}}s", { n: remaining }) : ("Wait " + remaining + "s")) : ''}</span>
        </div>
        ${showMotiveToday ? `
        <div class="v2-welcome-motive-list">
          <div class="v2-motive-item">
            <span class="v2-motive-emoji">🫂</span>
            <span>${window.t ? window.t("welcome.motive1", "Pure Friendship, Genuine Conversations") : "Pure Friendship, Genuine Conversations"}</span>
          </div>
          <div class="v2-motive-item">
            <span class="v2-motive-emoji">🚫</span>
            <span>${window.t ? window.t("welcome.motive2", "No Dating, No Abuse, No Judgment, No Race") : "No Dating, No Abuse, No Judgment, No Race"}</span>
          </div>
          <div class="v2-motive-item">
            <span class="v2-motive-emoji">🎭</span>
            <span>${window.t ? window.t("welcome.motive3", "Be 100% Anonymous, 100% Respectful") : "Be 100% Anonymous, 100% Respectful"}</span>
          </div>
        </div>
        ` : ""}
      </div>
    </div>
    <div class="v2-welcome-modes-strip">
      <button class="v2-welcome-mode-btn video" onclick="request1v1CallInvite('video')" title="${window.t ? window.t("welcome.start_priv_video", "Start Private Video Call") : "Start Private Video Call"}">
        <i class="fa-solid fa-video"></i> <span>${window.t ? window.t("drawer.video_call", "Video Call") : "Video Call"}</span>
      </button>
      <button class="v2-welcome-mode-btn audio" onclick="request1v1CallInvite('audio')" title="${window.t ? window.t("welcome.start_priv_audio", "Start Private Voice Call") : "Start Private Voice Call"}">
        <i class="fa-solid fa-microphone"></i> <span>${window.t ? window.t("drawer.audio_call", "Voice Call") : "Voice Call"}</span>
      </button>
      <button class="v2-welcome-mode-btn text" onclick="request1v1CallInvite('text')" title="${window.t ? window.t("welcome.start_priv_text", "Start Private Text Chat") : "Start Private Text Chat"}">
        <i class="fa-solid fa-comment-dots"></i> <span>${window.t ? window.t("drawer.text_chat", "Text Chat") : "Text Chat"}</span>
      </button>
    </div>
    ${window.currentGangMeta && window.currentGangMeta.isOfficialRegionalGang ? `
      <div style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;">
        <button type="button" onclick="openV2GangsModal()" style="flex:1; min-width:140px; display:flex; align-items:center; justify-content:center; gap:6px; padding:9px 12px; border-radius:10px; background:linear-gradient(135deg, rgba(56,189,248,0.14), rgba(99,102,241,0.14)); border:1px solid rgba(56,189,248,0.32); color:#e0f2fe; font-size:0.78rem; font-weight:600; cursor:pointer;">
          <span>🌐 ${window.t ? window.t("welcome.explore_local", "Explore Local #GANGs") : "Explore Local #GANGs"}</span>
        </button>
        <button type="button" onclick="switchToGlobalHashGang()" style="flex:0 1 auto; display:flex; align-items:center; justify-content:center; gap:6px; padding:9px 12px; border-radius:10px; background:transparent; border:1px solid rgba(255,255,255,0.12); color:#94a3b8; font-size:0.76rem; font-weight:500; cursor:pointer;">
          <span>${window.t ? window.t("gangs.switch_global_btn", "Switch to Global") : "Switch to Global"}</span>
        </button>
      </div>
    ` : (!(window.currentGangMeta && window.currentGangMeta.isCustomGang) ? `
      <button type="button" onclick="openV2GangsModal()" style="margin-top:8px; width:100%; display:flex; align-items:center; justify-content:space-between; padding:9px 12px; border-radius:10px; background:linear-gradient(135deg, rgba(56,189,248,0.12), rgba(99,102,241,0.12)); border:1px solid rgba(56,189,248,0.28); color:#e0f2fe; font-size:0.78rem; font-weight:600; cursor:pointer;">
        <span>🌐 ${window.t ? window.t("welcome.explore_local", "Explore Local #GANGs") : "Explore Local #GANGs"}</span>
        <span style="font-size:0.72rem; color:#7dd3fc; font-weight:500;"><span id="v2-welcome-local-lang-label">${escapeHtml(getWelcomeLocalLanguageLabel())}</span> <i class="fa-solid fa-chevron-right" style="font-size:0.65rem; margin-left:3px;"></i></span>
      </button>
    ` : "")}
    ${window.currentGangMeta && window.currentGangMeta.isCustomGang && !window.currentGangMeta.isOfficialRegionalGang ? `
      <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
        <button type="button" class="v2-gang-mini-btn" style="flex:1; justify-content:center; padding:8px;" onclick="copyCurrentGangInviteLink()">
          <i class="fa-solid fa-share-nodes"></i> ${window.t ? window.t("gangs.action_share", "Share") : "Share"} ${_gangEsc(window.currentGangMeta.gangName)}
        </button>
        <button type="button" class="v2-gang-mini-btn" style="flex:1; justify-content:center; padding:8px; border-color:rgba(56,189,248,0.4); color:#38bdf8;" onclick="installCurrentGangPwa()">
          <i class="fa-solid fa-download"></i> ${window.t ? window.t("gangs.action_install", "Install") : "Install"} ${_gangEsc(window.currentGangMeta.gangName)}
        </button>
      </div>
    ` : ""}
  `;
  if (remaining > 0) {
    const btns = card.querySelectorAll(".v2-welcome-mode-btn");
    btns.forEach((btn) => {
      btn.classList.add("invite-btn-in-cooldown");
      btn.setAttribute("data-cooldown-active", "true");
      btn.setAttribute("title", window.t ? window.t("invite.cooldown_wait", "⏳ Please wait {{s}}s before sending another invite!", { s: remaining }) : `⏳ Please wait ${remaining}s before sending another invite`);
    });
  }
  return card;
}

function renderGroupSafetyCard() {
  const card = document.createElement("div");
  card.className = "v2-group-safety-card";
  card.innerHTML = `
    <div class="v2-safety-header">
      <div class="v2-safety-badge">
        <i class="fa-solid fa-shield-halved text-amber-400"></i> ${window.t ? window.t("safety.title", "Safety Notice") : "Safety Notice"}
      </div>
    </div>
    <div class="v2-safety-body">
      <div class="v2-safety-notice-line">
        <span class="v2-safety-bullet">•</span>
        <span>${window.t ? window.t("safety.line1", "<strong>Do Not Trust:</strong> Phone numbers and social media IDs shared by strangers may be fake.") : "<strong>Do Not Trust:</strong> Phone numbers and social media IDs shared by strangers may be fake."}</span>
      </div>
      <div class="v2-safety-notice-line">
        <span class="v2-safety-bullet">•</span>
        <span>${window.t ? window.t("safety.line2", "<strong>Stay Safe:</strong> Calling or messaging them can pull you into scams or police/legal trouble.") : "<strong>Stay Safe:</strong> Calling or messaging them can pull you into scams or police/legal trouble."}</span>
      </div>
    </div>
  `;
  return card;
}
window.renderGroupSafetyCard = renderGroupSafetyCard;

function render1v1DiscoveryFeedCard() {
  const card = document.createElement("div");
  card.className = "v2-feed-discovery-card";
  card.innerHTML = `
    <div class="v2-discovery-card-header">
      <div class="v2-discovery-badge">
        <i class="fa-solid fa-bolt text-amber-400"></i> ${window.t ? window.t("discovery.badge", "Direct Private Chat") : "Direct Private Chat"}
      </div>
      <span class="v2-discovery-tag">${window.t ? window.t("discovery.tag", "Direct Match") : "Direct Match"}</span>
    </div>
    <div class="v2-discovery-card-body">
      <h5>${window.t ? window.t("discovery.title", "Skip the crowd! Connect privately") : "Skip the crowd! Connect privately"}</h5>
      <p>${window.t ? window.t("discovery.sub", "Connect with an anonymous stranger in an encrypted room:") : "Connect with an anonymous stranger in an encrypted room:"}</p>
      <div class="v2-discovery-action-tiles">
        <button class="v2-discovery-tile video" onclick="request1v1CallInvite('video')" title="${window.t ? window.t("welcome.start_priv_video", "Start Private Video Call") : "Start Private Video Call"}">
          <i class="fa-solid fa-video"></i>
          <span>${window.t ? window.t("drawer.video_call", "Video Call") : "Video Call"}</span>
        </button>
        <button class="v2-discovery-tile audio" onclick="request1v1CallInvite('audio')" title="${window.t ? window.t("welcome.start_priv_audio", "Start Private Voice Call") : "Start Private Voice Call"}">
          <i class="fa-solid fa-microphone"></i>
          <span>${window.t ? window.t("drawer.audio_call", "Voice Call") : "Voice Call"}</span>
        </button>
        <button class="v2-discovery-tile text" onclick="request1v1CallInvite('text')" title="${window.t ? window.t("welcome.start_priv_text", "Start Private Text Chat") : "Start Private Text Chat"}">
          <i class="fa-solid fa-comment-dots"></i>
          <span>${window.t ? window.t("drawer.text_chat", "Text Chat") : "Text Chat"}</span>
        </button>
      </div>
    </div>
  `;
  if (typeof getActiveInviteCooldownRemaining === "function" && getActiveInviteCooldownRemaining() > 0) {
    const rem = getActiveInviteCooldownRemaining();
    const btns = card.querySelectorAll(".v2-discovery-tile");
    btns.forEach((btn) => {
      btn.classList.add("invite-btn-in-cooldown");
      btn.setAttribute("data-cooldown-active", "true");
      btn.setAttribute("title", window.t ? window.t("invite.cooldown_wait", "⏳ Please wait {{s}}s before sending another invite!", { s: rem }) : `⏳ Please wait ${rem}s before sending another invite`);
    });
  }
  return card;
}

function dismissWelcomeKnowledgeCard() {
  const slot = document.getElementById("v2-group-welcome-slot");
  if (slot) slot.innerHTML = "";
  const card = document.getElementById("v2-feed-welcome-card");
  if (card) card.remove();
  try {
    localStorage.setItem("hg_welcome_dismissed", "true");
  } catch (e) { }
}

function renderViralCommunityCard() {
  const card = document.createElement("div");
  card.className = "v2-feed-viral-card";
  card.id = "v2-feed-viral-card";
  card.innerHTML = `
    <div class="v2-viral-top-content">
      <div class="v2-viral-badge">
        <i class="fa-solid fa-user-group text-emerald-400"></i> ${window.t ? window.t("viral.badge", "Better with Friends") : "Better with Friends"}
      </div>
      <h5>${window.t ? window.t("viral.title", "Bring your friends into this group chat!") : "Bring your friends into this group chat!"}</h5>
      <p>${window.t ? window.t("viral.sub", "Share with friends — they'll join anonymously with secret nicknames too!") : "Share with friends — they'll join anonymously with secret nicknames too!"}</p>
    </div>
    <div class="v2-viral-share-strip">
      <button class="v2-social-strip-btn whatsapp" onclick="triggerDirectPlatformShare('whatsapp')" title="${window.t ? window.t("viral.share_to", "Share to {{app}}", { app: "WhatsApp" }) : "Share to WhatsApp"}">
        <i class="fa-brands fa-whatsapp"></i> WhatsApp
      </button>
      <button class="v2-social-strip-btn telegram" onclick="triggerDirectPlatformShare('telegram')" title="${window.t ? window.t("viral.share_to", "Share to {{app}}", { app: "Telegram" }) : "Share to Telegram"}">
        <i class="fa-brands fa-telegram"></i> Telegram
      </button>
      <button class="v2-social-strip-btn instagram" onclick="triggerDirectPlatformShare('instagram')" title="${window.t ? window.t("viral.share_to", "Share to {{app}}", { app: "Instagram" }) : "Share to Instagram"}">
        <i class="fa-brands fa-instagram"></i> Instagram
      </button>
      <button class="v2-social-strip-btn snapchat" onclick="triggerDirectPlatformShare('snapchat')" title="${window.t ? window.t("viral.share_to", "Share to {{app}}", { app: "Snapchat" }) : "Share to Snapchat"}">
        <i class="fa-brands fa-snapchat"></i> Snapchat
      </button>
      <button class="v2-social-strip-btn twitter" onclick="triggerDirectPlatformShare('twitter')" title="${window.t ? window.t("viral.share_to", "Share to {{app}}", { app: "X (Twitter)" }) : "Share to X (Twitter)"}">
        <i class="fa-brands fa-x-twitter"></i> X
      </button>
      <button class="v2-social-strip-btn copy" onclick="triggerDirectPlatformShare('copy')" title="${window.t ? window.t("viral.copy_room_link", "Copy Room Invite Link") : "Copy Room Invite Link"}">
        <i class="fa-solid fa-link"></i> ${window.t ? window.t("share.copy_link", "Copy Link") : "Copy Link"}
      </button>
    </div>
  `;
  return card;
}

function triggerDirectPlatformShare(platform) {
  const roomNum = activeGroupRoomNumber || 1;
  const baseUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}`;
  const shareUrl = `${baseUrl}?room=${roomNum}`;
  const shareText = `Hey! Come join me in HashGANG Anonymous Group #${roomNum} — chat freely with strangers anonymously without login!`;
  const fullMessage = `${shareText} ${shareUrl}`;

  switch (platform) {
    case "whatsapp": {
      const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(fullMessage)}`;
      window.open(waUrl, "_blank");
      break;
    }
    case "telegram": {
      const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
      window.open(tgUrl, "_blank");
      break;
    }
    case "instagram": {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullMessage).catch(() => { });
      }
      v2ShowToast("Opening Instagram... Link copied! Paste in Story/DM 📸");
      setTimeout(() => {
        window.location.href = "instagram://app";
      }, 400);
      break;
    }
    case "snapchat": {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullMessage).catch(() => { });
      }
      v2ShowToast("Opening Snapchat... Link copied! Paste in Snap/Story 👻");
      setTimeout(() => {
        window.location.href = "snapchat://";
      }, 400);
      break;
    }
    case "twitter": {
      const twUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
      window.open(twUrl, "_blank");
      break;
    }
    case "copy":
    default: {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          v2ShowToast("📋 Room invite link copied to clipboard!");
        }).catch(() => {
          v2CopyFallback(shareUrl);
        });
      } else {
        v2CopyFallback(shareUrl);
      }
      break;
    }
  }
}

function v2CopyFallback(text) {
  try {
    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);
    tempInput.focus();
    tempInput.select();
    const successful = document.execCommand("copy");
    document.body.removeChild(tempInput);
    if (successful) {
      v2ShowToast("📋 Link copied to clipboard!");
    } else {
      v2ShowToast("⚠️ Please copy link manually: " + text);
    }
  } catch (err) {
    v2ShowToast("⚠️ Please copy link manually: " + text);
  }
}
window.v2CopyFallback = v2CopyFallback;

const GROUP_ADSTERRA_HOURLY_KEY = "v2_group_adsterra_hourly_tracker_v2";
const MAX_GROUP_ADSTERRA_PER_HOUR = 4;
const GROUP_AADS_DAILY_KEY = "v2_group_aads_daily";
const MAX_GROUP_AADS_PER_DAY = 1;
const AADS_WINDOW_MS = 86400000;
const GROUP_EZMOB_HOURLY_KEY = "v2_group_ezmob_hourly";
const MAX_GROUP_EZMOB_PER_HOUR = 6;
const GROUP_CLICKADU_HOURLY_KEY = "v2_group_clickadu_hourly";
const MAX_GROUP_CLICKADU_PER_HOUR = 6;
const AD_WATERFALL_RR_CURSOR_KEY = "v2_ad_waterfall_rr_cursor";
let houseCardCycleIndex = 0;

function getHourlyAdQuotaStatus(storageKey, maxPerWindow, windowMs = 3600000) {
  try {
    const raw = localStorage.getItem(storageKey);
    const now = Date.now();
    if (!raw) return { canShow: true, count: 0 };
    const data = JSON.parse(raw);
    if (!data || typeof data.count !== "number" || typeof data.windowStart !== "number") {
      return { canShow: true, count: 0 };
    }
    if (now - data.windowStart > windowMs) {
      localStorage.removeItem(storageKey);
      return { canShow: true, count: 0 };
    }
    return { canShow: data.count < maxPerWindow, count: data.count };
  } catch (e) {
    return { canShow: true, count: 0 };
  }
}

function incrementHourlyAdQuota(storageKey, windowMs = 3600000) {
  try {
    const now = Date.now();
    const status = getHourlyAdQuotaStatus(storageKey, 999, windowMs);
    const raw = localStorage.getItem(storageKey);
    let windowStart = now;
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.windowStart && (now - parsed.windowStart <= windowMs)) {
          windowStart = parsed.windowStart;
        }
      } catch (e) { }
    }
    localStorage.setItem(storageKey, JSON.stringify({ count: status.count + 1, windowStart }));
  } catch (e) { }
}

function getGroupHourlyAdsterraStatus() {
  return getHourlyAdQuotaStatus(GROUP_ADSTERRA_HOURLY_KEY, MAX_GROUP_ADSTERRA_PER_HOUR);
}

function incrementGroupHourlyAdsterraCount() {
  incrementHourlyAdQuota(GROUP_ADSTERRA_HOURLY_KEY);
}

let houseAdRotationIndex = 0;
const ROTATIONAL_HOUSE_ADS = [
  {
    title: "MyLeader AI Platform",
    desc: "Automate team management, attendance, payroll & policies with AI.",
    linkUrl: "https://hashgang.com/myleader.html",
    tagText: "Business Tools",
    iconClass: "fa-solid fa-users-gear",
    typeClass: "myleader",
    ctaText: "Explore MyLeader Platform"
  },
  {
    title: "HashGANG Software Studio",
    desc: "Custom web development, mobile apps & business automation software.",
    linkUrl: "https://hashgang.com",
    tagText: "Tech Solutions",
    iconClass: "fa-solid fa-laptop-code",
    typeClass: "hashgang",
    ctaText: "Build With HashGANG"
  }
];

function trackPromoAdEvent(adDbId, eventName) {
  if (!adDbId || typeof BACKEND_API_BASE === "undefined") return;
  try {
    fetch(`${BACKEND_API_BASE}/ads/${encodeURIComponent(adDbId)}/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ event: eventName === "click" ? "click" : "impression" }),
    }).catch(() => { });
  } catch (e) { }
}
window.trackPromoAdEvent = trackPromoAdEvent;

function getNextHouseAd(slot = "group_feed") {
  const allAds = window.AD_MEDIATION_CONFIG && Array.isArray(window.AD_MEDIATION_CONFIG.houseAds) && window.AD_MEDIATION_CONFIG.houseAds.length > 0
    ? window.AD_MEDIATION_CONFIG.houseAds
    : ROTATIONAL_HOUSE_ADS;
  const filtered = allAds.filter((a) => !a.placement || a.placement === "both" || a.placement === slot);
  const pool = filtered.length > 0 ? filtered : allAds;
  if (!window._houseAdRandomSeeded && pool.length > 1) {
    window._houseAdRandomSeeded = true;
    houseAdRotationIndex = Math.floor(Math.random() * pool.length);
  }
  const ad = pool[houseAdRotationIndex % pool.length];
  houseAdRotationIndex++;
  return ad;
}

function buildPartnerAdBannerHtml(ad, slot = "group_feed", is300x250 = false) {
  const offer = ad || {};
  const adId = escapeHtml(offer.id || "house_promo");
  const dbId = offer._id ? escapeHtml(offer._id) : "";
  const titleTxt = offer.title ? escapeHtml(offer.title) : "";
  const descTxt = (offer.desc || offer.description) ? escapeHtml(offer.desc || offer.description) : "";
  const rawCta = offer.ctaText !== undefined ? String(offer.ctaText).trim() : "Shop Now";
  const ctaTxt = rawCta ? escapeHtml(rawCta) : "";
  const badgeTxt = escapeHtml(offer.badgeText || "Ad");
  const linkUrl = escapeHtml(offer.linkUrl || "#");
  const brandColor = escapeHtml(offer.brandColor || "#2874F0");
  const ctaTextColor = escapeHtml(offer.brandCtaTextColor || "#FFFFFF");
  const mediaType = offer.mediaType || "image";
  const mediaUrl = offer.mediaUrl || "";

  const topLogoHtml = offer.sellerLogoUrl
    ? `<img src="${escapeHtml(offer.sellerLogoUrl)}" alt="" class="v2-partner-top-logo" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />`
    : (offer.brandLogoSvg ? `<div class="v2-partner-top-logo-svg">${offer.brandLogoSvg}</div>` : "");

  const inlineLogoHtml = offer.sellerLogoUrl
    ? `<img src="${escapeHtml(offer.sellerLogoUrl)}" alt="" class="v2-partner-inline-logo" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />`
    : (offer.brandLogoSvg ? `<div style="height:26px;display:inline-flex;align-items:center;">${offer.brandLogoSvg}</div>` : `<span></span>`);

  let mediaHtml = "";
  if (mediaUrl && mediaType !== "none") {
    if (mediaType === "video") {
      mediaHtml = `<div class="v2-partner-media-box">
        ${topLogoHtml}
        <span class="v2-partner-media-overlay-pill">${badgeTxt}</span>
        <video src="${escapeHtml(mediaUrl)}" autoplay muted loop playsinline preload="metadata" onerror="this.parentElement.style.display='none'"></video>
      </div>`;
    } else {
      mediaHtml = `<div class="v2-partner-media-box">
        ${topLogoHtml}
        <span class="v2-partner-media-overlay-pill">${badgeTxt}</span>
        <img src="${escapeHtml(mediaUrl)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.style.display='none'" />
      </div>`;
    }
  }

  const boxCls = [
    "v2-partner-banner",
    is300x250 ? "is-300x250" : "",
    !mediaHtml ? "no-media" : "",
  ].filter(Boolean).join(" ");

  if (dbId) {
    trackPromoAdEvent(offer._id, "impression");
  }

  const copyHtml = (titleTxt || descTxt || !mediaHtml) ? `
    <div class="v2-partner-banner-body">
      ${!mediaHtml ? `<div class="v2-partner-banner-top">${inlineLogoHtml}<span class="v2-partner-ad-pill">${badgeTxt}</span></div>` : ""}
      ${(titleTxt || descTxt) ? `
        <div class="v2-partner-banner-copy">
          ${titleTxt ? `<h5>${titleTxt}</h5>` : ""}
          ${descTxt ? `<p>${descTxt}</p>` : ""}
        </div>
      ` : ""}
    </div>
  ` : "";

  const ctaHtml = ctaTxt ? `
    <div class="v2-partner-banner-cta" style="background:${brandColor}; color:${ctaTextColor};">
      <span>${ctaTxt}</span>
      <i class="fa-solid fa-angle-right"></i>
    </div>
  ` : "";

  const clickHandler = `if(typeof trackV2Event==='function')trackV2Event('promo_card_clicked', { promo: '${adId}', slot: '${escapeHtml(slot)}' });${dbId ? `if(typeof trackPromoAdEvent==='function')trackPromoAdEvent('${dbId}','click');` : ""}`;

  return `
    <a href="${linkUrl}" target="_blank" rel="noopener noreferrer sponsored" class="${boxCls}" onclick="${clickHandler}">
      ${mediaHtml}
      ${copyHtml}
      ${ctaHtml}
    </a>
  `;
}

function renderHousePromoFeedCard() {
  const ad = getNextHouseAd("group_feed");
  const wrapper = document.createElement("div");
  wrapper.setAttribute("data-house-promo-slot", "group_feed");
  if (!ad || !ad._id) {
    wrapper.setAttribute("data-is-fallback-ad", "true");
  }
  wrapper.style.display = "flex";
  wrapper.style.justifyContent = "center";
  wrapper.style.width = "100%";
  wrapper.innerHTML = buildPartnerAdBannerHtml(ad, "group_feed", false);
  return wrapper;
}

function injectAdSenseBanner(container, context = "group") {
  inFeedAdSequence++;
  const slotId = `v2-adsense-slot-${inFeedAdSequence}`;
  const wrapperClass = context === "private" ? "v2-chat-inline-card ad" : "v2-infeed-ad-wrapper";

  const adBox = document.createElement("div");
  adBox.className = wrapperClass;
  adBox.innerHTML = `
    <span class="v2-micro-ad-badge">Advertisement</span>
    <div id="${slotId}" class="v2-infeed-ad-slot loaded" style="display:flex;justify-content:center;align-items:center;">
      <ins class="adsbygoogle"
           style="display:inline-block;width:300px;height:250px"
           data-ad-client="ca-pub-6927010746708408"
           data-ad-slot="6484121987"></ins>
    </div>
  `;
  container.appendChild(adBox);
  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch (e) {
    console.warn("⚠️ [AdSense Injection] notice:", e);
  }
}

function getAdProviderQuotaConfig(provider) {
  if (!provider || !provider.id) return null;
  if (provider.id === "adsterra_300x250") {
    return {
      storageKey: GROUP_ADSTERRA_HOURLY_KEY,
      maxCount: Number(provider.hourlyCapPerUser) || MAX_GROUP_ADSTERRA_PER_HOUR,
      windowMs: Number(provider.windowMs) || 3600000
    };
  }
  if (provider.id === "aads_300x250") {
    return {
      storageKey: GROUP_AADS_DAILY_KEY,
      maxCount: Number(provider.dailyCapPerUser) || MAX_GROUP_AADS_PER_DAY,
      windowMs: Number(provider.windowMs) || AADS_WINDOW_MS
    };
  }
  if (provider.id === "ezmob_300x250") {
    return {
      storageKey: GROUP_EZMOB_HOURLY_KEY,
      maxCount: Number(provider.hourlyCapPerUser) || MAX_GROUP_EZMOB_PER_HOUR,
      windowMs: Number(provider.windowMs) || 3600000
    };
  }
  if (provider.id === "clickadu_300x250") {
    return {
      storageKey: GROUP_CLICKADU_HOURLY_KEY,
      maxCount: Number(provider.hourlyCapPerUser) || MAX_GROUP_CLICKADU_PER_HOUR,
      windowMs: Number(provider.windowMs) || 3600000
    };
  }
  const hasDaily = Number(provider.dailyCapPerUser) > 0 && !Number(provider.hourlyCapPerUser);
  return {
    storageKey: provider.quotaKey || `v2_ad_quota_${provider.id}`,
    maxCount: Number(provider.hourlyCapPerUser) || Number(provider.dailyCapPerUser) || 4,
    windowMs: Number(provider.windowMs) || (hasDaily ? 86400000 : 3600000)
  };
}

function injectMediationProviderBanner(provider, container, context = "group") {
  if (!provider) return false;
  if (provider.id === "adsterra_300x250") {
    if (context === "private") {
      injectPrivateChatAdsterraBanner(container);
    } else {
      injectInFeedAdsterraBanner(container);
    }
    return true;
  }
  if (provider.id === "aads_300x250") {
    injectAadsBanner(container, context, provider);
    return true;
  }
  if (provider.id === "ezmob_300x250") {
    injectEzMobBanner(container, context, provider);
    return true;
  }
  if (provider.id === "clickadu_300x250") {
    injectClickaduBanner(container, context, provider);
    return true;
  }
  if (provider.type === "iframe" && provider.iframeUrl) {
    injectAadsBanner(container, context, provider);
    return true;
  }
  return false;
}

function injectWaterfallAdBanner(container, context = "group") {
  if (!container) return;

  const isLocalhost = typeof window !== "undefined" && (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.hostname === ""
  );
  const mediationConfig = window.AD_MEDIATION_CONFIG || {};
  const skipLocal = mediationConfig.settings && mediationConfig.settings.skipOnLocalhost;

  // On localhost dev mode with skipOnLocalhost: true, skip third-party ad networks
  // and directly serve rotational 300x250 House/DB Ads so developers can visually verify pacing!
  if (isLocalhost && skipLocal) {
    container.appendChild(renderHousePromoFeedCard());
    console.log(`💼 [Ad Waterfall] Localhost dev mode: Served 300x250 Rotational House/DB Ad in ${context}`);
    return;
  }

  // 1. Google AdSense (High-CPM Primary - Active when approved, safe in group/editorial only)
  // Per Google AdSense UGC & Webcam policy, ads are restricted from unmoderated 1v1 private video feeds
  const isAdsenseEnabled = mediationConfig.adsenseEnabled === true;
  if (isAdsenseEnabled && context !== "private") {
    injectAdSenseBanner(container, context);
    console.log(`🎯 [Ad Waterfall] Served Google AdSense in ${context}`);
    return;
  }

  // 2. Dynamic Round-Robin Paid CPM Providers (alternates across enabled providers with remaining quota)
  const activeProviders = Array.isArray(mediationConfig.providers)
    ? mediationConfig.providers.filter((p) => p && p.enabled !== false)
    : [];

  if (activeProviders.length > 0) {
    let startIdx = 0;
    try {
      const savedCursor = parseInt(localStorage.getItem(AD_WATERFALL_RR_CURSOR_KEY) || "0", 10);
      if (!Number.isNaN(savedCursor) && savedCursor >= 0) {
        startIdx = savedCursor % activeProviders.length;
      }
    } catch (e) { }

    for (let offset = 0; offset < activeProviders.length; offset++) {
      const idx = (startIdx + offset) % activeProviders.length;
      const provider = activeProviders[idx];
      const quotaCfg = getAdProviderQuotaConfig(provider);
      if (!quotaCfg) continue;

      const status = getHourlyAdQuotaStatus(quotaCfg.storageKey, quotaCfg.maxCount, quotaCfg.windowMs);
      if (status.canShow && injectMediationProviderBanner(provider, container, context)) {
        incrementHourlyAdQuota(quotaCfg.storageKey, quotaCfg.windowMs);
        try {
          localStorage.setItem(AD_WATERFALL_RR_CURSOR_KEY, String((idx + 1) % activeProviders.length));
        } catch (e) { }
        console.log(`🎯 [Ad Waterfall] Served ${provider.name || provider.id} (${status.count + 1}/${quotaCfg.maxCount}) in ${context}`);
        return;
      }
    }
  }

  // 3. Rotational 300x250 House / Admin DB Ads (Zero Wasted Space Fallback)
  container.appendChild(renderHousePromoFeedCard());
  console.log(`💼 [Ad Waterfall] Paid CPM caps reached. Served 300x250 Rotational House/DB Ad in ${context}`);
}

function attachBlankAdFallbackGuard(adBox, iframe, label = "PaidAd") {
  setTimeout(() => {
    try {
      if (!adBox || !adBox.parentNode || !iframe) return;
      const doc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
      if (!doc || !doc.body) return;
      const hasCreativeNode = Boolean(
        doc.body.querySelector("iframe, img, a, ins, svg, canvas, video, object, embed")
      );
      const children = Array.from(doc.body.children || []).filter((el) => el.tagName !== "SCRIPT" && el.tagName !== "STYLE");
      const hasSizedChild = children.some((el) => (el.offsetHeight || 0) >= 30 || (el.innerText || "").trim().length > 0);
      if (!hasCreativeNode && !hasSizedChild) {
        console.warn(`⚠️ [${label}] Empty fill detected — swapping to 300x250 House/DB banner.`);
        if (typeof renderHousePromoFeedCard === "function") {
          adBox.replaceWith(renderHousePromoFeedCard());
        }
      }
    } catch (e) { }
  }, 2800);
}

function injectAadsBanner(container, context = "group", provider = null) {
  inFeedAdSequence++;
  const unitId = escapeHtml((provider && provider.unitId) || "2467526");
  const iframeSrc = escapeHtml((provider && provider.iframeUrl) || "https://acceptable.a-ads.com/2467526/?size=300x250");
  const wrapperClass = context === "private" ? "v2-chat-inline-card ad" : "v2-infeed-ad-wrapper";

  const adBox = document.createElement("div");
  adBox.className = wrapperClass;
  adBox.innerHTML = `
    <span class="v2-micro-ad-badge">Advertisement</span>
    <div style="width:300px; height:250px; margin:auto; overflow:hidden; border-radius:8px;">
      <iframe data-aa="${unitId}" src="${iframeSrc}" width="300" height="250" scrolling="no" style="border:0; padding:0; width:300px; height:250px; overflow:hidden; display:block; margin:auto; background:transparent;"></iframe>
    </div>
  `;
  container.appendChild(adBox);
}

function injectEzMobBanner(container, context = "group", provider = null) {
  inFeedAdSequence++;
  const slotId = `v2-ezmob-slot-${inFeedAdSequence}`;
  const wrapperClass = context === "private" ? "v2-chat-inline-card ad" : "v2-infeed-ad-wrapper";
  const zoneId = escapeHtml((provider && provider.zoneId) || "438811");
  const subId = escapeHtml((provider && provider.subId) || "DP438811");
  const safeHost = escapeHtml((typeof window !== "undefined" && window.location && window.location.hostname) || "chat.hashgang.com");

  const adBox = document.createElement("div");
  adBox.className = wrapperClass;
  adBox.innerHTML = `
    <span class="v2-micro-ad-badge">Advertisement</span>
    <div id="${slotId}" class="v2-infeed-ad-slot">
      <div class="v2-infeed-ad-placeholder">
        <span class="v2-ad-loading-text"><i class="fa-solid fa-circle-notch fa-spin"></i> Loading Ad...</span>
      </div>
    </div>
  `;
  container.appendChild(adBox);

  setTimeout(() => {
    try {
      const slot = document.getElementById(slotId);
      if (!slot) return;
      const iframe = document.createElement("iframe");
      iframe.width = "300";
      iframe.height = "250";
      iframe.style.border = "none";
      iframe.style.overflow = "hidden";
      iframe.style.borderRadius = "8px";
      iframe.style.background = "transparent";
      iframe.setAttribute("scrolling", "no");

      const adHtml = `<!DOCTYPE html><html><head><base target="_blank"><style>body{margin:0;padding:0;display:flex;justify-content:center;align-items:center;background:transparent;overflow:hidden;height:100vh;}</style></head><body><script type="text/javascript">var __jscp=function(){for(var b=0,a=window;a!=a.parent;)++b,a=a.parent;if(a=(window.parent==window?document.URL:document.referrer)||"${safeHost}"){var c=a.indexOf("://");0<=c&&(a=a.substring(c+3));c=a.indexOf("/");0<=c&&(a=a.substring(0,c))}var b={pu:a,"if":b,rn:new Number(Math.floor(99999999*Math.random())+1)},a=[],d;for(d in b)a.push(d+"="+encodeURIComponent(b[d]));return encodeURIComponent(a.join("&"))};document.write('<S'+'CRIPT TYPE="text/javascript" SRC="https://cpm.ezmob.com/tag?zone_id=${zoneId}&size=300x250&subid=${subId}&j='+__jscp()+'"></S'+'CRIPT>');</script></body></html>`;

      if ("srcdoc" in iframe) {
        iframe.srcdoc = adHtml;
      } else if (iframe.contentWindow) {
        try {
          const doc = iframe.contentWindow.document;
          doc.open();
          doc.write(adHtml);
          doc.close();
        } catch (e) { }
      }
      iframe.onload = () => {
        if (slot) slot.classList.add("loaded");
      };
      setTimeout(() => {
        if (slot) slot.classList.add("loaded");
      }, 1200);

      slot.appendChild(iframe);
      attachBlankAdFallbackGuard(adBox, iframe, "EZMob");
    } catch (e) {
      console.warn("⚠️ [EZMob Ad] Notice:", e);
    }
  }, 350);
}

function injectClickaduBanner(container, context = "group", provider = null) {
  inFeedAdSequence++;
  const slotId = `v2-clickadu-slot-${inFeedAdSequence}`;
  const wrapperClass = context === "private" ? "v2-chat-inline-card ad" : "v2-infeed-ad-wrapper";
  const spotId = escapeHtml((provider && provider.spotId) || "2181932");
  const scriptUrl = escapeHtml((provider && provider.scriptUrl) || "https://guidepaparazzisurface.com/bn.js");

  const adBox = document.createElement("div");
  adBox.className = wrapperClass;
  adBox.innerHTML = `
    <span class="v2-micro-ad-badge">Advertisement</span>
    <div id="${slotId}" class="v2-infeed-ad-slot">
      <div class="v2-infeed-ad-placeholder">
        <span class="v2-ad-loading-text"><i class="fa-solid fa-circle-notch fa-spin"></i> Loading Ad...</span>
      </div>
    </div>
  `;
  container.appendChild(adBox);

  setTimeout(() => {
    try {
      const slot = document.getElementById(slotId);
      if (!slot) return;
      const iframe = document.createElement("iframe");
      iframe.width = "300";
      iframe.height = "250";
      iframe.style.border = "none";
      iframe.style.overflow = "hidden";
      iframe.style.borderRadius = "8px";
      iframe.style.background = "transparent";
      iframe.setAttribute("scrolling", "no");

      const adHtml = `<!DOCTYPE html><html><head><base target="_blank"><style>body{margin:0;padding:0;display:flex;justify-content:center;align-items:center;background:transparent;overflow:hidden;height:100vh;}</style></head><body><script async data-cfasync="false" data-clbaid="" src="${scriptUrl}"></script><div data-cl-spot="${spotId}"></div></body></html>`;

      if ("srcdoc" in iframe) {
        iframe.srcdoc = adHtml;
      } else if (iframe.contentWindow) {
        try {
          const doc = iframe.contentWindow.document;
          doc.open();
          doc.write(adHtml);
          doc.close();
        } catch (e) { }
      }
      iframe.onload = () => {
        if (slot) slot.classList.add("loaded");
      };
      setTimeout(() => {
        if (slot) slot.classList.add("loaded");
      }, 1200);

      slot.appendChild(iframe);
      attachBlankAdFallbackGuard(adBox, iframe, "Clickadu");
    } catch (e) {
      console.warn("⚠️ [Clickadu Ad] Notice:", e);
    }
  }, 350);
}

function handleInFeedPacingInjection(feed, currentCount) {
  if (!feed) return;
  const count = typeof currentCount === "number" ? currentCount : liveGroupMsgCounter;

  // Clean, uniform 15-message pacing: Inject waterfall ad banner at 15, 30, 45, 60, 75...
  if (count > 0 && count % 15 === 0) {
    injectWaterfallAdBanner(feed, "group");
    console.log(`🎯 [Group Feed Pacing] Injected Waterfall Ad at message ${count}`);
  } else if (count >= 25 && (count - 25) % 30 === 0) {
    feed.appendChild(renderGroupSafetyCard());
    console.log(`🛡️ [Group Feed Pacing] Injected Safety Notice at message ${count}`);
  }
}

let inFeedAdSequence = 0;
function injectInFeedAdsterraBanner(container) {
  inFeedAdSequence++;
  const slotId = inFeedAdSequence === 1 ? "v2-infeed-ad-slot" : `v2-infeed-ad-slot-${inFeedAdSequence}`;
  const wrapperId = inFeedAdSequence === 1 ? "v2-infeed-ad-wrapper" : `v2-infeed-ad-wrapper-${inFeedAdSequence}`;

  const adBox = document.createElement("div");
  adBox.className = "v2-infeed-ad-wrapper";
  adBox.id = wrapperId;
  adBox.innerHTML = `
    <span class="v2-micro-ad-badge">Ad</span>
    <div id="${slotId}" class="v2-infeed-ad-slot">
      <div class="v2-infeed-ad-placeholder">
        <span class="v2-ad-loading-text"><i class="fa-solid fa-circle-notch fa-spin"></i> Loading Ad...</span>
      </div>
    </div>
  `;
  container.appendChild(adBox);

  setTimeout(() => {
    try {
      const slot = document.getElementById(slotId);
      if (!slot) return;
      const iframe = document.createElement("iframe");
      iframe.width = "300";
      iframe.height = "250";
      iframe.style.border = "none";
      iframe.style.overflow = "hidden";
      iframe.style.borderRadius = "8px";
      iframe.style.background = "transparent";
      iframe.setAttribute("scrolling", "no");

      const _adKey = (window.AD_MEDIATION_CONFIG?.providers?.[0]?.invokeKey) || "ede40fc4ab13bf9c6140311ae9860f4f";
      const _adSrc = (window.AD_MEDIATION_CONFIG?.providers?.[0]?.scriptUrl) || "https://bicea.org/22/ede40fc4ab13bf9c6140311ae9860f4f";
      const adHtml = `<!DOCTYPE html><html><head><base target="_blank"><style>body{margin:0;padding:0;display:flex;justify-content:center;align-items:center;background:transparent;overflow:hidden;height:100vh;}</style></head><body><script type="text/javascript">atOptions={'key':'${_adKey}','format':'iframe','height':250,'width':300,'params':{}};</script><script data-cfasync="false" src="${_adSrc}"></script></body></html>`;

      if ("srcdoc" in iframe) {
        iframe.srcdoc = adHtml;
      }
      if (iframe.contentWindow) {
        try {
          const doc = iframe.contentWindow.document;
          doc.open();
          doc.write(adHtml);
          doc.close();
        } catch (e) { }
      }
      iframe.onload = () => {
        if (slot) slot.classList.add("loaded");
      };
      // Fallback reveal after 1.2s to guarantee visibility
      setTimeout(() => {
        if (slot) slot.classList.add("loaded");
      }, 1200);

      slot.appendChild(iframe);
      attachBlankAdFallbackGuard(adBox, iframe, "Adsterra");
    } catch (e) {
      console.warn("⚠️ [In-Feed Adsterra] Notice:", e);
    }
  }, 350);
}

/**
 * 1v1 Private Chat Native Pacing & Monetization Controller
 */
function handlePrivateChatPacing() {
  if (!el.chatMessages) {
    el.chatMessages = document.getElementById("v2-chat-messages") || document.getElementById("chat-messages");
  }
  if (!el.chatMessages) return;

  const isStandalone = (typeof window !== "undefined" && ((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || (window.navigator && window.navigator.standalone)));

  // =========================================================================
  // 1. MINI-GAME DUEL PACING (PROACTIVE PROMPTS - ONE SIDE ONLY)
  // =========================================================================
  // Game 1: At 6 messages - Rock-Paper-Scissors Prompt (ONLY to Initiator!)
  if (privateChatMsgCounter === 6) {
    if (is1v1CallInitiator && !v2GamesPrompted.rps && inCall) {
      v2GamesPrompted.rps = true;
      if (typeof render1v1GamePromptCard === "function") {
        render1v1GamePromptCard("rps");
      }
      console.log("🎮 [1v1 Pacing] Injected proactive Rock-Paper-Scissors prompt to initiator at message " + privateChatMsgCounter);
    }
  }

  // Game 2: Balloon Pop Game Prompt (ONLY to Non-Initiator!)
  // Conditions to trigger:
  // - If Game 1 (RPS) was played: Trigger after short chat gap (v2RpsCompletedAtMsg + 3 messages, e.g. msg 10 or 14)
  // - If Game 1 (RPS) was declined: Trigger at msg 9 (3 messages after msg 6)
  // - Default fallback: at msg 15
  const shouldPromptBalloon = (
    !is1v1CallInitiator &&
    !v2GamesPrompted.balloon &&
    inCall &&
    (
      (v2RpsMatchCompleted && v2RpsCompletedAtMsg > 0 && privateChatMsgCounter >= v2RpsCompletedAtMsg + 3) ||
      (v2RpsDeclined && privateChatMsgCounter >= 9) ||
      (privateChatMsgCounter >= 7 && privateChatMsgCounter < 15)
    ) &&
    (privateChatMsgCounter % 15 !== 0) // Avoid injecting on the same message as 15-message ad
  );

  if (shouldPromptBalloon) {
    v2GamesPrompted.balloon = true;
    if (typeof render1v1GamePromptCard === "function") {
      render1v1GamePromptCard("balloon");
    }
    console.log("🎈 [1v1 Pacing] Injected proactive Balloon Pop prompt to non-initiator at message " + privateChatMsgCounter);
  }

  // =========================================================================
  // 2. 15-MESSAGE RECURRING FREQUENCY CARDS (EVERY 15 MESSAGES: 15, 30, 45, 60...)
  // =========================================================================
  // Strictly fires ONLY on exact multiples of 15, never at 12 or arbitrary numbers!
  if (privateChatMsgCounter > 0 && privateChatMsgCounter % 15 === 0 && last15CardInjectedAtMsg !== privateChatMsgCounter) {
    last15CardInjectedAtMsg = privateChatMsgCounter;
    last12CardInjectedAtMsg = privateChatMsgCounter;
    injectWaterfallAdBanner(el.chatMessages, "private");
    console.log(`🎯 [1v1 Pacing] Injected Waterfall Ad at message ${privateChatMsgCounter}.`);

    setTimeout(() => {
      if (el.chatMessages) el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
    }, 40);
  }
}

function renderPrivateChatHouseInlineCard() {
  const ad = getNextHouseAd();
  const card = document.createElement("div");
  card.className = `v2-chat-inline-card ${ad.typeClass}`;
  card.innerHTML = `
    <div class="v2-inline-card-content">
      <div class="v2-inline-card-icon ${ad.typeClass}">
        <i class="${ad.iconClass}"></i>
      </div>
      <div class="v2-inline-card-body">
        <div class="v2-inline-card-title">
          <span>${escapeHtml(ad.title)}</span>
          <span class="v2-inline-card-tag business">Ad</span>
        </div>
        <p class="v2-inline-card-desc">${escapeHtml(ad.desc)}</p>
      </div>
      <a href="${ad.linkUrl}" target="_blank" rel="noopener noreferrer" class="v2-inline-card-btn ${ad.typeClass}">
        <span>Explore</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    </div>
  `;
  return card;
}

let privateChatAdSequence = 0;
function injectPrivateChatAdsterraBanner(container) {
  if (!container) return;
  privateChatAdSequence++;
  const slotId = `v2-private-chat-ad-${privateChatAdSequence}`;
  const wrapperId = `v2-private-chat-ad-wrapper-${privateChatAdSequence}`;

  const adBox = document.createElement("div");
  adBox.className = "v2-chat-inline-card ad";
  adBox.id = wrapperId;
  adBox.innerHTML = `
    <span class="v2-micro-ad-badge">Ad</span>
    <div id="${slotId}" class="v2-infeed-ad-slot">
      <div class="v2-infeed-ad-placeholder">
        <span class="v2-ad-loading-text"><i class="fa-solid fa-circle-notch fa-spin"></i> Loading Ad...</span>
      </div>
    </div>
  `;
  container.appendChild(adBox);

  setTimeout(() => {
    try {
      const slot = document.getElementById(slotId);
      if (!slot) return;
      const iframe = document.createElement("iframe");
      iframe.width = "300";
      iframe.height = "250";
      iframe.style.border = "none";
      iframe.style.overflow = "hidden";
      iframe.style.borderRadius = "8px";
      iframe.style.background = "transparent";
      iframe.setAttribute("scrolling", "no");

      const _adKey = (window.AD_MEDIATION_CONFIG?.providers?.[0]?.invokeKey) || "ede40fc4ab13bf9c6140311ae9860f4f";
      const _adSrc = (window.AD_MEDIATION_CONFIG?.providers?.[0]?.scriptUrl) || "https://bicea.org/22/ede40fc4ab13bf9c6140311ae9860f4f";
      const adHtml = `<!DOCTYPE html><html><head><base target="_blank"><style>body{margin:0;padding:0;display:flex;justify-content:center;align-items:center;background:transparent;overflow:hidden;height:100vh;}</style></head><body><script type="text/javascript">atOptions={'key':'${_adKey}','format':'iframe','height':250,'width':300,'params':{}};</script><script data-cfasync="false" src="${_adSrc}"></script></body></html>`;

      if ("srcdoc" in iframe) {
        iframe.srcdoc = adHtml;
      }
      if (iframe.contentWindow) {
        try {
          const doc = iframe.contentWindow.document;
          doc.open();
          doc.write(adHtml);
          doc.close();
        } catch (e) { }
      }
      iframe.onload = () => {
        if (slot) slot.classList.add("loaded");
      };
      slot.innerHTML = "";
      slot.appendChild(iframe);
      attachBlankAdFallbackGuard(adBox, iframe, "Adsterra1v1");
    } catch (e) {
      console.warn("⚠️ [1v1 Adsterra Injection] Failed loading banner:", e);
    }
  }, 100);
}

let lastGroupMsgTime = 0;
function normalizeContactText(text) {
  if (!text || typeof text !== "string") return "";
  let s = text.normalize("NFKD");
  // Strip invisible characters and directional overrides
  s = s.replace(/[\u200B-\u200D\uFEFF\u00AD\u2060\u2063\u202A-\u202E]/g, "");

  // Native Telugu, Devanagari, Arabic-Indic digits
  const nativeDigits = {
    "౦": "0", "౧": "1", "౨": "2", "౩": "3", "౪": "4", "౫": "5", "౬": "6", "౭": "7", "౮": "8", "౯": "9",
    "०": "0", "१": "1", "२": "2", "३": "3", "४": "4", "५": "5", "६": "6", "७": "7", "८": "8", "९": "9",
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9"
  };
  s = s.replace(/[౦-౯०-९٠-٩]/gu, (ch) => nativeDigits[ch] || ch);

  // Circled digits, subscripts, superscripts, negative circled
  const circledMap = {
    "⓪": "0", "①": "1", "②": "2", "③": "3", "④": "4", "⑤": "5", "⑥": "6", "⑦": "7", "⑧": "8", "⑨": "9",
    "❶": "1", "❷": "2", "❸": "3", "❹": "4", "❺": "5", "❻": "6", "❼": "7", "❽": "8", "❾": "9",
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
    "⓿": "0", "➀": "1", "➁": "2", "➂": "3", "➃": "4", "➄": "5", "➅": "6", "➆": "7", "➇": "8", "➈": "9",
    "➊": "1", "➋": "2", "➌": "3", "➍": "4", "➎": "5", "➏": "6", "➐": "7", "➑": "8", "➒": "9"
  };
  s = s.replace(/[⓪①②③④⑤⑥⑦⑧⑨❶❷❸❹❺❻❼❽❾⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉⓿➀➁➂➃➄➅➆➇➈➊➋➌➍➎➏➐➑➒]/gu, (ch) => circledMap[ch] || ch);

  // 1. Split CamelCase / PascalCase concatenated words (e.g. SevenZeroThree -> Seven Zero Three)
  s = s.replace(/([a-z\d])([A-Z])/g, "$1 $2");

  // Native Telugu number words
  const teluguWords = [
    { regex: /(?:తొమ్మిది)/gu, val: "9" },
    { regex: /(?:ఎనిమిది)/gu, val: "8" },
    { regex: /(?:ఏడు|యేడు)/gu, val: "7" },
    { regex: /(?:ఆరు)/gu, val: "6" },
    { regex: /(?:ఐదు|అయిదు)/gu, val: "5" },
    { regex: /(?:నాలుగు)/gu, val: "4" },
    { regex: /(?:మూడు)/gu, val: "3" },
    { regex: /(?:రెండు)/gu, val: "2" },
    { regex: /(?:ఒకటి|ఒక్కటి)/gu, val: "1" },
    { regex: /(?:సున్నా|శూన్యం)/gu, val: "0" }
  ];
  for (const tw of teluguWords) {
    s = s.replace(tw.regex, tw.val);
  }

  // Native Hindi number words
  const hindiWords = [
    { regex: /(?:नौ)/gu, val: "9" },
    { regex: /(?:आठ)/gu, val: "8" },
    { regex: /(?:सात)/gu, val: "7" },
    { regex: /(?:छह|छः)/gu, val: "6" },
    { regex: /(?:पांच|पाँच)/gu, val: "5" },
    { regex: /(?:चार)/gu, val: "4" },
    { regex: /(?:तीन)/gu, val: "3" },
    { regex: /(?:दो)/gu, val: "2" },
    { regex: /(?:एक)/gu, val: "1" },
    { regex: /(?:शून्य)/gu, val: "0" }
  ];
  for (const hw of hindiWords) {
    s = s.replace(hw.regex, hw.val);
  }

  // Multilingual Number Words (English, Romanized Telugu, Romanized Hindi + Slang/Truncated tokens like nin, sev, sevn)
  const wordDigits = [
    { regex: /\b(?:zero|sunna|sunnam|shunya|shoonya|zeero|oh|sero|zro)\b/gi, val: "0" },
    { regex: /\b(?:one|okati|okkati|okt|ek|wan|won)\b/gi, val: "1" },
    { regex: /\b(?:two|rendu|rendo|rend|do|tu|too)\b/gi, val: "2" },
    { regex: /\b(?:three|moodu|modu|teen|tin|thre|tre)\b/gi, val: "3" },
    { regex: /\b(?:four|naalugu|nalugu|naalgu|nalgu|chaar|char|for)\b/gi, val: "4" },
    { regex: /\b(?:five|aidu|ayidu|aidhu|ayidhu|idu|paanch|panch|fiv)\b/gi, val: "5" },
    { regex: /\b(?:six|aaru|aru|chhe|che)\b/gi, val: "6" },
    { regex: /\b(?:seven|yeedu|eedu|edu|yedu|saat|sat|sevn|sev)\b/gi, val: "7" },
    { regex: /\b(?:eight|enimidi|yenimidi|enimidhi|yenimidhi|enmidi|yenmidi|aath|ath|eigh|eigt)\b/gi, val: "8" },
    { regex: /\b(?:nine|tommidi|thommidi|tomidi|thomidi|nau|nin|nyn)\b/gi, val: "9" },
    { regex: /\bdouble\s+(\d)/gi, val: "$1$1" },
    { regex: /\btriple\s+(\d)/gi, val: "$1$1$1" }
  ];
  for (const wd of wordDigits) {
    s = s.replace(wd.regex, wd.val);
  }

  // Handle concatenated lowercase number words like "sevenzerothreetwo..."
  const tokenMap = [
    { regex: /zero|zeero|sunna|shunya/gi, val: "0" },
    { regex: /one|okati|wan|ek/gi, val: "1" },
    { regex: /two|rendu|rendo/gi, val: "2" },
    { regex: /three|moodu|teen/gi, val: "3" },
    { regex: /four|naalugu|chaar/gi, val: "4" },
    { regex: /five|aidu|panch|paanch/gi, val: "5" },
    { regex: /six|aaru|chhe/gi, val: "6" },
    { regex: /seven|yeedu|sevn|sev|saat/gi, val: "7" },
    { regex: /eight|enimidi|aath|eigh/gi, val: "8" },
    { regex: /nine|tommidi|nau|nin/gi, val: "9" }
  ];
  s = s.replace(/[a-zA-Z]{10,}/g, (longWord) => {
    let replaced = longWord;
    for (const t of tokenMap) {
      replaced = replaced.replace(t.regex, t.val);
    }
    const digitCount = (replaced.match(/\d/g) || []).length;
    return digitCount >= 3 ? replaced : longWord;
  });

  // Contextual Leet-speak: O/o to 0 and l/I/| to 1 when directly bordered by digits
  s = s.replace(/(\d[\s\W_]*)[oO]+/g, (m, p) => p + "0".repeat(m.length - p.length));
  s = s.replace(/[oO]+(?=[\s\W_]*\d)/g, (m) => "0".repeat(m.length));
  s = s.replace(/(\d[\s\W_]*)[lI|]+/g, (m, p) => p + "1".repeat(m.length - p.length));
  s = s.replace(/[lI|]+(?=[\s\W_]*\d)/g, (m) => "1".repeat(m.length));

  return s;
}

function detectsPhoneNumber(rawText) {
  if (!rawText || typeof rawText !== "string") return false;
  const normalized = normalizeContactText(rawText);

  // 1. Universal E.164 8 to 15 digits separated by spaces, symbols, underscores, or emojis
  const universalDigitPattern = /(?:\+?[\s\W_]*\d[\s\W_]*){8,15}/u;
  if (universalDigitPattern.test(normalized)) {
    return true;
  }

  // 2. International prefix (+, 00, 011, 91) followed by 7+ digits
  const intlPattern = /(?:\+|00|011|(?:\b91))[\s\W_]*\d(?:[\s\W_]*\d){6,14}/u;
  if (intlPattern.test(normalized)) {
    return true;
  }

  // 3. Letter interleaved infiltration (e.g. 8a6b8c8d1e0f0g3h7i2 or 8x6x8x8x1x0x0x3x7x2)
  const letterInterleaved = /(?:\d[\s\W_]*[a-zA-Z]{1,2}[\s\W_]*){7,}\d/u;
  if (letterInterleaved.test(normalized)) {
    return true;
  }

  // 4. Chunked digits separated by ANY words/text up to 60 characters
  const chunkedPattern = /(?:\b\d{4,8}\b[\s\S]{1,60}\b\d{4,8}\b)/i;
  if (chunkedPattern.test(normalized)) {
    return true;
  }

  // 5. Total digit count density: If total extracted digits contains 10-digit Indian mobile or >= 10 digits
  const digits = (normalized.match(/\d/g) || []).join("");
  if (digits.length >= 8) {
    if (
      /(?:(?:^|\D)(?:(?:\+?91)|0)?[6-9]\d{9}(?:\D|$))/.test(digits) ||
      /(?:^|\D)[6-9]\d{9}(?:\D|$)/.test(digits)
    ) {
      return true;
    }
    if (digits.length >= 10) {
      return true;
    }
  }

  // 6. Obfuscated WhatsApp / Telegram / Direct messaging links pointing to phone numbers
  const socialProxy = /(?:wa\.me|api\.whatsapp\.com|t\.me)[\s\W_]*\/?[\s\W_]*\+?[\s\W_]*\d(?:[\s\W_]*\d){6,14}/i;
  if (socialProxy.test(normalized)) {
    return true;
  }

  return false;
}

function maskPhoneNumbers(text) {
  if (!text || typeof text !== "string") return text;
  // Replace universal 8 to 15 digits sequence with *
  const universalPattern = /(?:\+?[\s\W_]*\d[\s\W_]*){8,15}/gu;
  let res = text.replace(universalPattern, (match) => match.replace(/\d/g, "*"));
  // Replace letter interleaved sequences with *
  const letterInterleaved = /(?:\d[\s\W_]*[a-zA-Z]{1,2}[\s\W_]*){7,}\d/gu;
  res = res.replace(letterInterleaved, (match) => match.replace(/\d/g, "*"));
  return res;
}
window.detectsPhoneNumber = detectsPhoneNumber;
window.normalizeContactText = normalizeContactText;
window.maskPhoneNumbers = maskPhoneNumbers;

function maskSocialKeywords(text) {
  if (!text || typeof text !== "string") return text;
  // Restrict words instagram, insta, facebook, fb, snapchat, snap, telegram (case-insensitive) and replace with *
  const socialPattern = /(?:@)?\b(?:instagram|insta|facebook|fb|snapchat|snap|telegram)\b/gi;
  return text.replace(socialPattern, (match) => "*".repeat(match.length));
}
window.maskSocialKeywords = maskSocialKeywords;

function maskExplicitKeywords(text) {
  if (!text || typeof text !== "string") return text;
  // Tier 3: Restrict explicit/sexual keywords across English + major global scripts and replace with *
  const pattern = /(?:^|[^a-zA-Z0-9])([s$5]+[e3]+x+(?:y|ual|ting)?|asl|a\/s\/l)(?=[^a-zA-Z0-9]|$)/gi;
  let out = text.replace(pattern, (full, match) => full.replace(match, "*".repeat(match.length)));
  const multiExplicit = /(?<![\p{L}\p{N}])(porno|porn|puta|puto|mierda|caralho|foda-se|salope|putain|scheiße|fotze|schlampe|cazzo|troia|puttana|siktir|orospu|amk|memek|kontol|ngentot|блядь|сука|хуй|пизда|ебать|شرموطة|نيك|كس|زب|سكس|رنڈی|چوت|मादरचोद|बहनचोद|चूतिया|चूत|लौड़ा|रंडी|దెంగు|లంజ|పూకు|மொக்கை|ஓழ்|పుండ్|ಶಾಟ|തുണ്ടു)(?![\p{L}\p{N}])/giu;
  out = out.replace(multiExplicit, (m) => "*".repeat(m.length));
  const cjkExplicit = /(色情|裸照|性交|做爱|约炮|エロ|セックス|ヤリマン|야동|섹스|보지|자지)/gu;
  return out.replace(cjkExplicit, (m) => "*".repeat(m.length));
}
window.maskExplicitKeywords = maskExplicitKeywords;

function sanitizeGroupGenderWords(text) {
  if (!text || typeof text !== "string") {
    return text;
  }
  function matchCase(original, replacement) {
    if (original === original.toUpperCase()) {
      return replacement.toUpperCase();
    }
    if (original[0] === original[0].toUpperCase()) {
      return (
        replacement.charAt(0).toUpperCase() + replacement.slice(1).toLowerCase()
      );
    }
    return replacement.toLowerCase();
  }

  // 1. Dual pairs first (singular pair -> friend, plural pair -> friends)
  const pluralPairsRegex =
    /\b(boys?\s+or\s+girls?|girls?\s+or\s+boys?|males?\s+or\s+females?|females?\s+or\s+males?|men\s+or\s+women|women\s+or\s+men)\b/gi;
  text = text.replace(pluralPairsRegex, (m) => {
    return m.toLowerCase().includes("s") || m.toLowerCase().includes("men")
      ? matchCase(m, "friends")
      : matchCase(m, "friend");
  });

  const singularPairsRegex =
    /\b(boy\s+or\s+girl|girl\s+or\s+boy|male\s+or\s+female|female\s+or\s+male|man\s+or\s+woman|woman\s+or\s+man)\b/gi;
  text = text.replace(singularPairsRegex, (m) => matchCase(m, "friend"));

  // 2. Plural terms -> friends
  const pluralRegex =
    /\b(girls|boys|females|males|uncles|aunties|women)\b/gi;
  text = text.replace(pluralRegex, (m) => matchCase(m, "friends"));

  // 3. Singular terms -> friend (includes woman, preserves casual "man")
  const singularRegex =
    /\b(girl|boy|female|male|uncle|aunty|woman)\b/gi;
  text = text.replace(singularRegex, (m) => matchCase(m, "friend"));

  return text;
}
window.sanitizeGroupGenderWords = sanitizeGroupGenderWords;

// ============================================================================
// Multi-lingual Unparliamentary & Bad Words Filter (Delegates to bad_words_config.js)
// ============================================================================
function normalizeForProfanity(str) {
  if (typeof window !== "undefined" && window.HashGangModeration && typeof window.HashGangModeration.normalizeText === "function") {
    return window.HashGangModeration.normalizeText(str);
  }
  if (!str || typeof str !== "string") return "";
  let s = str.toLowerCase();
  s = s.replace(/[@]/g, "a").replace(/[0]/g, "o").replace(/[1!|]/g, "i").replace(/[3]/g, "e").replace(/[$5]/g, "s");
  return s.replace(/(.)\1{2,}/g, "$1$1");
}

function containsUnparliamentaryWords(text) {
  if (typeof window !== "undefined" && window.HashGangModeration && typeof window.HashGangModeration.containsUnparliamentaryWords === "function") {
    return window.HashGangModeration.containsUnparliamentaryWords(text);
  }
  return false;
}
window.containsUnparliamentaryWords = containsUnparliamentaryWords;
window.normalizeForProfanity = normalizeForProfanity;

function sendGroupMessage() {
  const gate = document.getElementById("v2-gang-invite-gate");
  if (gate && !gate.classList.contains("hidden")) {
    if (typeof v2ShowToast === "function") {
      v2ShowToast(window.t ? window.t("gangs.gate_toast", "🔒 Invite at least 1 friend first to unlock chat!") : "🔒 Invite at least 1 friend first to unlock chat!", 2600);
    }
    return;
  }
  const input = document.getElementById("v2-group-input-field");
  if (!input) return;
  const rawText = input.value.trim();
  if (!rawText) return;

  // Unparliamentary / Bad words filter: Strictly block abusive words in all languages
  if (containsUnparliamentaryWords(rawText)) {
    showDockHint("⚠️ Unparliamentary words are not allowed. Please rephrase.", "warn", 4000);
    v2ShowToast("⚠️ Unparliamentary words are not allowed. Please rephrase.");
    return;
  }

  const now = Date.now();
  if (window.__groupMutedUntil && now < window.__groupMutedUntil) {
    const rem = Math.max(1, Math.ceil((window.__groupMutedUntil - now) / 1000));
    if (!groupLockTimer) {
      startGroupLockCountdown(rem, true);
    }
    return;
  }

  if (now - lastGroupMsgTime < 350) {
    // Debounce fast accidental double taps within 350ms
    return;
  }
  if (now - lastGroupMsgTime < 1000) {
    showDockHint("⏳ Slow down! 1 message per second.", "warn", 1500);
  }
  lastGroupMsgTime = now;

  let text = rawText.slice(0, 180);

  // Secondary check on sliced text
  if (containsUnparliamentaryWords(text)) {
    showDockHint("⚠️ Unparliamentary words are not allowed. Please rephrase.", "warn", 4000);
    v2ShowToast("⚠️ Unparliamentary words are not allowed. Please rephrase.");
    return;
  }

  // Link / URL blocking: Prevent external links, promos, and spam
  const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9-]+\.(com|in|org|net|xyz|me|io|co|ai|app|site|online|tv|ru|cn|cc|to|is|gg|link|live|fun|store|club)[^\s]*)|(t\.me\/[^\s]+)|(wa\.me\/[^\s]+)/i;
  if (urlRegex.test(text)) {
    showDockHint("⚠️ Links are not allowed in group chat to keep everyone safe.", "warn", 3500);
    return;
  }

  // Explicit keywords masking: Restrict sex, s3x, $ex, etc. and replace with *
  const maskedExplicitText = maskExplicitKeywords(text);
  if (maskedExplicitText !== text) {
    text = maskedExplicitText;
    showDockHint("🛡️ Explicit keyword masked with * to protect community safety.", "warn", 4000);
  }

  // Gender neutralization: Convert English gender words (boy, girl, male, female, uncle, aunty, etc.) to friend / friends
  text = sanitizeGroupGenderWords(text);

  // Single-word Greeting ("Hi", "Hello", "Hey", "Hai") -> Auto Animated WebP Sticker
  if (GREETING_REGEX.test(rawText)) {
    if (socket && socket.connected) {
      const greetingStickerUrl = getNextGreetingSticker();
      const replyData = activeGroupReplyTo ? {
        id: activeGroupReplyTo.id,
        nickname: activeGroupReplyTo.nickname,
        text: activeGroupReplyTo.text
      } : null;
      socket.emit("send_group_msg", {
        text: rawText,
        gif: { url: greetingStickerUrl, type: "sticker", isGreeting: true },
        replyTo: replyData,
        nickname: currentNickname
      });
      if (typeof trackV2Event === "function") {
        trackV2Event("group_msg_sent", { type: "greeting_sticker", has_reply: !!replyData });
      }
      input.value = "";
      input.style.height = "36px";
      cancelGroupReply();
      scrollGroupFeedToBottom(false, true);
    } else {
      v2ShowToast("⚠️ Connecting to chat server...");
    }
    return;
  }

  if (socket && socket.connected) {
    if (typeof trackV2Event === "function") {
      trackV2Event("group_msg_sent", { type: "text", has_reply: !!activeGroupReplyTo });
    }
    socket.emit("send_group_msg", {
      text,
      replyTo: activeGroupReplyTo,
      nickname: currentNickname
    });
    input.value = "";
    input.style.height = "36px";
    cancelGroupReply();
    scrollGroupFeedToBottom(false, true);
  } else {
    v2ShowToast("⚠️ Connecting to chat server...");
  }
}

function quickSendEmoji(emoji) {
  const input = document.getElementById("v2-group-input-field");
  if (input) {
    input.value += emoji;
    input.focus();
  }
}

function quickSendReaction(msgId, emoji) {
  if (socket && socket.connected) {
    socket.emit("send_group_reaction", { messageId: msgId, emoji });
  }
}

function toggleGroupReactionPicker(msgId, event) {
  if (event) event.stopPropagation();

  const oldPicker = document.querySelector(".v2-reaction-picker");
  if (oldPicker) {
    const parentMsgId = oldPicker.dataset.forMsgId;
    oldPicker.remove();
    if (parentMsgId === msgId) return;
  }

  const btn = document.getElementById(`group-react-btn-${msgId}`);
  if (!btn) return;

  const rect = btn.getBoundingClientRect();
  const picker = document.createElement("div");
  picker.className = "v2-reaction-picker";
  picker.dataset.forMsgId = msgId;

  const emojis = ["👍", "❤️", "🔥", "😂", "😮", "😭", "👏", "👎"];
  emojis.forEach((emoji) => {
    const item = document.createElement("span");
    item.className = "v2-reaction-emoji-item";
    item.textContent = emoji;
    item.onclick = (e) => {
      e.stopPropagation();
      quickSendReaction(msgId, emoji);
      picker.remove();
    };
    picker.appendChild(item);
  });

  // Render hidden first to calculate exact pixel dimensions on this client device
  picker.style.cssText = "position: fixed !important; visibility: hidden !important; top: -9999px !important; left: -9999px !important; z-index: 9999 !important;";
  document.body.appendChild(picker);

  const actualWidth = picker.offsetWidth || 260;
  let leftPos = rect.left - 30;
  if (leftPos < 8) leftPos = 8;
  if (leftPos + actualWidth > window.innerWidth - 8) {
    leftPos = Math.max(8, window.innerWidth - actualWidth - 8);
  }
  let topPos = rect.top - 46;
  if (topPos < 10) topPos = rect.bottom + 8;

  picker.style.top = `${topPos}px`;
  picker.style.left = `${leftPos}px`;
  picker.style.visibility = "visible";

  const closeHandler = (e) => {
    if (!picker.contains(e.target)) {
      picker.remove();
      document.removeEventListener("click", closeHandler);
    }
  };
  setTimeout(() => document.addEventListener("click", closeHandler), 50);
}

function startReplyToMessage(id, nickname, text) {
  const actualNick = (nickname === "You" || !nickname) ? currentNickname : nickname;
  activeGroupReplyTo = { id, nickname: actualNick, text: text.slice(0, 60) };
  const replyBar = document.getElementById("v2-group-reply-bar");
  const targetName = document.getElementById("v2-reply-target-name");
  const targetSnippet = document.getElementById("v2-reply-target-snippet");
  if (replyBar && targetName && targetSnippet) {
    targetName.textContent = (actualNick === currentNickname) ? (window.t ? window.t("game.you_lbl", "You") : "You") : actualNick;
    targetSnippet.textContent = text.slice(0, 60) + (text.length > 60 ? "..." : "");
    replyBar.classList.remove("hidden");
  }
  const input = document.getElementById("v2-group-input-field");
  if (input) input.focus();
}

function cancelGroupReply() {
  activeGroupReplyTo = null;
  const replyBar = document.getElementById("v2-group-reply-bar");
  if (replyBar) replyBar.classList.add("hidden");
}

function handleGroupReplyBtn(btn) {
  if (!btn) return;
  const id = btn.getAttribute("data-reply-id");
  const nickname = decodeURIComponent(btn.getAttribute("data-reply-nick") || "Stranger");
  const snippet = decodeURIComponent(btn.getAttribute("data-reply-snippet") || "");
  startReplyToMessage(id, nickname, snippet);
}

function tagUserInGroupInput(encodedNick) {
  const nick = decodeURIComponent(encodedNick || "");
  if (!nick) return;
  const input = document.getElementById("v2-group-input-field");
  if (!input) return;
  const tag = `@${nick} `;
  if (!input.value.trim()) {
    input.value = tag;
  } else {
    const current = input.value;
    input.value = current.endsWith(" ") ? current + tag : current + " " + tag;
  }
  input.focus();
  input.selectionStart = input.selectionEnd = input.value.length;
}

function handleQuickWaveBack(msgId, encodedNick, encodedText) {
  const nick = decodeURIComponent(encodedNick || "Stranger");
  const text = decodeURIComponent(encodedText || "Hi");
  if (!socket || !socket.connected) {
    v2ShowToast("⚠️ Connecting to group chat...");
    return;
  }
  const waveMsg = window.t ? window.t("chat.wave_back_group", "Hi @{{name}}! How are you? 👋", { name: nick }) : `Hi @${nick}! How are you? 👋`;
  socket.emit("send_group_msg", {
    text: waveMsg,
    replyTo: {
      id: msgId,
      nickname: nick,
      text: text || "Hi 👋"
    },
    nickname: currentNickname
  });
}

function handlePrivateWaveBack(msgId) {
  if (!socket || !currentMatchTargetId) {
    v2ShowToast("⚠️ Connect with a stranger first!");
    return;
  }
  const replyData = { msgId, sender: "Stranger", snippet: `🏷️ ${window.t ? window.t("chat.sticker_hi_snippet", "[Sticker] Hi 👋") : "[Sticker] Hi 👋"}` };
  const waveMsgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
  const waveMsg = window.t ? window.t("chat.wave_back_private", "Hi! How are you? 👋") : "Hi! How are you? 👋";
  appendChatMessage("You", waveMsg, "user", replyData, waveMsgId);
  socket.emit("signal", {
    targetId: currentMatchTargetId,
    signal: {
      type: "chat",
      text: waveMsg,
      msgId: waveMsgId,
      replyTo: replyData
    },
    clientVersion: "v2"
  });
}

window.handleGroupReplyBtn = handleGroupReplyBtn;
window.tagUserInGroupInput = tagUserInGroupInput;
window.handleQuickWaveBack = handleQuickWaveBack;
window.handlePrivateWaveBack = handlePrivateWaveBack;

function handleGreetNewUser(btn, encodedNick) {
  const nick = decodeURIComponent(encodedNick || "Stranger");
  if (btn) {
    btn.disabled = true;
    btn.classList.add("greeted");
    btn.innerHTML = `<span class="v2-wave-hand">👋</span> ${window.t ? window.t("chat.greeted", "Greeted") : "Greeted"}`;
  }
  if (!socket || !socket.connected) {
    v2ShowToast("⚠️ Connecting to group chat...");
    return;
  }
  const greetMsg = window.t ? window.t("chat.wave_back_group", "Hi @{{name}}! How are you? 👋", { name: nick }) : `Hi @${nick}! How are you? 👋`;
  socket.emit("send_group_msg", {
    text: greetMsg,
    nickname: currentNickname
  });
}
window.handleGreetNewUser = handleGreetNewUser;

function isPwaStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true ||
    document.referrer.includes("android-app://");
}
window.isPwaStandalone = isPwaStandalone;

// ==========================================
// SECURITY VAULT & ZOMBIE LOCK (IndexedDB + Multi-Storage)
// ==========================================
const SEC_DB_NAME = "hg_sec_vault";
const SEC_STORE_NAME = "security_flags";

function openSecurityDB() {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !window.indexedDB) return resolve(null);
    try {
      const req = indexedDB.open(SEC_DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(SEC_STORE_NAME)) {
          db.createObjectStore(SEC_STORE_NAME, { keyPath: "key" });
        }
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = () => resolve(null);
    } catch (err) {
      resolve(null);
    }
  });
}

function isDevicePermanentlyBannedSync() {
  try {
    if (localStorage.getItem("hg_device_banned") === "1") return true;
    if (sessionStorage.getItem("hg_device_banned") === "1") return true;
    if (document.cookie && document.cookie.includes("hg_sec_ban=1")) return true;
  } catch (e) { }
  return false;
}
window.isDevicePermanentlyBannedSync = isDevicePermanentlyBannedSync;

async function markDevicePermanentlyBanned(reason, uid) {
  const banReason = reason || "Your user account and device entity have been permanently revoked by platform administration.";
  const banUid = uid || (typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null);

  // 1. LocalStorage
  try {
    localStorage.setItem("hg_device_banned", "1");
    localStorage.setItem("hg_ban_reason", banReason);
    if (banUid) localStorage.setItem("hg_banned_uid", banUid);
  } catch (e) { }

  // 2. SessionStorage
  try {
    sessionStorage.setItem("hg_device_banned", "1");
    sessionStorage.setItem("hg_ban_reason", banReason);
  } catch (e) { }

  // 3. Persistent 10-Year Cookie
  try {
    document.cookie = "hg_sec_ban=1; max-age=315360000; path=/; SameSite=Strict";
  } catch (e) { }

  // 4. IndexedDB Vault
  try {
    const db = await openSecurityDB();
    if (db) {
      const tx = db.transaction(SEC_STORE_NAME, "readwrite");
      tx.objectStore(SEC_STORE_NAME).put({
        key: "device_ban",
        val: { isBanned: true, reason: banReason, uid: banUid, bannedAt: Date.now() }
      });
    }
  } catch (e) { }

  showPermanentLockoutUI(banReason);
}
window.markDevicePermanentlyBanned = markDevicePermanentlyBanned;

async function checkDeviceBanStatus() {
  let isBanned = isDevicePermanentlyBannedSync();
  let banReason = "";
  let bannedUid = null;

  try {
    banReason = localStorage.getItem("hg_ban_reason") || sessionStorage.getItem("hg_ban_reason") || "";
    bannedUid = localStorage.getItem("hg_banned_uid");
  } catch (e) { }

  if (!isBanned) {
    try {
      const db = await openSecurityDB();
      if (db) {
        const val = await new Promise((res) => {
          const tx = db.transaction(SEC_STORE_NAME, "readonly");
          const req = tx.objectStore(SEC_STORE_NAME).get("device_ban");
          req.onsuccess = () => res(req.result ? req.result.val : null);
          req.onerror = () => res(null);
        });
        if (val && val.isBanned) {
          isBanned = true;
          banReason = val.reason || banReason;
          bannedUid = val.uid || bannedUid;
        }
      }
    } catch (e) { }
  }

  if (isBanned) {
    markDevicePermanentlyBanned(banReason, bannedUid);
    return { isBanned: true, reason: banReason, uid: bannedUid };
  }
  return { isBanned: false };
}
window.checkDeviceBanStatus = checkDeviceBanStatus;

function showPermanentLockoutUI(reason) {
  if (typeof document === "undefined") return;
  const existing = document.getElementById("v2-perm-ban-overlay");
  if (existing) return;

  const overlay = document.createElement("div");
  overlay.id = "v2-perm-ban-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:#030712;z-index:99999999;display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,-apple-system,sans-serif;";
  overlay.innerHTML = `
    <div style="background:#111827;border:1px solid #ef4444;border-radius:16px;max-width:440px;width:100%;padding:28px 24px;text-align:center;box-shadow:0 25px 50px -12px rgba(0,0,0,0.85);">
      <div style="font-size:3rem;margin-bottom:12px;">⛔</div>
      <h2 style="color:#ef4444;font-size:1.35rem;font-weight:700;margin:0 0 10px 0;">Access Permanently Revoked</h2>
      <p style="color:#d1d5db;font-size:0.88rem;line-height:1.5;margin:0 0 16px 0;">
        \${reason || "Your device and account access have been permanently terminated by platform administration for cyber safety violations."}
      </p>
      <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:10px;color:#fca5a5;font-size:0.75rem;line-height:1.4;margin-bottom:16px;text-align:left;">
        ⚖️ <strong>Legal Notice:</strong> Attempting to evade this suspension by rotating identifiers is documented in server forensics for law enforcement referral under IT Act &amp; Cyber Laws.
      </div>
      <div style="color:#6b7280;font-size:0.75rem;">
        HashGANG Cyber Safety Enforcement Division
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  if (window.socket) {
    try { window.socket.disconnect(true); } catch (e) { }
  }
}
window.showPermanentLockoutUI = showPermanentLockoutUI;

// ==========================================
// SECRET STAR ⭐ FAVORITES & RETURN ENGINE
// ==========================================

function getOrCreateAnonUserId() {
  let uid = null;
  try {
    const bannedUid = localStorage.getItem("hg_banned_uid");
    if (bannedUid) return bannedUid;
    uid = localStorage.getItem("hg_anon_uid") || sessionStorage.getItem("hg_anon_uid");
  } catch (e) { }
  if (!uid || typeof uid !== "string" || !uid.startsWith("hg_usr_")) {
    uid = "hg_usr_" + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
    try {
      localStorage.setItem("hg_anon_uid", uid);
      sessionStorage.setItem("hg_anon_uid", uid);
    } catch (e) { }
  }
  return uid;
}
window.getOrCreateAnonUserId = getOrCreateAnonUserId;

function getClientHardwareTelemetry() {
  try {
    let pwaState = false;
    try {
      pwaState = (typeof isPwaStandalone === "function")
        ? isPwaStandalone()
        : (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
    } catch (e) { }

    const nav = (typeof navigator !== "undefined") ? navigator : {};
    const win = (typeof window !== "undefined") ? window : {};
    const scr = win.screen || {};

    let tz = "Asia/Kolkata";
    try {
      if (typeof Intl !== "undefined" && Intl.DateTimeFormat) {
        tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz;
      }
    } catch (e) { }

    const screenStr = (scr.width && scr.height) ? `${scr.width}x${scr.height}` : null;
    const dprNum = win.devicePixelRatio || 1;
    const coresNum = nav.hardwareConcurrency || null;
    const memNum = nav.deviceMemory || null;
    const platformStr = (nav.userAgentData && nav.userAgentData.platform) || nav.platform || null;
    const touchNum = nav.maxTouchPoints || 0;
    const langStr = nav.language || "en";

    let canvasFp = null;
    try {
      const c = document.createElement("canvas");
      c.width = 160;
      c.height = 40;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#f60";
        ctx.fillRect(100, 1, 50, 15);
        ctx.fillStyle = "#069";
        ctx.font = "12px sans-serif";
        ctx.fillText("#GANG_2026", 2, 15);
        const data = c.toDataURL();
        let h = 0;
        for (let i = 0; i < data.length; i++) {
          h = (h << 5) - h + data.charCodeAt(i);
          h |= 0;
        }
        canvasFp = (h >>> 0).toString(16);
      }
    } catch (e) { }

    let glRenderer = null;
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl") || c.getContext("experimental-webgl");
      if (gl) {
        const dbg = gl.getExtension("WEBGL_debug_renderer_info");
        if (dbg) glRenderer = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
      }
    } catch (e) { }

    return {
      screen: screenStr,
      dpr: dprNum,
      cores: coresNum,
      memory: memNum,
      platform: platformStr,
      touchPoints: touchNum,
      isPwa: Boolean(pwaState),
      language: langStr,
      timezone: tz,
      canvasFingerprint: canvasFp,
      webglRenderer: glRenderer,
      appVersion: typeof APP_CLIENT_VERSION !== "undefined" ? APP_CLIENT_VERSION : "v430",
    };
  } catch (err) {
    return {
      screen: null,
      dpr: 1,
      cores: null,
      memory: null,
      platform: null,
      touchPoints: 0,
      isPwa: false,
      language: "en",
      timezone: "Asia/Kolkata",
      appVersion: typeof APP_CLIENT_VERSION !== "undefined" ? APP_CLIENT_VERSION : "v430",
    };
  }
}
window.getClientHardwareTelemetry = getClientHardwareTelemetry;

function loadFavoritesFromStorage() {
  try {
    const saved = localStorage.getItem("hg_favorites");
    if (saved) {
      const list = JSON.parse(saved);
      if (Array.isArray(list)) {
        myFavorites.clear();
        list.slice(0, 50).forEach((item) => {
          if (item && item.targetUid) {
            myFavorites.set(item.targetUid, item.targetNick || "Stranger");
          }
        });
      }
    }
    // Loss Aversion Cleanup: If notifications permission is explicitly denied, clear saved favorites
    if (typeof Notification !== "undefined" && Notification.permission === "denied" && myFavorites.size > 0) {
      clearAllFavoritesLocal();
    }
  } catch (e) { }
  updateFavoritesUI();
}
window.loadFavoritesFromStorage = loadFavoritesFromStorage;

function syncFavoritesOnConnect(myUid) {
  if (!myUid) return;
  try {
    const raw = localStorage.getItem("hg_favorites");
    if (raw !== null) {
      if (typeof socket !== "undefined" && socket && socket.connected) {
        socket.emit("sync_favorites", {
          anonUserId: myUid,
          targetUids: Array.from(myFavorites.keys()),
        });
      }
      return;
    }
    if (
      (typeof Notification !== "undefined" && Notification.permission === "denied") ||
      localStorage.getItem("hg_push_enabled") === "false"
    ) {
      return;
    }
    const hostOrigin = typeof getBackendOrigin === "function" ? getBackendOrigin() : "";
    if (!hostOrigin) return;
    fetch(`${hostOrigin}/api/v1/strangerchat/favorites?anonUserId=${encodeURIComponent(myUid)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (!res || !res.success || !Array.isArray(res.favorites)) return;
        myFavorites.clear();
        res.favorites.forEach((f) => {
          if (f && f.targetUid) myFavorites.set(f.targetUid, f.targetNick || "Stranger");
        });
        saveFavoritesToStorage();
      })
      .catch(() => { });
  } catch (e) { }
}
window.syncFavoritesOnConnect = syncFavoritesOnConnect;

function saveFavoritesToStorage() {
  try {
    const list = [];
    for (const [targetUid, targetNick] of myFavorites.entries()) {
      list.push({ targetUid, targetNick });
    }
    localStorage.setItem("hg_favorites", JSON.stringify(list));
  } catch (e) { }
  updateFavoritesUI();
}

function getMyFavoritesCap() {
  const capByTier = { none: 15, bronze: 18, silver: 22, gold: 28, diamond: 35, purple: 45 };
  const tier = (window.__myLatestCrownData && window.__myLatestCrownData.crownTier) || "none";
  return (window.__myLatestCrownData && window.__myLatestCrownData.favoritesCap) || capByTier[tier] || 15;
}

function updateFavoritesUI() {
  const cap = getMyFavoritesCap();
  const countSpan = document.getElementById("v2-favorites-count");
  const maxSpan = document.getElementById("v2-favorites-max");
  const descMaxSpan = document.getElementById("v2-favorites-desc-max");
  if (countSpan) countSpan.textContent = myFavorites.size;
  if (maxSpan) maxSpan.textContent = cap;
  if (descMaxSpan) descMaxSpan.textContent = cap;
  renderFavoritesListInSettings();
}

function isUserFavorited(targetUid, targetNick) {
  if (!targetUid) return false;
  return myFavorites.has(targetUid);
}
window.isUserFavorited = isUserFavorited;

function renderFavoritesListInSettings() {
  const cap = getMyFavoritesCap();
  const listEl = document.getElementById("v2-settings-favorites-list");
  const countSpan = document.getElementById("v2-favorites-count");
  const maxSpan = document.getElementById("v2-favorites-max");
  const descMaxSpan = document.getElementById("v2-favorites-desc-max");
  if (countSpan) countSpan.textContent = myFavorites.size;
  if (maxSpan) maxSpan.textContent = cap;
  if (descMaxSpan) descMaxSpan.textContent = cap;
  if (!listEl) return;

  if (myFavorites.size === 0) {
    listEl.innerHTML = `<div class="v2-favorites-empty-text">${window.t ? window.t("settings.following_empty", "Not following anyone yet. Tap Follow on any profile or <i class=\"fa-solid fa-user-plus\"></i> in chat!") : "Not following anyone yet. Tap Follow on any profile or <i class=\"fa-solid fa-user-plus\"></i> in chat!"}</div>`;
    return;
  }

  let html = "";
  for (const [targetUid, targetNick] of myFavorites.entries()) {
    const safeNick = escapeHtml(targetNick || "Stranger");
    const safeUid = escapeHtml(targetUid);
    html += `
      <div class="v2-favorite-item" data-fav-uid="${safeUid}">
        <span class="v2-fav-nick">${safeNick}</span>
        <button type="button" class="v2-fav-del-btn" data-target-uid="${safeUid}" data-target-nick="${safeNick}" onclick="removeFavoriteFromSettings(this.dataset.targetUid, this.dataset.targetNick)" title="${window.t ? window.t("follow.remove_user", "Remove {{name}}", { name: safeNick }) : `Remove ${safeNick}`}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;
  }
  listEl.innerHTML = html;
}
window.renderFavoritesListInSettings = renderFavoritesListInSettings;

function isPwaAndPushEnabled() {
  const isInstalled = isPwaInstalled();
  const isPushGranted = ("Notification" in window && Notification.permission === "granted");
  return isInstalled && isPushGranted;
}
window.isPwaAndPushEnabled = isPwaAndPushEnabled;
window.isPwaOrPushEnabled = isPwaAndPushEnabled;

function handleStarBtnClick(event, btn) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const targetUid = btn.getAttribute("data-target-uid");
  const targetNick = btn.getAttribute("data-target-nick") || "Stranger";
  const targetDeviceHash = btn.getAttribute("data-target-device-hash") || null;
  if (!targetUid) return;

  const myUid = getOrCreateAnonUserId();
  if (myUid && targetUid === myUid) {
    v2ShowToast("⚠️ You cannot follow yourself.");
    return;
  }

  if (myFavorites.has(targetUid)) {
    // Already following: Confirm unfollow
    if (confirm(window.t ? window.t("follow.confirm_unfollow", "Unfollow {{name}}?", { name: targetNick }) : `Unfollow ${targetNick}?`)) {
      removeFavorite(targetUid, targetNick);
    }
  } else {
    const favCap = getMyFavoritesCap();
    if (myFavorites.size >= favCap) {
      v2ShowToast(window.t ? window.t("follow.limit_reached", "⚠️ Follow limit reached ({{c}}/{{max}}). Climb to higher Crowns for more slots or unfollow someone in Settings.", { c: myFavorites.size, max: favCap }) : `⚠️ Follow limit reached (${myFavorites.size}/${favCap}). Climb to higher Crowns for more slots or unfollow someone in Settings.`);
      return;
    }

    // Enforce PWA installation & notifications permission for adding favorites
    if (!isPwaAndPushEnabled()) {
      openStarInstallModal(targetUid, targetNick, targetDeviceHash);
    } else {
      try {
        localStorage.setItem("hg_push_enabled", "true");
        if (typeof registerWebPushSubscription === "function") {
          registerWebPushSubscription(true);
        }
      } catch (e) { }
      addFavorite(targetUid, targetNick, targetDeviceHash);
    }
  }
}
window.handleStarBtnClick = handleStarBtnClick;

function openStarInstallModal(targetUid, targetNick, targetDeviceHash = null) {
  pendingStarTarget = { targetUid, targetNick, targetDeviceHash };
  const modal = document.getElementById("v2-star-install-modal");
  const titleEl = document.getElementById("v2-star-modal-title");
  const targetNameEl = document.getElementById("v2-star-target-name");
  if (titleEl) titleEl.textContent = window.t ? window.t("follow.follow_title_bang", "Follow {{name}}!", { name: targetNick }) : `Follow ${targetNick}!`;
  if (targetNameEl) targetNameEl.textContent = targetNick;
  if (modal) modal.classList.remove("hidden");
}
window.openStarInstallModal = openStarInstallModal;

function closeStarInstallModal() {
  const modal = document.getElementById("v2-star-install-modal");
  if (modal) modal.classList.add("hidden");
  pendingStarTarget = null;
}
window.closeStarInstallModal = closeStarInstallModal;

async function handleStarInstallAndNotify() {
  const target = pendingStarTarget;
  closeStarInstallModal();
  if (!target) return;

  // 1. Request notifications permission
  let notifGranted = false;
  if ("Notification" in window) {
    if (Notification.permission === "granted") {
      notifGranted = true;
    } else {
      try {
        const permRes = await Notification.requestPermission();
        if (permRes === "granted") notifGranted = true;
      } catch (e) { }
    }
  }

  if (!notifGranted) {
    v2ShowToast("🔔 Notification permission is required to star friends and receive online alerts!");
    return;
  }

  // 2. Enforce PWA installation
  let pwaInstalled = isPwaInstalled();
  const pwaPrompt = window.deferredPwaPrompt || deferredPwaPromptV2;

  if (!pwaInstalled && pwaPrompt) {
    try {
      pwaPrompt.prompt();
      const choice = await pwaPrompt.userChoice;
      if (choice && choice.outcome === "accepted") {
        window.deferredPwaPrompt = null;
        deferredPwaPromptV2 = null;
        pwaInstalled = true;
        try { localStorage.setItem("hg_is_pwa_installed", "true"); } catch (e) { }
        if (typeof updatePwaInstallStateUI === "function") updatePwaInstallStateUI();
        broadcastAppInstalledToServer(currentNickname);
      } else {
        v2ShowToast("📲 App installation was skipped. Please install the app to star friends and receive online alerts!");
        return;
      }
    } catch (e) {
      v2ShowToast("📲 Please install the app to star friends and receive online alerts!");
      return;
    }
  } else if (!pwaInstalled) {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    if (isIOS) {
      v2ShowToast("📲 Please add HashGANG to Home Screen (Tap Share ⎋ > Add to Home Screen ⊞) to star friends!");
      return;
    }
    if (!isPwaInstalled()) {
      v2ShowToast("📲 Please install the app from your browser menu to star friends and receive alerts!");
      return;
    }
  }

  // 3. Register WebPush with fresh token
  try {
    localStorage.setItem("hg_push_enabled", "true");
    if (typeof registerWebPushSubscription === "function") {
      await registerWebPushSubscription(true);
    }
  } catch (e) { }

  // 4. Add favorite only when both conditions are verified!
  addFavorite(target.targetUid, target.targetNick, target.targetDeviceHash);
}
window.handleStarInstallAndNotify = handleStarInstallAndNotify;

function addFavorite(targetUid, targetNick, targetDeviceHash = null) {
  if (!targetUid) return;
  const myUid = getOrCreateAnonUserId();
  if (myUid && targetUid === myUid) {
    v2ShowToast("⚠️ You cannot follow yourself.");
    return;
  }
  const favCap = getMyFavoritesCap();
  if (myFavorites.size >= favCap && !myFavorites.has(targetUid)) {
    v2ShowToast(`⚠️ Follow limit reached (${myFavorites.size}/${favCap}). Climb to higher Crowns for more slots or unfollow someone in Settings.`);
    return;
  }

  myFavorites.set(targetUid, targetNick || "Stranger");
  saveFavoritesToStorage();

  if (socket && socket.connected) {
    socket.emit("favorite_user", { targetUid, targetNick, targetDeviceHash, anonUserId: myUid });
  } else {
    try {
      const hostOrigin = getBackendOrigin();
      fetch(`${hostOrigin}/api/v1/strangerchat/favorites`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({ anonUserId: myUid, targetUid, targetNick, targetDeviceHash }),
      }).catch(() => { });
    } catch (e) { }
  }

  if (typeof trackV2Event === "function") {
    trackV2Event("secret_star_added", { total_favorites: myFavorites.size });
  }

  v2ShowToast(`🔔 Following ${targetNick || "user"}! You'll get private alerts when they're online.`);
  updateAllStarButtonsInDom(targetUid, true);
}
window.addFavorite = addFavorite;

function removeFavorite(targetUid, targetNick) {
  if (!targetUid) return;
  const myUid = getOrCreateAnonUserId();
  myFavorites.delete(targetUid);
  saveFavoritesToStorage();

  if (socket && socket.connected) {
    socket.emit("unfavorite_user", { targetUid, anonUserId: myUid });
  }
  try {
    const hostOrigin = getBackendOrigin();
    fetch(`${hostOrigin}/api/v1/strangerchat/favorites`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ anonUserId: myUid, targetUid }),
    }).catch(() => { });
  } catch (e) { }

  if (typeof trackV2Event === "function") {
    trackV2Event("secret_star_removed", { total_favorites: myFavorites.size });
  }

  v2ShowToast(`Unfollowed ${targetNick || "user"}`);
  updateAllStarButtonsInDom(targetUid, false);
}
window.removeFavorite = removeFavorite;

function removeFavoriteFromSettings(targetUid, targetNick) {
  removeFavorite(targetUid, targetNick);
}
window.removeFavoriteFromSettings = removeFavoriteFromSettings;

function updateAllStarButtonsInDom(targetUid, isFavorited) {
  document.querySelectorAll(`.v2-msg-star-btn[data-target-uid="${targetUid}"]`).forEach((btn) => {
    if (isFavorited) {
      btn.classList.add("favorited");
      btn.innerHTML = '<i class="fa-solid fa-user-minus"></i>';
      btn.title = window.t ? window.t("follow.following_title", "Following (Click to unfollow)") : "Following (Click to unfollow)";
    } else {
      btn.classList.remove("favorited");
      btn.innerHTML = '<i class="fa-solid fa-user-plus"></i>';
      btn.title = window.t ? window.t("follow.follow_title", "Follow for online alerts") : "Follow for online alerts";
    }
  });

  document.querySelectorAll(`.v2-fav-pill-action-btn[data-target-uid="${targetUid}"]`).forEach((btn) => {
    const nick = btn.getAttribute("data-target-nick") || "Friend";
    if (isFavorited) {
      btn.classList.add("favorited");
      btn.innerHTML = `<i class="fa-solid fa-user-minus"></i> ${window.t ? window.t("profile.unfollow", "Unfollow") : "Unfollow"}`;
    } else {
      btn.classList.remove("favorited");
      btn.innerHTML = `<i class="fa-solid fa-user-plus"></i> ${window.t ? window.t("follow.follow_user", "Follow {{name}}", { name: escapeHtml(nick) }) : `Follow ${escapeHtml(nick)}`}`;
    }
  });
}
window.updateAllStarButtonsInDom = updateAllStarButtonsInDom;

function clearAllFavoritesLocal() {
  const myUid = getOrCreateAnonUserId();
  myFavorites.clear();
  try {
    localStorage.setItem("hg_favorites", "[]");
  } catch (e) { }

  updateFavoritesUI();

  document.querySelectorAll(".v2-msg-star-btn").forEach((btn) => {
    btn.classList.remove("favorited");
    btn.textContent = "☆";
    btn.title = "Add to Favorites";
  });

  document.querySelectorAll(".v2-fav-pill-action-btn").forEach((btn) => {
    btn.classList.remove("favorited");
    const nick = btn.getAttribute("data-target-nick") || "Friend";
    btn.textContent = `⭐ ${nick}`;
  });

  if (socket && socket.connected) {
    socket.emit("clear_all_favorites", { userUid: myUid });
  }

  try {
    const hostOrigin = getBackendOrigin();
    fetch(`${hostOrigin}/api/v1/strangerchat/favorites/all`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ anonUserId: myUid })
    }).catch(() => { });
  } catch (e) { }
}
window.clearAllFavoritesLocal = clearAllFavoritesLocal;

function checkFavoriteAlertArrival() {
  const urlParams = new URLSearchParams(window.location.search);
  const source = urlParams.get("source");
  if (source === "favorite_alert") {
    try {
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, document.title, cleanUrl);
    } catch (e) { }

    if (isPwaStandalone()) {
      v2ShowToast("⭐ Welcome back! Your favorite friend is online.");
      return;
    }

    if (typeof myFavorites !== "undefined" && myFavorites.size > 0) {
      setTimeout(() => {
        openFavoriteReinstallGate();
      }, 1000);
    }
  }
}
window.checkFavoriteAlertArrival = checkFavoriteAlertArrival;

function openFavoriteReinstallGate() {
  const modal = document.getElementById("v2-fav-reinstall-modal");
  if (modal) {
    modal.classList.remove("hidden");
  }
}
window.openFavoriteReinstallGate = openFavoriteReinstallGate;

async function handleFavoriteReinstallAction() {
  const modal = document.getElementById("v2-fav-reinstall-modal");
  const pwaPrompt = window.deferredPwaPrompt || deferredPwaPromptV2;

  if (pwaPrompt) {
    try {
      pwaPrompt.prompt();
      const choice = await pwaPrompt.userChoice;
      if (choice && choice.outcome === "accepted") {
        window.deferredPwaPrompt = null;
        deferredPwaPromptV2 = null;
        try { localStorage.setItem("hg_is_pwa_installed", "true"); } catch (e) { }
        if (typeof updatePwaInstallStateUI === "function") updatePwaInstallStateUI();
        v2ShowToast("🎉 #GANG App installed! Your favorites are safely preserved.");
        if (modal) modal.classList.add("hidden");
        return;
      } else {
        v2ShowToast("📲 Installation cancelled. Please install the app to keep your favorites active!");
        return;
      }
    } catch (err) { }
  }

  v2ShowToast("📲 Tap your browser menu (⋮) and tap 'Install app' or 'Add to Home screen' to keep your favorites!");
  if (modal) modal.classList.add("hidden");
}
window.handleFavoriteReinstallAction = handleFavoriteReinstallAction;

function dismissFavoriteReinstallGate(fromCloseBtn = false) {
  const modal = document.getElementById("v2-fav-reinstall-modal");
  if (fromCloseBtn) {
    const confirmClear = confirm("⚠️ Without installing the app, your saved favorites will be cleared. Do you want to remove your favorites?");
    if (!confirmClear) {
      return;
    }
  }
  if (modal) modal.classList.add("hidden");
  clearAllFavoritesLocal();
  v2ShowToast("🗑️ Saved favorites cleared. Install the app anytime to favorite friends!");
}
window.dismissFavoriteReinstallGate = dismissFavoriteReinstallGate;

function renderCommunityReportPillRow(msg) {
  const wrap = document.createElement("div");
  wrap.className = "v2-group-favorite-pill-wrap v2-group-report-pill-wrap";
  if (msg && msg.id) wrap.id = `msg-${msg.id}`;

  const targetNick = msg.targetNick || msg.nickname || "Someone";
  wrap.innerHTML = `
    <div class="v2-group-favorite-pill v2-group-report-pill">
      <span class="v2-fav-pill-text"><span class="report-pill-flag">🚩</span> ${window.t ? window.t("chat.community_alert_reported", "Community Alert: <strong>{{name}}</strong>'s message was reported by room members.", { name: escapeHtml(targetNick) }) : `Community Alert: <strong>${escapeHtml(targetNick)}</strong>'s message was reported by room members.`}</span>
    </div>
  `;
  return wrap;
}
window.renderCommunityReportPillRow = renderCommunityReportPillRow;

function updateGroupStrikeIndicator(strike, max = 3) {
  const el = document.getElementById("v2-group-strike-indicator");
  const txt = document.getElementById("v2-strike-text");
  if (!el || !txt) return;
  if (window._groupStrikeHideTimer) {
    clearTimeout(window._groupStrikeHideTimer);
    window._groupStrikeHideTimer = null;
  }
  if (strike > 0) {
    txt.textContent = window.t ? window.t("chat.community_warning", "⚠️ Community Warning (Strike {{s}}/{{m}}): Keep conversations respectful or you will be muted.", { s: strike, m: max }) : `⚠️ Community Warning (Strike ${strike}/${max}): Keep conversations respectful or you will be muted.`;
    el.classList.remove("hidden");
    window._groupStrikeHideTimer = setTimeout(() => {
      el.classList.add("hidden");
      window._groupStrikeHideTimer = null;
    }, 60000);
  } else {
    el.classList.add("hidden");
  }
}
window.updateGroupStrikeIndicator = updateGroupStrikeIndicator;

function buildHashGangOfficialAuthorHtml() {
  const avatarBtnHtml = `<span class="v2-msg-profile-btn v2-hashgang-official-avatar" style="cursor: default;"><img src="logo-sm.webp" alt="HashGANG" style="width:100%;height:100%;object-fit:contain;border-radius:6px;" /></span>`;
  return `<div class="v2-msg-author-block"><span class="v2-msg-sender-wrap">${avatarBtnHtml}<span class="v2-msg-sender-name v2-hashgang-official-name">HashGANG</span></span></div>`;
}

function renderFavoritePillRow(msg) {
  const row = document.createElement("div");
  row.className = "v2-group-msg-row other v2-follow-msg-row";
  if (msg && msg.id) row.id = `msg-${msg.id}`;

  const targetNick = (msg && (msg.targetNick || msg.nick || msg.nickname)) || "Stranger";
  const targetUid = (msg && msg.targetUid) || ("usr_" + String(targetNick).toLowerCase());
  const isFavorited = isUserFavorited(targetUid, targetNick);

  const msgText = window.t
    ? window.t("feed.followed_user", "Someone followed <strong>{{name}}</strong> to get alerts when online!", { name: escapeHtml(targetNick) })
    : `Someone followed <strong>${escapeHtml(targetNick)}</strong> to get alerts when online!`;
  const btnText = isFavorited
    ? ('<i class="fa-solid fa-user-minus"></i> ' + (window.t ? window.t("feed.btn_unfollow", "Unfollow") : "Unfollow"))
    : ('<i class="fa-solid fa-user-plus"></i> ' + (window.t ? window.t("feed.btn_follow_user", "Follow {{name}}", { name: escapeHtml(targetNick) }) : ("Follow " + escapeHtml(targetNick))));

  row.innerHTML = `
    ${buildHashGangOfficialAuthorHtml()}
    <div class="v2-msg-bubble has-avatar-badge v2-follow-msg-bubble">
      <div class="v2-invite-msg-text">⭐ ${msgText}</div>
      <div class="v2-invite-action-row">
        <button type="button" class="v2-fav-pill-action-btn ${isFavorited ? 'favorited' : ''}"
                data-target-uid="${escapeHtml(targetUid)}"
                data-target-nick="${escapeHtml(targetNick)}"
                onclick="handleStarBtnClick(event, this)">${btnText}</button>
      </div>
    </div>
  `;
  return row;
}
window.renderFavoritePillRow = renderFavoritePillRow;

function renderAppInstallPillRow(msg) {
  if (typeof isPwaInstalled === "function" && isPwaInstalled()) {
    return document.createDocumentFragment();
  }
  const row = document.createElement("div");
  row.className = "v2-group-msg-row other v2-install-msg-row";
  if (msg && msg.id) row.id = `msg-${msg.id}`;

  const nickRaw = (msg && (msg.nick || msg.nickname)) || "Someone";
  const safeNick = escapeHtml(nickRaw);
  const msgText = window.t ? window.t("feed.installed_app", "<strong>{{name}}</strong> installed HashGANG App!", { name: safeNick }) : `<strong>${safeNick}</strong> installed HashGANG App!`;
  const installBtnText = window.t ? window.t("feed.btn_install", "📲 Install") : "📲 Install";

  row.innerHTML = `
    ${buildHashGangOfficialAuthorHtml()}
    <div class="v2-msg-bubble has-avatar-badge v2-install-msg-bubble">
      <div class="v2-invite-msg-text">📲 ${msgText}</div>
      <div class="v2-invite-action-row">
        <button type="button" class="v2-install-msg-btn" onclick="handlePwaInstallPrompt(event)">${installBtnText}</button>
      </div>
    </div>
  `;
  return row;
}
window.renderAppInstallPillRow = renderAppInstallPillRow;

function renderOldMessagesNoticeRow(msg) {
  const wrap = document.createElement("div");
  wrap.className = "v2-group-retention-notice-wrap";
  if (msg && msg.id) wrap.id = `msg-${msg.id}`;

  const rawText = (msg && msg.text) ? msg.text : "Older messages cleared to protect privacy";
  const cleanText = rawText === "Older messages cleared to protect privacy" && window.t
    ? window.t("feed.older_cleared", rawText)
    : rawText.replace(/^[🔒\s]+/, "");
  wrap.innerHTML = `
    <div class="v2-group-retention-notice">
      <i class="fa-solid fa-lock"></i>
      <span>${escapeHtml(cleanText)}</span>
      <i class="fa-solid fa-shield-halved"></i>
    </div>
  `;
  return wrap;
}
window.renderOldMessagesNoticeRow = renderOldMessagesNoticeRow;

let pendingPermissionMode = null;
let pendingPermissionContext = null;

function showMediaPermissionModal(mode, reason = "prompt") {
  pendingPermissionMode = mode;
  const modal = document.getElementById("v2-permission-modal");
  const icon = document.getElementById("v2-perm-modal-icon");
  const title = document.getElementById("v2-perm-modal-title");
  const desc = document.getElementById("v2-perm-modal-desc");
  const steps = document.getElementById("v2-perm-guide-steps");

  const isVideo = mode === "video";
  const mediaName = isVideo
    ? (window.t ? window.t("perm.cam_mic", "Camera & Microphone") : "Camera & Microphone")
    : (window.t ? window.t("perm.mic", "Microphone") : "Microphone");

  if (icon) icon.textContent = isVideo ? "📹" : "🎙️";
  if (title) title.textContent = window.t ? window.t("perm.media_required", "{{media}} Required", { media: mediaName }) : `${mediaName} Required`;
  if (desc) {
    desc.textContent = isVideo
      ? (window.t ? window.t("perm.video_desc", "To start a Video Call, please allow camera and microphone access on your device.") : "To start a Video Call, please allow camera and microphone access on your device.")
      : (window.t ? window.t("perm.audio_desc", "To start a Voice Call, please allow microphone access on your device.") : "To start a Voice Call, please allow microphone access on your device.");
  }

  const inApp = isPwaStandalone();
  if (steps) {
    if (inApp) {
      steps.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px; font-weight: 600; color: #c084fc; margin-bottom: 6px;">
          <i class="fa-solid fa-mobile-screen"></i> ${window.t ? window.t("perm.in_installed_app", "In Installed App:") : "In Installed App:"}
        </div>
        <ol style="margin: 0; padding-left: 18px; line-height: 1.6;">
          <li>${window.t ? window.t("perm.app_step1", "Open your phone <strong>Settings ⚙️</strong> ➔ <strong>Apps</strong>") : "Open your phone <strong>Settings ⚙️</strong> ➔ <strong>Apps</strong>"}</li>
          <li>${window.t ? window.t("perm.app_step2", "Find <strong>#GANG</strong> (or Chrome)") : "Find <strong>#GANG</strong> (or Chrome)"}</li>
          <li>${window.t ? window.t("perm.app_step3", "Tap <strong>Permissions</strong> ➔ Allow <strong>{{media}}</strong>", { media: mediaName }) : `Tap <strong>Permissions</strong> ➔ Allow <strong>${mediaName}</strong>`}</li>
          <li>${window.t ? window.t("perm.app_step4", "Return here and tap <strong>Grant Permission</strong> below") : "Return here and tap <strong>Grant Permission</strong> below"}</li>
        </ol>
        <div style="margin-top: 10px; padding: 8px 10px; background: rgba(234, 179, 8, 0.12); border: 1px solid rgba(234, 179, 8, 0.3); border-radius: 8px; font-size: 0.8rem; color: #fde047; text-align: left;">
          ${window.t ? window.t("perm.why_no_popup", "💡 <strong>Why no popup?</strong> In installed apps, once permissions are dismissed or blocked, Android will not show a popup. Enabling it in Phone Settings fixes it permanently.") : "💡 <strong>Why no popup?</strong> In installed apps, once permissions are dismissed or blocked, Android will not show a popup. Enabling it in Phone Settings fixes it permanently."}
        </div>
      `;
    } else {
      steps.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px; font-weight: 600; color: #38bdf8; margin-bottom: 6px;">
          <i class="fa-solid fa-globe"></i> ${window.t ? window.t("perm.in_web_browser", "In Web Browser:") : "In Web Browser:"}
        </div>
        <ol style="margin: 0; padding-left: 18px; line-height: 1.6;">
          <li>${window.t ? window.t("perm.web_step1", "Tap the <strong>Lock icon 🔒</strong> in your address bar") : "Tap the <strong>Lock icon 🔒</strong> in your address bar"}</li>
          <li>${window.t ? window.t("perm.web_step2", "Set <strong>{{media}}</strong> to <strong>Allow</strong>", { media: mediaName }) : `Set <strong>${mediaName}</strong> to <strong>Allow</strong>`}</li>
          <li>${window.t ? window.t("perm.web_step3", "Tap <strong>Grant Permission</strong> below to start") : "Tap <strong>Grant Permission</strong> below to start"}</li>
        </ol>
      `;
    }
  }

  const permGuideDesc = document.getElementById("v2-perm-guide-desc");
  if (permGuideDesc) {
    if (inApp) {
      permGuideDesc.innerHTML = window.t ? window.t("perm.guide_app_inline", "In installed app: Open Phone <strong>Settings ⚙️</strong> &gt; <strong>Apps</strong> &gt; <strong>#GANG</strong> &gt; <strong>Permissions</strong> to allow {{media}}.", { media: mediaName }) : `In installed app: Open Phone <strong>Settings ⚙️</strong> &gt; <strong>Apps</strong> &gt; <strong>#GANG</strong> &gt; <strong>Permissions</strong> to allow ${mediaName}.`;
    } else {
      permGuideDesc.innerHTML = window.t ? window.t("perm.guide_web_inline", "Tap the lock icon 🔒 in your browser address bar to allow permissions.") : "Tap the lock icon 🔒 in your browser address bar to allow permissions.";
    }
  }

  if (modal) modal.classList.remove("hidden");
}
window.showMediaPermissionModal = showMediaPermissionModal;

function closePermissionModal(e) {
  if (e && e.target && e.target !== e.currentTarget && !e.target.classList.contains("v2-close-btn") && !e.target.classList.contains("v2-btn-cancel-nick")) {
    return;
  }
  const modal = document.getElementById("v2-permission-modal");
  if (modal) modal.classList.add("hidden");
  pendingPermissionMode = null;
  pendingPermissionContext = null;
  if (!inCall && !currentMatchTargetId) {
    ensureInputFieldsVisibility();
  }
}
window.closePermissionModal = closePermissionModal;

async function retryMediaPermission() {
  const mode = pendingPermissionMode || "audio";
  const ctx = pendingPermissionContext;
  closePermissionModal();
  try {
    v2ShowToast(`🔄 Checking ${mode === "video" ? "camera & mic" : "microphone"} permission...`);
    const hasPerm = await initLocalMedia(mode);
    if (hasPerm) {
      v2ShowToast(`✅ ${mode === "video" ? "Camera & Mic" : "Microphone"} ready!`);
      if (ctx) {
        pendingPermissionContext = null;
        if (ctx.action === "request_invite") {
          await request1v1CallInvite(ctx.mode, ctx.forceBypass);
        } else if (ctx.action === "accept_invite") {
          await acceptCallInvite(ctx.inviteId, ctx.mode);
        }
      }
    } else {
      v2ShowToast(`⚠️ Permission not granted yet. Please check phone Settings.`);
      showMediaPermissionModal(mode, "denied");
    }
  } catch (e) {
    console.warn("Retry permission notice:", e);
  }
}
window.retryMediaPermission = retryMediaPermission;

async function request1v1CallInvite(mode, forceBypass = false) {
  if (!socket || !socket.connected) {
    v2ShowToast("⚠️ Connecting to server... please wait 1 sec.");
    return;
  }

  // Enforce 20s single active invite cooldown (unless bypassed by automated E2E tests)
  if (!forceBypass && !window.__E2E_BYPASS_COOLDOWN__) {
    const remainingSec = getActiveInviteCooldownRemaining();
    if (remainingSec > 0) {
      v2ShowToast(window.t ? window.t("invite.cooldown_wait", "⏳ Please wait {{s}}s before sending another invite!", { s: remainingSec }) : `⏳ Please wait ${remainingSec}s before sending another invite!`);
      return;
    }
  }

  const isMediaCall = mode === "audio" || mode === "video";

  // Pre-flight permission verification:
  // User MUST grant microphone (and camera for video) permission BEFORE sending the invite!
  // Prevents one-sided calls where inviter has no audio transmission.
  if (isMediaCall && !forceBypass && !window.__E2E_BYPASS_COOLDOWN__) {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      showMediaPermissionModal(mode, "unsupported");
      return;
    }

    const hasLiveAudio = localStream && localStream.getAudioTracks().some(t => t.readyState === "live");
    const hasLiveVideo = localStream && localStream.getVideoTracks().some(t => t.readyState === "live");
    const isStreamReady = (mode === "audio" && hasLiveAudio) || (mode === "video" && hasLiveAudio && hasLiveVideo);

    if (!isStreamReady) {
      v2ShowToast(`🎙️ Checking ${mode === "video" ? "camera & mic" : "microphone"} permission...`);
      const hasPerm = await initLocalMedia(mode);
      if (!hasPerm) {
        pendingPermissionContext = { action: "request_invite", mode, forceBypass };
        showMediaPermissionModal(mode, "denied");
        return;
      }
    }
  }

  currentChatMode = mode;
  socket.emit("post_call_invite", {
    mode,
    nickname: currentNickname,
    testBypass: forceBypass || Boolean(window.__E2E_BYPASS_COOLDOWN__)
  });
}

async function acceptCallInvite(inviteId, mode) {
  if (!socket || !socket.connected) {
    v2ShowToast("⚠️ Connecting to server... please wait.");
    return;
  }

  const isMediaCall = mode === "audio" || mode === "video";

  // Pre-flight permission verification:
  // Accepting party MUST grant microphone (and camera for video) permission BEFORE joining!
  if (isMediaCall && !window.__E2E_BYPASS_COOLDOWN__) {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      showMediaPermissionModal(mode, "unsupported");
      return;
    }

    const hasLiveAudio = localStream && localStream.getAudioTracks().some(t => t.readyState === "live");
    const hasLiveVideo = localStream && localStream.getVideoTracks().some(t => t.readyState === "live");
    const isStreamReady = (mode === "audio" && hasLiveAudio) || (mode === "video" && hasLiveAudio && hasLiveVideo);

    if (!isStreamReady) {
      v2ShowToast(`🎙️ Checking ${mode === "video" ? "camera & mic" : "microphone"} permission...`);
      const hasPerm = await initLocalMedia(mode);
      if (!hasPerm) {
        pendingPermissionContext = { action: "accept_invite", inviteId, mode };
        showMediaPermissionModal(mode, "denied");
        return;
      }
    }
  }

  if (mode) currentChatMode = mode;
  socket.emit("accept_call_invite", { inviteId });
}

async function requestInCallModeUpgrade(mode) {
  if (!currentMatchTargetId || !socket || !socket.connected) {
    v2ShowToast(window.t ? window.t("call.not_connected", "⚠️ Not connected to a stranger.") : "⚠️ Not connected to a stranger.");
    return;
  }

  const isMediaCall = mode === "audio" || mode === "video";
  if (isMediaCall) {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      showMediaPermissionModal(mode, "unsupported");
      return;
    }

    const hasLiveAudio = localStream && localStream.getAudioTracks().some(t => t.readyState === "live");
    const hasLiveVideo = localStream && localStream.getVideoTracks().some(t => t.readyState === "live");
    const isStreamReady = (mode === "audio" && hasLiveAudio) || (mode === "video" && hasLiveAudio && hasLiveVideo);

    if (!isStreamReady) {
      const hasPerm = await initLocalMedia(mode);
      if (!hasPerm) {
        showMediaPermissionModal(mode, "denied");
        return;
      }
    }
  }

  socket.emit("signal", {
    targetId: currentMatchTargetId,
    signal: {
      type: "in_call_upgrade_invite",
      mode,
      senderName: currentNickname
    }
  });

  playAudioChime("msg");
  const modeLblUp = window.t ? window.t("invite.mode_" + mode, mode.toUpperCase()) : mode.toUpperCase();
  v2ShowToast(window.t ? window.t("call.sent_upgrade_invite", "🚀 Sent {{mode}} Call invite to stranger!", { mode: modeLblUp }) : `🚀 Sent ${mode.toUpperCase()} Call invite to stranger!`);
  appendSystemCard("connect", window.t ? window.t("call.invited_upgrade", "You invited stranger to switch to {{mode}} Call. Waiting for response...", { mode: modeLblUp }) : `You invited stranger to switch to ${mode.toUpperCase()} Call. Waiting for response...`);
}

async function respondInCallModeUpgrade(mode, accepted, btnEl) {
  if (btnEl && btnEl.closest(".v2-chat-upgrade-prompt")) {
    const prompt = btnEl.closest(".v2-chat-upgrade-prompt");
    const modeLblResp = window.t ? window.t("invite.mode_" + mode, mode.toUpperCase()) : mode.toUpperCase();
    prompt.innerHTML = `<div class="v2-upgrade-status-text">${accepted ? (window.t ? window.t("call.accepted_upgrade", "Accepted {{mode}} Call invite! Connecting...", { mode: modeLblResp }) : `Accepted ${mode.toUpperCase()} Call invite! Connecting...`) : (window.t ? window.t("call.declined_upgrade", "Declined call invite. Continuing in text chat.") : "Declined call invite. Continuing in text chat.")}</div>`;
  }

  if (!accepted) {
    if (socket && socket.connected && currentMatchTargetId) {
      socket.emit("signal", {
        targetId: currentMatchTargetId,
        signal: {
          type: "in_call_upgrade_response",
          accepted: false,
          mode
        }
      });
    }
    return;
  }

  // If accepted, check pre-flight permission
  const isMediaCall = mode === "audio" || mode === "video";
  if (isMediaCall) {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      showMediaPermissionModal(mode, "unsupported");
      return;
    }

    const hasLiveAudio = localStream && localStream.getAudioTracks().some(t => t.readyState === "live");
    const hasLiveVideo = localStream && localStream.getVideoTracks().some(t => t.readyState === "live");
    const isStreamReady = (mode === "audio" && hasLiveAudio) || (mode === "video" && hasLiveAudio && hasLiveVideo);

    if (!isStreamReady) {
      const hasPerm = await initLocalMedia(mode);
      if (!hasPerm) {
        showMediaPermissionModal(mode, "denied");
        return;
      }
    }
  }

  if (socket && socket.connected && currentMatchTargetId) {
    socket.emit("signal", {
      targetId: currentMatchTargetId,
      signal: {
        type: "in_call_upgrade_response",
        accepted: true,
        mode
      }
    });
    executeInCallModeUpgrade(mode, false);
  }
}

async function executeInCallModeUpgrade(newMode, isInitiator) {
  if (!currentMatchTargetId || !socket || !socket.connected) return;

  currentChatMode = newMode;
  window.currentChatMode = currentChatMode;

  // 1. Initialize local media
  const hasPerm = await initLocalMedia(newMode);
  if (!hasPerm) {
    const mediaLbl = newMode === "video" ? (window.t ? window.t("perm.cam_mic", "Camera & Microphone") : "Camera & Microphone") : (window.t ? window.t("perm.mic", "Microphone") : "Microphone");
    v2ShowToast(window.t ? window.t("call.media_access_req", "⚠️ {{media}} access required. Please allow in browser.", { media: mediaLbl }) : `⚠️ ${newMode === "video" ? "Camera & Microphone" : "Microphone"} access required. Please allow in browser.`);
    return;
  }

  // 2. Adjust UI stages
  if (el.chatDrawer) el.chatDrawer.classList.add("closed");
  const groupStage = document.getElementById("v2-group-chat-stage");
  if (groupStage) groupStage.classList.add("hidden");
  if (el.searchStage) el.searchStage.classList.add("hidden");

  if (newMode === "video") {
    if (el.localPip) el.localPip.classList.remove("hidden");
    if (el.audioVisualizer) el.audioVisualizer.classList.add("hidden");
    setVideoDisconnectedUI(false);
  } else if (newMode === "audio") {
    if (el.localPip) el.localPip.classList.add("hidden");
    if (el.audioVisualizer) el.audioVisualizer.classList.remove("hidden");
    setAudioDisconnectedUI(false);
  }

  updateToolbarForMode("active");

  // 3. Reset peer connection for media streaming
  if (currentPeerConnection) {
    try { currentPeerConnection.close(); } catch (e) { }
    currentPeerConnection = null;
  }

  await createWebRTCPeerConnection(currentMatchTargetId, isInitiator);
  const modeLblSw = window.t ? window.t("invite.mode_" + newMode, newMode.toUpperCase()) : newMode.toUpperCase();
  v2ShowToast(window.t ? window.t("call.switched_to", "🚀 Switched to {{mode}} Call!", { mode: modeLblSw }) : `🚀 Switched to ${newMode.toUpperCase()} Call!`);
}


function v2ReturnToGroupChat(autoInvite = false) {
  isDisconnectedHandled = false;
  clearSearchTimeout();

  const oldTargetId = currentMatchTargetId;
  if (oldTargetId) {
    skippedPeersCooldownMapV2.delete(oldTargetId);
  }

  cleanupPeerConnection(false);
  clearChatHistory();

  // Anti-Abuse: Users returning from a 1v1 call (both inviter and taker) must observe the exact same 20s exit cooldown
  if (!window.__E2E_BYPASS_COOLDOWN__) {
    const rem = typeof getActiveInviteCooldownRemaining === "function" ? getActiveInviteCooldownRemaining() : 0;
    const currentMode = sessionStorage.getItem("hg_active_invite_mode");
    if (rem <= 0) {
      if (typeof clearActiveInviteCooldown === "function") {
        clearActiveInviteCooldown();
      }
      if (typeof startActiveInviteCooldown === "function") {
        startActiveInviteCooldown(null, Date.now(), "text");
      }
    } else if (rem > 20) {
      // If returning from an audio (40s) or video (60s) call with >20s remaining, cap down to 20s so both peers are symmetric
      if (typeof clearActiveInviteCooldown === "function") {
        clearActiveInviteCooldown();
      }
      if (typeof startActiveInviteCooldown === "function") {
        startActiveInviteCooldown(null, Date.now(), "text");
      }
    } else {
      // remaining is already <= 20s, preserve existing countdown and ensure mode is text
      try {
        sessionStorage.setItem("hg_active_invite_mode", "text");
        sessionStorage.setItem("hg_active_invite_duration_ms", (20000).toString());
      } catch (e) { }
    }
  }

  // 1. Immediately dismiss and tear down any 1v1 mini-game duel
  if (typeof dismiss1v1GameDock === "function") {
    dismiss1v1GameDock(false);
  }
  if (typeof reset1v1GamePacing === "function") {
    reset1v1GamePacing();
  }
  if (typeof v21v1BalloonGame !== "undefined" && v21v1BalloonGame) {
    v21v1BalloonGame.active = false;
    if (v21v1BalloonGame.timerInterval) {
      clearInterval(v21v1BalloonGame.timerInterval);
      v21v1BalloonGame.timerInterval = null;
    }
    if (v21v1BalloonGame.animFrameId) {
      cancelAnimationFrame(v21v1BalloonGame.animFrameId);
      v21v1BalloonGame.animFrameId = null;
    }
  }

  // 2. Ensure group chat pinned game slot is clean and not auto-playing
  const groupSlot = document.getElementById("v2-group-pinned-game-slot");
  if (groupSlot) {
    groupSlot.classList.add("hidden");
    groupSlot.innerHTML = "";
  }
  if (typeof stopBalloonGame === "function" && typeof balloonGameState !== "undefined" && balloonGameState && balloonGameState.isActive) {
    stopBalloonGame();
  }
  window.balloonGameDismissed = true;
  window.balloonGameAutoStarted = true;

  currentMatchTargetId = null;
  window.currentMatchTargetId = null;
  inCall = false;
  window.inCall = false;

  if (localStream) {
    localStream.getTracks().forEach((t) => t.stop());
    localStream = null;
  }
  if (typeof pendingAppShellReload !== "undefined" && pendingAppShellReload) {
    reloadAppShellSafely("deferred return to group");
    return;
  }
  window.isJoiningPrivateInvite = false;
  window.pendingV2InviteCode = null;
  try { sessionStorage.removeItem("hg_pending_invite"); } catch (e) { }
  if (el.searchStage) el.searchStage.classList.add("hidden");
  const groupStage = document.getElementById("v2-group-chat-stage");
  if (groupStage) groupStage.classList.remove("hidden");
  const chatDrawer = document.getElementById("v2-chat-drawer");
  if (chatDrawer) chatDrawer.classList.add("closed");
  if (el.chatDrawer) el.chatDrawer.classList.add("closed");
  if (el.localPip) el.localPip.classList.add("hidden");
  if (el.audioVisualizer) el.audioVisualizer.classList.add("hidden");
  updateTopHeaderRightIcons(false);

  const chatInputRow = document.getElementById("v2-chat-input-row");
  const discBar = document.getElementById("v2-chat-disconnected-bar");
  if (chatInputRow) chatInputRow.style.display = "";
  if (discBar) discBar.classList.add("hidden");

  const videoDisc = document.getElementById("v2-video-disc-overlay");
  if (videoDisc) videoDisc.classList.add("hidden");

  // Reset top bar peer status
  const peerDot = document.getElementById("v2-chat-peer-dot");
  const peerStatus = document.getElementById("v2-chat-peer-status-text");
  if (peerDot) peerDot.classList.remove("disc");
  if (peerStatus) peerStatus.textContent = "Private Chat";

  const prevMode = currentChatMode;
  currentChatMode = "text";
  updateStatus("idle", "In Group Chat");
  updateToolbarForMode("idle");
  ensureInputFieldsVisibility();
  scrollGroupFeedToBottom(false);

  if (socket && socket.connected) {
    // Explicitly unpair from 1v1 private call on server cleanly (no cooldown) and resume group broadcast
    socket.emit("leave_1v1_call");

    if (autoInvite && prevMode) {
      window.pendingAutoInviteMode = prevMode;
    } else {
      window.pendingAutoInviteMode = null;
    }
  }
}

function triggerDirect1v1Share(mode = "video") {
  closeV2CallDrawer();
  openV2ShareModal("direct_1v1", mode);
}

function toggleV2CallDrawer() {
  if (groupLockTimer) return;
  const backdrop = document.getElementById("v2-call-drawer-backdrop");
  if (!backdrop) return;
  if (backdrop.classList.contains("hidden")) {
    backdrop.classList.remove("hidden");
    backdrop.classList.add("open");
    if (typeof syncInviteButtonsCooldown === "function") {
      syncInviteButtonsCooldown();
    }
  } else {
    closeV2CallDrawer();
  }
}

function closeV2CallDrawer(event) {
  if (event && event.target && event.target.id !== "v2-call-drawer-backdrop" && !event.target.classList.contains("v2-drawer-close-btn") && !event.target.closest(".v2-drawer-close-btn")) {
    return;
  }
  const backdrop = document.getElementById("v2-call-drawer-backdrop");
  if (backdrop) {
    backdrop.classList.remove("open");
    backdrop.classList.add("hidden");
  }
}

function selectDrawerCallMode(mode) {
  if (groupLockTimer) return;
  const remainingSec = typeof getActiveInviteCooldownRemaining === "function" ? getActiveInviteCooldownRemaining() : 0;
  if (remainingSec > 0 && !window.__E2E_BYPASS_COOLDOWN__) {
    v2ShowToast(`⏳ Please wait ${remainingSec}s before sending another invite!`);
    return;
  }
  closeV2CallDrawer();
  request1v1CallInvite(mode);
}

// Window object bindings for all interactive handlers
window.promptEditNickname = promptEditNickname;
window.closeNicknameModal = closeNicknameModal;
window.saveNewNickname = saveNewNickname;
window.getNicknameCooldownRemainingMs = getNicknameCooldownRemainingMs;
window.formatNicknameCooldown = formatNicknameCooldown;
window.confirmAgeAndEnter = confirmAgeAndEnter;
window.request1v1CallInvite = request1v1CallInvite;
window.getActiveInviteCooldownRemaining = getActiveInviteCooldownRemaining;
window.clearActiveInviteCooldown = clearActiveInviteCooldown;
window.startActiveInviteCooldown = startActiveInviteCooldown;
window.syncClientCooldownRemaining = syncClientCooldownRemaining;
window.syncInviteButtonsCooldown = syncInviteButtonsCooldown;
window.saveMyRecentInviteId = saveMyRecentInviteId;
window.isMyRecentInviteId = isMyRecentInviteId;
window.renderCallInviteCard = renderCallInviteCard;
function startLudoGameNow(inviteId) {
  if (!socket || !socket.connected) {
    if (typeof v2ShowToast === "function") v2ShowToast("⚠️ Connecting to chat server...");
    return;
  }
  socket.emit("start_ludo_game_now", { inviteId });
}

window.startLudoGameNow = startLudoGameNow;
window.renderLudoInviteCard = renderLudoInviteCard;
window.renderLudoWinnerFeedCard = renderLudoWinnerFeedCard;
window.acceptCallInvite = acceptCallInvite;
window.startGroupLockCountdown = startGroupLockCountdown;
window.clearGroupLock = clearGroupLock;
window.startGroupMuteCountdown = startGroupMuteCountdown;
window.isGroupLocked = () => !!groupLockTimer;
window.sendGroupMessage = sendGroupMessage;
window.quickSendEmoji = quickSendEmoji;
window.quickSendReaction = quickSendReaction;
window.startReplyToMessage = startReplyToMessage;
window.cancelGroupReply = cancelGroupReply;
window.toggleGroupReactionPicker = toggleGroupReactionPicker;
window.dismissWelcomeKnowledgeCard = dismissWelcomeKnowledgeCard;
window.renderWelcomeKnowledgeCard = renderWelcomeKnowledgeCard;
window.renderViralCommunityCard = renderViralCommunityCard;
window.v2ReturnToGroupChat = v2ReturnToGroupChat;
window.toggleV2CallDrawer = toggleV2CallDrawer;
window.closeV2CallDrawer = closeV2CallDrawer;
window.selectDrawerCallMode = selectDrawerCallMode;
window.triggerDirectPlatformShare = triggerDirectPlatformShare;
window.triggerDirect1v1Share = triggerDirect1v1Share;
window.switchShare1v1Mode = switchShare1v1Mode;
window.handleStrangerDisconnected = handleStrangerDisconnected;
window.render1v1DiscoveryFeedCard = render1v1DiscoveryFeedCard;
window.requestInCallModeUpgrade = requestInCallModeUpgrade;
window.respondInCallModeUpgrade = respondInCallModeUpgrade;
window.executeInCallModeUpgrade = executeInCallModeUpgrade;

/* ==========================================================================
   Single Player Balloon Pop Mini-Game Engine (Sticky Docked, Web Audio, Levels)
   ========================================================================== */

const BALLOON_COLORS = [
  { name: "YELLOW", hex: "#facc15", label: "Yellow" },
  { name: "RED", hex: "#ef4444", label: "Red" },
  { name: "PINK", hex: "#ec4899", label: "Pink" },
  { name: "GREEN", hex: "#22c55e", label: "Green" },
  { name: "BLUE", hex: "#3b82f6", label: "Blue" },
  { name: "PURPLE", hex: "#a855f7", label: "Purple" }
];

const BALLOON_LEVEL_CONFIG = [
  { level: 1, speed: 65, targetColor: "YELLOW", targetPops: 5, colorHex: "#facc15" },
  { level: 2, speed: 88, targetColor: "RED", targetPops: 7, colorHex: "#ef4444" },
  { level: 3, speed: 115, targetColor: "PINK", targetPops: 9, colorHex: "#ec4899" },
  { level: 4, speed: 145, targetColor: "GREEN", targetPops: 12, colorHex: "#22c55e" },
  { level: 5, speed: 180, targetColor: "BLUE", targetPops: 15, colorHex: "#3b82f6" }
];

let balloonGameState = {
  isActive: false,
  isPaused: false,
  isAutoPausedByInput: false,
  level: 1,
  score: 0,
  hearts: 3,
  currentLevelPops: 0,
  targetColor: "YELLOW",
  targetColorHex: "#facc15",
  targetPopsNeeded: 5,
  speed: 65,
  streak: 1,
  soundEnabled: true,
  balloons: [],
  particles: [],
  floatingTexts: [],
  levelDividers: [],
  animationFrameId: null,
  lastFrameTime: 0,
  hasUserInteracted: false,
  autoMinimizeTimer: null,
  isMinimized: false,
  isLevelTransition: false,
  targetToBeat: 0,
  challengerName: "",
  beatAnnounced: false
};

let balloonAudioCtx = null;
function getBalloonAudioContext() {
  if (typeof getSharedAudioContext === "function") {
    const shared = getSharedAudioContext();
    if (shared) {
      if (shared.state === "suspended") shared.resume().catch(() => { });
      return shared;
    }
  }
  if (!balloonAudioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) balloonAudioCtx = new AudioContextClass();
  }
  if (balloonAudioCtx && balloonAudioCtx.state === "suspended") {
    balloonAudioCtx.resume().catch(() => { });
  }
  return balloonAudioCtx;
}

function playBalloonSynthSound(type) {
  if (!balloonGameState.soundEnabled) return;
  try {
    const ctx = getBalloonAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === "pop_correct") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(820, now + 0.08);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === "pop_wrong") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(90, now + 0.15);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === "levelup") {
      const notes = [523.25, 659.25, 783.99, 1046.50];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + (i * 0.06);
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.25, start);
        gain.gain.exponentialRampToValueAtTime(0.01, start + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.16);
      });
    } else if (type === "countdown_beep") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === "countdown_go") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, now);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (e) { }
}

function scheduleBalloonGameAutoStart() {
  if (window.balloonGameAutoStarted || window.balloonGameDismissed) return;
  try {
    const nowMs = Date.now();
    const dismissedUntil = Number(localStorage.getItem("hg_balloon_dismissed_until") || "0");
    const lastAutoAt = Number(localStorage.getItem("hg_balloon_last_auto_at") || "0");
    if ((dismissedUntil && nowMs < dismissedUntil) || (lastAutoAt && nowMs - lastAutoAt < 6 * 60 * 60 * 1000)) {
      window.balloonGameAutoStarted = true;
      return;
    }
  } catch (e) { }
  window.balloonGameAutoStarted = true;

  setTimeout(() => {
    const groupInput = document.getElementById("v2-group-input-field");
    const isTyping = groupInput && (document.activeElement === groupInput || (groupInput.value && groupInput.value.trim().length > 0));
    if (!window.balloonGameDismissed && !inCall && !currentMatchTargetId && !isTyping) {
      try { localStorage.setItem("hg_balloon_last_auto_at", String(Date.now())); } catch (e) { }
      initBalloonGame();
      ensureInputFieldsVisibility();
    }
  }, 6500);
}

function initBalloonGame() {
  const slot = document.getElementById("v2-group-pinned-game-slot");
  if (!slot) return;

  slot.innerHTML = `
    <div class="v2-game-card balloon-pop" id="v2-balloon-game-card">
      <div class="v2-game-header">
        <div class="v2-game-target-badge" id="v2-game-target-badge">
          <span class="v2-game-target-lbl">${window.t ? window.t("balloon.pop_lbl", "POP") : "POP"}</span>
          <span class="v2-game-target-dot" id="v2-game-target-dot" style="background:#facc15;"></span>
          <strong id="v2-game-target-name" style="color:#facc15;">${window.t ? window.t("balloon.color_yellow", "YELLOW") : "YELLOW"}</strong>
        </div>

        <div class="v2-game-meta-pills">
          <span class="v2-game-pill beat-target hidden" id="v2-game-beat-target-pill" title="${window.t ? window.t("balloon.target_to_beat", "Target to beat") : "Target to beat"}">
            <i class="fa-solid fa-bullseye"></i> ${window.t ? window.t("balloon.beat_lbl", "Beat:") : "Beat:"} <span id="v2-game-beat-target-num">0</span>
          </span>
          <span class="v2-game-pill level" id="v2-game-level-pill">
            <i class="fa-solid fa-bolt"></i> ${window.t ? window.t("balloon.lvl_short", "Lvl") : "Lvl"} <span id="v2-game-level-num">1</span>
          </span>
          <span class="v2-game-pill score" id="v2-game-score-pill">
            <i class="fa-solid fa-star"></i> <span id="v2-game-score-num">0</span>
          </span>
          <div class="v2-game-hearts" id="v2-game-hearts" title="${window.t ? window.t("balloon.lives", "Lives") : "Lives"}">
            <span class="heart" id="v2-heart-1">❤️</span>
            <span class="heart" id="v2-heart-2">❤️</span>
            <span class="heart" id="v2-heart-3">❤️</span>
          </div>
        </div>

        <div class="v2-game-ctrls">
          <button class="v2-game-ctrl-btn stop" id="v2-game-stop-btn" onclick="stopBalloonGame()" title="${window.t ? window.t("balloon.stop_exit", "Stop & Exit Game") : "Stop & Exit Game"}">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <div class="v2-game-countdown-overlay hidden" id="v2-game-countdown-overlay">
        <div class="v2-game-countdown-box" id="v2-game-countdown-text">3</div>
      </div>

      <div class="v2-game-paused-overlay hidden" id="v2-game-paused-overlay">
        <div class="v2-game-paused-title">
          <i class="fa-solid fa-circle-pause"></i> ${window.t ? window.t("balloon.paused", "PAUSED") : "PAUSED"}
        </div>
        <div class="v2-game-paused-subtitle">
          ${window.t ? window.t("balloon.paused_sub", 'Level <strong id="v2-game-paused-lvl">1</strong> • Score <strong id="v2-game-paused-score">0</strong>') : 'Level <strong id="v2-game-paused-lvl">1</strong> • Score <strong id="v2-game-paused-score">0</strong>'}
        </div>
        <button class="v2-btn-resume" onclick="resumeBalloonGame()">
          <i class="fa-solid fa-play"></i> ${window.t ? window.t("balloon.resume", "Resume") : "Resume"}
        </button>
      </div>

      <div class="v2-game-level-up-banner hidden" id="v2-game-levelup-banner">
        <div class="v2-levelup-box">
          <div class="v2-levelup-headline" id="v2-levelup-headline">🎉 LEVEL 1 CLEARED!</div>
          <div class="v2-levelup-sub">${window.t ? window.t("balloon.get_ready_pop", 'Get Ready: POP <strong id="v2-levelup-color" style="color: #ef4444;">RED</strong> 🎯') : 'Get Ready: POP <strong id="v2-levelup-color" style="color: #ef4444;">RED</strong> 🎯'}</div>
        </div>
      </div>

      <div class="v2-game-track-container" id="v2-game-track-container">
        <canvas id="v2-balloon-game-canvas" class="v2-balloon-canvas"></canvas>
      </div>

      <!-- Dedicated Controls & Status Footer (Below Canvas Track - Zero Obstruction to Balloons) -->
      <div class="v2-game-footer">
        <span class="v2-game-footer-hint"><i class="fa-regular fa-hand-pointer"></i> ${window.t ? window.t("balloon.tap_matching", "Tap matching balloons") : "Tap matching balloons"}</span>
        <div class="v2-game-bottom-ctrls">
          <button class="v2-game-mini-ctrl-btn" id="v2-game-pause-btn" onclick="toggleBalloonGamePause()" title="${window.t ? window.t("balloon.pause_resume", "Pause/Resume Game") : "Pause/Resume Game"}">
            <i class="fa-solid fa-pause"></i>
          </button>
          <button class="v2-game-mini-ctrl-btn" id="v2-game-sound-btn" onclick="toggleBalloonGameSound()" title="${window.t ? window.t("balloon.sound_toggle", "Sound On/Off") : "Sound On/Off"}">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>

      <div class="v2-game-over-overlay hidden" id="v2-game-over-overlay">
        <!-- Top-Right Close Icon -->
        <button class="v2-game-over-close-btn close-game" id="v2-game-over-close-btn" onclick="dismissBalloonGame()" title="${window.t ? window.t("balloon.close_game", "Close Game") : "Close Game"}">
          <i class="fa-solid fa-xmark"></i>
        </button>

        <div class="v2-game-over-content">
          <div class="v2-game-over-title">${window.t ? window.t("balloon.popped_out", "💥 POPPED OUT!") : "💥 POPPED OUT!"}</div>
          <div class="v2-game-over-stats">
            <span>${window.t ? window.t("balloon.score_label", "Score:") : "Score:"} <strong id="v2-game-final-score">0</strong></span>
            <span>${window.t ? window.t("balloon.reached_label", "Reached:") : "Reached:"} <strong id="v2-game-final-level">${window.t ? window.t("balloon.level_n", "Level {{n}}", { n: 1 }) : "Level 1"}</strong></span>
          </div>
          <div class="v2-game-over-actions">
            <button class="v2-btn-game-action play-again" onclick="restartBalloonGame()">
              <i class="fa-solid fa-rotate-right"></i> ${window.t ? window.t("balloon.play_again", "Play Again") : "Play Again"}
            </button>
            <button class="v2-btn-game-action share-group" onclick="shareBalloonScoreInGroup()">
              <i class="fa-solid fa-comment-dots"></i> ${window.t ? window.t("balloon.post_score", "Post Score in Group") : "Post Score in Group"}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  slot.classList.remove("hidden");
  balloonGameState.isMinimized = false;
  scrollGroupFeedToBottom(false);
  setTimeout(() => scrollGroupFeedToBottom(false), 50);

  // Auto-pause when user focuses group input field to type
  const groupInputField = document.getElementById("v2-group-input-field");
  if (groupInputField && !groupInputField._balloonPauseBound) {
    groupInputField._balloonPauseBound = true;
    groupInputField.addEventListener("focus", () => {
      if (balloonGameState.isActive && !balloonGameState.isPaused && !balloonGameState.isMinimized) {
        pauseBalloonGame(true);
      }
    });
  }

  setupBalloonCanvas();
  updateBalloonGameUI();
  startBalloonGameCountdown();
}

function setupBalloonCanvas() {
  const canvas = document.getElementById("v2-balloon-game-canvas");
  const container = document.getElementById("v2-game-track-container");
  if (!canvas || !container) return;

  const rect = container.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(300, rect.width) * dpr;
  canvas.height = 78 * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  canvas.addEventListener("pointerdown", handleBalloonCanvasTouch);
}

function startBalloonGameCountdown() {
  const overlay = document.getElementById("v2-game-countdown-overlay");
  const countText = document.getElementById("v2-game-countdown-text");
  if (!overlay || !countText) return;

  overlay.classList.remove("hidden");
  let count = 3;
  countText.textContent = count;
  playBalloonSynthSound("countdown_beep");

  const interval = setInterval(() => {
    count--;
    if (count > 0) {
      countText.textContent = count;
      playBalloonSynthSound("countdown_beep");
    } else if (count === 0) {
      countText.textContent = window.t ? window.t("balloon.go", "GO!") : "GO!";
      playBalloonSynthSound("countdown_go");
    } else {
      clearInterval(interval);
      overlay.classList.add("hidden");
      startBalloonGameLoop();
    }
  }, 750);
}

function resetBalloonGameState() {
  const cfg = BALLOON_LEVEL_CONFIG[0];
  balloonGameState.level = 1;
  balloonGameState.score = 0;
  balloonGameState.hearts = 3;
  balloonGameState.currentLevelPops = 0;
  balloonGameState.targetColor = cfg.targetColor;
  balloonGameState.targetColorHex = cfg.colorHex;
  balloonGameState.targetPopsNeeded = cfg.targetPops;
  balloonGameState.speed = cfg.speed;
  balloonGameState.streak = 1;
  balloonGameState.balloons = [];
  balloonGameState.particles = [];
  balloonGameState.floatingTexts = [];
  balloonGameState.levelDividers = [];
  balloonGameState.hasUserInteracted = false;
  balloonGameState.isActive = true;
  balloonGameState.isPaused = false;
  balloonGameState.isAutoPausedByInput = false;
  balloonGameState.beatAnnounced = false;

  updateBalloonGameUI();
}

function updateBalloonGameUI() {
  const targetDot = document.getElementById("v2-game-target-dot");
  const targetName = document.getElementById("v2-game-target-name");
  const targetBadge = document.getElementById("v2-game-target-badge");
  const scoreNum = document.getElementById("v2-game-score-num");
  const levelNum = document.getElementById("v2-game-level-num");

  if (targetDot) {
    targetDot.style.background = balloonGameState.targetColorHex;
    targetDot.style.color = balloonGameState.targetColorHex;
  }
  if (targetName) {
    const colorKey = "balloon.color_" + String(balloonGameState.targetColor || "").toLowerCase();
    targetName.textContent = window.t ? window.t(colorKey, balloonGameState.targetColor) : balloonGameState.targetColor;
    targetName.style.color = balloonGameState.targetColorHex;
  }
  if (targetBadge) {
    targetBadge.style.boxShadow = `0 0 10px ${balloonGameState.targetColorHex}40`;
  }
  if (scoreNum) scoreNum.textContent = balloonGameState.score;
  if (levelNum) levelNum.textContent = balloonGameState.level;

  const beatPill = document.getElementById("v2-game-beat-target-pill");
  if (beatPill) {
    if (balloonGameState.targetToBeat && balloonGameState.targetToBeat > 0) {
      beatPill.classList.remove("hidden");
      if (balloonGameState.score > balloonGameState.targetToBeat) {
        beatPill.classList.add("beaten");
        beatPill.innerHTML = `<i class="fa-solid fa-trophy"></i> ${window.t ? window.t("balloon.beaten", "Beaten!") : "Beaten!"}`;
      } else {
        beatPill.classList.remove("beaten");
        beatPill.innerHTML = `<i class="fa-solid fa-bullseye"></i> ${window.t ? window.t("balloon.beat_lbl", "Beat:") : "Beat:"} <span id="v2-game-beat-target-num">${balloonGameState.targetToBeat}</span>`;
      }
    } else {
      beatPill.classList.add("hidden");
    }
  }

  for (let i = 1; i <= 3; i++) {
    const heartEl = document.getElementById(`v2-heart-${i}`);
    if (heartEl) {
      if (i <= balloonGameState.hearts) {
        heartEl.classList.remove("lost");
      } else {
        heartEl.classList.add("lost");
      }
    }
  }

  const chipScore = document.getElementById("v2-chip-score");
  const chipLevel = document.getElementById("v2-chip-level");
  if (chipScore) chipScore.textContent = balloonGameState.score;
  if (chipLevel) chipLevel.textContent = `Lvl ${balloonGameState.level}`;
}

function startBalloonGameLoop() {
  resetBalloonGameState();
  balloonGameState.lastFrameTime = performance.now();
  if (balloonGameState.animationFrameId) cancelAnimationFrame(balloonGameState.animationFrameId);
  balloonGameState.animationFrameId = requestAnimationFrame(balloonGameTick);
}

function balloonGameTick(timestamp) {
  if (!balloonGameState.isActive || balloonGameState.isPaused) {
    balloonGameState.animationFrameId = null;
    return;
  }

  const dt = Math.min(0.1, (timestamp - balloonGameState.lastFrameTime) / 1000);
  balloonGameState.lastFrameTime = timestamp;

  const canvas = document.getElementById("v2-balloon-game-canvas");
  if (canvas) {
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, width, height);

    // 1. If not in level transition break, spawn and advance balloons
    if (!balloonGameState.isLevelTransition) {
      maybeSpawnBalloon(width, height);

      // 2. Update & Draw Balloons
      for (let i = balloonGameState.balloons.length - 1; i >= 0; i--) {
        const b = balloonGameState.balloons[i];
        b.x -= balloonGameState.speed * dt;
        drawBalloon(ctx, b);

        if (b.x < -40) {
          balloonGameState.balloons.splice(i, 1);
        }
      }
    } else {
      // Transition break (2.2s rest): render balloons statically
      for (let i = 0; i < balloonGameState.balloons.length; i++) {
        drawBalloon(ctx, balloonGameState.balloons[i]);
      }
    }

    // 3. Update & Draw Level Divider Checkpoint Ribbons
    for (let i = balloonGameState.levelDividers.length - 1; i >= 0; i--) {
      const d = balloonGameState.levelDividers[i];
      d.x -= balloonGameState.speed * dt;
      drawLevelDivider(ctx, d, height);

      // Trigger ambient glow when divider crosses center
      if (!d.passedCenter && d.x <= (width / 2)) {
        d.passedCenter = true;
        const track = document.getElementById("v2-game-track-container");
        if (track) {
          track.style.borderColor = `${d.colorHex}90`;
          track.style.boxShadow = `inset 0 0 16px ${d.colorHex}35, 0 0 12px ${d.colorHex}25`;
        }
      }

      if (d.x < -200) {
        balloonGameState.levelDividers.splice(i, 1);
      }
    }

    // 4. Update & Draw Particles
    for (let i = balloonGameState.particles.length - 1; i >= 0; i--) {
      const p = balloonGameState.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.alpha -= 1.8 * dt;

      if (p.alpha <= 0) {
        balloonGameState.particles.splice(i, 1);
      } else {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 4. Update & Draw Floating Score Texts
    for (let i = balloonGameState.floatingTexts.length - 1; i >= 0; i--) {
      const ft = balloonGameState.floatingTexts[i];
      ft.y -= 30 * dt;
      ft.alpha -= 1.5 * dt;

      if (ft.alpha <= 0) {
        balloonGameState.floatingTexts.splice(i, 1);
      } else {
        ctx.save();
        ctx.globalAlpha = Math.max(0, ft.alpha);
        ctx.fillStyle = ft.color;
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }
    }
  }

  balloonGameState.animationFrameId = requestAnimationFrame(balloonGameTick);
}

function maybeSpawnBalloon(canvasWidth, canvasHeight) {
  const minSpacing = 75;
  const lastBalloon = balloonGameState.balloons[balloonGameState.balloons.length - 1];

  if (!lastBalloon || (canvasWidth - lastBalloon.x) >= minSpacing) {
    let chosenColor;
    if (Math.random() < 0.40) {
      chosenColor = BALLOON_COLORS.find(c => c.name === balloonGameState.targetColor) || BALLOON_COLORS[0];
    } else {
      const otherColors = BALLOON_COLORS.filter(c => c.name !== balloonGameState.targetColor);
      chosenColor = otherColors[Math.floor(Math.random() * otherColors.length)];
    }

    const yCenter = (canvasHeight / 2) + ((Math.random() - 0.5) * 14);

    balloonGameState.balloons.push({
      x: canvasWidth + 25,
      y: yCenter,
      radiusX: 18,
      radiusY: 22,
      color: chosenColor,
      wobbleOffset: Math.random() * Math.PI * 2
    });
  }
}

function drawBalloon(ctx, b) {
  ctx.save();
  const x = b.x;
  const y = b.y;
  const rx = b.radiusX;
  const ry = b.radiusY;

  // Dangler String
  ctx.beginPath();
  ctx.moveTo(x, y + ry);
  ctx.quadraticCurveTo(x + 5, y + ry + 8, x - 2, y + ry + 16);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Balloon Knot
  ctx.beginPath();
  ctx.moveTo(x - 3, y + ry);
  ctx.lineTo(x + 3, y + ry);
  ctx.lineTo(x, y + ry + 4);
  ctx.fillStyle = b.color.hex;
  ctx.fill();

  // Balloon Body Oval with glossy radial gradient
  const grad = ctx.createRadialGradient(x - rx * 0.35, y - ry * 0.35, 2, x, y, ry * 1.1);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.25, b.color.hex);
  grad.addColorStop(1, b.color.hex);
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.shadowColor = b.color.hex;
  ctx.shadowBlur = 10;
  ctx.fill();

  ctx.restore();
}

function handleBalloonCanvasTouch(e) {
  if (!balloonGameState.isActive || balloonGameState.isPaused) return;
  e.preventDefault();

  const canvas = document.getElementById("v2-balloon-game-canvas");
  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();
  const clientX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
  const clientY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0);

  const clickX = clientX - rect.left;
  const clickY = clientY - rect.top;

  balloonGameState.hasUserInteracted = true;
  if (balloonGameState.autoMinimizeTimer) clearTimeout(balloonGameState.autoMinimizeTimer);

  for (let i = balloonGameState.balloons.length - 1; i >= 0; i--) {
    const b = balloonGameState.balloons[i];
    const dx = clickX - b.x;
    const dy = clickY - b.y;
    const distSq = (dx * dx) / (b.radiusX * b.radiusX) + (dy * dy) / (b.radiusY * b.radiusY);

    if (distSq <= 1.25) {
      const isTarget = (b.color.name === balloonGameState.targetColor);
      balloonGameState.balloons.splice(i, 1);

      if (isTarget) {
        const points = 10 * balloonGameState.streak;
        balloonGameState.score += points;
        balloonGameState.streak = Math.min(4, balloonGameState.streak + 1);
        balloonGameState.currentLevelPops++;

        playBalloonSynthSound("pop_correct");
        spawnPopParticles(b.x, b.y, b.color.hex);
        spawnFloatingText(b.x, b.y - 10, `+${points}`, "#facc15");

        if (balloonGameState.targetToBeat && balloonGameState.score > balloonGameState.targetToBeat && !balloonGameState.beatAnnounced) {
          balloonGameState.beatAnnounced = true;
          playBalloonSynthSound("levelup");
          spawnFloatingText(b.x, b.y - 28, window.t ? window.t("balloon.beaten_badge", "👑 BEATEN!") : "👑 BEATEN!", "#22c55e");
          if (typeof v2ShowToast === "function") {
            v2ShowToast(window.t ? window.t("balloon.beat_toast", "🎉 Awesome! You beat {{name}}'s score with {{pts}} pts!", { name: escapeHtml(balloonGameState.challengerName), pts: balloonGameState.score }) : `🎉 Awesome! You beat ${escapeHtml(balloonGameState.challengerName)}'s score with ${balloonGameState.score} pts!`);
          }
        }

        if (balloonGameState.currentLevelPops >= balloonGameState.targetPopsNeeded) {
          advanceBalloonGameLevel();
        }
      } else {
        balloonGameState.hearts--;
        balloonGameState.streak = 1;
        balloonGameState.score = Math.max(0, balloonGameState.score - 5);

        playBalloonSynthSound("pop_wrong");
        spawnPopParticles(b.x, b.y, "#ef4444");
        spawnFloatingText(b.x, b.y - 10, "-5 💔", "#ef4444");

        if (balloonGameState.hearts <= 0) {
          endBalloonGameOver();
          return;
        }
      }

      updateBalloonGameUI();
      break;
    }
  }
}

function spawnPopParticles(x, y, color) {
  for (let i = 0; i < 9; i++) {
    const angle = (Math.PI * 2 * i) / 9 + (Math.random() * 0.4);
    const speed = 40 + Math.random() * 70;
    balloonGameState.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color,
      size: 2.5 + Math.random() * 2,
      alpha: 1.0
    });
  }
}

function spawnFloatingText(x, y, text, color) {
  balloonGameState.floatingTexts.push({
    x,
    y,
    text,
    color,
    alpha: 1.0
  });
}

function advanceBalloonGameLevel() {
  const completedLevel = balloonGameState.level;
  balloonGameState.level++;
  balloonGameState.currentLevelPops = 0;
  balloonGameState.isLevelTransition = true;

  const nextConfig = BALLOON_LEVEL_CONFIG[balloonGameState.level - 1] || {
    level: balloonGameState.level,
    speed: Math.min(240, 180 + (balloonGameState.level - 5) * 20),
    targetColor: BALLOON_COLORS[(balloonGameState.level - 1) % BALLOON_COLORS.length].name,
    colorHex: BALLOON_COLORS[(balloonGameState.level - 1) % BALLOON_COLORS.length].hex,
    targetPops: 15 + (balloonGameState.level - 5) * 3
  };

  balloonGameState.targetColor = nextConfig.targetColor;
  balloonGameState.targetColorHex = nextConfig.colorHex;
  balloonGameState.targetPopsNeeded = nextConfig.targetPops;
  balloonGameState.speed = nextConfig.speed;

  playBalloonSynthSound("levelup");

  // Reset conveyor balloons so new level starts fresh after the rest break
  balloonGameState.balloons = [];
  balloonGameState.levelDividers = [];

  // Show Centered Level Up Celebration Banner (2.2s Rest Break)
  const banner = document.getElementById("v2-game-levelup-banner");
  const headline = document.getElementById("v2-levelup-headline");
  const colorSpan = document.getElementById("v2-levelup-color");

  if (banner) {
    if (headline) headline.textContent = window.t ? window.t("balloon.level_cleared", "🎉 LEVEL {{n}} CLEARED!", { n: completedLevel }) : `🎉 LEVEL ${completedLevel} CLEARED!`;
    if (colorSpan) {
      const nextColorKey = "balloon.color_" + String(nextConfig.targetColor || "").toLowerCase();
      colorSpan.textContent = window.t ? window.t(nextColorKey, nextConfig.targetColor) : nextConfig.targetColor;
      colorSpan.style.color = nextConfig.colorHex;
    }
    banner.classList.remove("hidden");
  }

  // Ambient glow pulse on track container
  const track = document.getElementById("v2-game-track-container");
  if (track) {
    track.style.borderColor = `${nextConfig.colorHex}90`;
    track.style.boxShadow = `inset 0 0 20px ${nextConfig.colorHex}40, 0 0 14px ${nextConfig.colorHex}30`;
  }

  updateBalloonGameUI();

  // 2.2 seconds breathing break
  setTimeout(() => {
    balloonGameState.isLevelTransition = false;
    if (banner) banner.classList.add("hidden");
    balloonGameState.lastFrameTime = performance.now();
  }, 2200);
}

function stopBalloonGame() {
  endBalloonGameOver(window.t ? window.t("balloon.game_stopped", "💥 GAME STOPPED") : "💥 GAME STOPPED");
}

function endBalloonGameOver(customTitle) {
  if (!customTitle) customTitle = window.t ? window.t("balloon.popped_out", "💥 POPPED OUT!") : "💥 POPPED OUT!";
  balloonGameState.isActive = false;
  if (balloonGameState.animationFrameId) {
    cancelAnimationFrame(balloonGameState.animationFrameId);
    balloonGameState.animationFrameId = null;
  }

  const overlay = document.getElementById("v2-game-over-overlay");
  const titleEl = overlay ? overlay.querySelector(".v2-game-over-title") : null;
  const finalScore = document.getElementById("v2-game-final-score");
  const finalLevel = document.getElementById("v2-game-final-level");

  let displayTitle = customTitle;
  if (balloonGameState.targetToBeat && balloonGameState.score > balloonGameState.targetToBeat) {
    displayTitle = window.t
      ? window.t("balloon.you_beat", "👑 YOU BEAT {{name}}!", { name: escapeHtml(balloonGameState.challengerName).toUpperCase() })
      : `👑 YOU BEAT ${escapeHtml(balloonGameState.challengerName).toUpperCase()}!`;
  }

  if (titleEl) titleEl.textContent = displayTitle;
  if (finalScore) finalScore.textContent = balloonGameState.score;
  if (finalLevel) finalLevel.textContent = window.t ? window.t("balloon.level_n", "Level {{n}}", { n: balloonGameState.level }) : `Level ${balloonGameState.level}`;
  if (overlay) overlay.classList.remove("hidden");

  if (balloonGameState.score > 0 && typeof socket !== "undefined" && socket && socket.connected) {
    socket.emit("update_balloon_high_score", { score: balloonGameState.score });
  }
}

function restartBalloonGame() {
  const overlay = document.getElementById("v2-game-over-overlay");
  if (overlay) overlay.classList.add("hidden");
  startBalloonGameCountdown();
}

function shareBalloonScoreInGroup() {
  if (typeof socket !== "undefined" && socket && socket.connected) {
    let text;
    if (balloonGameState.targetToBeat && balloonGameState.score > balloonGameState.targetToBeat) {
      text = `🎈 Just scored ${balloonGameState.score} points reaching Level ${balloonGameState.level} in Pop Color Balloon (beat ${balloonGameState.challengerName})! Can anyone beat me? ⚡`;
    } else {
      text = `🎈 Just scored ${balloonGameState.score} points reaching Level ${balloonGameState.level} in Pop Color Balloon! Can anyone beat me? ⚡`;
    }
    socket.emit("send_group_msg", {
      text,
      gameScore: {
        game: "Pop Color Balloon",
        score: balloonGameState.score,
        level: balloonGameState.level,
        beatChallenger: (balloonGameState.targetToBeat && balloonGameState.score > balloonGameState.targetToBeat) ? balloonGameState.challengerName : null
      }
    });
  }
}

function toggleBalloonGameSound() {
  balloonGameState.soundEnabled = !balloonGameState.soundEnabled;
  const btn = document.getElementById("v2-game-sound-btn");
  if (btn) {
    btn.innerHTML = balloonGameState.soundEnabled
      ? '<i class="fa-solid fa-volume-high"></i>'
      : '<i class="fa-solid fa-volume-xmark" style="color:#ef4444;"></i>';
  }
}

function minimizeBalloonGame() {
  balloonGameState.isMinimized = true;
  balloonGameState.isPaused = true;
  const card = document.getElementById("v2-balloon-game-card");
  const chip = document.getElementById("v2-game-minimized-chip");

  if (card) card.classList.add("hidden");
  if (chip) chip.classList.remove("hidden");
}

function expandBalloonGame() {
  balloonGameState.isMinimized = false;
  balloonGameState.isPaused = false;
  balloonGameState.hasUserInteracted = true;
  const card = document.getElementById("v2-balloon-game-card");
  const chip = document.getElementById("v2-game-minimized-chip");

  if (chip) chip.classList.add("hidden");
  if (card) card.classList.remove("hidden");

  balloonGameState.lastFrameTime = performance.now();
  if (balloonGameState.isActive) {
    if (balloonGameState.animationFrameId) cancelAnimationFrame(balloonGameState.animationFrameId);
    balloonGameState.animationFrameId = requestAnimationFrame(balloonGameTick);
  }
}

function dismissBalloonGame() {
  window.balloonGameDismissed = true;
  try { localStorage.setItem("hg_balloon_dismissed_until", String(Date.now() + 24 * 60 * 60 * 1000)); } catch (e) { }
  balloonGameState.isActive = false;
  if (balloonGameState.autoMinimizeTimer) {
    clearTimeout(balloonGameState.autoMinimizeTimer);
    balloonGameState.autoMinimizeTimer = null;
  }
  if (balloonGameState.animationFrameId) {
    cancelAnimationFrame(balloonGameState.animationFrameId);
    balloonGameState.animationFrameId = null;
  }
  const slot = document.getElementById("v2-group-pinned-game-slot");
  if (slot) {
    slot.classList.add("hidden");
    slot.innerHTML = "";
    scrollGroupFeedToBottom(false);
  }
}

function toggleBalloonGamePause() {
  if (!balloonGameState.isActive) return;
  if (balloonGameState.isPaused) {
    resumeBalloonGame();
  } else {
    pauseBalloonGame(false);
  }
}

function pauseBalloonGame(isAutoPaused = false) {
  if (!balloonGameState.isActive || balloonGameState.isPaused) return;
  balloonGameState.isPaused = true;
  balloonGameState.isAutoPausedByInput = isAutoPaused;
  balloonGameState.hasUserInteracted = true;

  if (balloonGameState.autoMinimizeTimer) {
    clearTimeout(balloonGameState.autoMinimizeTimer);
    balloonGameState.autoMinimizeTimer = null;
  }

  if (balloonGameState.animationFrameId) {
    cancelAnimationFrame(balloonGameState.animationFrameId);
    balloonGameState.animationFrameId = null;
  }

  const pauseBtn = document.getElementById("v2-game-pause-btn");
  if (pauseBtn) {
    pauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    pauseBtn.title = "Resume Game";
  }

  const pausedOverlay = document.getElementById("v2-game-paused-overlay");
  const pausedLvl = document.getElementById("v2-game-paused-lvl");
  const pausedScore = document.getElementById("v2-game-paused-score");
  if (pausedLvl) pausedLvl.textContent = balloonGameState.level;
  if (pausedScore) pausedScore.textContent = balloonGameState.score;
  if (pausedOverlay) pausedOverlay.classList.remove("hidden");
}

function resumeBalloonGame() {
  if (!balloonGameState.isActive || !balloonGameState.isPaused) return;
  balloonGameState.isPaused = false;
  balloonGameState.isAutoPausedByInput = false;
  balloonGameState.hasUserInteracted = true;

  if (balloonGameState.autoMinimizeTimer) {
    clearTimeout(balloonGameState.autoMinimizeTimer);
    balloonGameState.autoMinimizeTimer = null;
  }

  const pauseBtn = document.getElementById("v2-game-pause-btn");
  if (pauseBtn) {
    pauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    pauseBtn.title = "Pause Game";
  }

  const pausedOverlay = document.getElementById("v2-game-paused-overlay");
  if (pausedOverlay) pausedOverlay.classList.add("hidden");

  balloonGameState.lastFrameTime = performance.now();
  if (balloonGameState.animationFrameId) {
    cancelAnimationFrame(balloonGameState.animationFrameId);
    balloonGameState.animationFrameId = null;
  }
  balloonGameState.animationFrameId = requestAnimationFrame(balloonGameTick);
}

function toggleBalloonGameFromDock() {
  const slot = document.getElementById("v2-group-pinned-game-slot");
  const card = document.getElementById("v2-balloon-game-card");

  // If game is not active or slot is hidden/empty:
  if (!balloonGameState.isActive || !slot || slot.classList.contains("hidden") || !card) {
    window.balloonGameDismissed = false;
    initBalloonGame();
    return;
  }

  // If game is minimized: expand and resume
  if (balloonGameState.isMinimized) {
    expandBalloonGame();
    return;
  }

  // If game is paused: resume
  if (balloonGameState.isPaused) {
    resumeBalloonGame();
    return;
  }

  // Otherwise, toggle minimize
  minimizeBalloonGame();
}

function launchBalloonGameFromDrawer() {
  if (typeof closeV2CallDrawer === "function") {
    closeV2CallDrawer();
  }
  window.balloonGameDismissed = false;
  balloonGameState.hasUserInteracted = true;
  balloonGameState.targetToBeat = 0;
  balloonGameState.challengerName = "";
  balloonGameState.beatAnnounced = false;
  initBalloonGame();
  const slot = document.getElementById("v2-group-pinned-game-slot");
  if (slot) {
    slot.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function launchBalloonGameWithTarget(targetScore, challengerName) {
  if (typeof closeV2CallDrawer === "function") {
    closeV2CallDrawer();
  }
  window.balloonGameDismissed = false;
  balloonGameState.targetToBeat = parseInt(targetScore, 10) || 0;
  balloonGameState.challengerName = challengerName || "Stranger";
  balloonGameState.beatAnnounced = false;
  balloonGameState.hasUserInteracted = true;
  initBalloonGame();
  const slot = document.getElementById("v2-group-pinned-game-slot");
  if (slot) {
    slot.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  if (typeof v2ShowToast === "function") {
    v2ShowToast(`🎯 Challenge Accepted! Beat ${targetScore} pts by ${challengerName}!`);
  }
}

window.scheduleBalloonGameAutoStart = scheduleBalloonGameAutoStart;
window.initBalloonGame = initBalloonGame;
window.restartBalloonGame = restartBalloonGame;
window.shareBalloonScoreInGroup = shareBalloonScoreInGroup;
window.toggleBalloonGameSound = toggleBalloonGameSound;
window.toggleBalloonGamePause = toggleBalloonGamePause;
window.pauseBalloonGame = pauseBalloonGame;
window.resumeBalloonGame = resumeBalloonGame;
window.stopBalloonGame = stopBalloonGame;
window.launchBalloonGameFromDrawer = launchBalloonGameFromDrawer;
window.launchBalloonGameWithTarget = launchBalloonGameWithTarget;
window.toggleBalloonGameFromDock = toggleBalloonGameFromDock;
window.dismissBalloonGame = dismissBalloonGame;
window.advanceBalloonGameLevel = advanceBalloonGameLevel;
window.balloonGameState = balloonGameState;

/* ==========================================================================
   1v1 PRIVATE CHAT MINI-GAMES ENGAGEMENT ENGINE
   ========================================================================== */

let v2GamePromptState = {
  active: false,
  gameType: null,
  cardElement: null
};

let v2RpsState = {
  active: false,
  round: 1,
  maxRounds: 3,
  localScore: 0,
  remoteScore: 0,
  localMove: null,
  remoteMove: null,
  timerInterval: null,
  roundSecondsLeft: 10,
  resolved: false
};

const V2_BALLOON_PALETTE = [
  { name: "YELLOW", hex: "#facc15" },
  { name: "RED", hex: "#ef4444" },
  { name: "BLUE", hex: "#3b82f6" },
  { name: "GREEN", hex: "#22c55e" },
  { name: "PURPLE", hex: "#a855f7" }
];

let v21v1BalloonGame = {
  active: false,
  secondsLeft: 100,
  timerInterval: null,
  localScore: 0,
  remoteScore: 0,
  targetColorIndex: 0,
  targetColor: "YELLOW",
  targetColorHex: "#facc15",
  targetPopsCount: 0,
  balloons: [],
  particles: [],
  floatingTexts: [],
  canvas: null,
  ctx: null,
  animFrameId: null,
  lastFrameTime: 0,
  lastSyncTime: 0
};

function reset1v1GamePacing() {
  v2GamesPrompted = { rps: false, balloon: false };
  v2RpsDeclined = false;
  v2RpsMatchCompleted = false;
  v2RpsCompletedAtMsg = -1;
  last15CardInjectedAtMsg = -1;
  last12CardInjectedAtMsg = -1;
  v21v1BalloonResultPosted = false;
  dismiss1v1GamePrompt(true);
  dismiss1v1GameDock(false);
  const pendingPill = document.getElementById("v2-game-pending-invite-pill");
  if (pendingPill) pendingPill.remove();
}

function render1v1GamePromptCard(gameType) {
  if (!el.chatMessages) {
    el.chatMessages = document.getElementById("v2-chat-messages") || document.getElementById("chat-messages");
  }
  if (!el.chatMessages) return;

  // If dock already has an active game, don't interrupt
  if (v2RpsState.active || (v21v1BalloonGame && v21v1BalloonGame.active)) return;
  // If a prompt card is already active, dismiss it first
  if (v2GamePromptState.active && v2GamePromptState.cardElement) {
    dismiss1v1GamePrompt(true);
  }

  const partnerName = currentStrangerPartnerName || "Stranger";
  const isRps = gameType === "rps";

  const card = document.createElement("div");
  card.className = "v2-game-prompt-card";
  card.id = `v2-game-prompt-${gameType}`;

  let previewGraphic = "";
  let promptTitle = "";
  let promptSub = "";

  if (isRps) {
    promptTitle = `Hey, wanna play Rock-Paper-Scissors with ${escapeHtml(partnerName)}?`;
    promptSub = "Best of 3 quick clash • 10s moves";
    previewGraphic = `
      <div class="v2-game-preview-card rps">
        <div class="v2-preview-header">
          <span class="v2-preview-tag">✊ Best of 3 Duel</span>
          <span class="v2-preview-timer">⏱️ 10s Moves</span>
        </div>
        <div class="v2-preview-rps-arena">
          <div class="v2-preview-hand left">✊</div>
          <div class="v2-preview-vs">VS</div>
          <div class="v2-preview-hand right">✌️</div>
        </div>
        <div class="v2-preview-moves-row">
          <span class="v2-preview-chip">✊ Rock</span>
          <span class="v2-preview-chip">✋ Paper</span>
          <span class="v2-preview-chip">✌️ Scissors</span>
        </div>
      </div>
    `;
  } else {
    promptTitle = `Hey, wanna play Balloon Pop with ${escapeHtml(partnerName)}?`;
    promptSub = "100s live balloon pop challenge • Tap to score!";
    previewGraphic = `
      <div class="v2-game-preview-card balloon">
        <div class="v2-preview-header">
          <span class="v2-preview-tag">🎯 POP TARGET</span>
          <span class="v2-preview-dot"></span>
          <span class="v2-preview-timer">⏱️ 100s Match</span>
        </div>
        <div class="v2-preview-balloon-track">
          <span class="v2-mini-balloon" style="color:#ef4444;">🎈</span>
          <span class="v2-mini-balloon pop-glow" style="color:#facc15;">🟡💥</span>
          <span class="v2-mini-balloon" style="color:#3b82f6;">🎈</span>
          <span class="v2-mini-balloon" style="color:#22c55e;">🎈</span>
          <span class="v2-mini-balloon" style="color:#a855f7;">🎈</span>
        </div>
        <div class="v2-preview-sub-hint">Tap floating balloons matching the target color!</div>
      </div>
    `;
  }

  card.innerHTML = `
    ${previewGraphic}
    <div class="v2-prompt-graphic-row" style="margin-bottom: 8px;">
      <div class="v2-prompt-text-block">
        <div class="v2-prompt-title">${promptTitle}</div>
        <div class="v2-prompt-sub">${promptSub}</div>
      </div>
    </div>
    <div class="v2-prompt-actions">
      <button class="v2-btn-prompt-no" onclick="handle1v1GamePromptDecline('${gameType}')">
        No
      </button>
      <button class="v2-btn-prompt-yes" onclick="handle1v1GamePromptAccept('${gameType}')">
        Play ⚡
      </button>
    </div>
  `;

  el.chatMessages.appendChild(card);
  v2GamePromptState = { active: true, gameType: gameType, cardElement: card };

  setTimeout(() => {
    if (el.chatMessages) el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
  }, 40);
}
window.appendSafetyWarningCard = appendSafetyWarningCard;

function handle1v1TypingAutoDismiss() {
  // Retained as no-op so typing in chat input never hides the game prompt;
  // user can explicitly tap "No" if they choose not to play.
}

function dismiss1v1GamePrompt(immediate = false) {
  if (!v2GamePromptState.cardElement) {
    v2GamePromptState.active = false;
    v2GamePromptState.gameType = null;
    return;
  }
  const card = v2GamePromptState.cardElement;
  v2GamePromptState.active = false;
  v2GamePromptState.gameType = null;
  v2GamePromptState.cardElement = null;

  if (immediate) {
    try { card.remove(); } catch (e) { }
  } else {
    card.classList.add("fade-out");
    setTimeout(() => {
      try { card.remove(); } catch (e) { }
    }, 280);
  }
}

function handle1v1GamePromptDecline(gameType) {
  dismiss1v1GamePrompt(false);
  if (gameType === "rps") {
    v2RpsDeclined = true;
  }
  console.log(`🙅 [1v1 Game] User declined proactive ${gameType} prompt.`);
}

function handle1v1GamePromptAccept(gameType) {
  dismiss1v1GamePrompt(false);
  send1v1GameInvite(gameType);
}

function send1v1GameInvite(gameType) {
  if (!inCall || !currentMatchTargetId) {
    if (typeof v2ShowToast === "function") {
      v2ShowToast("⚠️ Connect with a stranger first to play!");
    }
    return;
  }
  const partnerName = currentStrangerPartnerName || "Stranger";
  const gameTitle = gameType === "rps" ? "Rock-Paper-Scissors" : "Balloon Pop";

  const oldPill = document.getElementById("v2-game-pending-invite-pill");
  if (oldPill) oldPill.remove();

  const pendingPill = document.createElement("div");
  pendingPill.id = "v2-game-pending-invite-pill";
  pendingPill.className = "v2-system-card";
  pendingPill.style.cssText = "background: rgba(168, 85, 247, 0.15); border: 1px solid rgba(168, 85, 247, 0.35); color: #e9d5ff; padding: 8px 12px; border-radius: 12px; margin: 6px auto; font-size: 0.82rem; text-align: center;";
  pendingPill.innerHTML = `<span>⏳ Sent <strong>${gameTitle}</strong> invitation to ${escapeHtml(partnerName)}...</span>`;

  if (el.chatMessages) {
    el.chatMessages.appendChild(pendingPill);
    el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
  }

  const myNick = (typeof currentNickname !== "undefined" && currentNickname) ? currentNickname : "Stranger";
  socket.emit("signal", {
    targetId: currentMatchTargetId,
    signal: {
      type: "1v1_game_invite",
      gameType: gameType,
      senderName: myNick
    },
    clientVersion: "v2"
  });
  console.log(`🎮 [1v1 Game] Sent invite for ${gameType} to ${currentMatchTargetId}`);
}

function handleIncoming1v1GameInvite(signal) {
  if (v2RpsState.active || (v21v1BalloonGame && v21v1BalloonGame.active)) {
    socket.emit("signal", {
      targetId: currentMatchTargetId,
      signal: { type: "1v1_game_invite_busy", gameType: signal.gameType },
      clientVersion: "v2"
    });
    return;
  }

  dismiss1v1GamePrompt(true);

  const senderName = signal.senderName || "Stranger";
  const gameType = signal.gameType || "rps";
  const isRps = gameType === "rps";
  const gameTitle = isRps ? "Rock-Paper-Scissors" : "Balloon Pop";

  const card = document.createElement("div");
  card.className = "v2-game-prompt-card";
  card.id = `v2-game-incoming-${gameType}`;

  card.innerHTML = `
    <div class="v2-prompt-graphic-row">
      <div class="v2-prompt-icon-badge"><span>${isRps ? '✊' : '🎈'}</span></div>
      <div class="v2-prompt-text-block">
        <div class="v2-prompt-title">⚡ ${escapeHtml(senderName)} invites you to ${gameTitle}!</div>
        <div class="v2-prompt-sub">${isRps ? 'Best of 3 quick duel' : '100s live balloon pop battle'}</div>
      </div>
    </div>
    <div class="v2-prompt-actions">
      <button class="v2-btn-prompt-no" onclick="handleDeclineIncomingGameInvite('${gameType}')">
        Decline ✕
      </button>
      <button class="v2-btn-prompt-yes" onclick="handleAcceptIncomingGameInvite('${gameType}')">
        Accept & Play 🎮
      </button>
    </div>
  `;

  if (el.chatMessages) {
    el.chatMessages.appendChild(card);
    el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
  }
  v2GamePromptState = { active: true, gameType: gameType, cardElement: card };
  if (typeof playAudioChime === "function") playAudioChime("pop");
}

function handleAcceptIncomingGameInvite(gameType) {
  dismiss1v1GamePrompt(false);
  socket.emit("signal", {
    targetId: currentMatchTargetId,
    signal: { type: "1v1_game_invite_accept", gameType: gameType },
    clientVersion: "v2"
  });
  if (gameType === "rps") {
    start1v1RpsMatch();
  } else {
    start1v1BalloonDuel();
  }
}

function handleDeclineIncomingGameInvite(gameType) {
  dismiss1v1GamePrompt(false);
  socket.emit("signal", {
    targetId: currentMatchTargetId,
    signal: { type: "1v1_game_invite_decline", gameType: gameType },
    clientVersion: "v2"
  });
}

function handleIncoming1v1GameSignal(signal) {
  if (!signal || !signal.type) return;

  switch (signal.type) {
    case "1v1_game_invite":
      handleIncoming1v1GameInvite(signal);
      break;

    case "1v1_game_invite_accept": {
      const pendingPill = document.getElementById("v2-game-pending-invite-pill");
      if (pendingPill) pendingPill.remove();
      if (signal.gameType === "rps") {
        start1v1RpsMatch();
      } else {
        start1v1BalloonDuel();
      }
      break;
    }

    case "1v1_game_invite_decline": {
      const pendingPill = document.getElementById("v2-game-pending-invite-pill");
      if (pendingPill) pendingPill.remove();
      if (typeof v2ShowToast === "function") {
        const peer = currentStrangerPartnerName || (window.t ? window.t("call.stranger", "Stranger") : "Stranger");
        v2ShowToast(window.t ? window.t("game.wants_chat", "{{name}} wants to continue chatting.", { name: peer }) : `${peer} wants to continue chatting.`);
      }
      break;
    }

    case "1v1_game_invite_busy": {
      const pendingPill = document.getElementById("v2-game-pending-invite-pill");
      if (pendingPill) pendingPill.remove();
      if (typeof v2ShowToast === "function") {
        v2ShowToast(window.t ? window.t("game.stranger_busy", "Stranger is currently busy.") : "Stranger is currently busy.");
      }
      break;
    }

    case "1v1_game_rps_move":
      handleRemoteRpsMove(signal);
      break;

    case "1v1_game_balloon_score":
      handleRemote1v1BalloonScore(signal);
      break;

    case "1v1_game_balloon_finish":
      if (v21v1BalloonGame.active) {
        v21v1BalloonGame.remoteScore = signal.score || 0;
        const peerEl = document.getElementById("v2-1v1-score-peer");
        if (peerEl) peerEl.textContent = v21v1BalloonGame.remoteScore;
        finish1v1BalloonGame(true);
      }
      break;

    case "1v1_game_result_post":
      // Post result in chat feed from stranger
      v21v1BalloonResultPosted = true;
      appendChatMessage("Stranger", signal.text, "stranger");
      break;

    case "1v1_game_ended":
      if (typeof v2ShowToast === "function") {
        v2ShowToast("Stranger ended the game duel.");
      }
      if (v21v1BalloonGame.active) {
        finish1v1BalloonGame(true);
      } else if (v2RpsState.active) {
        finish1v1RpsMatch();
      } else {
        dismiss1v1GameDock(false);
      }
      break;
  }
}

/**
 * Broadcast Game Result Message to BOTH users in 1v1 Chat
 */
function broadcast1v1GameResult(resultText) {
  // 1. Post in local chat feed
  appendChatMessage("You", resultText, "user");

  // 2. Send to peer so peer receives it in their chat feed
  if (socket && socket.connected && currentMatchTargetId) {
    socket.emit("signal", {
      targetId: currentMatchTargetId,
      signal: {
        type: "1v1_game_result_post",
        text: resultText
      },
      clientVersion: "v2"
    });
  }
}

function dismiss1v1GameDock(notifyPeer = false) {
  const dock = document.getElementById("v2-1v1-game-dock");
  if (dock) {
    dock.classList.add("hidden");
    dock.innerHTML = "";
    scrollPrivateChatToBottom(false);
  }
  if (v2RpsState.timerInterval) {
    clearInterval(v2RpsState.timerInterval);
    v2RpsState.timerInterval = null;
  }
  if (v21v1BalloonGame.timerInterval) {
    clearInterval(v21v1BalloonGame.timerInterval);
    v21v1BalloonGame.timerInterval = null;
  }
  if (v21v1BalloonGame.animFrameId) {
    cancelAnimationFrame(v21v1BalloonGame.animFrameId);
    v21v1BalloonGame.animFrameId = null;
  }
  v2RpsState.active = false;
  v21v1BalloonGame.active = false;

  if (notifyPeer && inCall && currentMatchTargetId) {
    socket.emit("signal", {
      targetId: currentMatchTargetId,
      signal: { type: "1v1_game_ended" },
      clientVersion: "v2"
    });
  }
}

function openV2AttachmentMenu() {
  const modal = document.getElementById("v2-attachment-modal");
  if (modal) modal.classList.remove("hidden");
}

function closeV2AttachmentMenu(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) {
    return;
  }
  const modal = document.getElementById("v2-attachment-modal");
  if (modal) modal.classList.add("hidden");
}

function triggerAttachmentMediaUpload(isViewOnce = true) {
  const modal = document.getElementById("v2-attachment-modal");
  if (modal) modal.classList.add("hidden");
  pendingPrivateUploadIsViewOnce = true;
  const fileInput = document.getElementById("v2-media-file-input");
  if (fileInput) fileInput.click();
}

function triggerManualGameChallenge(gameType) {
  const modal = document.getElementById("v2-attachment-modal");
  if (modal) modal.classList.add("hidden");

  if (!inCall || !currentMatchTargetId) {
    if (typeof v2ShowToast === "function") {
      v2ShowToast("⚠️ Connect with a stranger first to challenge!");
    }
    return;
  }
  send1v1GameInvite(gameType);
}

function start1v1RpsMatch() {
  const dock = document.getElementById("v2-1v1-game-dock");
  if (!dock) return;
  dock.classList.remove("hidden");
  scrollPrivateChatToBottom(false);
  setTimeout(() => scrollPrivateChatToBottom(false), 50);

  v2RpsState = {
    active: true,
    round: 1,
    maxRounds: 3,
    localScore: 0,
    remoteScore: 0,
    localMove: null,
    remoteMove: null,
    timerInterval: null,
    roundSecondsLeft: 10,
    resolved: false
  };

  renderRpsRound();
}

function renderRpsRound() {
  const dock = document.getElementById("v2-1v1-game-dock");
  if (!dock) return;

  if (v2RpsState.timerInterval) {
    clearInterval(v2RpsState.timerInterval);
    v2RpsState.timerInterval = null;
  }

  v2RpsState.localMove = null;
  v2RpsState.remoteMove = null;
  v2RpsState.roundSecondsLeft = 10;
  v2RpsState.resolved = false;

  dock.innerHTML = `
    <div class="v2-rps-container">
      <div class="v2-rps-header">
        <span class="v2-rps-badge">✊ ${window.t ? window.t("game.rps_round_badge", "RPS • Round {{r}}/3", { r: v2RpsState.round }) : `RPS • Round ${v2RpsState.round}/3`}</span>
        <div class="v2-rps-score-pill">
          ${window.t ? window.t("game.you_lbl", "You") : "You"}: <span class="me" id="v2-rps-score-me">${v2RpsState.localScore}</span> | 
          ${window.t ? window.t("call.stranger", "Stranger") : "Stranger"}: <span class="peer" id="v2-rps-score-peer">${v2RpsState.remoteScore}</span>
        </div>
        <div class="v2-rps-timer-bar-wrap">
          <div class="v2-rps-timer-bar" id="v2-rps-timer-bar" style="width: 100%;"></div>
        </div>
        <button class="v2-rps-close-btn" onclick="finish1v1RpsMatch()" title="${window.t ? window.t("game.end_game", "End Game") : "End Game"}">&times;</button>
      </div>
      <div class="v2-rps-moves-row" id="v2-rps-moves-row">
        <button class="v2-btn-rps-move" id="v2-rps-move-rock" onclick="selectRpsMove('rock')">
          <span class="icon">✊</span>
          <span>${window.t ? window.t("game.rps_rock", "Rock") : "Rock"}</span>
        </button>
        <button class="v2-btn-rps-move" id="v2-rps-move-paper" onclick="selectRpsMove('paper')">
          <span class="icon">✋</span>
          <span>${window.t ? window.t("game.rps_paper", "Paper") : "Paper"}</span>
        </button>
        <button class="v2-btn-rps-move" id="v2-rps-move-scissors" onclick="selectRpsMove('scissors')">
          <span class="icon">✌️</span>
          <span>${window.t ? window.t("game.rps_scissors", "Scissors") : "Scissors"}</span>
        </button>
      </div>
      <div id="v2-rps-round-status" style="font-size: 0.72rem; color: rgba(216, 180, 254, 0.75); text-align: center; margin-top: 2px;">
        ${window.t ? window.t("game.rps_pick_move", "Pick your move (10s)!") : "Pick your move (10s)!"}
      </div>
    </div>
  `;

  const timerBar = document.getElementById("v2-rps-timer-bar");
  const totalMs = 10000;
  let remainingMs = totalMs;

  v2RpsState.timerInterval = setInterval(() => {
    remainingMs -= 100;
    if (timerBar) {
      const pct = Math.max(0, (remainingMs / totalMs) * 100);
      timerBar.style.width = pct + "%";
    }
    if (remainingMs <= 0) {
      clearInterval(v2RpsState.timerInterval);
      v2RpsState.timerInterval = null;
      if (!v2RpsState.localMove) {
        const moves = ["rock", "paper", "scissors"];
        const autoMove = moves[Math.floor(Math.random() * moves.length)];
        selectRpsMove(autoMove);
      } else if (!v2RpsState.resolved) {
        resolveRpsRound();
      }
    }
  }, 100);
}

function selectRpsMove(move) {
  if (v2RpsState.localMove || v2RpsState.resolved) return;
  v2RpsState.localMove = move;

  if (typeof playAudioChime === "function") playAudioChime("pop");

  document.querySelectorAll(".v2-btn-rps-move").forEach(btn => {
    btn.disabled = true;
  });
  const selectedBtn = document.getElementById(`v2-rps-move-${move}`);
  if (selectedBtn) selectedBtn.classList.add("selected");

  const statusEl = document.getElementById("v2-rps-round-status");
  if (statusEl) statusEl.textContent = window.t ? window.t("game.rps_move_locked", "Move locked! Waiting for stranger...") : "Move locked! Waiting for stranger...";

  socket.emit("signal", {
    targetId: currentMatchTargetId,
    signal: {
      type: "1v1_game_rps_move",
      round: v2RpsState.round,
      move: move
    },
    clientVersion: "v2"
  });

  if (v2RpsState.remoteMove) {
    resolveRpsRound();
  }
}

function handleRemoteRpsMove(signal) {
  if (!v2RpsState.active) return;
  if (signal.round === v2RpsState.round) {
    v2RpsState.remoteMove = signal.move;
    if (v2RpsState.localMove) {
      resolveRpsRound();
    }
  }
}

function resolveRpsRound() {
  if (v2RpsState.resolved) return;
  v2RpsState.resolved = true;

  if (v2RpsState.timerInterval) {
    clearInterval(v2RpsState.timerInterval);
    v2RpsState.timerInterval = null;
  }

  const movesRow = document.getElementById("v2-rps-moves-row");
  const statusEl = document.getElementById("v2-rps-round-status");
  if (statusEl) statusEl.textContent = "";

  const local = v2RpsState.localMove || "rock";
  const remote = v2RpsState.remoteMove || "rock";

  const iconMap = { rock: "✊", paper: "✋", scissors: "✌️" };

  let outcome = "tie";
  if (local === remote) {
    outcome = "tie";
  } else if (
    (local === "rock" && remote === "scissors") ||
    (local === "paper" && remote === "rock") ||
    (local === "scissors" && remote === "paper")
  ) {
    outcome = "win";
    v2RpsState.localScore++;
  } else {
    outcome = "loss";
    v2RpsState.remoteScore++;
  }

  const meScoreEl = document.getElementById("v2-rps-score-me");
  const peerScoreEl = document.getElementById("v2-rps-score-peer");
  if (meScoreEl) meScoreEl.textContent = v2RpsState.localScore;
  if (peerScoreEl) peerScoreEl.textContent = v2RpsState.remoteScore;

  let resultBadge = "";
  if (outcome === "win") resultBadge = "🎉 You Won Round " + v2RpsState.round + "!";
  else if (outcome === "loss") resultBadge = "Stranger Won Round " + v2RpsState.round + "!";
  else resultBadge = "🤝 Round " + v2RpsState.round + " Tied!";

  if (movesRow) {
    movesRow.innerHTML = `
      <div class="v2-rps-clash-box">
        <div class="v2-rps-clash-fighters">
          <span>${iconMap[local]}</span>
          <span class="v2-rps-clash-vs">VS</span>
          <span>${iconMap[remote]}</span>
        </div>
        <div class="v2-rps-clash-result">${resultBadge}</div>
      </div>
    `;
  }

  setTimeout(() => {
    if (!v2RpsState.active) return;
    if (v2RpsState.round < 3) {
      v2RpsState.round++;
      renderRpsRound();
    } else {
      finish1v1RpsMatch();
    }
  }, 2200);
}

function finish1v1RpsMatch() {
  const dock = document.getElementById("v2-1v1-game-dock");
  if (!dock) return;

  if (v2RpsState.timerInterval) {
    clearInterval(v2RpsState.timerInterval);
    v2RpsState.timerInterval = null;
  }
  v2RpsState.active = false;
  v2RpsMatchCompleted = true;
  v2RpsCompletedAtMsg = privateChatMsgCounter;

  const myName = (typeof currentNickname !== "undefined" && currentNickname) ? currentNickname : "You";
  const partnerName = currentStrangerPartnerName || "Stranger";

  let finalTitle = "";
  let resultMsg = "";

  if (v2RpsState.localScore > v2RpsState.remoteScore) {
    finalTitle = `🏆 YOU WON THE DUEL! (${v2RpsState.localScore} - ${v2RpsState.remoteScore})`;
    resultMsg = `🏆 Game Result: ${myName} won Rock-Paper-Scissors against ${partnerName} (${v2RpsState.localScore} - ${v2RpsState.remoteScore})! 🎉`;
  } else if (v2RpsState.localScore < v2RpsState.remoteScore) {
    finalTitle = `👏 Stranger Won the Duel! (${v2RpsState.remoteScore} - ${v2RpsState.localScore})`;
    resultMsg = `🏆 Game Result: ${partnerName} won Rock-Paper-Scissors against ${myName} (${v2RpsState.remoteScore} - ${v2RpsState.localScore})! 👏`;
  } else {
    finalTitle = `🤝 Match Tied! (${v2RpsState.localScore} - ${v2RpsState.remoteScore})`;
    resultMsg = `🤝 Game Result: Rock-Paper-Scissors ended in a Tie (${v2RpsState.localScore} - ${v2RpsState.remoteScore})!`;
  }

  // Broadcast to both users in chat (post by winner or initiator if tie)
  const shouldBroadcast = (v2RpsState.localScore > v2RpsState.remoteScore) || (v2RpsState.localScore === v2RpsState.remoteScore && is1v1CallInitiator);
  if (shouldBroadcast) {
    broadcast1v1GameResult(resultMsg);
  }

  dock.innerHTML = `
    <div class="v2-rps-container">
      <div class="v2-rps-header">
        <span class="v2-rps-badge">🏆 Match Final</span>
        <button class="v2-rps-close-btn" onclick="dismiss1v1GameDock(false)">&times;</button>
      </div>
      <div style="text-align: center; font-weight: 800; font-size: 0.88rem; color: #facc15; margin: 4px 0;">
        ${finalTitle}
      </div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 4px;">
        <span style="font-size: 0.72rem; color: #d8b4fe;">💬 Fun Truth/Dare: Ask stranger a question!</span>
        <div style="display: flex; gap: 6px; flex-wrap: wrap; justify-content: center;">
          <button class="v2-rps-truth-chip" onclick="insertTruthQuestionToChat('Favorite midnight food?')">🍕 Late food</button>
          <button class="v2-rps-truth-chip" onclick="insertTruthQuestionToChat('Craziest movie you watched?')">🎬 Favorite movie</button>
          <button class="v2-rps-truth-chip" onclick="insertTruthQuestionToChat('Superpower you wish you had?')">🦸 Superpower</button>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    if (dock && !dock.classList.contains("hidden")) {
      dismiss1v1GameDock(false);
    }
  }, 5000);
}

function insertTruthQuestionToChat(text) {
  if (el.chatInput) {
    el.chatInput.value = text;
    if (typeof autoGrowChatInput === "function") autoGrowChatInput();
    el.chatInput.focus();
  }
}

/**
 * 1v1 Canvas-Based Balloon Pop Game (Group Chat Style with 100s Timer)
 */
function start1v1BalloonDuel() {
  const dock = document.getElementById("v2-1v1-game-dock");
  if (!dock) return;
  dock.classList.remove("hidden");
  scrollPrivateChatToBottom(false);
  setTimeout(() => scrollPrivateChatToBottom(false), 50);

  // Reset 1v1 Balloon Game State
  v21v1BalloonGame.active = true;
  v21v1BalloonGame.secondsLeft = 100;
  v21v1BalloonGame.localScore = 0;
  v21v1BalloonGame.remoteScore = 0;
  v21v1BalloonGame.targetColorIndex = 0;
  v21v1BalloonGame.targetColor = V2_BALLOON_PALETTE[0].name;
  v21v1BalloonGame.targetColorHex = V2_BALLOON_PALETTE[0].hex;
  v21v1BalloonGame.targetPopsCount = 0;
  v21v1BalloonGame.balloons = [];
  v21v1BalloonGame.particles = [];
  v21v1BalloonGame.lastFrameTime = performance.now();
  v21v1BalloonGame.lastSyncTime = 0;
  v21v1BalloonResultPosted = false;

  if (v21v1BalloonGame.timerInterval) clearInterval(v21v1BalloonGame.timerInterval);
  if (v21v1BalloonGame.animFrameId) cancelAnimationFrame(v21v1BalloonGame.animFrameId);

  dock.innerHTML = `
    <div class="v2-1v1-balloon-game">
      <div class="v2-1v1-balloon-header">
        <div class="v2-game-target-badge" id="v2-1v1-target-badge" style="box-shadow: 0 0 10px ${v21v1BalloonGame.targetColorHex}40;">
          <span class="v2-game-target-lbl">${window.t ? window.t("game.pop", "POP") : "POP"}</span>
          <span id="v2-1v1-target-dot" class="v2-game-target-dot" style="background:${v21v1BalloonGame.targetColorHex}; color:${v21v1BalloonGame.targetColorHex};"></span>
          <strong id="v2-1v1-target-name" style="color:${v21v1BalloonGame.targetColorHex};">${typeof translateBalloonColor === "function" ? translateBalloonColor(v21v1BalloonGame.targetColor) : v21v1BalloonGame.targetColor}</strong>
        </div>
        <div class="v2-1v1-score-pill" title="${window.t ? window.t("game.you_vs_stranger", "You (Green) vs Stranger (Red)") : "You (Green) vs Stranger (Red)"}">
          🟢 <span id="v2-1v1-score-me" style="color:#34d399; font-weight:800;">0</span> : <span id="v2-1v1-score-peer" style="color:#f43f5e; font-weight:800;">0</span> 🔴
        </div>
        <div class="v2-1v1-timer-pill" id="v2-1v1-balloon-timer">
          ⏱️ 100s
        </div>
        <button class="v2-rps-close-btn" onclick="finish1v1BalloonGame()" title="${window.t ? window.t("game.end_game", "End Game") : "End Game"}">&times;</button>
      </div>
      <div class="v2-1v1-canvas-wrap" id="v2-1v1-canvas-wrap" style="border-color:${v21v1BalloonGame.targetColorHex}70; box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.5), 0 0 12px ${v21v1BalloonGame.targetColorHex}30;">
        <canvas id="v2-1v1-balloon-canvas" class="v2-1v1-balloon-canvas"></canvas>
      </div>
    </div>
  `;

  setup1v1BalloonCanvas();

  // 100-Second Countdown Timer
  v21v1BalloonGame.timerInterval = setInterval(() => {
    v21v1BalloonGame.secondsLeft--;
    const timerEl = document.getElementById("v2-1v1-balloon-timer");
    if (timerEl) timerEl.textContent = `⏱️ ${v21v1BalloonGame.secondsLeft}s`;

    // Rotate target color every 20 seconds
    if (v21v1BalloonGame.secondsLeft % 20 === 0 && v21v1BalloonGame.secondsLeft > 0) {
      rotate1v1TargetColor();
    }

    if (v21v1BalloonGame.secondsLeft <= 0) {
      clearInterval(v21v1BalloonGame.timerInterval);
      v21v1BalloonGame.timerInterval = null;
      finish1v1BalloonGame();
    }
  }, 1000);
}

function rotate1v1TargetColor() {
  v21v1BalloonGame.targetColorIndex = (v21v1BalloonGame.targetColorIndex + 1) % V2_BALLOON_PALETTE.length;
  const item = V2_BALLOON_PALETTE[v21v1BalloonGame.targetColorIndex];
  v21v1BalloonGame.targetColor = item.name;
  v21v1BalloonGame.targetColorHex = item.hex;

  const badge = document.getElementById("v2-1v1-target-badge");
  const dot = document.getElementById("v2-1v1-target-dot");
  const name = document.getElementById("v2-1v1-target-name");
  const wrap = document.getElementById("v2-1v1-canvas-wrap");
  if (badge) badge.style.boxShadow = `0 0 10px ${item.hex}40`;
  if (dot) {
    dot.style.background = item.hex;
    dot.style.color = item.hex;
  }
  if (name) {
    name.textContent = item.name;
    name.style.color = item.hex;
  }
  if (wrap) {
    wrap.style.borderColor = `${item.hex}70`;
    wrap.style.boxShadow = `inset 0 2px 10px rgba(0, 0, 0, 0.5), 0 0 12px ${item.hex}30`;
  }
}

function setup1v1BalloonCanvas() {
  const canvas = document.getElementById("v2-1v1-balloon-canvas");
  const wrap = document.getElementById("v2-1v1-canvas-wrap");
  if (!canvas || !wrap) return;

  const rect = wrap.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(300, rect.width || wrap.offsetWidth || 340);
  const height = 78;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  v21v1BalloonGame.canvas = canvas;
  v21v1BalloonGame.ctx = ctx;

  canvas.addEventListener("pointerdown", handle1v1BalloonCanvasTap);

  // Initial seed of balloons
  v21v1BalloonGame.balloons = [];
  v21v1BalloonGame.particles = [];
  v21v1BalloonGame.floatingTexts = [];
  for (let i = 0; i < 4; i++) {
    spawn1v1Balloon(width + i * 85, height);
  }

  v21v1BalloonGame.lastFrameTime = performance.now();
  v21v1BalloonGame.animFrameId = requestAnimationFrame(v21v1BalloonLoop);
}

function spawn1v1Balloon(startX, height) {
  let chosenColor;
  if (Math.random() < 0.40) {
    chosenColor = V2_BALLOON_PALETTE.find(c => c.name === v21v1BalloonGame.targetColor) || V2_BALLOON_PALETTE[0];
  } else {
    const others = V2_BALLOON_PALETTE.filter(c => c.name !== v21v1BalloonGame.targetColor);
    chosenColor = others[Math.floor(Math.random() * others.length)] || V2_BALLOON_PALETTE[0];
  }

  const yCenter = (height / 2) + ((Math.random() - 0.5) * 14);

  v21v1BalloonGame.balloons.push({
    x: startX,
    y: yCenter,
    radiusX: 18,
    radiusY: 22,
    colorName: chosenColor.name,
    colorHex: chosenColor.hex,
    speed: 75 + Math.random() * 30,
    wobble: Math.random() * Math.PI * 2
  });
}

function v21v1BalloonLoop(timestamp) {
  if (!v21v1BalloonGame.active) return;

  const dt = Math.min(0.1, (timestamp - v21v1BalloonGame.lastFrameTime) / 1000);
  v21v1BalloonGame.lastFrameTime = timestamp;

  const canvas = v21v1BalloonGame.canvas;
  const ctx = v21v1BalloonGame.ctx;
  if (!canvas || !ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const width = canvas.width / dpr;
  const height = canvas.height / dpr;

  ctx.clearRect(0, 0, width, height);

  // Spawn new balloon if needed
  if (v21v1BalloonGame.balloons.length < 5) {
    spawn1v1Balloon(width + 20 + Math.random() * 40, height);
  }

  // Update & Draw Balloons
  for (let i = v21v1BalloonGame.balloons.length - 1; i >= 0; i--) {
    const b = v21v1BalloonGame.balloons[i];
    b.x -= b.speed * dt;
    b.wobble += dt * 3;
    const drawY = b.y + Math.sin(b.wobble) * 4;

    ctx.save();
    const x = b.x;
    const y = drawY;
    const rx = b.radiusX;
    const ry = b.radiusY;

    // Dangler String
    ctx.beginPath();
    ctx.moveTo(x, y + ry);
    ctx.quadraticCurveTo(x + 5, y + ry + 8, x - 2, y + ry + 16);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Balloon Knot
    ctx.beginPath();
    ctx.moveTo(x - 3, y + ry);
    ctx.lineTo(x + 3, y + ry);
    ctx.lineTo(x, y + ry + 4);
    ctx.fillStyle = b.colorHex;
    ctx.fill();

    // Balloon Body Oval with 3D Shadow/Glow
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = b.colorHex;
    ctx.shadowColor = b.colorHex;
    ctx.shadowBlur = 8;
    ctx.fill();

    // Glossy Specular Highlight
    ctx.beginPath();
    ctx.ellipse(x - (rx * 0.35), y - (ry * 0.35), rx * 0.3, ry * 0.4, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.shadowBlur = 0;
    ctx.fill();

    ctx.restore();

    // Remove if floated past left edge
    if (b.x < -40) {
      v21v1BalloonGame.balloons.splice(i, 1);
    }
  }

  // Update & Draw Pop Particles
  for (let i = v21v1BalloonGame.particles.length - 1; i >= 0; i--) {
    const p = v21v1BalloonGame.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) {
      v21v1BalloonGame.particles.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * (p.life / 0.4), 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.max(0, p.life / 0.4);
    ctx.fill();
    ctx.restore();
  }

  // Update & Draw Floating Score Texts (+10, -5)
  if (v21v1BalloonGame.floatingTexts) {
    for (let i = v21v1BalloonGame.floatingTexts.length - 1; i >= 0; i--) {
      const ft = v21v1BalloonGame.floatingTexts[i];
      ft.y -= 30 * dt;
      ft.alpha -= 1.5 * dt;

      if (ft.alpha <= 0) {
        v21v1BalloonGame.floatingTexts.splice(i, 1);
      } else {
        ctx.save();
        ctx.globalAlpha = Math.max(0, ft.alpha);
        ctx.fillStyle = ft.color;
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }
    }
  }

  v21v1BalloonGame.animFrameId = requestAnimationFrame(v21v1BalloonLoop);
}

function handle1v1BalloonCanvasTap(e) {
  if (!v21v1BalloonGame.active || v21v1BalloonGame.secondsLeft <= 0) return;

  const canvas = v21v1BalloonGame.canvas;
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;

  for (let i = v21v1BalloonGame.balloons.length - 1; i >= 0; i--) {
    const b = v21v1BalloonGame.balloons[i];
    const drawY = b.y + Math.sin(b.wobble || 0) * 4;
    const dx = clickX - b.x;
    const dy = clickY - drawY;
    const distSq = dx * dx + dy * dy;

    if (distSq <= (b.radiusX + 12) * (b.radiusX + 12)) {
      const isTarget = b.colorName === v21v1BalloonGame.targetColor;

      if (isTarget) {
        v21v1BalloonGame.localScore += 10;
        v21v1BalloonGame.targetPopsCount++;
        if (typeof playBalloonSynthSound === "function") {
          playBalloonSynthSound("pop_correct");
        } else if (typeof playAudioChime === "function") {
          playAudioChime("pop");
        }
        if (v21v1BalloonGame.floatingTexts) {
          v21v1BalloonGame.floatingTexts.push({
            x: b.x,
            y: drawY,
            text: "+10",
            color: "#34d399",
            alpha: 1.0,
          });
        }
        for (let k = 0; k < 10; k++) {
          const angle = Math.random() * Math.PI * 2;
          const spd = 60 + Math.random() * 80;
          v21v1BalloonGame.particles.push({
            x: b.x,
            y: drawY,
            vx: Math.cos(angle) * spd,
            vy: Math.sin(angle) * spd,
            size: 3 + Math.random() * 3,
            color: b.colorHex,
            life: 0.4,
          });
        }
        if (v21v1BalloonGame.targetPopsCount % 5 === 0) {
          rotate1v1TargetColor();
        }
      } else {
        v21v1BalloonGame.localScore = Math.max(0, v21v1BalloonGame.localScore - 5);
        if (typeof playBalloonSynthSound === "function") {
          playBalloonSynthSound("pop_wrong");
        } else if (typeof playAudioChime === "function") {
          playAudioChime("disconnect");
        }
        if (v21v1BalloonGame.floatingTexts) {
          v21v1BalloonGame.floatingTexts.push({
            x: b.x,
            y: drawY,
            text: "-5",
            color: "#ef4444",
            alpha: 1.0,
          });
        }
      }

      v21v1BalloonGame.balloons.splice(i, 1);

      const scoreEl = document.getElementById("v2-1v1-score-me");
      if (scoreEl) scoreEl.textContent = v21v1BalloonGame.localScore;

      const now = Date.now();
      if ((now - v21v1BalloonGame.lastSyncTime > 200 || isTarget) && socket && socket.connected && currentMatchTargetId) {
        v21v1BalloonGame.lastSyncTime = now;
        socket.emit("signal", {
          targetId: currentMatchTargetId,
          signal: {
            type: "1v1_game_balloon_score",
            score: v21v1BalloonGame.localScore,
          },
          clientVersion: "v2",
        });
      }
      break;
    }
  }
}

function handleRemote1v1BalloonScore(signal) {
  if (!v21v1BalloonGame.active) return;
  v21v1BalloonGame.remoteScore = signal.score || 0;
  const peerEl = document.getElementById("v2-1v1-score-peer");
  if (peerEl) peerEl.textContent = v21v1BalloonGame.remoteScore;
}

function finish1v1BalloonGame(fromRemote = false) {
  if (!v21v1BalloonGame.active) return;
  v21v1BalloonGame.active = false;

  if (v21v1BalloonGame.timerInterval) {
    clearInterval(v21v1BalloonGame.timerInterval);
    v21v1BalloonGame.timerInterval = null;
  }
  if (v21v1BalloonGame.animFrameId) {
    cancelAnimationFrame(v21v1BalloonGame.animFrameId);
    v21v1BalloonGame.animFrameId = null;
  }

  if (!fromRemote && inCall && currentMatchTargetId && socket && socket.connected) {
    socket.emit("signal", {
      targetId: currentMatchTargetId,
      signal: {
        type: "1v1_game_balloon_finish",
        score: v21v1BalloonGame.localScore,
      },
      clientVersion: "v2",
    });
  }

  const dock = document.getElementById("v2-1v1-game-dock");
  const myName = typeof currentNickname !== "undefined" && currentNickname ? currentNickname : "You";
  const partnerName = currentStrangerPartnerName || "Stranger";

  let finalTitle = "";
  let resultMsg = "";

  if (v21v1BalloonGame.localScore > v21v1BalloonGame.remoteScore) {
    finalTitle = `🏆 YOU WIN! (${v21v1BalloonGame.localScore} vs ${v21v1BalloonGame.remoteScore} pts) 🎉`;
    resultMsg = `🎈 Game Result: ${myName} won Balloon Pop with ${v21v1BalloonGame.localScore} pts against ${partnerName} (${v21v1BalloonGame.remoteScore} pts)! 🏆`;
  } else if (v21v1BalloonGame.localScore < v21v1BalloonGame.remoteScore) {
    finalTitle = `👏 Stranger Wins! (${v21v1BalloonGame.remoteScore} vs ${v21v1BalloonGame.localScore} pts)`;
    resultMsg = `🎈 Game Result: ${partnerName} won Balloon Pop with ${v21v1BalloonGame.remoteScore} pts against ${myName} (${v21v1BalloonGame.localScore} pts)! 👏`;
  } else {
    finalTitle = `🤝 Epic Tie! (${v21v1BalloonGame.localScore} pts each)`;
    resultMsg = `🤝 Game Result: Balloon Pop ended in an Epic Tie (${v21v1BalloonGame.localScore} pts each)!`;
  }

  if (!v21v1BalloonResultPosted) {
    if (!fromRemote) {
      v21v1BalloonResultPosted = true;
      broadcast1v1GameResult(resultMsg);
    } else {
      setTimeout(() => {
        if (!v21v1BalloonResultPosted) {
          v21v1BalloonResultPosted = true;
          broadcast1v1GameResult(resultMsg);
        }
      }, 350);
    }
  }

  if (dock) {
    dock.innerHTML = `
      <div class="v2-1v1-balloon-game">
        <div class="v2-1v1-balloon-header">
          <span class="v2-rps-badge">🏆 Match Complete</span>
          <button class="v2-rps-close-btn" onclick="dismiss1v1GameDock(false)">&times;</button>
        </div>
        <div style="text-align: center; font-weight: 800; font-size: 0.88rem; color: #facc15; margin: 12px 0;">
          ${finalTitle}
        </div>
        <div style="text-align: center; font-size: 0.74rem; color: rgba(216, 180, 254, 0.8);">
          Match finished • Back to chatting 👋
        </div>
      </div>
    `;

    setTimeout(() => {
      if (dock && !dock.classList.contains("hidden")) {
        dismiss1v1GameDock(false);
      }
    }, 5000);
  }
}

function handleBrandLogoClick(e) {
  if (e && e.preventDefault) e.preventDefault();
  if ((typeof inCall !== "undefined" && inCall) || (typeof ludoState !== "undefined" && ludoState && ludoState.active)) {
    if (typeof v2ShowToast === "function") {
      v2ShowToast("Finish your current call or game first", 2200);
    }
    return;
  }

  // Close open popovers/modals cleanly
  const popover = document.getElementById("v2-popover-menu");
  if (popover) popover.classList.add("hidden");
  if (typeof closeV2SettingsModal === "function") {
    const sm = document.getElementById("v2-settings-modal");
    if (sm && !sm.classList.contains("hidden")) closeV2SettingsModal();
  }
  if (typeof closeV2GangsModal === "function") {
    const gm = document.getElementById("v2-gangs-modal");
    if (gm && !gm.classList.contains("hidden")) closeV2GangsModal();
  }

  const scrollFeedBottom = () => {
    const feed = document.getElementById("v2-group-messages");
    if (feed) feed.scrollTo({ top: feed.scrollHeight, behavior: "smooth" });
  };

  // Private / Custom #GANG: stay inside the Private GANG
  if (window.currentGangMeta && window.currentGangMeta.isCustomGang && !window.currentGangMeta.isOfficialRegionalGang) {
    scrollFeedBottom();
    return;
  }

  const pref = typeof getLaunchGangPreference === "function" ? getLaunchGangPreference() : "auto";
  const curCode = window.currentGangCode ? String(window.currentGangCode).trim().toUpperCase() : "";

  if (pref === "GLOBAL") {
    if (curCode && typeof switchToGlobalHashGang === "function") {
      switchToGlobalHashGang();
    } else {
      scrollFeedBottom();
    }
    return;
  }

  if (pref && pref !== "auto") {
    if (curCode !== pref && typeof joinCustomGangByCode === "function") {
      joinCustomGangByCode(pref);
    } else {
      scrollFeedBottom();
    }
    return;
  }

  // Auto launch mode: return to configured auto gang if browsing elsewhere, else scroll to bottom
  const autoLang = typeof getAutoEffectiveSpokenLang === "function" ? getAutoEffectiveSpokenLang() : null;
  const expectedAutoCode = autoLang ? String(autoLang).trim().toUpperCase() : "";
  const isAwayFromAuto = Boolean(
    window._sessionExplicitGlobal ||
    (expectedAutoCode && curCode !== expectedAutoCode) ||
    (!expectedAutoCode && curCode)
  );

  if (isAwayFromAuto && typeof switchToPublicLounge === "function") {
    switchToPublicLounge();
  } else {
    scrollFeedBottom();
  }
}
window.handleBrandLogoClick = handleBrandLogoClick;

/* ==========================================================================
   Comprehensive Settings & Privacy Center Controller
   ========================================================================== */

let settingsNickCooldownInterval = null;
function updateSettingsNickCooldownUI() {
  const remainingMs = getNicknameCooldownRemainingMs();
  const hintEl = document.getElementById("v2-settings-nick-hint");
  const saveBtn = document.getElementById("v2-btn-save-settings-nick");
  if (remainingMs > 0 && !window.__E2E_BYPASS_NICK_COOLDOWN__) {
    const timeFormatted = formatNicknameCooldown(remainingMs);
    if (hintEl) {
      hintEl.innerHTML = `<i class="fa-solid fa-clock"></i> <span>${window.t ? window.t("nick.change_available_in", "Change available in <strong>{{time}}</strong>", { time: timeFormatted }) : `Change available in <strong>${timeFormatted}</strong>`}</span>`;
      hintEl.style.color = "#fbbf24";
    }
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.classList.add("disabled");
      saveBtn.title = window.t ? window.t("nick.cooldown_active", "Cooldown active ({{time}})", { time: timeFormatted }) : `Cooldown active (${timeFormatted})`;
    }
  } else {
    if (hintEl) {
      hintEl.innerHTML = `<i class="fa-solid fa-clock"></i> ${window.t ? window.t("nick.cooldown", "Can be changed once every 12 hours") : "Can be changed once every 12 hours"}`;
      hintEl.style.color = "#a855f7";
    }
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.classList.remove("disabled");
      saveBtn.title = window.t ? window.t("settings.save_nick_title", "Save Account Name") : "Save Account Name";
    }
    if (settingsNickCooldownInterval) {
      clearInterval(settingsNickCooldownInterval);
      settingsNickCooldownInterval = null;
    }
  }
}

function openV2SettingsModal(e) {
  if (e && e.preventDefault) e.preventDefault();
  const popover = document.getElementById("v2-popover-menu");
  if (popover) popover.classList.add("hidden");

  const modal = document.getElementById("v2-settings-modal");
  if (!modal) return;
  window._settingsInitialLaunchPref = typeof getLaunchGangPreference === "function" ? getLaunchGangPreference() : "auto";
  window._settingsInitialAutoLang = typeof getAutoEffectiveSpokenLang === "function" ? getAutoEffectiveSpokenLang() : null;
  window._settingsLaunchPrefDirty = false;

  // 1. Sync Handle / Nickname
  const nickInput = document.getElementById("v2-settings-nick-input");
  if (nickInput) {
    nickInput.value = currentNickname || "Stranger";
    clearNickInlineError("v2-settings-nick-error");
  }
  updateSettingsNickCooldownUI();
  if (getNicknameCooldownRemainingMs() > 0) {
    if (settingsNickCooldownInterval) clearInterval(settingsNickCooldownInterval);
    settingsNickCooldownInterval = setInterval(updateSettingsNickCooldownUI, 1000);
  }

  // 2. Sync Default Voice Persona
  const savedVoice = localStorage.getItem("omg_voice_preset") || "normal";
  ["normal", "girl", "boy"].forEach((v) => {
    const chip = document.getElementById(`v2-set-voice-${v}`);
    if (chip) {
      chip.classList.toggle("active", v === savedVoice);
    }
  });

  // 3. Sync Chat Sounds
  const soundToggle = document.getElementById("v2-toggle-sound-chimes");
  if (soundToggle) {
    soundToggle.checked = localStorage.getItem("hg_sound_muted") !== "true";
  }

  // 3B. Sync User Mood, Languages & Interests Editor + Live Crown Ladder
  if (typeof renderProfileEditorChips === "function") {
    renderProfileEditorChips();
  }
  if (typeof renderSettingsCrownLadder === "function") {
    const cachedCrown = window.__myLatestCrownData || { crownTier: "none", crownPoints: 0, isVip: false };
    renderSettingsCrownLadder(cachedCrown.crownTier, cachedCrown.crownPoints, cachedCrown.isVip);
    const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
    if (myUid && typeof socket !== "undefined" && socket && socket.connected) {
      socket.emit("get_user_profile_card", { targetUid: myUid, fallbackNick: currentNickname || "Stranger" });
    }
  }

  // 4. Sync Hardware Media Permissions
  checkHardwarePermissions();

  // 5. Sync Push Notifications
  syncPushSettingsUI();

  // 6. Sync Favorites List & Reset Settings Accordions
  renderFavoritesListInSettings();
  const setFavsBody = document.getElementById("v2-settings-favs-acc-body");
  const setFavsChev = document.getElementById("v2-settings-favs-acc-chev");
  if (setFavsBody) setFavsBody.classList.add("hidden");
  if (setFavsChev) setFavsChev.className = "fa-solid fa-chevron-down";
  const setPollsBody = document.getElementById("v2-settings-polls-acc-body");
  const setPollsChev = document.getElementById("v2-settings-polls-acc-chev");
  if (setPollsBody) setPollsBody.classList.add("hidden");
  if (setPollsChev) setPollsChev.className = "fa-solid fa-chevron-down";

  // 7. Sync PWA install state
  if (typeof updatePwaInstallStateUI === "function") {
    updatePwaInstallStateUI();
  }

  // 8. Sync Media Privacy & Visibility Mode
  const mediaMode = typeof getMediaDisplayMode === "function" ? getMediaDisplayMode() : "tap_to_view";
  const tapRadio = document.getElementById("v2-media-mode-tap");
  const directRadio = document.getElementById("v2-media-mode-direct");
  if (tapRadio && directRadio) {
    if (mediaMode === "direct") directRadio.checked = true;
    else tapRadio.checked = true;
  }

  // 9. Sync App Version & Connection Status
  const verNumEl = document.getElementById("v2-settings-version-num");
  if (verNumEl) {
    verNumEl.textContent = APP_CLIENT_VERSION;
  }
  const statusTextEl = document.getElementById("v2-settings-status-text");
  const statusDotEl = document.querySelector(".v2-status-online-dot");
  if (statusTextEl) {
    const isConn = Boolean(socket && socket.connected);
    statusTextEl.textContent = isConn
      ? (window.t ? window.t("settings.connected", "Connected") : "Connected")
      : (window.t ? window.t("settings.reconnecting", "Reconnecting...") : "Reconnecting...");
    if (statusDotEl) {
      statusDotEl.classList.toggle("offline", !isConn);
    }
  }

  modal.classList.remove("hidden");
  if (window.location.hash !== "#settings") {
    try {
      history.pushState({ view: "settings" }, "", "#settings");
    } catch (e) { }
  }
}

function getAutoEffectiveSpokenLang() {
  const prof = typeof getSavedUserProfile === "function" ? getSavedUserProfile() : { languages: [] };
  const regional = (prof.languages || []).filter((l) => l && l !== "English");
  return regional.length > 0 ? regional[0] : null;
}

function applyPendingLaunchGangOnSettingsExit() {
  const nextPref = typeof getLaunchGangPreference === "function" ? getLaunchGangPreference() : "auto";
  const prevPref = window._settingsInitialLaunchPref || "auto";
  const nextAutoLang = getAutoEffectiveSpokenLang();
  const prevAutoLang = window._settingsInitialAutoLang || null;
  const prefChanged = !!(window._settingsLaunchPrefDirty && nextPref !== prevPref);
  const autoLangChanged = nextPref === "auto" && nextAutoLang !== prevAutoLang;

  window._settingsLaunchPrefDirty = false;
  window._settingsInitialLaunchPref = nextPref;
  window._settingsInitialAutoLang = nextAutoLang;

  if (!prefChanged && !autoLangChanged) return;
  if (typeof inCall !== "undefined" && inCall) return;

  const curCode = window.currentGangCode ? String(window.currentGangCode).trim().toUpperCase() : "";
  const isOfficialRegional = curCode && typeof PROFILE_LANGUAGE_OPTIONS !== "undefined" &&
    PROFILE_LANGUAGE_OPTIONS.some((l) => l && l !== "English" && l.toUpperCase() === curCode);
  const isInPublicOrRegional = !curCode || isOfficialRegional;

  if (!isInPublicOrRegional) {
    v2ShowToast(`🚀 ${getLaunchGangDisplayLabel()}`, 2200);
    return;
  }
  if (nextPref === "GLOBAL") {
    if (curCode && typeof switchToGlobalHashGang === "function") {
      switchToGlobalHashGang();
    }
  } else if (nextPref && nextPref !== "auto") {
    if (curCode !== nextPref && typeof joinCustomGangByCode === "function") {
      joinCustomGangByCode(nextPref);
    }
  } else {
    if (typeof switchToPublicLounge === "function") {
      switchToPublicLounge();
    }
  }
}

function closeV2SettingsModal(e) {
  const modal = document.getElementById("v2-settings-modal");
  if (modal) modal.classList.add("hidden");
  clearNickInlineError("v2-settings-nick-error");
  if (settingsNickCooldownInterval) {
    clearInterval(settingsNickCooldownInterval);
    settingsNickCooldownInterval = null;
  }
  if (window.location.hash === "#settings") {
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (e) { }
  }
  applyPendingLaunchGangOnSettingsExit();
}

// Native Hardware Back Button & Hash Routing Support
window.addEventListener("popstate", () => {
  // 1. If Fullscreen Image/Media Lightbox is open, Back button MUST just close lightbox!
  const lightboxModal = document.getElementById("v2-lightbox-modal");
  if (lightboxModal && !lightboxModal.classList.contains("hidden")) {
    closeV2Lightbox(true);
    return;
  }

  // 2. If Share / Private Invite modal is open, Back button closes it
  const shareModal = document.getElementById("v2-share-modal");
  if (shareModal && !shareModal.classList.contains("hidden")) {
    closeV2ShareModal();
    return;
  }

  // 2b. If Profile Picker modal is open, close it cleanly on Back
  const pickerModal = document.getElementById("v2-profile-picker-modal");
  if (pickerModal && !pickerModal.classList.contains("hidden")) {
    closeProfilePickerModal();
  }

  // 3. Settings modal back routing
  const modal = document.getElementById("v2-settings-modal");
  if (modal) {
    if (window.location.hash === "#settings") {
      openV2SettingsModal();
    } else {
      const wasOpen = !modal.classList.contains("hidden");
      modal.classList.add("hidden");
      if (wasOpen) applyPendingLaunchGangOnSettingsExit();
    }
  }
  if (window.location.hash === "#banner" || window.location.hash === "#notifications") {
    showPeakNotificationPrompt();
  }
});

function saveSettingsNickname() {
  const input = document.getElementById("v2-settings-nick-input");
  if (!input) return;

  if (typeof getNicknameCooldownRemainingMs === "function") {
    const remainingMs = getNicknameCooldownRemainingMs();
    if (remainingMs > 0 && !window.__E2E_BYPASS_NICK_COOLDOWN__) {
      const timeFormatted = formatNicknameCooldown(remainingMs);
      const cdMsg = window.t ? `⏳ ${window.t("nick.cooldown_active", "Cooldown ({{time}})", { time: timeFormatted })}` : `⏳ Name change is on cooldown (${timeFormatted})`;
      setNickInlineError("v2-settings-nick-error", "v2-settings-nick-input", cdMsg);
      return;
    }
  }

  const clean = validateNicknameInput(input.value, "v2-settings-nick-error", "v2-settings-nick-input");
  if (!clean) return;

  clearNickInlineError("v2-settings-nick-error");
  if (clean && clean !== currentNickname) {
    if (socket && socket.connected) {
      window.__pendingNickChangeSource = "settings";
      socket.emit("update_nickname", {
        nickname: clean,
        anonUserId: getOrCreateAnonUserId(),
        hardware: (typeof getClientHardwareTelemetry === "function") ? getClientHardwareTelemetry() : null
      });
      return;
    }
    currentNickname = clean;
    localStorage.setItem("hg_user_nickname", currentNickname);
    localStorage.setItem("hg_nick_last_changed", Date.now().toString());
    if (typeof updateNicknameDisplay === "function") updateNicknameDisplay(currentNickname);
    showDockHint(window.t ? window.t("nick.saved_as", "✨ Account Name saved as: {{name}}", { name: currentNickname }) : `✨ Account Name saved as: ${currentNickname}`, "info", 3000);
    closeV2SettingsModal();
  } else {
    closeV2SettingsModal();
  }
}

function applyDefaultVoicePersona(preset) {
  activeVoicePreset = preset;
  if (typeof setVoicePersona === "function") {
    setVoicePersona(preset);
  } else {
    try {
      localStorage.setItem("omg_voice_preset", preset);
    } catch (e) { }
  }
  ["normal", "girl", "boy"].forEach((v) => {
    const card = document.getElementById(`v2-set-voice-${v}`);
    if (card) card.classList.toggle("active", v === preset);
  });
}

function toggleSoundMute(checkbox) {
  if (!checkbox.checked) {
    localStorage.setItem("hg_sound_muted", "true");
    v2ShowToast("🔇 Sounds & vibration muted");
  } else {
    localStorage.removeItem("hg_sound_muted");
    v2ShowToast("🔊 Sounds & vibration active");
    if (typeof playAudioChime === "function") playAudioChime("pop");
    triggerHapticPulse(40);
  }
}

async function checkForAppUpdates(manual = false) {
  const btn = document.getElementById("v2-btn-check-updates");
  const originalHtml = btn ? btn.innerHTML : "";
  if (btn && manual) {
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${window.t ? window.t("settings.checking", "Checking...") : "Checking..."}</span>`;
  }
  try {
    const res = await fetch(`version.json?t=${Date.now()}`, {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache"
      }
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!data || !data.version) throw new Error("Invalid version data");

    const remoteVerNum = parseNumericVersion(data.version);
    const localVerNum = parseNumericVersion(APP_CLIENT_VERSION);

    if (remoteVerNum > localVerNum) {
      if (typeof v2ShowToast === "function") {
        v2ShowToast(window.t ? window.t("settings.update_found", "🚀 New update found ({{ver}})! Refreshing with latest features...", { ver: data.version }) : `🚀 New update found (${data.version})! Refreshing with latest features...`, 2500);
      }
      setTimeout(() => {
        reloadAppShellSafely(`manual_update (${APP_CLIENT_VERSION} -> ${data.version})`);
      }, 500);
    } else {
      if (manual && typeof v2ShowToast === "function") {
        v2ShowToast(window.t ? window.t("settings.latest_version", "✅ You're on the latest version ({{ver}})!", { ver: APP_CLIENT_VERSION }) : `✅ You're on the latest version (${APP_CLIENT_VERSION})!`, 2200);
      }
    }
  } catch (err) {
    console.warn("Update check notice:", err);
    if (manual && typeof v2ShowToast === "function") {
      v2ShowToast(window.t ? window.t("settings.latest_version", "✅ You're on the latest version ({{ver}})!", { ver: APP_CLIENT_VERSION }) : `✅ You're on the latest version (${APP_CLIENT_VERSION})!`, 2200);
    }
  } finally {
    if (btn && manual) {
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }, 600);
    }
  }
}
window.checkForAppUpdates = checkForAppUpdates;

async function clearAssetsAndMediaCache() {
  const btn = document.getElementById("v2-btn-clear-cache");
  const originalHtml = btn ? btn.innerHTML : "";
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${window.t ? window.t("settings.clearing", "Clearing...") : "Clearing..."}</span>`;
  }
  try {
    // 1. Delete all Service Worker caches (assets, media, audio, wasm)
    if (typeof window !== "undefined" && "caches" in window) {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map((name) => caches.delete(name)));
      console.log("🧹 [Cache Cleaner] Deleted Service Worker caches:", cacheNames);
    }
    // 2. Clear temporary session storage
    try {
      sessionStorage.clear();
    } catch (e) { }

    // 3. User feedback
    if (typeof v2ShowToast === "function") {
      v2ShowToast("🧹 Media & asset cache cleared! Refreshing...", 2200);
    }

    // 4. Force fresh asset reload from server without touching localStorage (preserves anon UID, favorites & push)
    setTimeout(() => {
      window.location.href = window.location.origin + window.location.pathname + "?cache_bust=" + Date.now();
    }, 700);
  } catch (err) {
    console.error("Cache clean error:", err);
    if (typeof v2ShowToast === "function") {
      v2ShowToast("⚠️ Could not clear cache. Reloading...");
    }
    setTimeout(() => {
      window.location.reload();
    }, 500);
  } finally {
    if (btn) {
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }, 2000);
    }
  }
}
window.clearAssetsAndMediaCache = clearAssetsAndMediaCache;

// Dedicated Hardware Permissions Manager with Unblock Guidance
async function checkHardwarePermissions() {
  const micBadge = document.getElementById("v2-perm-status-mic");
  const camBadge = document.getElementById("v2-perm-status-cam");
  if (!micBadge || !camBadge) return;

  if (navigator.permissions && navigator.permissions.query) {
    try {
      const micStatus = await navigator.permissions.query({ name: "microphone" });
      updatePermStateDisplay("mic", micStatus.state);
      micStatus.onchange = () => updatePermStateDisplay("mic", micStatus.state);
    } catch (e) {
      updatePermStateDisplay("mic", localStream ? "granted" : "prompt");
    }

    try {
      const camStatus = await navigator.permissions.query({ name: "camera" });
      updatePermStateDisplay("cam", camStatus.state);
      camStatus.onchange = () => updatePermStateDisplay("cam", camStatus.state);
    } catch (e) {
      updatePermStateDisplay("cam", localStream ? "granted" : "prompt");
    }
  } else {
    updatePermStateDisplay("mic", localStream ? "granted" : "prompt");
    updatePermStateDisplay("cam", localStream ? "granted" : "prompt");
  }
}

function updatePermStateDisplay(type, state) {
  const badge = document.getElementById(`v2-perm-status-${type}`);
  const btn = document.getElementById(`v2-btn-req-${type}`);
  const help = document.getElementById(`v2-${type}-unblock-help`);

  if (!badge) return;
  const stateSpan = badge.querySelector(".v2-perm-state");
  badge.classList.remove("allowed", "blocked");

  if (state === "granted") {
    badge.classList.add("allowed");
    if (stateSpan) stateSpan.textContent = window.t ? window.t("perm.allowed_check", "Allowed ✅") : "Allowed ✅";
    if (btn) {
      btn.textContent = window.t ? window.t("perm.allowed", "Allowed") : "Allowed";
      btn.style.opacity = "0.6";
      btn.disabled = true;
    }
    if (help) help.classList.add("hidden");
  } else if (state === "denied") {
    badge.classList.add("blocked");
    if (stateSpan) stateSpan.textContent = window.t ? window.t("perm.blocked_x", "Blocked ❌") : "Blocked ❌";
    if (btn) {
      btn.textContent = window.t ? window.t("perm.fix_block", "Fix Block") : "Fix Block";
      btn.style.opacity = "1";
      btn.disabled = false;
    }
    if (help) help.classList.remove("hidden");
  } else {
    if (stateSpan) stateSpan.textContent = window.t ? window.t("perm.not_allowed", "Not Allowed") : "Not Allowed";
    if (btn) {
      btn.textContent = type === "mic" ? (window.t ? window.t("perm.allow_mic", "Allow Mic") : "Allow Mic") : (window.t ? window.t("perm.allow_cam", "Allow Camera") : "Allow Camera");
      btn.style.opacity = "1";
      btn.disabled = false;
    }
    if (help) help.classList.add("hidden");
  }
}

async function requestMediaDevicePermission(type) {
  const isMic = type === "mic";
  const label = isMic ? "Microphone" : "Camera";
  const badge = document.getElementById(isMic ? "v2-perm-mic-badge" : "v2-perm-cam-badge");
  const help = document.getElementById(isMic ? "v2-mic-unblock-help" : "v2-cam-unblock-help");
  if (badge && badge.classList.contains("blocked")) {
    if (help) help.classList.remove("hidden");
    v2ShowToast(`⚠️ ${label} is blocked. Tap Lock (🔒) in URL bar > Site settings > Allow ${label}.`);
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia(isMic ? { audio: true } : { video: true });
    stream.getTracks().forEach((t) => t.stop());
    v2ShowToast(`✅ ${label} allowed!`);
    checkHardwarePermissions();
  } catch (err) {
    if (help) help.classList.remove("hidden");
    v2ShowToast(`⚠️ ${label} blocked. Tap Lock (🔒) in URL bar to enable.`);
    checkHardwarePermissions();
  }
}

async function requestMicPermission() {
  return requestMediaDevicePermission("mic");
}

async function requestCamPermission() {
  return requestMediaDevicePermission("cam");
}

// Push Notifications Controller
function syncPushSettingsUI() {
  const toggle = document.getElementById("v2-toggle-push-notif");
  const desc = document.getElementById("v2-push-status-desc");
  if (!toggle || !desc) return;

  if (typeof Notification === "undefined") {
    toggle.checked = false;
    toggle.disabled = true;
    desc.textContent = "Push notifications not supported on this browser";
    return;
  }

  const isEnabled = localStorage.getItem("hg_push_enabled") === "true";
  if (Notification.permission === "granted") {
    toggle.checked = isEnabled;
    desc.textContent = isEnabled ? (window.t ? window.t("perm.push_active", "Active: Get notified when someone connects or messages") : "Active: Get notified when someone connects or messages") : (window.t ? window.t("perm.push_off", "Allowed in browser, notifications turned off") : "Allowed in browser, notifications turned off");
  } else if (Notification.permission === "denied") {
    toggle.checked = false;
    desc.textContent = window.t ? window.t("perm.push_blocked", "⚠️ Blocked in browser settings. Please allow notifications in URL lock icon.") : "⚠️ Blocked in browser settings. Please allow notifications in URL lock icon.";
  } else {
    toggle.checked = false;
    desc.textContent = window.t ? window.t("perm.push_prompt", "Alert me when someone connects or sends a message") : "Alert me when someone connects or sends a message";
  }
}

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/\-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function detectPushDeviceType() {
  const ua = (navigator && navigator.userAgent) || "";
  if (/iPad|tablet/i.test(ua)) return "tablet";
  if (/Mobile|Android|iPhone/i.test(ua)) return "mobile";
  return "desktop";
}

async function registerWebPushSubscription(forceRefresh = false) {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    if (!reg || !reg.pushManager) return;

    const hostOrigin = getBackendOrigin();
    const res = await fetch(`${hostOrigin}/api/v1/strangerchat/push-key`);
    const data = await res.json();
    if (!data || !data.vapidPublicKey) return;

    const applicationServerKey = urlBase64ToUint8Array(data.vapidPublicKey);
    let subscription = await reg.pushManager.getSubscription();

    // Stale/expired token recovery: Unsubscribe to get a fresh token from FCM
    if (subscription && forceRefresh) {
      try {
        await subscription.unsubscribe();
        subscription = null;
      } catch (e) {
        console.warn("[WebPush] Stale subscription unsubscribe notice:", e);
      }
    }

    if (!subscription) {
      subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: applicationServerKey
      });
    }

    if (subscription) {
      await fetch(`${hostOrigin}/api/v1/strangerchat/push-subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subscription: subscription.toJSON ? subscription.toJSON() : subscription,
          device: detectPushDeviceType(),
          anonUserId: getOrCreateAnonUserId()
        })
      });
      console.log("🔔 [WebPush] Active subscription registered successfully with backend!");
    }
  } catch (err) {
    console.debug("[WebPush] Registration notice:", err);
  }
}

async function unregisterWebPushSubscription() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    if (!reg || !reg.pushManager) return;
    const subscription = await reg.pushManager.getSubscription();
    if (subscription) {
      const hostOrigin = getBackendOrigin();
      await fetch(`${hostOrigin}/api/v1/strangerchat/push-unsubscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint: subscription.endpoint })
      }).catch(() => { });
      await subscription.unsubscribe().catch(() => { });
    }
  } catch (err) {
    console.debug("[WebPush] Unsubscribe notice:", err);
  }
}

async function togglePushNotifications(checkbox) {
  if (typeof Notification === "undefined") {
    v2ShowToast("⚠️ Notifications not supported on this browser.");
    checkbox.checked = false;
    return;
  }

  if (checkbox.checked) {
    if (Notification.permission === "granted") {
      localStorage.setItem("hg_push_enabled", "true");
      v2ShowToast("🔔 Notifications enabled!");
      syncPushSettingsUI();
      testSendLocalNotification();
      registerWebPushSubscription(true);
    } else if (Notification.permission === "denied") {
      v2ShowToast("⚠️ Notifications blocked in browser. Tap URL lock icon to allow.");
      checkbox.checked = false;
      syncPushSettingsUI();
    } else {
      try {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          localStorage.setItem("hg_push_enabled", "true");
          v2ShowToast("🔔 Notifications enabled!");
          syncPushSettingsUI();
          testSendLocalNotification();
          registerWebPushSubscription(true);
          if (typeof trackV2Event === "function") {
            trackV2Event("push_permission_granted", { source: "settings_toggle" });
          }
        } else {
          v2ShowToast("⚠️ Notification permission not granted.");
          checkbox.checked = false;
          syncPushSettingsUI();
        }
      } catch (err) {
        checkbox.checked = false;
      }
    }
  } else {
    // Loss Aversion Prompt: Warn user that disabling notifications removes favorites
    if (typeof myFavorites !== "undefined" && myFavorites.size > 0) {
      const confirmProceed = window.confirm("⚠️ Disabling notifications will permanently remove your saved favorites. Do you want to proceed?");
      if (!confirmProceed) {
        checkbox.checked = true;
        syncPushSettingsUI();
        return;
      }
      clearAllFavoritesLocal();
    }
    localStorage.setItem("hg_push_enabled", "false");
    v2ShowToast("🔕 Notifications turned off.");
    syncPushSettingsUI();
    unregisterWebPushSubscription();
  }
}

function testSendLocalNotification() {
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator && navigator.serviceWorker.ready) {
    navigator.serviceWorker.ready.then((reg) => {
      reg.showNotification("#GANG Notifications", {
        body: "Notifications enabled! You'll be alerted on incoming chats and messages.",
        icon: "/assets/icons/icon-192x192.png",
        badge: "/favicon-48x48.png",
        vibrate: [150, 80, 150]
      });
    }).catch(() => { });
  }
}



// Smart Peak Hours Re-Engagement Banner
function checkPeakNotificationReEngagement() {
  try {
    if (typeof Notification === "undefined") return;
    if (Notification.permission !== "default") return;
    if (sessionStorage.getItem("hg_peak_dismissed")) return;

    const banner = document.getElementById("v2-peak-notif-banner");
    if (banner) {
      banner.classList.remove("hidden");
      if (typeof trackV2Event === "function") {
        trackV2Event("peak_prompt_shown", { source: "re_engagement" });
      }
    }
  } catch (e) { }
}

async function acceptPeakNotificationPrompt() {
  const banner = document.getElementById("v2-peak-notif-banner");
  if (banner) banner.classList.add("hidden");

  if (typeof Notification !== "undefined") {
    try {
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        localStorage.setItem("hg_push_enabled", "true");
        v2ShowToast("🔔 Notifications enabled!");
        testSendLocalNotification();
        registerWebPushSubscription();
        if (typeof trackV2Event === "function") {
          trackV2Event("peak_prompt_accepted", { source: "re_engagement" });
        }
      }
    } catch (e) { }
  }
}

function dismissPeakNotificationPrompt() {
  const banner = document.getElementById("v2-peak-notif-banner");
  if (banner) banner.classList.add("hidden");
  sessionStorage.setItem("hg_peak_dismissed", "true");
}

function showPeakNotificationPrompt() {
  const banner = document.getElementById("v2-peak-notif-banner");
  if (banner) banner.classList.remove("hidden");
}

// ============================================================================
// GIF & Sticker In-App Drawer Controller (GIPHY API - Rating: G)
// ============================================================================
let currentGifTab = "gif"; // 'gif' | 'sticker'
let currentGifCategory = "trending";
let currentGifContext = "group"; // 'group' | 'private'
let gifSearchDebounceTimer = null;
const GIPHY_API_KEY = "GlVGYHkr3WSBnllca54iNt0yFbjz7L65";

function openV2GifDrawer(mode = "gif", context = null) {
  if (context) {
    currentGifContext = context;
  } else if (inCall && currentMatchTargetId && currentChatMode) {
    currentGifContext = "private";
  } else {
    currentGifContext = "group";
  }

  if (currentGifContext === "group" && groupLockTimer) {
    return;
  }

  // Close parent attachment / call drawers if open
  const attachModal = document.getElementById("v2-attachment-modal");
  if (attachModal) attachModal.classList.add("hidden");

  const callDrawer = document.getElementById("v2-call-drawer-backdrop");
  if (callDrawer) callDrawer.classList.add("hidden");

  const drawer = document.getElementById("v2-gif-drawer-modal");
  if (drawer) {
    drawer.classList.remove("hidden");
    switchGifTab(mode);
  }
}

function closeV2GifDrawer(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) {
    return;
  }
  const drawer = document.getElementById("v2-gif-drawer-modal");
  if (drawer) drawer.classList.add("hidden");
}

function switchGifTab(tab) {
  currentGifTab = tab === "sticker" ? "sticker" : "gif";
  const btnGifs = document.getElementById("v2-tab-gifs");
  const btnStickers = document.getElementById("v2-tab-stickers");
  const searchInput = document.getElementById("v2-gif-search-input");

  if (btnGifs) btnGifs.classList.toggle("active", currentGifTab === "gif");
  if (btnStickers) btnStickers.classList.toggle("active", currentGifTab === "sticker");

  if (searchInput) {
    searchInput.placeholder = currentGifTab === "gif"
      ? (window.t ? window.t("gif.search_gifs", "Search GIFs on GIPHY...") : "Search GIFs on GIPHY...")
      : (window.t ? window.t("gif.search_stickers", "Search Stickers on GIPHY...") : "Search Stickers on GIPHY...");
    const query = searchInput.value.trim();
    if (query) {
      fetchGiphyMedia(query, "");
    } else {
      fetchGiphyMedia("", currentGifCategory);
    }
  }
}

function selectGifCategory(category) {
  currentGifCategory = category;
  const searchInput = document.getElementById("v2-gif-search-input");
  const clearBtn = document.getElementById("v2-gif-search-clear");
  if (searchInput) searchInput.value = "";
  if (clearBtn) clearBtn.classList.add("hidden");

  const chips = document.querySelectorAll("#v2-gif-chips .v2-gif-chip");
  chips.forEach((c) => {
    c.classList.toggle("active", c.textContent.toLowerCase().includes(category));
  });

  fetchGiphyMedia("", category);
}

function debounceGifSearch() {
  clearTimeout(gifSearchDebounceTimer);
  const searchInput = document.getElementById("v2-gif-search-input");
  const clearBtn = document.getElementById("v2-gif-search-clear");
  if (!searchInput) return;

  const query = searchInput.value.trim();
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", query.length === 0);
  }

  // Deactivate category chips when searching custom query
  if (query.length > 0) {
    document.querySelectorAll("#v2-gif-chips .v2-gif-chip").forEach((c) => c.classList.remove("active"));
  }

  gifSearchDebounceTimer = setTimeout(() => {
    if (query.length > 0) {
      fetchGiphyMedia(query, "");
    } else {
      selectGifCategory("trending");
    }
  }, 320);
}

function clearGifSearch() {
  const searchInput = document.getElementById("v2-gif-search-input");
  const clearBtn = document.getElementById("v2-gif-search-clear");
  if (searchInput) {
    searchInput.value = "";
    searchInput.focus();
  }
  if (clearBtn) clearBtn.classList.add("hidden");
  selectGifCategory("trending");
}

async function fetchGiphyMedia(query = "", category = "trending") {
  const grid = document.getElementById("v2-gif-grid");
  const loader = document.getElementById("v2-gif-loader");
  const empty = document.getElementById("v2-gif-empty");
  if (!grid) return;

  if (loader) loader.classList.remove("hidden");
  if (empty) empty.classList.add("hidden");
  grid.innerHTML = "";

  const endpointType = currentGifTab === "sticker" ? "stickers" : "gifs";
  let url = "";

  if (query) {
    url = `https://api.giphy.com/v1/${endpointType}/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(query)}&limit=24&rating=g`;
  } else if (category === "trending") {
    url = `https://api.giphy.com/v1/${endpointType}/trending?api_key=${GIPHY_API_KEY}&limit=24&rating=g`;
  } else {
    url = `https://api.giphy.com/v1/${endpointType}/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(category)}&limit=24&rating=g`;
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Giphy network error");
    const json = await res.json();
    const items = json.data || [];

    if (loader) loader.classList.add("hidden");

    if (items.length === 0) {
      if (empty) empty.classList.remove("hidden");
      return;
    }

    renderGiphyGrid(items);
  } catch (err) {
    console.error("GIPHY fetch error:", err);
    if (loader) loader.classList.add("hidden");
    if (empty) empty.classList.remove("hidden");
  }
}

function renderGiphyGrid(items) {
  const grid = document.getElementById("v2-gif-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const isSticker = currentGifTab === "sticker";

  items.forEach((item) => {
    const thumbUrl = item.images?.fixed_height_small?.url || item.images?.preview_gif?.url || item.images?.fixed_height?.url;
    const fullUrl = item.images?.fixed_height?.url || item.images?.downsized_medium?.url || item.images?.original?.url;
    if (!thumbUrl || !fullUrl) return;

    const div = document.createElement("div");
    div.className = `v2-gif-item ${isSticker ? "sticker-item" : ""}`;
    div.title = item.title || (isSticker ? "Sticker" : "GIF");

    const img = document.createElement("img");
    img.className = "v2-gif-thumb";
    img.src = thumbUrl;
    img.alt = item.title || "GIF";
    img.loading = "lazy";

    div.appendChild(img);

    div.onclick = () => {
      onSelectGifOrSticker(fullUrl, currentGifTab);
    };

    grid.appendChild(div);
  });
}

function onSelectGifOrSticker(gifUrl, gifType) {
  closeV2GifDrawer();
  if (currentGifContext === "private" && inCall && currentMatchTargetId) {
    sendPrivateGif(gifUrl, gifType);
  } else {
    sendGroupGif(gifUrl, gifType);
  }
}

function sendGroupGif(gifUrl, gifType = "gif") {
  if (!socket || !socket.connected) {
    v2ShowToast("⚠️ Connecting to group chat...");
    return;
  }
  const now = Date.now();
  if (window.__lastGroupGifSendTime && (now - window.__lastGroupGifSendTime < 2500)) {
    v2ShowToast(window.t ? window.t("gif.rate_limit", "⏳ Please wait a moment before sending another GIF!") : "⏳ Please wait a moment before sending another GIF!");
    return;
  }
  window.__lastGroupGifSendTime = now;

  const replyData = activeGroupReplyTo ? {
    id: activeGroupReplyTo.id,
    nickname: activeGroupReplyTo.nickname,
    text: activeGroupReplyTo.text
  } : null;

  socket.emit("send_group_msg", {
    text: gifType === "sticker" ? "🏷️ [Sticker]" : "🎬 [GIF]",
    gif: { url: gifUrl, type: gifType },
    replyTo: replyData
  });

  cancelGroupReply();
}

function sendPrivateGif(gifUrl, gifType = "gif") {
  if (!socket || !currentMatchTargetId) {
    v2ShowToast("⚠️ Connect with a stranger first to send GIFs!");
    return;
  }
  const msgId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
  const replyData = currentV2ReplyTarget ? { ...currentV2ReplyTarget } : null;

  appendMediaMessage("You", gifType, gifUrl, "user", replyData, msgId);

  socket.emit("signal", {
    targetId: currentMatchTargetId,
    signal: {
      type: "chat",
      text: gifType === "sticker" ? "🏷️ [Sticker]" : "🎬 [GIF]",
      gif: { url: gifUrl, type: gifType },
      msgId: msgId,
      replyTo: replyData
    },
    clientVersion: "v2"
  });

  cancelV2ChatReply();
}

// Global Window Exports
window.openV2SettingsModal = openV2SettingsModal;
window.closeV2SettingsModal = closeV2SettingsModal;
window.saveSettingsNickname = saveSettingsNickname;
window.applyDefaultVoicePersona = applyDefaultVoicePersona;
window.toggleSoundMute = toggleSoundMute;
window.checkHardwarePermissions = checkHardwarePermissions;
window.requestMicPermission = requestMicPermission;
window.requestCamPermission = requestCamPermission;
window.togglePushNotifications = togglePushNotifications;
window.acceptPeakNotificationPrompt = acceptPeakNotificationPrompt;
window.dismissPeakNotificationPrompt = dismissPeakNotificationPrompt;
window.showPeakNotificationPrompt = showPeakNotificationPrompt;
window.isRestrictedNickname = isRestrictedNickname;
window.openV2GifDrawer = openV2GifDrawer;
window.closeV2GifDrawer = closeV2GifDrawer;
window.switchGifTab = switchGifTab;
window.selectGifCategory = selectGifCategory;
window.debounceGifSearch = debounceGifSearch;
window.clearGifSearch = clearGifSearch;
window.onSelectGifOrSticker = onSelectGifOrSticker;
window.sendGroupGif = sendGroupGif;
window.sendPrivateGif = sendPrivateGif;

// Quoted Reply Smooth Scroll & Context Peek Sheet (Approach 2)
function handleQuotedReplyClick(targetOrEl, authorNick, snippetText) {
  let targetMsgId = targetOrEl;
  if (targetOrEl && typeof targetOrEl === "object" && targetOrEl.getAttribute) {
    targetMsgId = targetOrEl.getAttribute("data-target-id") || "";
    authorNick = targetOrEl.getAttribute("data-reply-nick") || authorNick;
    snippetText = targetOrEl.getAttribute("data-reply-full") || targetOrEl.getAttribute("data-reply-snippet") || snippetText;
  }
  if (!targetMsgId && !snippetText) return;

  let targetElem = null;
  if (targetMsgId) {
    targetElem = document.getElementById("msg-" + targetMsgId) || document.getElementById(targetMsgId);
  }

  // Case 1: Target message is currently in the DOM -> Smooth scroll & pulse highlight
  if (targetElem) {
    targetElem.scrollIntoView({ behavior: "smooth", block: "center" });
    targetElem.classList.remove("v2-msg-highlight-pulse");
    void targetElem.offsetWidth; // trigger reflow
    targetElem.classList.add("v2-msg-highlight-pulse");
    setTimeout(() => {
      if (targetElem) targetElem.classList.remove("v2-msg-highlight-pulse");
    }, 1800);
    return;
  }

  // Case 2: Target message was auto-deleted / rolled off the feed -> Open Context Peek Card (Approach 2)
  openV2ContextPeek(authorNick, snippetText);
}

function openV2ContextPeek(authorNick, snippetText) {
  const modal = document.getElementById("v2-context-peek-modal");
  const nameElem = document.getElementById("v2-peek-author-name");
  const textElem = document.getElementById("v2-peek-snippet-text");

  if (nameElem) nameElem.textContent = authorNick || "Stranger";
  if (textElem) textElem.textContent = snippetText || "(Message content)";

  if (modal) {
    modal.classList.remove("hidden");
  }
}

function closeV2ContextPeek(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) {
    return;
  }
  const modal = document.getElementById("v2-context-peek-modal");
  if (modal) modal.classList.add("hidden");
}

window.handleQuotedReplyClick = handleQuotedReplyClick;
window.openV2ContextPeek = openV2ContextPeek;
window.closeV2ContextPeek = closeV2ContextPeek;
window.APP_CLIENT_VERSION = APP_CLIENT_VERSION;
window.handleAppVersionSync = handleAppVersionSync;
window.getMediaDisplayMode = getMediaDisplayMode;
window.setMediaDisplayMode = setMediaDisplayMode;
window.openV2CallAttachModal = openV2CallAttachModal;
window.closeV2CallAttachModal = closeV2CallAttachModal;
window.selectCallMediaMode = selectCallMediaMode;
window.triggerV2AudioMediaUpload = triggerV2AudioMediaUpload;
window.dismissV2AudioSharedMedia = dismissV2AudioSharedMedia;
window.dismissV2VideoSharedMedia = dismissV2VideoSharedMedia;
window.revealAudioStageMedia = revealAudioStageMedia;
window.revealVideoStageMedia = revealVideoStageMedia;
window.revealMediaCard = revealMediaCard;
window.hideMediaCard = hideMediaCard;
window.hideAudioStageMedia = hideAudioStageMedia;
window.hideVideoStageMedia = hideVideoStageMedia;
window.syncAudioMuteUI = syncAudioMuteUI;
window.syncVideoCamUI = syncVideoCamUI;
window.resetMediaControlStates = resetMediaControlStates;
window.renderGroupMessageRow = renderGroupMessageRow;
window.checkForAppUpdates = checkForAppUpdates;
window.clearAssetsAndMediaCache = clearAssetsAndMediaCache;
window.triggerHapticPulse = triggerHapticPulse;
window.openGroupPollModal = openGroupPollModal;
window.closeGroupPollModal = closeGroupPollModal;
window.addGroupPollOptionRow = addGroupPollOptionRow;
window.removeGroupPollOptionRow = removeGroupPollOptionRow;
window.submitGroupPollForm = submitGroupPollForm;
window.deleteMyPendingPoll = deleteMyPendingPoll;
window.voteGroupPoll = voteGroupPoll;
window.reportGroupPoll = reportGroupPoll;
window.handleGroupReportBtn = handleGroupReportBtn;
window.openGroupReportModal = openGroupReportModal;
window.closeGroupReportModal = closeGroupReportModal;
window.selectReportReason = selectReportReason;
window.submitGroupReport = submitGroupReport;

/* ==========================================================================
   User Profile Card, Mood Subtitle & Active-Time Crown Tiers
   ========================================================================== */
function getDefaultAvatarEmoji(uid) {
  const list = Array.isArray(ALL_PROFILE_AVATAR_EMOJIS) && ALL_PROFILE_AVATAR_EMOJIS.length
    ? ALL_PROFILE_AVATAR_EMOJIS
    : ["🦊", "🐼", "🦁", "🐯", "🐨", "🐸", "🐙", "🦋", "🦄", "🦅"];
  if (!uid || typeof uid !== "string") return list[0];
  let h = 0;
  for (let i = 0; i < uid.length; i++) {
    h = ((h << 5) - h + uid.charCodeAt(i)) | 0;
  }
  return list[Math.abs(h) % list.length];
}

function getEffectiveMyAvatar(prof) {
  const uid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : "";
  const choice = prof ? prof.avatarEmoji : null;
  if (choice === "LETTER") return { isEmoji: false, value: null, choice: "LETTER" };
  if (choice) return { isEmoji: true, value: choice, choice };
  return { isEmoji: true, value: getDefaultAvatarEmoji(uid), choice: null };
}

function buildCrownLadderHtml(activeTier) {
  const tierKey = activeTier || "none";
  const activeIdx = Math.max(0, CROWN_LADDER_STEPS.findIndex(s => s.key === tierKey));
  return CROWN_LADDER_STEPS.map((step, idx) => {
    const stateCls = idx === activeIdx ? "current" : (idx < activeIdx ? "passed" : "upcoming");
    const connector = idx > 0 ? `<span class="v2-crown-step-line ${idx <= activeIdx ? "filled" : ""}"></span>` : "";
    const lbl = window.t ? window.t("crown.tier_" + (step.key === "purple" ? "royal" : step.key), step.label) : step.label;
    return `${connector}<div class="v2-crown-step ${stateCls}" style="--step-color: ${step.color};" title="${lbl} (${step.minPts}+ pts)"><span class="v2-crown-step-dot">${step.icon}</span><span class="v2-crown-step-lbl">${lbl}</span></div>`;
  }).join("");
}

function getPrestigeBadgeFromPts(pts) {
  const p = Number(pts) || 0;
  if (p >= 12000) return "LEGEND";
  if (p >= 8500) return "BOSS";
  if (p >= 6000) return "ELITE";
  if (p >= 4000) return "VIP";
  return null;
}

function buildPrestigeBadgeHtml(badgeName, isVipFlag) {
  const badge = badgeName || (isVipFlag ? "VIP" : null);
  if (!badge) return "";
  const safeBadge = escapeHtml(String(badge).toUpperCase());
  const cls = `badge-${safeBadge.toLowerCase()}`;
  return `<sup class="v2-vip-tm-badge ${cls}" title="${window.t ? window.t("crown.reserved_badge_title", "{{badge}} Member (4,000+ pts) — Reserved Name", { badge: safeBadge }) : `${safeBadge} Member (4,000+ pts) — Reserved Name`}">${safeBadge}</sup>`;
}

function renderSettingsCrownLadder(crownTier, crownPoints, isVipFlag = false) {
  const trackEl = document.getElementById("v2-settings-crown-ladder");
  const progEl = document.getElementById("v2-settings-crown-progress");
  const barFillEl = document.getElementById("v2-settings-crown-bar-fill");
  const tier = crownTier || "none";
  const pts = typeof crownPoints === "number" ? crownPoints : 0;
  const isVip = Boolean(isVipFlag || pts >= 4000);
  if (trackEl) {
    trackEl.innerHTML = buildCrownLadderHtml(tier);
  }
  const idx = Math.max(0, CROWN_LADDER_STEPS.findIndex(s => s.key === tier));
  const currStep = CROWN_LADDER_STEPS[idx];
  const nextStep = CROWN_LADDER_STEPS[idx + 1];
  let pct = 100;
  if (progEl) {
    if (nextStep) {
      const rem = Math.max(0, nextStep.minPts - pts);
      const span = Math.max(1, nextStep.minPts - currStep.minPts);
      pct = Math.min(100, Math.max(4, Math.round(((pts - currStep.minPts) / span) * 100)));
      const nextLabel = window.t ? window.t("crown.tier_" + (nextStep.key === "purple" ? "royal" : nextStep.key), nextStep.label) : nextStep.label;
      progEl.textContent = window.t ? window.t("crown.progress_next", "{{pts}} pts ({{rem}} to {{tier}})", { pts, rem, tier: nextLabel }) : `${pts} pts (${rem} to ${nextStep.label})`;
      progEl.style.color = currStep.color;
    } else if (pts < 4000) {
      const remVip = Math.max(0, 4000 - pts);
      pct = Math.min(100, Math.max(5, Math.round(((pts - 2500) / 1500) * 100)));
      progEl.textContent = window.t ? window.t("crown.progress_next", "{{pts}} pts ({{rem}} to {{tier}})", { pts, rem: remVip, tier: "VIP" }) : `${pts} pts (${remVip} to VIP)`;
      progEl.style.color = currStep.color;
    } else if (pts < 6000) {
      pct = Math.min(100, Math.max(5, Math.round(((pts - 4000) / 2000) * 100)));
      progEl.textContent = window.t ? window.t("crown.progress_prestige", "{{pts}} pts • {{curr}} ({{rem}} to {{next}})", { pts, curr: "VIP", rem: 6000 - pts, next: "ELITE" }) : `${pts} pts • VIP (${6000 - pts} to ELITE)`;
      progEl.style.color = "#fbbf24";
    } else if (pts < 8500) {
      pct = Math.min(100, Math.max(5, Math.round(((pts - 6000) / 2500) * 100)));
      progEl.textContent = window.t ? window.t("crown.progress_prestige", "{{pts}} pts • {{curr}} ({{rem}} to {{next}})", { pts, curr: "ELITE", rem: 8500 - pts, next: "BOSS" }) : `${pts} pts • ELITE (${8500 - pts} to BOSS)`;
      progEl.style.color = "#38bdf8";
    } else if (pts < 12000) {
      pct = Math.min(100, Math.max(5, Math.round(((pts - 8500) / 3500) * 100)));
      progEl.textContent = window.t ? window.t("crown.progress_prestige", "{{pts}} pts • {{curr}} ({{rem}} to {{next}})", { pts, curr: "BOSS", rem: 12000 - pts, next: "LEGEND" }) : `${pts} pts • BOSS (${12000 - pts} to LEGEND)`;
      progEl.style.color = "#fb7185";
    } else {
      pct = 100;
      progEl.textContent = window.t ? window.t("crown.progress_legend", "{{pts}} pts • LEGEND", { pts }) : `${pts} pts • LEGEND`;
      progEl.style.color = "#fde047";
    }
  }
  if (barFillEl) {
    barFillEl.style.width = `${pct}%`;
    barFillEl.style.background = isVip
      ? "linear-gradient(90deg, #fbbf24, #c084fc)"
      : `linear-gradient(90deg, #38bdf8, ${currStep.color})`;
  }
}

function showCelebrationPill(htmlContent) {
  const isPrivateCall = typeof inCall !== "undefined" && inCall;
  const feed = isPrivateCall
    ? document.getElementById("v2-chat-messages")
    : document.getElementById("v2-group-messages-feed");
  if (!feed) return;

  const isNearBottom = isPrivateCall
    ? (feed.scrollHeight - feed.scrollTop - feed.clientHeight < 120)
    : (typeof isGroupFeedNearBottom === "function" ? isGroupFeedNearBottom(120) : true);

  const pill = document.createElement("div");
  pill.className = "v2-group-celebration-pill";
  pill.innerHTML = htmlContent;
  pill.onclick = handleCelebrationPillClick;
  feed.appendChild(pill);

  if (isNearBottom) {
    feed.scrollTop = feed.scrollHeight;
  }
}

function showCrownLevelUpPill(data) {
  const tierMeta = CROWN_LADDER_STEPS.find(s => s.key === data.newTier) || CROWN_LADDER_STEPS[1];
  const tierLbl = window.t ? window.t("crown.tier_" + (tierMeta.key === "purple" ? "royal" : tierMeta.key), tierMeta.label) : tierMeta.label;
  const favCap = data.favoritesCap || 5;
  if (data.justUnlockedBadge && data.justUnlockedBadge !== "VIP") {
    showCelebrationPill(window.t ? window.t("crown.badge_unlocked", "🏆 <strong>{{badge}} Unlocked!</strong>", { badge: escapeHtml(data.justUnlockedBadge) }) : `🏆 <strong>${escapeHtml(data.justUnlockedBadge)} Unlocked!</strong>`);
  } else if (data.justUnlockedVip || data.justUnlockedBadge === "VIP") {
    showCelebrationPill(window.t ? window.t("crown.vip_unlocked", "👑 <strong>VIP Unlocked!</strong> Name Reserved") : `👑 <strong>VIP Unlocked!</strong> Name Reserved`);
  } else if (favCap > 5) {
    showCelebrationPill(window.t ? window.t("crown.level_up_favs", "🎉 <strong>Level Up!</strong> {{icon}} {{tier}} • <strong>{{favs}} Favs</strong> ⭐", { icon: tierMeta.icon, tier: tierLbl, favs: favCap }) : `🎉 <strong>Level Up!</strong> ${tierMeta.icon} ${tierLbl} • <strong>${favCap} Favs</strong> ⭐`);
  } else {
    showCelebrationPill(window.t ? window.t("crown.level_up_crown", "🎉 <strong>Level Up!</strong> {{icon}} {{tier}} Crown", { icon: tierMeta.icon, tier: tierLbl }) : `🎉 <strong>Level Up!</strong> ${tierMeta.icon} ${tierLbl} Crown`);
  }
}

function showDailyStreakPill(data) {
  const days = data.streakDays || 1;
  const bonus = data.bonusPoints || 15;
  showCelebrationPill(window.t ? window.t("crown.daily_streak_pill", "🔥 <strong>Day {{days}} Streak</strong> • +{{bonus}} pts", { days, bonus }) : `🔥 <strong>Day ${days} Streak</strong> • +${bonus} pts`);
}

function handleCelebrationPillClick() {
  if (typeof openV2SettingsModal === "function") {
    openV2SettingsModal();
  }
}

function openCrownInfoModal(event) {
  if (event && event.stopPropagation) event.stopPropagation();
  const modal = document.getElementById("v2-crown-info-modal");
  if (modal) modal.classList.remove("hidden");
}

function closeCrownInfoModal(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) return;
  const modal = document.getElementById("v2-crown-info-modal");
  if (modal) modal.classList.add("hidden");
}

function getSavedUserProfile() {
  const fallback = DEFAULT_USER_PROFILE || {
    avatarEmoji: null,
    mood: "chilling",
    languages: ["English"],
    interests: ["🎬 Movies", "🎵 Music"]
  };
  try {
    const raw = localStorage.getItem("hg_user_profile");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        avatarEmoji: parsed.avatarEmoji || null,
        mood: parsed.mood !== undefined ? parsed.mood : fallback.mood,
        languages: Array.isArray(parsed.languages) ? parsed.languages : [...fallback.languages],
        interests: Array.isArray(parsed.interests) ? parsed.interests : [...fallback.interests]
      };
    }
  } catch (e) { }
  return {
    avatarEmoji: null,
    mood: fallback.mood,
    languages: [...fallback.languages],
    interests: [...fallback.interests]
  };
}

function saveUserProfileLocalAndSync(profileObj) {
  try {
    localStorage.setItem("hg_user_profile", JSON.stringify(profileObj));
  } catch (e) { }
  if (typeof socket !== "undefined" && socket && socket.connected) {
    socket.emit("update_user_profile", {
      anonUserId: getOrCreateAnonUserId(),
      avatarEmoji: profileObj.avatarEmoji || null,
      mood: profileObj.mood,
      languages: profileObj.languages,
      interests: profileObj.interests
    });
  }
  const statusEl = document.getElementById("v2-profile-save-status");
  if (statusEl) {
    statusEl.classList.remove("hidden");
    clearTimeout(window.__profileSavedTimer);
    window.__profileSavedTimer = setTimeout(() => statusEl.classList.add("hidden"), 1800);
  }
}

function startCrownVisibilityHeartbeat() {
  if (window.__crownHeartbeatStarted) return;
  window.__crownHeartbeatStarted = true;
  setInterval(() => {
    if (
      document.visibilityState === "visible" &&
      typeof socket !== "undefined" &&
      socket &&
      socket.connected
    ) {
      socket.emit("app_active_heartbeat");
    }
  }, 60000);
}

function syncSavedProfileOnConnect(uid) {
  startCrownVisibilityHeartbeat();
  const prof = getSavedUserProfile();
  if ((prof.avatarEmoji || prof.mood || prof.languages.length > 0 || prof.interests.length > 0) && socket && socket.connected) {
    socket.emit("update_user_profile", {
      anonUserId: uid || getOrCreateAnonUserId(),
      avatarEmoji: prof.avatarEmoji || null,
      mood: prof.mood,
      languages: prof.languages,
      interests: prof.interests
    });
  }
}

function handleUserProfileUpdated(data) {
  if (!data) return;
  try {
    localStorage.setItem("hg_user_profile", JSON.stringify({
      avatarEmoji: data.avatarEmoji || null,
      mood: data.mood || null,
      languages: Array.isArray(data.languages) ? data.languages : [],
      interests: Array.isArray(data.interests) ? data.interests : []
    }));
  } catch (e) { }
}

function getCrownIconHtml(tier) {
  if (!tier || tier === "none" || !CROWN_TIER_META[tier]) return "";
  const meta = CROWN_TIER_META[tier];
  return `<i class="fa-solid fa-crown v2-msg-crown tier-${tier}" title="${meta.label}"></i>`;
}

function openProfilePickerModal(mode) {
  activeProfilePickerMode = mode;
  const modal = document.getElementById("v2-profile-picker-modal");
  if (!modal) return;
  modal.classList.toggle("is-fullscreen", mode === "languages");
  if (mode === "languages") {
    const settingsModal = document.getElementById("v2-settings-modal");
    if (!settingsModal || settingsModal.classList.contains("hidden")) {
      window._settingsInitialLaunchPref = typeof getLaunchGangPreference === "function" ? getLaunchGangPreference() : "auto";
      window._settingsInitialAutoLang = typeof getAutoEffectiveSpokenLang === "function" ? getAutoEffectiveSpokenLang() : null;
      window._settingsLaunchPrefDirty = false;
    }
  }
  renderProfilePickerModalBody();
  modal.classList.remove("hidden");
}

function closeProfilePickerModal(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) return;
  const prevMode = activeProfilePickerMode;
  activeProfilePickerMode = null;
  const modal = document.getElementById("v2-profile-picker-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("is-fullscreen");
  }
  if (prevMode === "languages") {
    const settingsModal = document.getElementById("v2-settings-modal");
    if (!settingsModal || settingsModal.classList.contains("hidden")) {
      applyPendingLaunchGangOnSettingsExit();
    }
  }
}

function renderProfilePickerModalBody() {
  if (!activeProfilePickerMode) return;
  const titleEl = document.getElementById("v2-profile-picker-title");
  const subEl = document.getElementById("v2-profile-picker-sub");
  const bodyEl = document.getElementById("v2-profile-picker-body");
  if (!bodyEl) return;

  const prof = getSavedUserProfile();
  const firstChar = ((typeof currentNickname === "string" && currentNickname) ? currentNickname : "S").trim().charAt(0).toUpperCase() || "S";
  const effAvatar = getEffectiveMyAvatar(prof);

  if (activeProfilePickerMode === "avatar") {
    if (titleEl) titleEl.textContent = window.t ? window.t("profile.choose_avatar", "Choose Avatar Icon") : "Choose Avatar Icon";
    if (subEl) subEl.textContent = window.t ? window.t("profile.choose_avatar_sub", "Dynamic emoji assigned by default, or pick your own / first letter") : "Dynamic emoji assigned by default, or pick your own / first letter";
    const activeCat = PROFILE_AVATAR_CATEGORIES.find(c => c.key === activeAvatarCategoryKey) || PROFILE_AVATAR_CATEGORIES[0];
    const tabsHtml = PROFILE_AVATAR_CATEGORIES.map(cat => {
      const catLbl = window.t ? window.t("profile.cat_" + cat.key, cat.label) : cat.label;
      return `<button type="button" class="v2-avatar-cat-tab ${cat.key === activeAvatarCategoryKey ? "active" : ""}" onclick="selectProfileAvatarCategory('${cat.key}')">${escapeHtml(catLbl)}</button>`;
    }).join("");
    const gridHtml = activeCat.emojis.map(em =>
      `<button type="button" class="v2-avatar-emoji-btn ${effAvatar.choice === em ? "active" : ""}" onclick="selectProfileAvatarEmoji('${em}')">${em}</button>`
    ).join("");
    const previewDisplay = effAvatar.isEmoji ? effAvatar.value : firstChar;
    const statusText = effAvatar.choice === "LETTER"
      ? (window.t ? window.t("profile.first_letter", "First Letter ({{ch}})", { ch: firstChar }) : `First Letter (${firstChar})`)
      : (effAvatar.choice ? (window.t ? window.t("profile.custom_emoji", "Custom Emoji") : "Custom Emoji") : (window.t ? window.t("profile.default_emoji", "Default Dynamic Emoji") : "Default Dynamic Emoji"));
    bodyEl.innerHTML = `
      <div class="v2-avatar-editor-header">
        <div class="v2-avatar-editor-title-row">
          <span class="v2-avatar-preview-circle ${effAvatar.isEmoji ? "is-emoji" : ""}">${escapeHtml(previewDisplay)}</span>
          <div class="v2-profile-sub">${statusText}</div>
        </div>
        <div style="display: flex; gap: 6px;">
          <button type="button" class="v2-avatar-reset-btn ${effAvatar.choice === "LETTER" ? "active" : ""}" style="${effAvatar.choice === "LETTER" ? "border-color:#38bdf8;color:#fff;background:rgba(56,189,248,0.2);" : ""}" onclick="selectProfileAvatarEmoji('LETTER')">
            ${window.t ? window.t("profile.letter_btn", "{{ch}} Letter", { ch: escapeHtml(firstChar) }) : `${escapeHtml(firstChar)} Letter`}
          </button>
          <button type="button" class="v2-avatar-reset-btn" ${!effAvatar.choice ? 'disabled style="opacity:0.45;"' : ""} onclick="selectProfileAvatarEmoji(null)">
            <i class="fa-solid fa-rotate-left"></i> ${window.t ? window.t("profile.reset", "Reset") : "Reset"}
          </button>
        </div>
      </div>
      <div class="v2-avatar-cat-tabs">${tabsHtml}</div>
      <div class="v2-avatar-emoji-grid">${gridHtml}</div>
    `;
  } else if (activeProfilePickerMode === "mood") {
    if (titleEl) titleEl.textContent = window.t ? window.t("profile.mood", "Current Mood") : "Current Mood";
    if (subEl) subEl.textContent = window.t ? window.t("profile.mood_sub", "Displayed on your Group Chat bubble (tap again to clear)") : "Displayed on your Group Chat bubble (tap again to clear)";
    bodyEl.innerHTML = `<div class="v2-editor-chips-wrap">${PROFILE_MOOD_OPTIONS.map(m =>
      `<button type="button" class="v2-editor-chip ${prof.mood === m.key ? "active" : ""}" onclick="toggleProfileMood('${m.key}')">${escapeHtml(translateProfileMoodLabel(m.key))}</button>`
    ).join("")}</div>`;
  } else if (activeProfilePickerMode === "languages") {
    if (titleEl) titleEl.textContent = window.t ? window.t("profile.languages_spoken", "Languages Spoken") : "Languages Spoken";
    if (subEl) subEl.textContent = window.t ? window.t("profile.select_up_to_5", "Select up to 5 ({{n}}/5 selected)", { n: prof.languages.length }) : `Select up to 5 (${prof.languages.length}/5 selected)`;
    const existingSearch = document.getElementById("v2-lang-picker-search");
    const prevQuery = existingSearch ? existingSearch.value : "";
    const curPref = getLaunchGangPreference();
    const searchPh = window.t ? window.t("profile.search_languages", "Search languages...") : "Search languages...";
    const autoLabel = window.t ? window.t("profile.launch_auto", "✨ Auto") : "✨ Auto";
    const globalLabel = window.t ? window.t("profile.launch_global", "🌐 Global (#GANG)") : "🌐 Global (#GANG)";
    const launchBtnLabel = window.t ? window.t("profile.launch_gang", "Launch #GANG") : "Launch #GANG";
    const selectedLangs = PROFILE_LANGUAGE_OPTIONS.filter((l) => prof.languages.includes(l));
    const otherLangs = PROFILE_LANGUAGE_OPTIONS.filter((l) => !prof.languages.includes(l));
    const orderedLangs = [...selectedLangs, ...otherLangs];

    const rowsHtml = orderedLangs.map((l) => {
      const isSpoken = prof.languages.includes(l);
      const isEn = l === "English";
      const targetCode = isEn ? "GLOBAL" : l.toUpperCase();
      const isLaunch = curPref === targetCode;
      return `<div class="v2-lang-list-row ${isSpoken ? "is-spoken" : ""} ${isLaunch ? "is-launch" : ""}" data-lang-label="${escapeHtml(l.toLowerCase())}">
        <button type="button" class="v2-lang-check-btn" onclick="toggleProfileLanguage('${escapeHtml(l)}')">
          <span class="v2-lang-check-box ${isSpoken ? "checked" : ""}">${isSpoken ? '<i class="fa-solid fa-check"></i>' : ""}</span>
          <span>${escapeHtml(l)}</span>
        </button>
        <button type="button" class="v2-lang-launch-radio ${isLaunch ? "active" : ""}" onclick="selectLaunchGangForLanguage('${escapeHtml(l)}')">
          <span class="v2-lang-radio-dot"></span>
          <span>🚀</span>
        </button>
      </div>`;
    }).join("");

    bodyEl.innerHTML = `<div class="v2-lang-list-wrap">
      <input type="search" id="v2-lang-picker-search" class="v2-lang-search-input" value="${escapeHtml(prevQuery)}" placeholder="${escapeHtml(searchPh)}" oninput="filterProfileLanguageChips(this.value)" autocomplete="off" />
      <div class="v2-lang-list-row ${curPref === "auto" ? "is-launch" : ""}" data-lang-label="auto">
        <div class="v2-lang-check-btn" style="cursor:default;"><span>${escapeHtml(autoLabel)}</span></div>
        <button type="button" class="v2-lang-launch-radio ${curPref === "auto" ? "active" : ""}" onclick="selectLaunchGangPreference('auto')">
          <span class="v2-lang-radio-dot"></span>
          <span>${escapeHtml(launchBtnLabel)}</span>
        </button>
      </div>
      <div class="v2-lang-list-row ${curPref === "GLOBAL" ? "is-launch" : ""}" data-lang-label="global">
        <div class="v2-lang-check-btn" style="cursor:default;"><span>${escapeHtml(globalLabel)}</span></div>
        <button type="button" class="v2-lang-launch-radio ${curPref === "GLOBAL" ? "active" : ""}" onclick="selectLaunchGangPreference('GLOBAL')">
          <span class="v2-lang-radio-dot"></span>
          <span>${escapeHtml(launchBtnLabel)}</span>
        </button>
      </div>
      <div class="v2-lang-list-colhead"><span>${escapeHtml(window.t ? window.t("profile.languages", "Languages") : "Languages")}</span><span>${escapeHtml(launchBtnLabel)}</span></div>
      <div id="v2-lang-picker-chips" style="display:flex;flex-direction:column;gap:8px;">${rowsHtml}</div>
    </div>`;
    if (prevQuery) filterProfileLanguageChips(prevQuery);
  } else if (activeProfilePickerMode === "interests") {
    if (titleEl) titleEl.textContent = window.t ? window.t("profile.interests", "Interests") : "Interests";
    if (subEl) subEl.textContent = window.t ? window.t("profile.select_up_to_5", "Select up to 5 ({{n}}/5 selected)", { n: prof.interests.length }) : `Select up to 5 (${prof.interests.length}/5 selected)`;
    bodyEl.innerHTML = `<div class="v2-editor-chips-wrap">${PROFILE_INTEREST_OPTIONS.map(i =>
      `<button type="button" class="v2-editor-chip ${prof.interests.includes(i) ? "active" : ""}" onclick="toggleProfileInterest('${escapeHtml(i)}')">${escapeHtml(translateProfileInterestLabel(i))}</button>`
    ).join("")}</div>`;
  }
}

function getLaunchGangPreference() {
  try {
    const raw = String(localStorage.getItem("hg_launch_gang") || "").trim().toUpperCase();
    if (raw && raw !== "AUTO") return raw;
    if (localStorage.getItem("hg_explicit_global_choice") === "1") return "GLOBAL";
  } catch (e) { }
  return "auto";
}

function getLaunchGangDisplayLabel() {
  const pref = getLaunchGangPreference();
  if (pref === "GLOBAL") {
    return window.t ? window.t("profile.launch_global", "🌐 Global (#GANG)") : "🌐 Global (#GANG)";
  }
  if (pref && pref !== "auto") {
    const matchLang = PROFILE_LANGUAGE_OPTIONS.find((l) => l && l.toUpperCase() === pref);
    return matchLang ? `🚀 ${matchLang} (#${pref})` : `🚀 #${pref}`;
  }
  const prof = typeof getSavedUserProfile === "function" ? getSavedUserProfile() : { languages: [] };
  const regional = (prof.languages || []).filter((l) => l && l !== "English");
  const autoBase = window.t ? window.t("profile.launch_auto", "✨ Auto") : "✨ Auto";
  return regional.length > 0 ? `${autoBase} (${regional[0]})` : autoBase;
}

function selectLaunchGangPreference(val) {
  const norm = String(val || "auto").trim();
  const upper = norm.toUpperCase();
  const finalVal = (upper === "AUTO" || !norm) ? "auto" : upper;
  try {
    localStorage.setItem("hg_launch_gang", finalVal);
    if (finalVal === "GLOBAL") {
      localStorage.setItem("hg_explicit_global_choice", "1");
    } else {
      localStorage.removeItem("hg_explicit_global_choice");
    }
  } catch (e) { }
  window._settingsLaunchPrefDirty = true;
  renderProfileEditorChips();
  v2ShowToast(`🚀 ${getLaunchGangDisplayLabel()}`, 1800);
}

function selectLaunchGangForLanguage(lang) {
  const prof = getSavedUserProfile();
  if (!prof.languages.includes(lang)) {
    if (prof.languages.length >= 5) {
      v2ShowToast(window.t ? window.t("profile.max_langs", "You can select up to 5 languages.") : "You can select up to 5 languages.", 2000);
      return;
    }
    prof.languages.push(lang);
    saveUserProfileLocalAndSync(prof);
    if (typeof refreshMyAndJoinedGangs === "function") refreshMyAndJoinedGangs();
  }
  const target = lang === "English" ? "GLOBAL" : lang.toUpperCase();
  selectLaunchGangPreference(target);
}
window.getLaunchGangPreference = getLaunchGangPreference;
window.selectLaunchGangPreference = selectLaunchGangPreference;
window.selectLaunchGangForLanguage = selectLaunchGangForLanguage;

function renderProfileEditorChips() {
  const prof = getSavedUserProfile();
  const firstChar = ((typeof currentNickname === "string" && currentNickname) ? currentNickname : "S").trim().charAt(0).toUpperCase() || "S";
  const effAvatar = getEffectiveMyAvatar(prof);

  const sumAvatarEl = document.getElementById("v2-summary-avatar-preview");
  const sumAvatarTxt = document.getElementById("v2-summary-avatar-text");
  const sumMoodTxt = document.getElementById("v2-summary-mood-text");
  const sumLangsTxt = document.getElementById("v2-summary-langs-text");
  const sumLaunchGangTxt = document.getElementById("v2-summary-launch-gang-text");
  const sumIntTxt = document.getElementById("v2-summary-interests-text");

  if (sumAvatarEl) {
    sumAvatarEl.textContent = effAvatar.isEmoji ? effAvatar.value : firstChar;
    sumAvatarEl.classList.toggle("is-emoji", effAvatar.isEmoji);
  }
  if (sumAvatarTxt) {
    sumAvatarTxt.textContent = effAvatar.choice === "LETTER"
      ? (window.t ? window.t("profile.first_letter", "First Letter ({{ch}})", { ch: firstChar }) : `First Letter (${firstChar})`)
      : (effAvatar.choice
        ? (window.t ? window.t("profile.emoji_val", "Emoji ({{em}})", { em: effAvatar.value }) : `Emoji (${effAvatar.value})`)
        : (window.t ? window.t("profile.auto_val", "Auto ({{em}})", { em: effAvatar.value }) : `Auto (${effAvatar.value})`));
  }
  if (sumMoodTxt) {
    sumMoodTxt.textContent = prof.mood ? translateProfileMoodLabel(prof.mood) : (window.t ? window.t("profile.none", "None") : "None");
  }
  if (sumLangsTxt) {
    const launchBadge = `<span class="v2-summary-mini-chip launch-badge">${escapeHtml(getLaunchGangDisplayLabel())}</span>`;
    if (prof.languages.length > 0) {
      sumLangsTxt.innerHTML = `<div class="v2-summary-chips-wrap">${prof.languages.map(l => `<span class="v2-summary-mini-chip lang">${escapeHtml(l)}</span>`).join("")}${launchBadge}</div>`;
    } else {
      sumLangsTxt.innerHTML = `<div class="v2-summary-chips-wrap">${launchBadge}</div>`;
    }
  }
  if (sumIntTxt) {
    if (prof.interests.length > 0) {
      sumIntTxt.innerHTML = `<div class="v2-summary-chips-wrap">${prof.interests.map(i => `<span class="v2-summary-mini-chip">${escapeHtml(translateProfileInterestLabel(i))}</span>`).join("")}</div>`;
    } else {
      sumIntTxt.textContent = window.t ? window.t("profile.none", "None") : "None";
    }
  }

  if (activeProfilePickerMode) {
    renderProfilePickerModalBody();
  }
}

function selectProfileAvatarCategory(catKey) {
  activeAvatarCategoryKey = catKey;
  renderProfileEditorChips();
}

function selectProfileAvatarEmoji(emojiOrNull) {
  const prof = getSavedUserProfile();
  prof.avatarEmoji = emojiOrNull ? (prof.avatarEmoji === emojiOrNull ? null : emojiOrNull) : null;
  saveUserProfileLocalAndSync(prof);
  renderProfileEditorChips();
}

function toggleProfileMood(moodKey) {
  const prof = getSavedUserProfile();
  prof.mood = (prof.mood === moodKey) ? null : moodKey;
  saveUserProfileLocalAndSync(prof);
  renderProfileEditorChips();
}

function filterProfileLanguageChips(val) {
  const q = (val || "").trim().toLowerCase();
  const body = document.getElementById("v2-profile-picker-body");
  if (!body) return;
  body.querySelectorAll(".v2-editor-chip, .v2-lang-list-row").forEach((el) => {
    const lbl = (el.getAttribute("data-lang-label") || el.textContent || "").toLowerCase();
    el.style.display = !q || lbl.includes(q) ? "" : "none";
  });
}
window.filterProfileLanguageChips = filterProfileLanguageChips;

function toggleProfileLanguage(lang) {
  const prof = getSavedUserProfile();
  const idx = prof.languages.indexOf(lang);
  if (idx >= 0) {
    prof.languages.splice(idx, 1);
    const curLaunch = getLaunchGangPreference();
    const removedCode = lang === "English" ? "GLOBAL" : lang.toUpperCase();
    if (curLaunch === removedCode) {
      try {
        localStorage.setItem("hg_launch_gang", "auto");
        localStorage.removeItem("hg_explicit_global_choice");
      } catch (e) { }
      window._settingsLaunchPrefDirty = true;
    }
  } else {
    if (prof.languages.length >= 5) {
      v2ShowToast(window.t ? window.t("profile.max_langs", "You can select up to 5 languages.") : "You can select up to 5 languages.", 2000);
      return;
    }
    prof.languages.push(lang);
  }
  saveUserProfileLocalAndSync(prof);
  renderProfileEditorChips();
  if (typeof refreshMyAndJoinedGangs === "function") refreshMyAndJoinedGangs();
}

function toggleProfileInterest(interest) {
  const prof = getSavedUserProfile();
  const idx = prof.interests.indexOf(interest);
  if (idx >= 0) {
    prof.interests.splice(idx, 1);
  } else {
    if (prof.interests.length >= 5) {
      v2ShowToast(window.t ? window.t("profile.max_interests", "You can select up to 5 interests.") : "You can select up to 5 interests.", 2000);
      return;
    }
    prof.interests.push(interest);
  }
  saveUserProfileLocalAndSync(prof);
  renderProfileEditorChips();
}

function openUserProfileCard(targetUid, encodedNick, event) {
  if (event && event.stopPropagation) event.stopPropagation();
  const fallbackNick = encodedNick ? decodeURIComponent(encodedNick) : "Stranger";
  const modal = document.getElementById("v2-user-profile-modal");
  const nickEl = document.getElementById("v2-profile-card-nick");
  if (nickEl) nickEl.textContent = fallbackNick;
  const accBody = document.getElementById("v2-profile-polls-acc-body");
  const accChev = document.getElementById("v2-profile-polls-acc-chev");
  const accList = document.getElementById("v2-profile-polls-list");
  if (accBody) accBody.classList.add("hidden");
  if (accChev) accChev.className = "fa-solid fa-chevron-down";
  if (accList) accList.innerHTML = "";
  window._profilePollsLoadedForUid = null;
  if (modal) modal.classList.remove("hidden");

  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
  if (targetUid && targetUid === myUid) {
    const localProf = getSavedUserProfile();
    const moodObj = PROFILE_MOOD_OPTIONS.find(m => m.key === localProf.mood);
    renderUserProfileCardModal({
      targetUid: myUid,
      nickname: currentNickname || fallbackNick,
      avatarEmoji: localProf.avatarEmoji || null,
      mood: localProf.mood,
      moodLabel: moodObj ? moodObj.label : null,
      languages: localProf.languages,
      interests: localProf.interests,
      crownTier: "none",
      memberSince: null,
      isRegular: false
    });
  }

  if (typeof socket !== "undefined" && socket && socket.connected && targetUid) {
    socket.emit("get_user_profile_card", { targetUid, fallbackNick });
  }
}

function renderUserProfileCardModal(data) {
  if (!data) return;
  const avatarEl = document.getElementById("v2-profile-card-avatar");
  const nickEl = document.getElementById("v2-profile-card-nick");
  const crownEl = document.getElementById("v2-profile-card-crown");
  const crownLblEl = document.getElementById("v2-profile-crown-label");
  const regBadge = document.getElementById("v2-profile-regular-badge");
  const sinceEl = document.getElementById("v2-profile-member-since");
  const moodSec = document.getElementById("v2-profile-mood-section");
  const moodPill = document.getElementById("v2-profile-mood-pill");
  const langsSec = document.getElementById("v2-profile-langs-section");
  const langsWrap = document.getElementById("v2-profile-langs-chips");
  const intSec = document.getElementById("v2-profile-interests-section");
  const intWrap = document.getElementById("v2-profile-interests-chips");
  const emptyEl = document.getElementById("v2-profile-empty-state");
  const selfActions = document.getElementById("v2-profile-self-actions");

  const resolvedNick = data.nickname || "Stranger";
  window._activeProfileCardData = data;
  if (nickEl) {
    const badgeHtml = buildPrestigeBadgeHtml(data.prestigeBadge, data.isVip);
    const flagHtml = data.countryFlag ? `<span class="v2-msg-country-flag" style="margin-left:5px;">${escapeHtml(data.countryFlag)}</span>` : "";
    nickEl.innerHTML = `${escapeHtml(resolvedNick)}${flagHtml}${badgeHtml}`;
  }
  if (avatarEl) {
    const firstChar = resolvedNick.trim().charAt(0).toUpperCase() || "S";
    const isLetter = data.avatarEmoji === "LETTER";
    const cardEmoji = isLetter ? null : (data.avatarEmoji || getDefaultAvatarEmoji(data.targetUid || resolvedNick));
    avatarEl.textContent = cardEmoji || firstChar;
    avatarEl.classList.toggle("is-emoji", Boolean(cardEmoji));
  }

  const tier = data.crownTier || "none";
  const tierMeta = CROWN_TIER_META[tier];
  if (crownEl) {
    if (tierMeta) {
      crownEl.innerHTML = `<i class="fa-solid fa-crown"></i>`;
      crownEl.className = `v2-profile-card-crown tier-${tier}`;
    } else {
      crownEl.className = "v2-profile-card-crown hidden";
    }
  }
  if (crownLblEl) {
    if (tierMeta) {
      const tierLabel = window.t ? window.t("crown.meta_" + tier, tierMeta.label) : tierMeta.label;
      const ptsSuffix = typeof data.crownPoints === "number"
        ? ` • ${window.t ? window.t("crown.pts_n", "{{n}} pts", { n: data.crownPoints }) : (data.crownPoints + " pts")}`
        : "";
      crownLblEl.innerHTML = `<i class="fa-solid fa-crown" style="color:${tierMeta.color};"></i> ${escapeHtml(tierLabel)}${escapeHtml(ptsSuffix)}`;
      crownLblEl.classList.remove("hidden");
    } else {
      crownLblEl.classList.add("hidden");
    }
  }

  if (regBadge) regBadge.classList.toggle("hidden", !data.isRegular);

  if (sinceEl) {
    if (data.memberSince) {
      const dt = new Date(data.memberSince);
      const loc = typeof window.getAppLanguage === "function" ? window.getAppLanguage() : "en";
      const formatted = dt.toLocaleDateString(loc || "en-US", { month: "short", year: "numeric" });
      sinceEl.innerHTML = `<i class="fa-regular fa-calendar"></i> ${window.t ? window.t("profile.member_since", "Member since {{date}}", { date: formatted }) : ("Member since " + formatted)}`;
    } else {
      sinceEl.innerHTML = `<i class="fa-regular fa-calendar"></i> ${window.t ? window.t("profile.new_member", "New Member") : "New Member"}`;
    }
  }

  let hasAny = false;
  if (moodSec && moodPill) {
    if (data.moodLabel || data.mood) {
      moodPill.textContent = translateProfileMoodLabel(data.mood || data.moodLabel);
      moodSec.classList.remove("hidden");
      hasAny = true;
    } else {
      moodSec.classList.add("hidden");
    }
  }

  if (langsSec && langsWrap) {
    const langs = Array.isArray(data.languages) ? data.languages : [];
    if (langs.length > 0) {
      langsWrap.innerHTML = langs.map(l => `<span class="v2-profile-chip lang">${escapeHtml(l)}</span>`).join("");
      langsSec.classList.remove("hidden");
      hasAny = true;
    } else {
      langsSec.classList.add("hidden");
    }
  }

  if (intSec && intWrap) {
    const ints = Array.isArray(data.interests) ? data.interests : [];
    if (ints.length > 0) {
      intWrap.innerHTML = ints.map(i => `<span class="v2-profile-chip">${escapeHtml(translateProfileInterestLabel(i))}</span>`).join("");
      intSec.classList.remove("hidden");
      hasAny = true;
    } else {
      intSec.classList.add("hidden");
    }
  }

  if (emptyEl) emptyEl.classList.toggle("hidden", hasAny);

  const profileLadderEl = document.getElementById("v2-profile-crown-ladder");
  if (profileLadderEl) {
    profileLadderEl.innerHTML = buildCrownLadderHtml(tier);
  }

  const statsRow = document.getElementById("v2-profile-stats-row");
  if (statsRow) {
    const ludoWins = Number(data.ludoWins || 0);
    const balloonBest = Number(data.balloonHighScore || 0);
    const starCount = Number(data.starCount || 0);
    const streakDays = Number(data.streakDays || 0);
    statsRow.innerHTML = `
      <div class="v2-profile-stat-pill">🏆 ${window.t ? window.t("profile.ludo_wins", "{{n}} Ludo Wins", { n: ludoWins }) : `${ludoWins} Ludo Win${ludoWins === 1 ? "" : "s"}`}</div>
      <div class="v2-profile-stat-pill">🎈 ${window.t ? window.t("profile.best_score", "Best: {{n}}", { n: balloonBest }) : `Best: ${balloonBest}`}</div>
      <div class="v2-profile-stat-pill">👥 ${window.t ? window.t("profile.followers_cnt", "{{n}} Followers", { n: starCount }) : `${starCount} Follower${starCount === 1 ? "" : "s"}`}</div>
      <div class="v2-profile-stat-pill">🔥 ${window.t ? window.t("profile.streak_days", "{{n}}d Streak", { n: streakDays }) : `${streakDays}d Streak`}</div>
    `;
    statsRow.classList.remove("hidden");
  }

  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
  const isSelfCard = Boolean(myUid && data.targetUid === myUid);

  const crownProgEl = document.getElementById("v2-profile-crown-progress");
  if (crownProgEl) {
    if (isSelfCard) {
      const pts = Number(data.crownPoints || 0);
      const thresholds = [
        { key: "bronze", name: "Bronze", min: 30 },
        { key: "silver", name: "Silver", min: 200 },
        { key: "gold", name: "Gold", min: 1000 },
        { key: "diamond", name: "Diamond", min: 2500 },
      ];
      const next = thresholds.find((t) => pts < t.min);
      if (next) {
        const pct = Math.min(100, Math.max(4, Math.round((pts / next.min) * 100)));
        const nextName = window.t ? window.t("crown.tier_" + next.key, next.name) : next.name;
        crownProgEl.innerHTML = `
          <div style="display:flex; justify-content:space-between;">
            <span><strong>${window.t ? window.t("crown.pts_n", "{{n}} pts", { n: pts }) : `${pts} pts`}</strong></span>
            <span>${window.t ? window.t("crown.pts_to_tier", "{{rem}} pts to {{tier}}", { rem: next.min - pts, tier: nextName }) : `${next.min - pts} pts to ${next.name}`}</span>
          </div>
          <div class="v2-profile-crown-bar"><div class="v2-profile-crown-bar-fill" style="width:${pct}%"></div></div>
        `;
      } else {
        crownProgEl.innerHTML = `<div><strong>${window.t ? window.t("crown.pts_n", "{{n}} pts", { n: pts }) : `${pts} pts`}</strong> • 💎 ${window.t ? window.t("crown.max_diamond", "Max Diamond Crown!") : "Max Diamond Crown!"}</div>`;
      }
      crownProgEl.classList.remove("hidden");
    } else {
      crownProgEl.classList.add("hidden");
    }
  }

  if (selfActions) {
    selfActions.classList.toggle("hidden", !isSelfCard);
  }

  const peerActions = document.getElementById("v2-profile-peer-actions");
  const favBtn = document.getElementById("v2-profile-fav-btn");
  if (peerActions) {
    const showPeer = Boolean(!isSelfCard && data.targetUid && String(data.targetUid).startsWith("hg_usr_"));
    peerActions.classList.toggle("hidden", !showPeer);
    if (favBtn && showPeer) {
      const isFav = Boolean(data.isFavoritedByMe);
      favBtn.classList.toggle("active", isFav);
      favBtn.innerHTML = isFav
        ? `<i class="fa-solid fa-user-minus"></i> ${window.t ? window.t("profile.unfollow", "Unfollow") : "Unfollow"}`
        : `<i class="fa-solid fa-user-plus"></i> ${window.t ? window.t("profile.follow", "Follow") : "Follow"}`;
    }
  }

  const pollsAcc = document.getElementById("v2-profile-polls-accordion");
  const pollsCntEl = document.getElementById("v2-profile-polls-count");
  if (pollsAcc) {
    const pubCount = Number(data.publicPollsCount || 0);
    if (pollsCntEl) pollsCntEl.textContent = String(pubCount);
    pollsAcc.classList.remove("hidden");
  }
}

function buildMiniPollCardHtml(p, isOwnerView) {
  const total = Number(p.totalVotes || 0);
  const optsHtml = (Array.isArray(p.options) ? p.options : [])
    .map((o) => {
      const votes = Number(o.votes || 0);
      const pct = total > 0 ? Math.round((votes / total) * 100) : 0;
      const isVoted = p.myVoteOptionId && p.myVoteOptionId === o.id;
      const canVote = p.status === "approved" || !isOwnerView;
      const clickAttr = canVote
        ? `onclick="votePollFromMiniCard('${escapeHtml(p.pollId)}', '${escapeHtml(o.id)}', ${isOwnerView ? "true" : "false"})"`
        : "disabled";
      return `
        <button type="button" class="v2-mini-poll-opt ${isVoted ? "voted" : ""}" ${clickAttr}>
          <span class="v2-mini-poll-bar" style="width:${pct}%"></span>
          <span>${isVoted ? "✓ " : ""}${escapeHtml(o.text)}</span>
          <span style="font-weight:700; color:#cbd5e1;">${votes} (${pct}%)</span>
        </button>`;
    })
    .join("");

  const statusBadge = isOwnerView
    ? `<span class="v2-mini-poll-status ${escapeHtml(p.status || "pending")}">${escapeHtml(
      p.status === "removed_by_reports"
        ? (window.t ? window.t("poll.status_removed", "Removed") : "Removed")
        : (window.t ? window.t("poll.status_" + (p.status || "pending"), p.status || "pending") : (p.status || "pending"))
    )}</span>`
    : "";

  let actionBtnHtml = "";
  if (isOwnerView) {
    if (p.status === "pending") {
      actionBtnHtml = `<button type="button" class="v2-mini-poll-repost-btn" style="background:rgba(239,68,68,0.22); color:#fca5a5;" onclick="deletePendingPollFromSettings('${escapeHtml(p.pollId)}')">🗑️ ${window.t ? window.t("common.delete", "Delete") : "Delete"}</button>`;
    } else if (p.status === "approved") {
      const maxRep = Number(p.maxReposts || 3);
      const repCnt = Number(p.repostCount || 0);
      if (p.inCurrentFeed) {
        actionBtnHtml = `<button type="button" class="v2-mini-poll-repost-btn" disabled title="${window.t ? window.t("poll.already_visible", "Already visible in current chat") : "Already visible in current chat"}">${window.t ? window.t("poll.in_feed", "In Feed") : "In Feed"}</button>`;
      } else if (repCnt >= maxRep) {
        actionBtnHtml = `<button type="button" class="v2-mini-poll-repost-btn" disabled>${window.t ? window.t("poll.max_reposts", "Max Reposts ({{c}}/{{m}})", { c: repCnt, m: maxRep }) : `Max Reposts (${repCnt}/${maxRep})`}</button>`;
      } else if (Number(p.cooldownLeftMs || 0) > 0) {
        const mins = Math.max(1, Math.ceil(Number(p.cooldownLeftMs) / 60000));
        actionBtnHtml = `<button type="button" class="v2-mini-poll-repost-btn" disabled>⏳ ${mins}m</button>`;
      } else {
        actionBtnHtml = `<button type="button" class="v2-mini-poll-repost-btn" onclick="repostPollFromSettings('${escapeHtml(p.pollId)}')">🔁 ${window.t ? window.t("poll.repost_btn", "Repost ({{c}}/{{m}})", { c: repCnt, m: maxRep }) : `Repost (${repCnt}/${maxRep})`}</button>`;
      }
    }
  }

  const rejectNote = isOwnerView && p.status === "rejected" && p.rejectReason
    ? `<div style="margin-top:6px; font-size:0.7rem; color:#fca5a5;">${window.t ? window.t("poll.reason_prefix", "Reason: {{r}}", { r: escapeHtml(p.rejectReason) }) : `Reason: ${escapeHtml(p.rejectReason)}`}</div>`
    : "";

  return `
    <div class="v2-mini-poll-card" data-mini-poll-id="${escapeHtml(p.pollId)}">
      <div class="v2-mini-poll-head">
        <span>${escapeHtml(p.gangName || "HashGANG")}</span>
        ${statusBadge}
      </div>
      <div class="v2-mini-poll-q">${escapeHtml(p.question)}</div>
      <div class="v2-mini-poll-opts">${optsHtml}</div>
      ${rejectNote}
      <div class="v2-mini-poll-foot">
        <span>${window.t ? window.t("poll.votes_count", "{{n}} votes", { n: total }) : `${total} vote${total === 1 ? "" : "s"}`}</span>
        ${actionBtnHtml}
      </div>
    </div>`;
}

function toggleProfilePollsAccordion() {
  const body = document.getElementById("v2-profile-polls-acc-body");
  const chev = document.getElementById("v2-profile-polls-acc-chev");
  const list = document.getElementById("v2-profile-polls-list");
  if (!body) return;
  const opening = body.classList.contains("hidden");
  body.classList.toggle("hidden", !opening);
  if (chev) chev.className = opening ? "fa-solid fa-chevron-up" : "fa-solid fa-chevron-down";
  const d = window._activeProfileCardData;
  if (opening && d && d.targetUid && window._profilePollsLoadedForUid !== d.targetUid) {
    if (list) list.innerHTML = `<div class="v2-favorites-empty-text">${window.t ? window.t("poll.loading", "Loading polls...") : "Loading polls..."}</div>`;
    if (typeof socket !== "undefined" && socket && socket.connected) {
      const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
      socket.emit("get_user_public_polls", { targetUid: d.targetUid, anonUserId: myUid });
    }
  }
}

function renderUserPublicPollsAccordion(data) {
  const list = document.getElementById("v2-profile-polls-list");
  const d = window._activeProfileCardData;
  if (!list || !data || (d && data.targetUid !== d.targetUid)) return;
  window._profilePollsLoadedForUid = data.targetUid;
  const polls = Array.isArray(data.polls) ? data.polls : [];
  if (polls.length === 0) {
    const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
    const isOwn = Boolean(myUid && d && d.targetUid === myUid);
    if (isOwn) {
      list.innerHTML = `
        <div class="v2-favorites-empty-text" style="text-align:center; padding:10px 6px;">
          <div style="margin-bottom:8px;">${window.t ? window.t("poll.empty_own_public", "You haven't created any public polls yet. Ask the community a question &amp; earn <strong>+15 Crown pts</strong>!") : "You haven't created any public polls yet. Ask the community a question &amp; earn <strong>+15 Crown pts</strong>!"}</div>
          <button type="button" class="v2-mini-poll-repost-btn" onclick="openCreatePollFromProfile()">📊 ${window.t ? window.t("poll.create_first", "Create Your First Poll") : "Create Your First Poll"}</button>
        </div>`;
    } else {
      list.innerHTML = `
        <div class="v2-favorites-empty-text" style="text-align:center; padding:10px 6px;">
          <div style="margin-bottom:8px;">${window.t ? window.t("poll.empty_other_public", "No polls created yet. Want to ask the room something?") : "No polls created yet. Want to ask the room something?"}</div>
          <button type="button" class="v2-mini-poll-repost-btn" onclick="openCreatePollFromProfile()">📊 ${window.t ? window.t("poll.create_in_chat", "Create a Poll in Chat") : "Create a Poll in Chat"}</button>
        </div>`;
    }
    return;
  }
  list.innerHTML = polls.map((p) => buildMiniPollCardHtml(p, false)).join("");
}

function openCreatePollFromProfile() {
  closeUserProfileCard();
  if (typeof openGroupPollModal === "function") {
    openGroupPollModal();
  } else if (typeof openV2GroupAttachDrawer === "function") {
    openV2GroupAttachDrawer();
  }
}
window.openCreatePollFromProfile = openCreatePollFromProfile;

function loadMyPollsInSettings() {
  const list = document.getElementById("v2-settings-my-polls-list");
  if (list) list.innerHTML = `<div class="v2-favorites-empty-text">${window.t ? window.t("poll.loading_yours", "Loading your polls...") : "Loading your polls..."}</div>`;
  if (typeof socket !== "undefined" && socket && socket.connected) {
    const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
    socket.emit("get_my_polls", { anonUserId: myUid });
  }
}

function renderMyPollsInSettings(polls) {
  const list = document.getElementById("v2-settings-my-polls-list");
  if (!list) return;
  if (!Array.isArray(polls) || polls.length === 0) {
    list.innerHTML = `<div class="v2-favorites-empty-text">${window.t ? window.t("poll.empty_settings", "You haven't created any polls yet. Use Attach ➔ Poll in any chat!") : "You haven't created any polls yet. Use Attach ➔ Poll in any chat!"}</div>`;
    return;
  }
  list.innerHTML = polls.map((p) => buildMiniPollCardHtml(p, true)).join("");
}

function votePollFromMiniCard(pollId, optionId, isOwnerView) {
  if (!pollId || !optionId || typeof socket === "undefined" || !socket || !socket.connected) return;
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
  socket.emit("vote_group_poll", { pollId, optionId, anonUserId: myUid });
  setTimeout(() => {
    if (isOwnerView) {
      loadMyPollsInSettings();
    } else if (window._activeProfileCardData?.targetUid) {
      window._profilePollsLoadedForUid = null;
      socket.emit("get_user_public_polls", { targetUid: window._activeProfileCardData.targetUid, anonUserId: myUid });
    }
  }, 260);
}

function repostPollFromSettings(pollId) {
  if (!pollId || typeof socket === "undefined" || !socket || !socket.connected) return;
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
  socket.emit("repost_group_poll", { pollId, anonUserId: myUid });
}

function deletePendingPollFromSettings(pollId) {
  if (!pollId || typeof socket === "undefined" || !socket || !socket.connected) return;
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
  socket.emit("delete_my_pending_poll", { pollId, anonUserId: myUid });
}

function getWelcomeLocalLanguageLabel() {
  try {
    const prof = typeof getSavedUserProfile === "function" ? getSavedUserProfile() : null;
    const langs = prof && Array.isArray(prof.languages) ? prof.languages : [];
    const regional = langs.find((l) => l && l !== "English");
    if (regional) return regional;
  } catch (e) { }
  return window._detectedRegionalLanguage || (window.t ? window.t("gangs.your_language", "Your Language") : "Your Language");
}

function applyAutoDetectedRegionalLanguage(lang) {
  if (!lang || lang === "English") return;
  try {
    if (localStorage.getItem("hg_geo_lang_applied_v1")) {
      const lbl = document.getElementById("v2-welcome-local-lang-label");
      if (lbl) lbl.textContent = getWelcomeLocalLanguageLabel();
      return;
    }
    const prof = typeof getSavedUserProfile === "function" ? getSavedUserProfile() : { languages: ["English"], interests: [] };
    const curLangs = Array.isArray(prof.languages) ? prof.languages : [];
    const hasRegional = curLangs.some((l) => l && l !== "English");
    if (!hasRegional) {
      prof.languages = curLangs.includes("English") ? ["English", lang] : [lang];
      localStorage.setItem("hg_geo_lang_applied_v1", "1");
      if (typeof saveUserProfileLocalAndSync === "function") {
        saveUserProfileLocalAndSync(prof);
      }
      if (typeof renderProfileEditorChips === "function") {
        renderProfileEditorChips();
      }
    } else {
      localStorage.setItem("hg_geo_lang_applied_v1", "1");
    }
    const lbl = document.getElementById("v2-welcome-local-lang-label");
    if (lbl) lbl.textContent = getWelcomeLocalLanguageLabel();
  } catch (e) { }
}
window.getWelcomeLocalLanguageLabel = getWelcomeLocalLanguageLabel;
window.applyAutoDetectedRegionalLanguage = applyAutoDetectedRegionalLanguage;

function openOldPollsFromCreateModal() {
  if (typeof closeGroupPollModal === "function") closeGroupPollModal();
  if (typeof openMyPollsInSettings === "function") openMyPollsInSettings();
}
window.openOldPollsFromCreateModal = openOldPollsFromCreateModal;

function toggleSettingsFollowingAccordion() {
  const body = document.getElementById("v2-settings-favs-acc-body");
  const chev = document.getElementById("v2-settings-favs-acc-chev");
  if (!body) return;
  const opening = body.classList.contains("hidden");
  body.classList.toggle("hidden", !opening);
  if (chev) chev.className = opening ? "fa-solid fa-chevron-up" : "fa-solid fa-chevron-down";
}

function toggleSettingsPollsAccordion() {
  const body = document.getElementById("v2-settings-polls-acc-body");
  const chev = document.getElementById("v2-settings-polls-acc-chev");
  if (!body) return;
  const opening = body.classList.contains("hidden");
  body.classList.toggle("hidden", !opening);
  if (chev) chev.className = opening ? "fa-solid fa-chevron-up" : "fa-solid fa-chevron-down";
  if (opening) {
    loadMyPollsInSettings();
  }
}

function openMyPollsInSettings() {
  closeUserProfileCard();
  if (typeof openV2SettingsModal === "function") {
    openV2SettingsModal();
    setTimeout(() => {
      const body = document.getElementById("v2-settings-polls-acc-body");
      const chev = document.getElementById("v2-settings-polls-acc-chev");
      if (body && body.classList.contains("hidden")) {
        body.classList.remove("hidden");
        if (chev) chev.className = "fa-solid fa-chevron-up";
        loadMyPollsInSettings();
      }
      const el = document.getElementById("v2-settings-polls-card");
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 140);
  }
}

window.toggleProfilePollsAccordion = toggleProfilePollsAccordion;
window.toggleSettingsFollowingAccordion = toggleSettingsFollowingAccordion;
window.toggleSettingsPollsAccordion = toggleSettingsPollsAccordion;
window.loadMyPollsInSettings = loadMyPollsInSettings;
window.votePollFromMiniCard = votePollFromMiniCard;
window.repostPollFromSettings = repostPollFromSettings;
window.deletePendingPollFromSettings = deletePendingPollFromSettings;
window.openMyPollsInSettings = openMyPollsInSettings;

function toggleFavoriteFromProfileCard() {
  const d = window._activeProfileCardData;
  if (!d || !d.targetUid) return;
  const myUid = typeof getOrCreateAnonUserId === "function" ? getOrCreateAnonUserId() : null;
  if (!myUid || d.targetUid === myUid) return;
  if (d.isFavoritedByMe) {
    removeFavorite(d.targetUid, d.nickname || "Stranger");
    d.isFavoritedByMe = false;
    d.starCount = Math.max(0, Number(d.starCount || 0) - 1);
  } else {
    addFavorite(d.targetUid, d.nickname || "Stranger");
    d.isFavoritedByMe = true;
    d.starCount = Number(d.starCount || 0) + 1;
  }
  renderUserProfileCardModal(d);
}

function waveHiFromProfileCard() {
  const d = window._activeProfileCardData;
  if (!d) return;
  const nick = d.nickname || "Stranger";
  closeUserProfileCard();
  if (typeof handleGreetNewUser === "function") {
    handleGreetNewUser(null, encodeURIComponent(nick));
  } else if (typeof tagUserInGroupInput === "function") {
    tagUserInGroupInput(encodeURIComponent(nick));
  }
}

function challengeLudoFromProfileCard() {
  const d = window._activeProfileCardData;
  closeUserProfileCard();
  if (typeof createLudoLobbyFromDrawer === "function") {
    createLudoLobbyFromDrawer("2p");
  } else if (typeof openV2LudoModal === "function") {
    openV2LudoModal();
  } else if (typeof tagUserInGroupInput === "function" && d) {
    tagUserInGroupInput(encodeURIComponent(d.nickname || "Stranger"));
  }
}
window.toggleFavoriteFromProfileCard = toggleFavoriteFromProfileCard;
window.waveHiFromProfileCard = waveHiFromProfileCard;
window.challengeLudoFromProfileCard = challengeLudoFromProfileCard;

function closeUserProfileCard(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) return;
  const modal = document.getElementById("v2-user-profile-modal");
  if (modal) modal.classList.add("hidden");
}

function openMyProfileEditor() {
  closeUserProfileCard();
  if (typeof openV2SettingsModal === "function") {
    openV2SettingsModal();
    setTimeout(() => {
      const el = document.getElementById("v2-settings-profile-card");
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }
}

window.openUserProfileCard = openUserProfileCard;
window.closeUserProfileCard = closeUserProfileCard;
window.toggleProfileMood = toggleProfileMood;
window.toggleProfileLanguage = toggleProfileLanguage;
window.toggleProfileInterest = toggleProfileInterest;
window.openMyProfileEditor = openMyProfileEditor;
window.renderProfileEditorChips = renderProfileEditorChips;
window.renderUserProfileCardModal = renderUserProfileCardModal;
window.selectProfileAvatarCategory = selectProfileAvatarCategory;
window.selectProfileAvatarEmoji = selectProfileAvatarEmoji;
window.openProfilePickerModal = openProfilePickerModal;
window.closeProfilePickerModal = closeProfilePickerModal;
window.openCrownInfoModal = openCrownInfoModal;
window.closeCrownInfoModal = closeCrownInfoModal;
window.renderSettingsCrownLadder = renderSettingsCrownLadder;
window.showCrownLevelUpPill = showCrownLevelUpPill;
window.showDailyStreakPill = showDailyStreakPill;
window.handleCelebrationPillClick = handleCelebrationPillClick;
window.getMyFavoritesCap = getMyFavoritesCap;




