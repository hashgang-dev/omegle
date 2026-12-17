# ANTIGRAVITY RECOVERED KNOWLEDGE: HashGANG Chat (Omegle Clone)

> **Recovered & Reconstructed:** November 6, 2026  
> **Source Materials:** Historical Antigravity Brain Sessions, Conversation Summaries DB, Trajectory Transcripts, Git Commit Diffs, and Production Codebase Audits.  
> **Target Audience:** Future AI Coding Agents, Software Architects, and Engineering Team.

---

## 1. Project Overview & Architecture

### 1.1 Purpose & Core Philosophy
**HashGANG Chat** (`https://chat.hashgang.com`) is a high-scale, zero-infrastructure-cost, decentralized, anonymous stranger video, voice, text, and real-time multiplayer board game platform. Designed as a modern, safe alternative to Omegle and Chatroulette, it eliminates centralized media server bandwidth costs by leveraging peer-to-peer (P2P) WebRTC streaming and lightweight Node.js/Socket.io signaling.

### 1.2 Architectural Topology

```
                                  ┌─────────────────────────────────────────────────────────────┐
                                  │                     Client Browser Tab                      │
                                  │  (index.html + app.js + ludo_game.js + style.css + sw.js)   │
                                  └───────┬──────────────┬──────────────┬─────────────┬─────────┘
                                          │              │              │             │
                   WebSocket Signaling    │              │ HTTP REST    │ P2P WebRTC  │ P2P Audio Mesh
                  (Socket.IO /omegle)     │              │ (Analytics)  │ 1v1 Media   │ Multi-Party Voice
                                          ▼              ▼              ▼             ▼
                                  ┌───────────────┐ ┌───────────┐ ┌───────────┐ ┌───────────────┐
                                  │ Node.js Host  │ │ MongoDB   │ │ Remote 1v1│ │ Ludo Game     │
                                  │ (myleader/    │ │ (Traffic  │ │ Stranger  │ │ Remote Peers  │
                                  │  backend)     │ │  & Ads)   │ │ Peer      │ │ (2P/3P/4P)    │
                                  └───────┬───────┘ └───────────┘ └───────────┘ └───────────────┘
                                          │
                         Google STUN / Twilio TURN Relays
                                          ▼
                                  ┌───────────────┐
                                  │  NAT / ICE    │
                                  │ Traversal Srv │
                                  └───────────────┘
```

### 1.3 Key Architectural Components
1. **Frontend Architecture (`/home/hashgang/Workspace/omegle`)**:
   - **Vanilla ES6+ JavaScript (`app.js`)**: Highly optimized, dependency-free client logic managing WebRTC peer connections, UI states, audio processing, quoted replies, emoji reactions, and socket events.
   - **Multiplayer Ludo Board Game Engine (`ludo_game.js`)**: Real-time canvas 2D board rendering, token kinematics, authentic Web Audio API preloaded dice audio (`assets/dice-roll.mp3`), animated 3D physical rolling dice, and P2P multi-party voice mesh with zero server media relay cost.
   - **PWA Service Worker (`sw.js`)**: Cache management (`CACHE_NAME = 'hashgang-v351'`), pre-caching dice assets, offline fallback shell, and deployment auto-refresh interception.
   - **Client Build Versioning**: Controlled via `const APP_CLIENT_VERSION = "v351"` in `app.js` with dynamic deployment handshake over socket (`clientSessionDeployId`).
   - **Real-Time Audio DSP Engine**:
     - `soundtouch-processor.js`: AudioWorklet processor utilizing SoundTouch for lightweight pitch shifting.
     - `rubberband.wasm` + `rubberband-processor.js`: High-fidelity WebAssembly pitch/formant shifting engine allowing real-time voice gender alteration (Male ↔ Female).
   - **Waterfall Ad Mediation Engine (`ad_mediation_config.js` & `ads.js`)**: Multi-network ad waterfall supporting Adsterra and Monetag with automatic fallback to internal MyLeader self-brand promo cards.
   - **Multilingual SEO Suite**: 20+ standalone landing pages tailored for regional keywords (Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Bengali, Urdu, Arabic, etc.), supported by `sitemap.xml` and automated IndexNow submission (`submit_indexnow.py`).
   - **Admin Investigation Tools**:
     - `admin-trace-lookup.html`: Real-time audit tool for inspecting peer violations and IP reputation via micro-watermark Trace IDs.
     - `admin-broadcast-push.html`: Web push and deployment notification dispatch console.

