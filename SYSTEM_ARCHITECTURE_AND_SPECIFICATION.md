# Comprehensive System Architecture & Production Specification
**Application**: HashGANG Chat (`https://chat.hashgang.com`)  
**Ecosystem**: HashGANG Software Network (`https://www.hashgang.com`)  
**Document Type**: Master System Architecture & Module Specification (Production Build `v351`)  
**Author**: Antigravity AI Assistant & Engineering Leadership  
**Last Updated**: November 6, 2026  

---

## 1. Executive Summary & Architectural Vision

HashGANG Chat is a high-scale, decentralized, zero-media-server-cost anonymous video, voice, text, and real-time multiplayer board game platform. It achieves **$0 server media relay costs** by executing 100% of audio and video streams via client-side Peer-to-Peer (P2P) WebRTC connections utilizing free STUN servers, while a lightweight Node.js/Socket.io backend manages matchmaking, state machines, and signaling.

### High-Level Topology

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   CLIENT BROWSER TAB (P2P)                                  │
│ ┌────────────────────────┐  ┌────────────────────────┐  ┌─────────────────────────────────┐ │
│ │  1v1 Stranger Calling  │  │   Public Lounge Group  │  │   Multiplayer Ludo Board Game   │ │
│ │(Text / Voice / Video)  │  │ (25-Cap Dynamic Shard) │  │  (Canvas 2D + P2P Voice Mesh)   │ │
│ └───────────┬────────────┘  └───────────┬────────────┘  └────────────────┬────────────────┘ │
│             │                           │                                │                  │
│ ┌───────────┴────────────┐  ┌───────────┴────────────┐  ┌────────────────┴────────────────┐ │
│ │ Real-Time Audio DSP    │  │ Waterfall Ad Mediation │  │   3-Layer Security & Watermark  │ │
│ │ (Rubberband + STouch)  │  │(Adsterra/Monetag/Promo)│  │   (Micro-Trace ID & Blur Guard) │ │
│ └────────────────────────┘  └────────────────────────┘  └─────────────────────────────────┘ │
└──────────────────────────────────────────────┬──────────────────────────────────────────────┘
                                               │
                        WebSocket Signaling    │ HTTP REST (Analytics, Push, Trace)
                       (Socket.IO /omegle)     │
                                               ▼
                                   ┌────────────────────────┐
                                   │ Node.js Backend Server │
                                   │ (myleader/backend)     │
                                   └───────────┬────────────┘
                                               │
                                       MongoDB Storage
                                 (Traffic, Ads, Subscriptions,
                                   Timeless Rolling History)
