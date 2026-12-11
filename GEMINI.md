# HashGANG Workspace Context & Agent Operating Guidelines

> **Auto-Loaded by Antigravity AI Assistant**  
> **Master Ecosystem:** HashGANG (`https://www.hashgang.com`)  
> **Workspace Multi-Folder Structure:** `omegle`, `myleader`, `hashgang`, `onedaymataram`, `kubera`  
> **Primary Historical Reference:** [`../MASTER_PROJECT_HISTORY.md`](file:///home/hashgang/Workspace/MASTER_PROJECT_HISTORY.md)

---

## 1. Multi-Project Ecosystem Overview

This workspace connects five complementary projects under the HashGANG brand:

1. **`omegle` (`/home/hashgang/Workspace/omegle`) — HashGANG Chat (`chat.hashgang.com`)**:
   - Zero-cost, high-scale, decentralized anonymous stranger chat platform.
   - WebRTC P2P mesh for audio/video streaming (no media relay bandwidth costs).
   - Triple modes: **1v1 Private Chat** (Text, Audio, Video), **Public Lounge Group Chat** (25-cap sharding), and **Multiplayer Ludo Board Game** (`ludo_game.js` with 2P/3P/4P dynamic modes & P2P audio mesh).
   - Real-time WebAssembly DSP voice pitch modification (`rubberband.wasm` + `soundtouch-processor.js`).
   - Client build `APP_CLIENT_VERSION = "v489"`, service worker cache `hashgang-v489`.
   - Waterfall ad mediation (`ad_mediation_config.js`) cascading to internal MyLeader promo cards.
   - Detailed recovered knowledge: [`ANTIGRAVITY_RECOVERED_KNOWLEDGE.md`](file:///home/hashgang/Workspace/omegle/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md).

2. **`myleader` (`/home/hashgang/Workspace/myleader`) — MyLeader Enterprise SaaS (`com.myleader.app`)**:
   - Multi-tenant enterprise HR, attendance, timesheet, task, and team management SaaS.
   - Frontend: Angular 20 (NgModule pattern, `standalone: false`), Ionic 8, Capacitor 7 (Android + iOS).
   - Backend: Node.js + Express + MongoDB + AWS S3 multi-tenant storage.
   - Security: JWT auth validated against user `tokenVersion`; AES-256 local storage encryption.
   - **Crucial Infrastructure Link**: The Node.js backend (`backend/index.js`) co-hosts the **Omegle Matchmaker Socket Namespace (`/omegle`)** and StrangerChat analytics/push APIs.
   - Detailed recovered knowledge: [`../myleader/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md`](file:///home/hashgang/Workspace/myleader/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md).

3. **`hashgang` (`/home/hashgang/Workspace/hashgang`) — HashGANG Corporate Hub (`hashgang.com`)**:
   - High-speed static HTML5/CSS3 agency and venture website.
   - Features MyLeader product landing page (`myleader.html`), careers, culture policy, and document validation portal (`doc-validation.html`).
   - Thought-leadership blog with 5 performance management articles.
   - Indian IT Act 2000 Section 4 & 5 compliance with official Grievance Officer details.
   - Detailed recovered knowledge: [`../hashgang/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md`](file:///home/hashgang/Workspace/hashgang/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md).

4. **`onedaymataram` (`/home/hashgang/Workspace/onedaymataram`) — Civic Foundation Hub (`onedaymataram.com`)**:
   - High-availability, zero-cost NGO portal hosted on GitHub Pages (`CNAME: onedaymataram.com`).
   - Dynamic blog section backed by `blog/blogs.json` and client-side rendering.
   - Multi-step volunteer registration form with simulated OTP verification (`assets/js/form-handler.js`).
   - Detailed recovered knowledge: [`../onedaymataram/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md`](file:///home/hashgang/Workspace/onedaymataram/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md).

5. **`kubera` (`/home/hashgang/Workspace/kubera`) — Financial Services Client Portal (`kuberaassociates.com`)**:
   - High-conversion financial services & loan consultancy portal based in Vijayawada, AP.
   - Engineered by HashGANG agency services and tracked in MyLeader ERP under project code **`P334 Kubera Associates`**.
   - Hyper-local Geo-SEO (Vijayawada/AP coordinates) and Firebase Analytics telemetry (`hashgang-kubera`).
   - Automated search engine indexing integration via `submit_indexnow.py`.
   - Detailed recovered knowledge: [`../kubera/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md`](file:///home/hashgang/Workspace/kubera/ANTIGRAVITY_RECOVERED_KNOWLEDGE.md).

---

## 2. Non-Negotiable Architectural Rules & Anti-Patterns

### Backend & Database Rules
* **Multi-Tenant Isolation**: Every database query in `myleader/backend` must enforce `companyId: req.user.companyId`. Never query by `_id` alone.
* **Token Invalidation**: User status changes, password updates, account soft deletes, and role changes must increment `user.tokenVersion` to revoke active JWTs immediately.
* **No Media Relaying**: The backend server handles Socket.io signaling only. Under no circumstances should WebRTC audio/video media be piped through Node.js.

### Frontend & Build Rules
* **Angular Architecture**: Maintain the Angular 20 NgModule pattern (`standalone: false`). Do not attempt to migrate components to standalone.
* **Omegle Deployment Auto-Refresh & PWA 6-Point Version Sync**: Whenever updating client code in `omegle`, you MUST synchronize the version across ALL 4 files (6 locations) simultaneously:
  1. `version.json` ➔ `"version": "vXXX"`
  2. `app.js` ➔ `const APP_CLIENT_VERSION = "vXXX";`
  3. `sw.js` ➔ `const CACHE_NAME = 'hashgang-vXXX';`
  4. `index.html` ➔ `src="app.js?v=XXX"`
  5. `index.html` ➔ `href="style.css?v=XXX"`
  6. `index.html` ➔ `src="ludo_game.js?v=XXX"`
  **CRITICAL PWA RULE**: If `index.html` is missed, installed PWA (WebAPK) users experience an infinite reload loop because the service worker serves cached older `app.js` while `version.json` reports newer. Never refresh tabs during an active 1v1 private call. Always preserve the `sessionStorage` 15s throttle and attempt lock in `app.js`. Verify with:
  `python3 -c "import json, re; assert json.load(open('version.json'))['version'] == re.search(r'const APP_CLIENT_VERSION = \"(v\d+)\";', open('app.js').read()).group(1) == re.search(r'const CACHE_NAME = \'hashgang-(v\d+)\';', open('sw.js').read()).group(1) == ('v' + re.search(r'src=\"app\.js\?v=(\d+)\"', open('index.html').read()).group(1))"`
* **Static Site Purity**: Keep `hashgang`, `onedaymataram`, and `kubera` purely static HTML5/CSS3. Do not add heavy JavaScript frontend frameworks.
* **IndexNow Automation**: Whenever adding or modifying HTML pages or blogs across `hashgang`, `omegle`, `onedaymataram`, or `kubera`, execute `python3 submit_indexnow.py` to notify search engines immediately.
* **Never Touch ads.js (Developer Local Environment)**: Do NOT modify, revert, or run `git checkout ads.js`. The user controls `BACKEND_API_BASE` in `ads.js` for local development (`localhost:5000`). Modifying or reverting it overrides their local dev setup and disrupts Chrome browser cache.

---

## 3. User Preferences & Operating Style

1. **Language & Communication**: The user speaks fluent English and Telugu (written in Roman script or Telugu script). Be direct, practical, and solution-focused.
2. **Confidence Through Testing**: Never confirm code as "production ready" based on assumptions. Always run automated regression and E2E suites (`master_e2e_test_suite.js`, `test_omegle_load.js`) before giving confirmation.
3. **Automated Over Manual**: Prefer automated solutions (e.g., socket version broadcast auto-refresh) over requiring manual clicks in an admin dashboard.
4. **Clean Commits**: Clearly specify which files are changed and should be staged for git commits.