2. **Backend Architecture (`/home/hashgang/Workspace/myleader/backend`)**:
   - **Socket.io Matchmaker Namespace (`/omegle`)**: Co-located in `myleader/backend/sockets/omegleMatchmaker.js`. Handles peer pairing, queue management, anti-collusion filters, 25-cap dynamic room sharding, Ludo game state machine, and WebRTC signaling.
   - **StrangerChat REST API (`routes/strangerChatRoutes.js` & `controllers/strangerChatController.js`)**:
     - Active online visitor tracking (`models/StrangerChatAnalytics.js`).
     - Ad campaign impression & CTR logging (`models/StrangerChatAd.js`, `models/StrangerChatImpression.js`).
     - Web Push Subscription registry (`models/StrangerChatPushSubscription.js`).
     - Public Lounge Group Room persistence (`models/StrangerGroupRoom.js`) with timeless rolling buffer (max 30 messages in MongoDB).
   - **Rate Limiting & Anti-Abuse**: Configured in `middlewares/rateLimiter.js` with localhost bypass for load testing and dev environments.

---

## 2. Historical Development Timeline (Aug 19 – Nov 6, 2026)

Across 46 sessions and ~52,000 trajectory steps, Omegle evolved through six major phases:

### Phase 1: Foundation & Dual Modes (Aug 19 – Aug 25, 2026)
* **Aug 19 (`1a570aac`)**: Initial codebase review and architectural validation.
* **Aug 20 (`3ddbff85`)**: Fixed static light mode bug; implemented responsive dark/light theme switching with system preference detection.
* **Aug 21 (`cb268d38`)**: Expanded from video-only chat into a versatile **3-in-1 platform** offering Text-Only, Audio-Only, and Video Chat modes.
* **Aug 23 – 25 (`70d1f173`, `dab5bc6b`, `0f3ccce1`, `0310d12e`)**:
  - Implemented simulated video bots for staging/cold testing.
  - Aligned MongoDB schemas for analytics and ad impressions (`STRANGERCHAT_MODELS.md`).
  - Audited production readiness and optimized mobile PageSpeed score to 94+.

### Phase 2: Monetization & Traffic Scaling (Aug 27 – Sept 20, 2026)
* **Aug 27 – Sept 7 (`3d4a7496`, `c504f380`, `3e319514`, `594b597c`)**:
  - Analyzed Adsterra revenue performance and daily impression yield.
  - Implemented client-side Waterfall Ad Mediation engine with daily frequency caps.
  - Built zero-wasted-space fallback: when third-party ad caps are reached, internal MyLeader SaaS promotional banners display automatically.
* **Sept 11 – 17 (`88c3aee2`, `775d5dd8`)**:
  - Enhanced direct P2P invite link generation (`https://chat.hashgang.com/#invite=...`).
  - Resolved WebRTC ICE negotiation deadlocks on symmetric cellular NATs.
  - Fixed mobile responsive layout bugs when camera permissions are denied.

### Phase 3: SEO Dominance & 20+ Multilingual Landing Pages (Sept 21 – Oct 16, 2026)
* **Sept 21 – 30 (`077f4905`, `2d8006ac`, `55328ca5`, `c62c0a61`, `240414f6`)**:
  - Diagnosed production loading delays and mobile keyboard overlay issues.
  - Executed targeted SEO strategy targeting high-intent keywords (*"omegle alternative"*, *"stranger chat india"*, *"stranger se baat karne wala app"*).
  - Built and deployed 20+ static landing pages for regional languages (Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi, Bengali, Punjabi, Urdu, Arabic).
  - Integrated automated search engine pings via IndexNow protocol (`submit_indexnow.py`).

### Phase 4: Group Lounge, Audio DSP & Security Suite (Oct 18 – Oct 31, 2026)
* **Oct 18 – 21 (`cd35c322`, `fae1266b`, `a8973e81`)**:
  - Tackled the **"Cold Start Problem"** (lack of simultaneous online strangers during marketing surges).
  - Built the **Public Lounge Group Chat**: users enter a common room immediately while waiting for 1v1 private calls.
  - Implemented direct 1v1 invite links from within the lounge.
* **Oct 26 – 28 (`565abc78`, `61b6c6b0`, `b5e32783`, `7170b23d`)**:
  - Fixed WhatsApp-style auto-scroll bug: reading past messages now prevents jump-to-bottom on incoming messages.
  - Fixed game state contamination: mini-games (Balloon Game) played in 1v1 chat no longer bleed into the group lounge.
  - Built anti-abuse invite cooldown: spammers cannot flood the group lounge with rapid invites.
  - Conducted comprehensive Indian IT Act 2000 (Sec 4 & 5) compliance review; published updated Terms and Privacy Policy with Grievance Officer details.
* **Oct 29 – 31 (`b7921b44`, `2992bf66`, `9d265838`)**:
  - Implemented real-time audio voice filters using SoundTouch AudioWorklet and Rubberband WASM (Pitch shift Male ↔ Female).
  - Built live online visitor counter and Web Push notification subscription pipeline (`strangerChatPushService.js`).