```

---

## 2. Production System Architecture (Module-by-Module Audit)

### MODULE 1: Socket.io Matchmaking & 1v1 Queue Signaling
- **Namespace**: Mounted on co-located `/omegle` namespace inside `myleader/backend/sockets/omegleMatchmaker.js`.
- **Modes**:
  - `text`: Instant anonymous text messaging with peer skip/disconnect alerts.
  - `audio`: Real-time P2P WebRTC audio stream with live waveform visualizer.
  - `video`: Full HD 720p/480p P2P WebRTC video calling with picture-in-picture (PIP) viewport swapping.
- **Micro-Trace Watermarking**: Every 1v1 pairing generates a cryptographically random Trace ID (e.g., `HGXXXXXX`) subtly stamped on remote streams at 0.3 opacity to deter non-consensual filming and facilitate admin auditing via `admin-trace-lookup.html`.
- **Anti-Collusion & Cooldown**: Matches between identical IP subnets or recently paired peers within 60s are strictly blocked.

---

### MODULE 2: Public Lounge Group Chat & Dynamic 25-Cap Sharding
- **Dynamic Sharding**: Rooms are dynamically created and partitioned into 25-member rooms (`group_room_1`, `group_room_2`, etc.) to preserve high-density user engagement without socket message congestion.
- **Timeless Rolling Buffer**: Group messages eliminate individual timestamps to reduce cognitive noise and emphasize real-time chatter. A maximum of 30 recent messages are persisted to MongoDB per room, strictly sanitized on hydration.
- **Interactive Multi-Modal Features**:
  - Quoted Replies: Swipe or tap to reply with visual preview bars.
  - Multi-User Emoji Reactions: Clustered reaction counters with real-time increment/decrement aggregation.
  - In-Feed 1v1 Call Invites: Dual-track invites with atomic race locks preventing double-accepts.
  - Anti-Spam Slow Mode: Strict 2.5-second rate limiting between outgoing text messages.

---

### MODULE 3: Real-Time Multiplayer Ludo Board Game (`ludo_game.js`)
- **Engine Architecture**: Pure HTML5 Canvas 2D graphics engine (`480x480` logical resolution, auto-scaling to mobile viewport) running at 60 FPS without external game libraries.
- **Lobby & Matchmaking Protocol**:
  - Unified 4-Player Lobby (`post_ludo_invite`) with 60s countdown timer badge.
  - Dynamic Seat Colors: `red` (Slot 0, Host), `green` (Slot 1), `yellow` (Slot 2), `blue` (Slot 3).
  - Flexible Launch Modes:
    - 2-Player Match (`mode: "2p"`): Host clicks "START GAME NOW" when 2 players are present.
    - 3-Player Match (`mode: "3p"`): Host clicks "START GAME NOW" when 3 players are present.
    - 4-Player Classic (`mode: "4p"`): Automatically auto-launches immediately upon reaching 4/4 capacity without requiring host interaction.
- **Gameplay Kinematics & Mechanics**:
  - Turn Pacing: 60-second relaxed turn timer (`turnTimeoutSec: 60`) per move.
  - 3-Strike Miss Rule: A player who misses 3 consecutive 60s turns forfeits; in 2P, remaining player wins immediately; in 4P, the player enters silent spectator mode while others continue.
  - Authentic Web Audio API Preloading: `assets/dice-roll.mp3` is preloaded and pre-decoded into memory during page init for 0ms audio playback latency.
  - Realistic 3D Center-Board Tumbling Dice: Defaults to face 5 with 5 realistic dots. On roll, the dice glides smoothly to the board center, tumbles across 3D rotational axes (`rotateX`, `rotateY`, `rotateZ`), lands on authoritative rolled face [1-6], and glides back to the action bar dock.
  - Safe Squares & Capture Mechanics: 8 starred safe squares (`SAFE_STARS: [0, 8, 13, 21, 26, 34, 39, 47]`). Capturing an opponent sends their token back to yard and grants an extra turn. Rolling a 6 or reaching home also grants an extra turn (max 2 consecutive sixes).
  - Token Movement Guidance: Movable tokens render golden pulsating aura rings and bouncing indicator arrows (`▼`) directly above the chip.
- **Zero-Cost Multi-Party WebRTC Audio Mesh**:
  - Full P2P voice mesh between all active players with no server media bandwidth relay.
  - Anti-Glare Initiator Rule: Lexicographical socket comparison (`String(socket.id) < String(peerSocketId)`) enforces a single deterministic offer initiator, preventing SDP collision deadlocks.
  - Speaking Detection: AudioWorklet volume analyser triggers live speaker glowing rings on the corresponding player's HUD card.
- **Dock & Multi-Tasking Lifecycle**:
  - "Back to Group" minimizes the Ludo stage to reveal the group lounge while keeping live voice audio intact.
  - Floating dock button (`v2-ludo-floating-dock`) displays "Ludo Game" and pulsing status, allowing instant return to the board with 1 click.
- **Winner Announcement & Group Feed Card**:
  - Exactly one trophy (🏆) is displayed in the winner card header.
  - External reply and emoji reaction buttons are positioned at the bottom outside the card, maintaining clean feed layout.

---

### MODULE 4: Real-Time Audio DSP Voice Modulation Engine
- **SoundTouch AudioWorklet (`soundtouch-processor.js`)**: Real-time pitch shifting running in dedicated audio threads for negligible CPU overhead.
- **Rubberband WASM Engine (`rubberband.wasm` + `rubberband-processor.js`)**: High-fidelity WebAssembly formant and pitch modification enabling gender transformation (Male ↔ Female).

---

### MODULE 5: Waterfall Ad Mediation Engine & Cross-Product Promotion
- **Cascade Structure (`ad_mediation_config.js`)**: Cascades sequentially through third-party ad providers (Adsterra, Monetag).
- **Frequency Caps**: Managed per visitor in `localStorage`.
- **Zero Wasted Space Fallback**: When external caps are hit, native 300x250 promotional banners for **MyLeader Enterprise SaaS** (`com.myleader.app`) display automatically, generating valuable cross-product acquisition at $0 ad spend.

---

### MODULE 6: Multi-Layer Forensic Media Privacy & Anti-Abuse System (v397)
1. **Strictly View-Once Media Sharing (1v1 Private Chat)**:
   - All user-uploaded photos and videos in 1v1 private chat (Text, Voice, and Video call stages) are strictly enforced as View-Once. "Direct View" is deprecated and eliminated from settings to eliminate workplace and public exposure risks.
   - Media delivered behind opaque, discreet status cards (`Photo received • [View Photo]` / `Photo sent • [View Photo]`).
   - HTML5 `<canvas>` Forensic Lightbox: Photos auto-destruct after an animated 10-second circular countdown; videos play for their full natural duration (never truncated prematurely) until `hiddenVideo.onended`.
   - Ephemeral in-memory destruction (`isBurnedInMemory: true`), immediate `URL.revokeObjectURL` blob cleanup, and permanent in-chat card transition to grayed-out `[1] Opened`.
2. **Tri-Point Forensic Watermarking**:
   - Directly stamped onto the HTML5 canvas bitmap buffer:
     - **Top-Left**: Brand anchor `HashGANG` at 0.5 opacity.
     - **Bottom-Right**: Exact localized timestamp with full 4-digit year (e.g. `Nov 17, 2026, 01:35 PM`).
     - **Center Stage**: The viewer's live pseudonym and active 8-character Session Trace Code (e.g. `Toothless_87` / `8F3A9X2K`) with soft halo drop shadow.
3. **Active Anti-Screenshot Blackout Curtain**:
   - Hotkey trapping for `PrintScreen`, `Ctrl+P` (Print), and `Ctrl+S` (Save Page) immediately triggers a full-screen blackout curtain, flushes clipboard data via `navigator.clipboard.writeText`, and permanently burns the media from RAM.
   - Window `blur` and document `visibilitychange` (tab switch or app minimize) trigger the identical blackout curtain and immediate memory purge.
4. **Zero False Promises Boundary (Hardware Threat Model)**:
   - *Technical Reality*: Client-side code and browsers cannot physically stop an individual from aiming a secondary physical phone camera at the screen.
   - *Forensic Solution*: Because the viewer's active credentials, session trace ID, and timestamp are indelibly stamped across the media pixels, secondary camera captures contain incontrovertible forensic evidence, eliminating anonymous leaking and providing actionable legal liability under India's IT Act 2000 & IT Rules 2021.
5. **Live Call Privacy Shield & Remote Watermark**:
   - Remote video immediately blurs with `backdrop-filter: blur(40px)` and audio mutes when window focus is lost during video calls.
   - Dynamic micro-trace watermark continuously overlays the remote video stream.
6. **Admin Trace Lookup (`admin-trace-lookup.html`)**: Authenticated endpoint enabling rapid session auditing, IP lookup, and 24-hour global blocking for reported peers.

---

### MODULE 7: Auto-Refresh Deployment Handshake (`handleAppVersionSync`)
- **Stale RAM Protection**: Mobile users frequently leave browser tabs open for days.
- **Handshake Protocol**: Sockets transmit `clientVer` (`v351`) on connection. If the backend restarts with a new deployment ID (`deployId`) or version, idle clients automatically invalidate service worker caches and refresh. If a user is engaged in an active 1v1 call, the refresh is safely deferred until the call terminates.

---

## 3. Comprehensive Master E2E Test Suite (11 Phases / 109 Tests)

The entire system is guarded by an automated regression harness:

| Phase | Test Suite Domain | Test Count | Status |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Socket Signaling, MongoDB 1-Year Audit & Report Block API | 14 Tests | ✅ 100% Passed |
| **Phase 2** | Public Lounge / Group Chat Socket Protocol & Sharding Suite | 14 Tests | ✅ 100% Passed |
| **Phase 3** | Headless Browser UI & 1v1 Permutation Test Suite (Playwright) | 5 Tests | ✅ 100% Passed |
| **Phase 4** | Headless Browser UI E2E for Group Chat & Multi-Modal Interactions | 8 Tests | ✅ 100% Passed |
| **Phase 5** | Deep Edge Cases & Reliability Matrix (Repeat Calls & Fallbacks) | 11 Tests | ✅ 100% Passed |
| **Phase 6** | Social Keywords, Phone Masking, 1-Hour Nickname Cooldown & Versions | 12 Tests | ✅ 100% Passed |
| **Phase 7** | Private Chat Report Redirection, Disconnect Trace Auditing & Anti-Abuse | 6 Tests | ✅ 100% Passed |
| **Phase 8** | Anti-Collusion Duo Loophole & Return-To-Group Cooldown Verification | 8 Tests | ✅ 100% Passed |
| **Phase 9** | Security Audit, Access Control & XSS Penetration Suite | 6 Tests | ✅ 100% Passed |
| **Phase 10** | WebPush Admin Broadcast & Form Validation Engine | 7 Tests | ✅ 100% Passed |
| **Phase 11** | Multiplayer Ludo Board Game & P2P Audio Mesh Engine | 18 Tests | ✅ 100% Passed |
| **TOTAL** | **Consolidated Unified Master Verification Suite** | **109 Tests** | **✅ 100% Passed (0 Failures)** |

---

## 4. Operational Playbook & Verification Commands

```bash
# 1. Execute Unified Master E2E Test Suite (Phases 1 - 11, 109 Tests)
node /home/hashgang/Workspace/omegle/master_e2e_test_suite.js