### Phase 5: RAM Cache-Busting, Context Peeks & E2E Hardening (Nov 1 – Nov 3, 2026)
* **Nov 1 – 2 (`2debb0c8`, `3c5eb68e`, Commits `f39c9df`, `606809c`, `f176ced`, `34984cf`, `a23e73d`)**:
  - **Auto-Refresh Deployment Handshake**: Resolved browser RAM caching issue (`handleAppVersionSync`) so users with open background tabs automatically reload updated code without disrupting active 1v1 calls.
  - **Context Peek Card (Sheet)**: Discord/Telegram style preview drawers for invites and links in group lounge.
  - **Automated Testing Suite**: Created `master_e2e_test_suite.js` (Phases 1-10) and `simulate_100k_matrix.js`.
  - **Solved "The 'Hi' Trap"**: Formulated UX and psychological strategies for beating dead silence in the group lounge.

### Phase 6: Multiplayer Board Games (Ludo), Real-Time Web Audio & 109-Test E2E Hardening (Nov 3 – Nov 6, 2026)
* **Multiplayer Ludo Board Game (`ludo_game.js`)**:
  - Built real-time 2D Canvas Ludo engine supporting 2-Player (1v1 duel), 3-Player, and 4-Player dynamic modes.
  - Unified 4P Lobby creation (`post_ludo_invite`) with 60s countdown badge and slot status (`red`, `green`, `yellow`, `blue`).
  - Host early-start handshake (`start_ludo_game_now`) allowing launch with 2 or 3 players; instant auto-launch upon reaching 4/4 full capacity.
  - Relaxed 60-second turn timer per move (`turnTimeoutSec: 60`) preventing hasty play.
  - Web Audio API preloaded authentic dice roll sound (`assets/dice-roll.mp3`) with decoded memory buffer for 0ms latency playback.
  - Realistic 3D Center-Board Physical Rolling Dice: Starts by default at face 5 with 5 realistic dots, glides to board center on roll, tumbles 3D with perspective, settles on rolled value, and glides back to action dock.
  - Full WebRTC multi-party voice mesh with lexicographical socket initiator rule (`socket.id < peerSocketId`) preventing SDP offer glare.
  - Minimize to Public Lounge with floating dock (`v2-ludo-floating-dock`) displaying "Ludo Game" and status, expandable at any time while voice audio stays live.
  - Clean Timeless Group Feed Winner Card: Single trophy (🏆) representation, clean winner headline, and external reply / emoji reaction buttons positioned outside the card at the bottom.
* **Group Chat & Anti-Collusion Refinement**:
  - Timeless Rolling History: Maximum 30 messages in MongoDB, sanitized on room hydration, eliminating distracting per-message timestamps.
  - Anti-Collusion Duo Loophole Fix & 20s Return-to-Group Cooldown.
  - 25-Cap Dynamic Room Sharding strictly verified under high concurrency.
* **Full Automated Test Suite Expansion (`master_e2e_test_suite.js`)**:
  - Added **PHASE 11 (Multiplayer Ludo Board Game & P2P Engine)** bringing total automated test count to **109 tests (100% Passing)**.
  - Validated with `test_omegle_load.js` scaling to 500 concurrent sockets with 0 errors and 142ms average matchmaking latency.
  - Validated with `simulate_100k_matrix.js` covering 8 ISPs, 7 device combinations, and atomic race locks (+8MB heap delta).
  - Validated with Playwright mobile viewport (412x860) deep browser verification.

### Phase 7: Strictly View-Once Ephemeral Media & Tri-Point Forensic Watermark Shield (Nov 17, 2026 - v397)
* **Strictly View-Once Media Architecture**:
  - Deprecated and removed legacy "Direct View" toggle from Settings; all camera/gallery user uploads in 1v1 private chat (Text, Voice, Video) strictly enforced as View-Once.
  - In-chat cards render as opaque privacy status pills (`Photo received • [View Photo]`, `Photo sent • [View Photo]`).
  - HTML5 `<canvas>` Forensic Lightbox: Photos auto-close after 10s circular countdown; videos play for natural duration until `ended`.
  - In-memory destruction (`isBurnedInMemory: true`), Blob URL revocation, and permanent transition of chat card to `[1] Opened`.
* **Tri-Point Forensic Watermarking**:
  - Stamped directly into canvas bitmap pixels:
    - **Top-Left**: `HashGANG` brand mark.
    - **Bottom-Right**: Localized date & time with full 4-digit year (e.g. `Nov 17, 2026, 01:35 PM`).
    - **Center Stage**: Viewer's live username and active 8-character Session Trace Code (e.g. `Toothless_87` / `8F3A9X2K`) with soft drop-shadow halo.
* **Active Anti-Screenshot Blackout Curtain**:
  - Hotkey trapping for `PrintScreen`, `Ctrl+P`, `Ctrl+S`, window `blur`, and tab switch (`visibilitychange`) immediately fires an opaque blackout curtain, wipes system clipboard buffer (`navigator.clipboard.writeText`), and purges media binary from RAM.
* **Zero False Promises Threat Model**:
  - Transparently acknowledges that client-side software cannot physically prevent external phone cameras from filming a screen.
  - Leverages Tri-Point Forensic Watermark to embed the viewer's active credentials across the media, making external leaks traceable and establishing legal accountability under Indian IT Rules 2021 & Sec 91 CrPC.
* **Sticker Wave-Back Filter**:
  - Restricts `Wave Back 👋` action button strictly to genuine greeting/wave stickers (`isGreeting: true` or in `GREETING_STICKERS_POOL`), eliminating unwanted wave prompts on random stickers.

---

## 3. Important Implementation Decisions

### 3.1 Signaling Architecture & Backend Co-Location
* **Decision**: Host Omegle's signaling gateway directly inside `myleader/backend` under the `/omegle` namespace rather than provisioning a separate microservice.
* **Rationale**: Shares existing AWS EC2 compute, unified PM2 process management, shared MongoDB connection pool, and simplifies SSL certificate handling under `api.hashgang.com`.

### 3.2 3-Layer Security & Anti-Abuse Engine
1. **Focus Loss & Tab Switch Privacy Shield**: If a user switches browser tabs or minimizes the window during a video call, the remote video stream instantly blurs (`backdrop-filter: blur(40px)`), audio mutes, and an overlay indicates the user is away.
2. **Screen Capture API Interception**: Overrides `navigator.mediaDevices.getDisplayMedia` to prevent unauthorized client-side screen recording.
3. **Anti-Collusion & 3-Strike Penalty**: Matches are filtered to prevent pairing users with identical IPs or previously skipped peers within a rolling window. 3 security violations trigger an immediate disconnect and a 60-second cooldown.
4. **Micro-Sized Faint Watermark**: Subtly renders `#GANG | Trace: <TraceID>` at 0.3 opacity in the corner of remote video streams. If a user films the screen with another device, the Trace ID allows admins to identify the offending session in `admin-trace-lookup.html`.

### 3.3 RAM Caching & Version Auto-Refresh (`handleAppVersionSync`)
* **Problem**: Users on mobile devices leave browser tabs open in RAM for days. When new features (e.g., Ludo game, audio filters) are deployed, users with stale JavaScript experience crashes or missing capabilities.
* **Solution**: Client anchors `clientSessionDeployId` upon initial socket connection. Server broadcasts `deployId` on restart and `currentVersion` on connection. If `deployId` or version mismatches and the user is NOT in an active 1v1 call, the client automatically invalidates service worker caches and performs a clean reload. If the user is in an active call, the update is deferred until the call ends.

### 3.4 Waterfall Ad Mediation Engine
* **Structure**: Configured in `ad_mediation_config.js`. Sequentially checks network providers (Adsterra, Monetag).
* **Cap Enforcement**: Tracks daily impressions per visitor in `localStorage`.
* **Zero Wasted Space Fallback**: If third-party caps are reached, the system displays a native 300x250 promotional banner for **MyLeader** (`com.myleader.app`), driving cross-product user acquisition at zero cost.

### 3.5 Multiplayer Ludo Architecture & Zero-Cost P2P Voice Mesh
* **Deterministic Signaling**: The backend Node.js matchmaker acts strictly as the authoritative game state machine (dice validation, turn order, token coordinates, captures, safe squares).
* **No Media Relaying**: WebRTC voice audio is 100% P2P mesh. To avoid SDP offer/answer glare when 2-4 peers join simultaneously, the peer with the lexicographically smaller socket ID (`String(socket.id) < String(peerSocketId)`) initiates the WebRTC offer.
* **Web Audio API Preloading**: To avoid latency or audio thread blocking during rapid dice rolls, `assets/dice-roll.mp3` is pre-fetched via `fetch()` and pre-decoded into an `AudioBuffer` via `AudioContext.decodeAudioData()`.

### 3.6 Timeless Group Rolling History & 25-Cap Dynamic Room Sharding
* **Timeless Feed**: Individual group chat bubbles do not display individual timestamps to prevent visual clutter and keep focus on real-time engagement.
* **Compaction**: Maximum 30 messages are preserved in MongoDB per room; older messages are automatically dropped.
* **Dynamic Sharding**: Rooms are capped strictly at 25 participants (`group_room_1`, `group_room_2`, etc.). When room #1 hits 25 members, subsequent joiners seamlessly spill over into room #2 with atomic locks.

---

## 4. Completed Features & Verified Fixes