# 2. Execute Standalone Browser Playwright Mobile Suite for Ludo
node /home/hashgang/.gemini/antigravity/brain/bd6c5e22-7e3d-41f2-881e-6f3dd0a8bd74/scratch/comprehensive_ludo_e2e_test.js

# 3. Execute 100,000 User Matrix & Multi-ISP Concurrency Scale Simulation
node /home/hashgang/Workspace/omegle/simulate_100k_matrix.js

# 4. Execute High-Density 500-Socket Concurrency Stress Test
NODE_PATH=/home/hashgang/Workspace/omegle/node_modules node /home/hashgang/Workspace/myleader/backend/test_omegle_load.js 500

# 5. Notify Global Search Engines via Automated IndexNow
python3 /home/hashgang/Workspace/omegle/submit_indexnow.py
```

---

## 5. User-Created Custom `#GANGs` & Dynamic PWA Architecture (`v478`)

### 5.1 Isolation & Data Model
* **MongoDB Schema**: `StrangerCustomGang` (`models/StrangerCustomGang.js`) stores `gangCode` (6-char uppercase), `roomId` (`gang_<CODE>`), `name` (non-unique, 3–25 chars), `creatorUid`, `creatorIp`, `activeScore`, `languages` (up to 5 from 20 global languages), `logoData`, `logoStatus` (`default | pending | approved | rejected`), `isFrozen`, `lastRenamedAt`, `reportCount`, `reportEntries` (24h rolling window), `lastActivityAt`, and `expiresAt`.
* **Room Isolation**: Custom GANGs use `gang_<CODE>` room IDs while Public Lounge uses `group_room_<N>`. `getGlobalPlatformRealMessages()` explicitly skips `gang_` rooms, and `buildRoomLaunchFeed()` serves clean GANG feeds without Public Lounge FOMO cards.
* **25-Cap Busy Handling**: When a 26th member attempts to join a full (25/25) GANG, `join_group_chat` emits `gang_room_busy` (Retry / Join HashGANG modal) rather than splitting friends across overflow rooms.