- [x] **WebRTC 1v1 P2P Video/Voice/Text**: Instant pairing, SDP offer/answer exchange, ICE candidate queueing, clean teardown.
- [x] **Public Lounge Group Chat**: Multi-user real-time chat lounge with live participant count and direct 1v1 invite creation.
- [x] **Multiplayer Ludo Game Engine (`ludo_game.js`)**: Real-time 2D canvas, 2P/3P/4P dynamic modes, 60s relaxed pace, token cut mechanics, and victory celebrations.
- [x] **3D Physical Dice & Web Audio**: Preloaded `dice-roll.mp3` buffer, default face 5 with 5 dots, and animated center-board tumbling.
- [x] **Multi-Party WebRTC Audio Mesh**: P2P live voice chat with tie-breaker glare protection and audio volume visualizer.
- [x] **Minimized Floating Dock**: Minimize to lounge (`v2-ludo-floating-dock`) while voice audio remains live, expandable with 1 click.
- [x] **Winner Announcement Feed Card**: Single trophy (🏆) display with external reply and emoji reactions.
- [x] **Context Peek Cards**: Slide-up modal previews for invitations and links without disrupting chat stream.
- [x] **Real-Time Voice Gender Modulation**: SoundTouch and Rubberband WASM pitch shifting.
- [x] **RAM Cache Busting**: Socket deployment sync and version comparison (`APP_CLIENT_VERSION = "v351"`, `CACHE_NAME = 'hashgang-v351'`).
- [x] **Anti-Abuse Controls**: Rate-limiting invites, 3-strike violation cooldown, DevTools detection alert.
- [x] **Waterfall Ad Mediation**: Multi-provider cascading ad loader with internal MyLeader promo fallback.
- [x] **Web Push Notification Engine**: Browser push subscriptions, scheduled broadcast delivery.
- [x] **Multilingual SEO Suite**: 20+ localized landing pages, dynamic sitemap, automated IndexNow search engine pings.
- [x] **Admin Panels**: `admin-trace-lookup.html` (watermark trace auditing) and `admin-broadcast-push.html` (push broadcasts).
- [x] **Master E2E Verification Suite**: 11 Phases, 109 automated tests passing with 100% reliability.
- [x] **Beating "The 'Hi' Trap" in Group Lounge & 1v1**: Live user join pill with 1-click `Say Hi 👋` action (`handleGreetNewUser`), automated gender-neutral WebP animated greeting stickers (`GREETING_REGEX`), and instant `Wave Back 👋` 1-click response button (`handleQuickWaveBack` / `handlePrivateWaveBack`).
- [x] **Secret Star Favorites & Web Push Reliability (v363)**: Mandatory PWA install requirement restored for organic app installs, Google FCM 410 stale token auto-refresh (`forceRefresh`), and delivery-guarded 3-hour cooldowns.
- [x] **Strictly View-Once Media Sharing (v397)**: Removed "Direct View" setting; all user-uploaded media in 1v1 private chat (Text, Voice, Video) is strictly View-Once with opaque cards and instant RAM garbage collection.
- [x] **HTML5 Forensic Canvas Lightbox & Tri-Point Watermark (v397)**: 10s photo countdown, natural duration video playback, and Tri-Point forensic watermark (HashGANG, localized date-time with full year, viewer pseudonym & live Session Trace Code).
- [x] **Active Anti-Screenshot Blackout Curtain (v397)**: Hotkey trapping (`PrintScreen`, `Ctrl+P`, `Ctrl+S`), `blur`, and tab switch (`visibilitychange`) trigger instant blackout curtain, clipboard flush, and in-memory destruction.
- [x] **Greeting-Only Sticker Wave Back (v397)**: Restricted `Wave Back 👋` contextual prompt exclusively to genuine greeting stickers (`isGreeting: true` or in `GREETING_STICKERS_POOL`).

---

## 5. Outstanding Tasks & Pending Enhancements (Master Backlog)

### 5.1 Security & Infrastructure Backlog
1. **JavaScript Minification & Obfuscation**:
   - **Context & Need**: Protect client-side proprietary algorithms, WebRTC signaling workflows, and anti-abuse checks from direct inspection and cloning.
   - **Plan**: Implement an automated build pipeline (e.g. via Terser or esbuild) that processes `app.js`, `ludo_game.js`, `ads.js` into obfuscated production bundles (`app.min.js`), reducing bundle size by ~60% and scrambling identifier names.
   - **Dev Workflow**: Keep clean, readable source files for active iterative development, running minification/obfuscation automatically during release packaging.
2. **Cloudflare Pages Migration (Private GitHub Repository)**:
   - **Context & Need**: Eliminate public repository exposure currently required by free GitHub Pages.
   - **Plan**: Move the frontend static hosting to **Cloudflare Pages**, linking it to a **Private GitHub Repo**.
   - **Benefits**: 100% free hosting, unlimited bandwidth, global Anycast edge network caching, automatic SSL, and zero public exposure of source code, commit history, or deployment scripts.

### 5.2 Product Features & Engagement Backlog
3. **Multiplayer Board Games & Audio Mesh Polish**:
   - **Audio Ducking**: Automatically duck multi-party voice mesh volume slightly during dice roll sound effects and victory stings.
   - **Additional Board Games (Chess / Carrom)**: Adapt the validated Canvas 2D engine and WebRTC multi-party voice mesh architecture for 2-Player Chess or Carrom.
4. **AudioWorklet iOS Safari Polish**:
   - Verify and reinforce AudioContext unlock and wake-lock behavior on iOS Safari when switching back from suspended background tabs.

### 5.3 Maintenance & Automation
5. **Search Engine IndexNow Automation (On-Change / Event-Driven)**:
   - **Execution Policy**: Strictly event-driven. Runs only when new pages/blogs are added, content/meta-tags are modified, or sitemap updates (never as an unnecessary periodic polling cron). Can be hooked to CI/CD on release.
6. **Admin Ad Mediation Dynamic Config**:
   - Expose dynamic ad caps and provider toggles in an admin dashboard UI, replacing manual code edits in `ad_mediation_config.js`.

---

## 6. Known Bugs, Gotchas & Edge Cases

* **Localhost Rate Limiting**: The backend rate limiter (`rateLimiter.js`) previously blocked local automated tests; ensure the localhost IP bypass remains active during development.
* **Camera Permission Revocation**: On mobile Android Chrome, if a user denies camera access once, the browser caches the rejection. A responsive fallback card must guide the user to site permissions settings.
* **Symmetric NATs**: Strict cellular networks (carrier-grade NAT) occasionally fail direct P2P connections; ensure reliable STUN and TURN relays are active in the ICE server array in `app.js`.
* **Playwright Pulsing Elements**: Buttons with continuous CSS keyframe animations (e.g. `#v2-ludo-dice-btn.turn-ready`) can cause Playwright element stability checks to time out; use `{ force: true }` in automated test clicks.

---

## 7. Important File Paths & Directory Map

```
/home/hashgang/Workspace/omegle/
├── app.js                          # Core client application & WebRTC logic (v351)
├── ludo_game.js                    # Canvas 2D Ludo game engine & P2P audio mesh (v351)
├── index.html                      # Main single-page interface
├── style.css                       # Application styling & responsive layouts (v351)
├── sw.js                           # Service worker cache control (hashgang-v351)
├── version.json                    # Application version descriptor (v351)
├── assets/dice-roll.mp3            # Preloaded authentic dice sound
├── ad_mediation_config.js          # Waterfall ad network rules & caps
├── ads.js                          # Ad mediation runtime controller
├── soundtouch-processor.js         # SoundTouch AudioWorklet processor
├── rubberband.wasm                 # WebAssembly pitch shifting engine
├── rubberband-processor.js         # Rubberband AudioWorklet processor
├── master_e2e_test_suite.js        # Comprehensive 14-Phase E2E suite (180 tests)
├── gangs_ui.js                     # Custom & Official Regional #GANGs UI + PWA manifests
├── simulate_100k_matrix.js         # High-concurrency socket load & multi-ISP simulation
├── admin-trace-lookup.html         # Admin Trace ID security investigation tool
├── admin-broadcast-push.html       # Admin Web Push notification console
├── submit_indexnow.py              # Automated search engine indexing script
├── sitemap.xml                     # XML Sitemap (85 URLs across all 23 regional languages)
└── *.html                          # 26+ multilingual SEO landing pages linking to /?gang=<CODE>
```

### 7.1 Latest Architecture Updates (December 2026 — `v489`)
* **Official Permanent Regional `#GANGs` (`OFFICIAL_REGIONAL_GANGS`)**: 23 non-English permanent auto-sharded (25-cap) language rooms (`తెలుగు`, `हिन्दी`, `தமிழ்`, `മലയാളം`, etc.) filtered in `#GANGs` Hub by user's up to **5** profile languages (out of 24). Global `HashGANG` remains the English/International hub.
* **2-Stage 1v1 & Ludo Invite Cascade**:
  * **Stage 1 (`0s`)**: Broadcasts to all active sibling shards of the same language / Global room.
  * **Stage 2 (`50%` TTL)**: Cascades open Official Regional `#GANG` invites to Global `HashGANG` rooms with `sourceGangName` (`📍 తెలుగు`), with multi-room cleanup (`postedRoomIds`) on accept/expire/leave. Private user `#GANGs` remain strictly isolated.
* **365-Day Group Message Audit & Safe Harbour (`StrangerGroupMessageLog`)**:
  * Batched (`3s` / `25`-msg `insertMany` + graceful shutdown flush) 365-day MongoDB TTL archive across Global, Official Regional, and Private `#GANGs` (including shadow-dropped messages), Report #1 `USER_REPORT` persistence, and `GET /api/v1/strangerchat/admin/group-message-lookup` for screenshot-based cyber enquiries.

---

## 8. Agent Instructions & User Preferences

* **Communication Style**: The user communicates in Telugu (Roman & native script) and English. Provide direct, practical, and architecturally sound answers.
* **Verification Expectation**: Before declaring code "production-ready", perform thorough end-to-end verification (E2E, security, load, UI). Never rely on assumptions.
* **Deployment Philosophy**: Code changes must seamlessly integrate with the deployment auto-refresh mechanism. Avoid manual intervention requirements when automated triggers are feasible.
* **PWA 6-Point Version Sync & Anti-Reload Loop Rule**: Whenever bumping the client version in `omegle`, all 4 files (6 locations) MUST be updated simultaneously:
  1. `version.json` ➔ `"version": "vXXX"`
  2. `app.js` ➔ `const APP_CLIENT_VERSION = "vXXX";`
  3. `sw.js` ➔ `const CACHE_NAME = 'hashgang-vXXX';`
  4. `index.html` ➔ `app.js?v=XXX`
  5. `index.html` ➔ `style.css?v=XXX`
  6. `index.html` ➔ `ludo_game.js?v=XXX`
  7. `index.html` ➔ `gangs_ui.js?v=XXX`
  **Why this is mandatory**: If `index.html` is omitted, installed PWA (WebAPK) users enter an infinite reload loop because their service worker serves cached older `app.js` while `version.json` reports newer. Never omit `index.html`. Always preserve the `sessionStorage` 15-second reload circuit breaker and version attempt lock in `app.js`.