### 5.2 Anti-Abuse, Anti-Poaching & Moderation
* **Creation Cap by Crown Tier**: `{ none: 1, bronze: 1, silver: 2, gold: 3, diamond: 4, purple: 5 }`, plus a 1-per-24h IP cap for non-localhost `none` newcomers.
* **Public Lounge Anti-Poaching**: `send_group_msg` in Public Lounge (`!room.isCustomGang`) shadow-drops messages containing active 6-char GANG codes.
* **Auto-Expiry & 24h Rename / Report Guards**: Inactive GANGs expire after 60 mins (extended +24h once active); creator renames enforce a 24h cooldown and broadcast a feed notice; 5 unique member reports within a rolling **24h window** auto-freeze the GANG (`freezeCustomGang`).
* **Admin Moderation (`admin/index.html` Tab `8. #GANGs & Logos`)**:
  * `GET /api/v1/strangerchat/admin/gang-logos` — lists all GANGs, logo review status, and 24h report reasons.
  * `POST /api/v1/strangerchat/admin/gang-logo-review` — approves/rejects logos and emits live `gang_logo_updated` to room members.
  * `POST /api/v1/strangerchat/admin/gang-edit` — edits name, languages, or logo and broadcasts updates live.
  * `POST /api/v1/strangerchat/admin/gang-suspend` — freezes/unfreezes a GANG and evicts active sockets.

### 5.3 Dynamic WebAPK PWA & Frontend (`gangs_ui.js`)
* **Dynamic Manifest (`GET /api/v1/strangerchat/gang-manifest/:gangCode`)**: Serves a standalone WebAPK manifest using the pure GANG name (no `- #GANG` suffix), approved logo (`/gang-logo/:gangCode?v=<ts>` in prod HTTPS, data URI on local origin), and `start_url: "/?gang=CODE&source=pwa"`. Expired/non-existent GANGs serve `HashGANG Chat` manifest so installed WebAPKs gracefully revert to the main app.
* **Option A `#GANGs` Modal (`gangs_ui.js`)**: No public stranger GANG directory — lists `#1 HashGANG` (Official), user's own created GANGs (`👑 Yours`), and link-joined GANGs (`🔗 Joined`, stored in `localStorage.hg_joined_gangs` with `Leave GANG` reset to `manifest.json`).
* **Strict Gates & RTL**: `?gang=CODE` deep-links enforce the 18+ Age & Terms gate (`joinGroupChatOnConnect`) before joining; `dir="auto"` handles RTL scripts (`Arabic`, `Urdu`).