* **Git Practices**: "changes ni git ki move cheyyaku" — DO NOT commit or push to git unless explicitly requested by the user. Present file lists clearly for review.

---

## 9. Relevant Historical Conversations

| Conversation ID | Date | Steps | Key Milestones Recovered |
| :--- | :--- | :--- | :--- |
| `1a570aac-1d4e-4b68-8ce8-7c8fa178e6ab` | 2026-08-19 | 82 | Initial project review and code analysis. |
| `3ddbff85-bb90-484d-a2f0-70529d20c576` | 2026-08-20 | 1503 | Static light mode fix and responsive UI redesign. |
| `cb268d38-6f6f-4740-844c-9f69747a8efc` | 2026-08-21 | 77 | Transformation from video-only to Text, Audio & Video modes. |
| `594b597c-e0c3-4c64-b46d-85115971f7e6` | 2026-09-07 | 1535 | Waterfall ad mediation engine with self-brand fallback. |
| `775d5dd8-ebc3-4d6f-bf3b-24016b3f7f89` | 2026-09-17 | 4847 | Deep WebRTC debugging, ICE candidate queueing, P2P invite links. |
| `55328ca5-d3c2-4a0b-93f5-7429d26be7ec` | 2026-09-29 | 3967 | 20+ multilingual SEO landing pages & IndexNow integration. |
| `fae1266b-ec76-4aff-a271-f357a2fd7824` | 2026-10-20 | 3466 | Public Lounge Group Chat & direct invite workflow. |
| `7170b23d-e4f3-4ce3-81eb-03a7a45c5be7` | 2026-10-28 | 1614 | Indian IT Act 2000 legal audit & Grievance Officer compliance. |
| `2992bf66-a4a4-43bf-a620-5dd166335df8` | 2026-10-30 | 1955 | Real-time audio pitch shifting (Rubberband WASM + SoundTouch). |
| `3c5eb68e-1f37-4ba7-aa6b-2cbd58fe3fa8` | 2026-11-02 | 2269 | Auto-refresh deployment sync (`v320`), Context Peek Cards, and solving "The 'Hi' Trap". |
| `bd6c5e22-7e3d-41f2-881e-6f3dd0a8bd74` | 2026-11-06 | 3500+ | Multiplayer Ludo Engine (`v351`), Web Audio preloading, 3D animated dice, WebRTC audio mesh, 109-test E2E master suite. |

---

## 10. Recommended Next Development Steps

1. **Deploy Group Lounge Icebreaker Chips**: Add 3 clickable quick-reply chips under greeting messages in the lounge to jumpstart conversations.
2. **Implement Group Mini-Polls**: Add a lightweight 1-question daily poll widget inside the lounge to encourage silent users to participate with 1 click.
3. **Explore Next Turn-Based Board Game (Chess / Carrom)**: Adapt the validated P2P audio mesh and turn management architecture for a 2-Player Chess challenge inside the Public Lounge.

---

## 11. Custom `#GANGs` Product & Functionality Specification (`v478`)

* **Standalone GANG App Experience**: Joining a GANG swaps the main top header title (`GROUP_NAME ↔ #GANG` animation), favicon, `<title>`, and `<link rel="manifest">` so the GANG behaves as a standalone edition of HashGANG, with a `#CODE` trace watermark in the feed.
* **Unified Create / Edit Form**:
  * Top-to-bottom form with GANG Name (`0/25`, inline safety validation), Optional Logo Picker (available to all tiers; requires Admin approval), 20 Global Languages (`English` default, up to 5), mandatory Rules & Terms checkbox, and bottom submit button.
  * Creators edit Name (24h cooldown), Languages, and Logo from one unified form (`update_custom_gang`).
* **Discovery & Anti-Poaching (Option A)**:
  * `#GANGs` fullscreen modal features a visual `#GANG ➔ Classmates` app transformation promo card, `+` icon-only FAB, and lists `HashGANG` (Official), Own GANGs (`👑 Yours`), and Link-Joined GANGs (`🔗 Joined`).
  * Members can share/install their GANG from the Welcome Card, Settings (`Install App` card), or `Attachments & Private Chat` drawer (`GANG Actions` below `Mini Games`), as well as `Report GANG` or `Leave GANG`.

---

## 12. Product Backlog (Future Scaling)

1. **Geo + `navigator.languages` Smart Regional Auto-Routing (Trigger: ~1,500+ DAU / 10–15+ concurrent users per regional `#GANG`):**
   * **Priority 1**: Respect explicit `/?gang=<CODE>` links and saved user profile languages / last `#GANG`.
   * **Priority 2**: Auto-join single-language countries (`JP`, `KR`, `CN`, `SA/AE/EG`, `BD`, `PK`, `ID`, `TR`, `RU`, `BR/PT`, `ES/MX`, `FR`, `DE`, `IT`) and explicit non-English `navigator.languages` entries (`[0..n]`).
   * **Priority 3**: For `IN` `en-IN`/`en-US` users, either personalize the Welcome card's 1-tap `Switch to <Regional #GANG>` pill via `cf-region` (`AP/TG` ➔ `TELUGU`, `TN` ➔ `TAMIL`, etc., excluding `MH`/Jio hub fallback) or auto-join with a prominent `📍 Joined <Lang> • [Switch to Global HashGANG]` safety pill. Keep `localhost` / `127.0.0.1` defaulting to `group_room_1` for E2E tests.
2. **Community Polls (Safe Harbour Compliant):**
   * **Public & Official Regional `#GANGs`**: User submits poll (1 pending request per user, user can delete pending, pre-filtered for phone/link/profanity) ➔ Admin approves/rejects ➔ Web Push + In-App toast notification + Crown points bonus.
   * **Private `#GANGs`**: Auto-approved (with phone/link/profanity pre-filter + reportable).

---

## 13. Full 31-Language App Localization & RTL Architecture (`v496`)

* **Client i18n Engine (`i18n.js` + `locales/*.json`)**:
  * Supports **31 App UI languages** (`en` baseline + 30 JSON packs in `locales/`: `ar`, `bn`, `de`, `el`, `es`, `fa`, `fr`, `hi`, `id`, `it`, `ja`, `kn`, `ko`, `ml`, `mr`, `ms`, `nl`, `pl`, `pt`, `ru`, `sw`, `ta`, `te`, `th`, `tl`, `tr`, `uk`, `ur`, `vi`, `zh`), auto-detecting `navigator.languages` by default (`hashgang_app_lang` in `localStorage`) with Settings selector (`reloadIfIdle: true`).
  * **Canonical Locale Schema**: All 30 `locales/*.json` files share an identical **954-line** key structure & order (`855` regular keys + `95` `__exact` lookup keys at bottom for `window.translateUiText(raw)`), with zero HTML entity leaks (`&amp;`/`&gt;`) and verified `{{var}}` placeholders.
* **RTL (`dir="rtl"`) Support (`ar`, `ur`, `fa`) in `style.css`**:
  * `html[dir="rtl"]` mirrors `.v2-group-msg-row.self` / `.other` bubbles, `.v2-msg-external-actions`, `.v2-msg-meta-row` (`has-avatar-badge`), send button paper-plane SVG, `#GANGs` promo transformation arrows, and right-aligns safety notice / VIP perks lists without horizontal overflow.
* **Backend & Push Localization**:
  * `omegleMatchmaker.js` emits `i18nKey` + `i18nParams` alongside fallback English `message` on `nickname_error` and `group_message_error`; `strangerChatPushService.js` localizes Web Push payloads by recipient app language.
  * `strangerChatController.js` (`getGangManifest`) guards `hasApprovedLogo` before reading `gang.logoData` on `localhost` origins so expired/missing GANGs cleanly return the default `HashGANG Chat` manifest.
* **3-Tier Multilingual Safety & Legal Defense (`omegleMatchmaker.js` + `app.js`)**:
  * **Tier 1 (Zero-Tolerance CSAM)**: Multilingual `CSAM_MINOR_SAFETY_PATTERNS` across all 20 languages.
  * **Tier 2 (Phone-Leak Defense)**: All Unicode native decimal digits (`٠-٩`, `۰-۹`, `०-९`, `০-৯`, `౦-౯`, `௦-೯`, `０-９`, etc.) normalized to ASCII `0-9`, plus sequence-guarded (`>= 6` tokens) 20-language number words & CJK digit runs.
  * **Tier 3 (Explicit Masking)**: `maskExplicitKeywords` masks severe explicit terms across all major scripts using Unicode boundaries (`(?<![\p{L}\p{N}])`).
* **34 Spoken Languages, 33 Official Regional `#GANGs` & Smart Auto-Routing**:
  * `PROFILE_LANGUAGE_OPTIONS` / `ALLOWED_PROFILE_LANGUAGES` expanded to **34** alphabetically sorted languages with live search inputs in `Languages Spoken` & `Create GANG` modals.
  * `OFFICIAL_REGIONAL_GANGS` expanded to **33** rooms (including `Dutch`, `Filipino`, `Greek`, `Malay`, `Persian`, `Polish`, `Swahili`, `Thai`, `Ukrainian`, `Vietnamese`).
  * `join_group_chat` auto-populates browser language into `profile.languages` and smartly auto-joins single-language countries / non-English browser-language users (while keeping `IN` `en-IN` and `localhost` on Global `group_room_1`), showing a `📍 Joined <Name> • [Switch to Global]` escape-hatch pill.


