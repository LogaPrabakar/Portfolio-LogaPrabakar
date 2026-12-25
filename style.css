/* ==========================================================
   Zoho-Mail-Inspired Interactive Portfolio Workspace Styles
   ========================================================== */

:root {
  --rail-bg: #181e26;
  --sidebar-bg: #222933;
  --topbar-bg: #1f2630;
  --sidebar-hover: #2d3542;
  --sidebar-active: #394250;
  --sidebar-text: #d6dde8;
  --sidebar-muted: #929eb0;
  --gold: #ebd02e;
  --gold-hover: #f5db3d;
  --gold-text: #1c2128;
  --gold-label: #e5c64b;

  --surface: #ffffff;
  --surface-alt: #f6f8fb;
  --surface-hover: #f3f6fb;
  --surface-selected: #eaf2fd;
  --border: #e3e8ef;
  --border-dark: rgba(255, 255, 255, 0.08);
  --text: #1e2530;
  --muted: #5f6c7d;
  --accent: #1a73e8;
  --accent-soft: rgba(26, 115, 232, 0.1);
  --success: #16a34a;
  --success-soft: rgba(22, 163, 74, 0.1);
  --warn: #c77700;
  --warn-soft: rgba(230, 149, 0, 0.12);
  --danger: #d93025;

  --topbar-h: 50px;
  --status-h: 32px;
  --mobile-nav-h: 62px;
  --rail-w: 62px;
  --sidebar-w: 220px;
  --right-rail-w: 44px;
}

* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html,
body {
  margin: 0;
  padding: 0;
  height: 100%;
  max-width: 100%;
  overflow-x: clip;
  overscroll-behavior-x: none;
  font-family: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: var(--text);
  background: var(--surface);
  -webkit-font-smoothing: antialiased;
}

button,
input,
textarea {
  font: inherit;
}

button,
a {
  touch-action: manipulation;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
}

[hidden] {
  display: none !important;
}

/* ==================== APP SHELL ==================== */
.shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  max-width: 100%;
  overflow: hidden;
}

/* ==================== TOP BAR ==================== */
.topbar {
  height: var(--topbar-h);
  flex: 0 0 auto;
  background: var(--topbar-bg);
  color: #fff;
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid var(--border-dark);
  z-index: 40;
}

.topbar-brand {
  width: calc(var(--rail-w) + var(--sidebar-w));
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  background: var(--topbar-bg);
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  color: #fff;
  user-select: none;
}

.brand-title {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.icon-btn.mobile-menu-btn,
.icon-btn.mobile-search-btn,
.drawer-header {
  display: none;
}

/* Open Tabs Strip */
.tabs-bar {
  flex: 1 1 auto;
  display: flex;
  align-items: flex-end;
  gap: 2px;
  padding: 7px 8px 0 0;
  overflow-x: auto;
  scrollbar-width: none;
  min-width: 0;
}

.tabs-bar::-webkit-scrollbar {
  display: none;
}

.tab-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 39px;
  padding: 0 14px;
  border: 0;
  border-radius: 8px 8px 0 0;
  background: rgba(255, 255, 255, 0.06);
  color: #c2cbd8;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  flex: 0 0 auto;
  transition: background 0.15s ease, color 0.15s ease;
}

.tab-item:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.tab-item.active {
  background: var(--surface);
  color: var(--text);
  font-weight: 700;
}

.tab-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--accent);
  flex: 0 0 auto;
}

.tab-close {
  display: inline-grid;
  place-items: center;
  width: 16px;
  height: 16px;
  margin-left: 2px;
  border-radius: 4px;
  font-size: 0.95rem;
  line-height: 1;
  color: inherit;
  opacity: 0.6;
}

.tab-close:hover {
  opacity: 1;
  background: rgba(0, 0, 0, 0.12);
}

/* Topbar Right Search & Icons */
.topbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  flex: 0 0 auto;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  width: 240px;
  padding: 0 10px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #d6dde8;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.search-box:focus-within {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(235, 208, 46, 0.65);
}

.search-scope {
  font-size: 0.72rem;
  font-weight: 600;
  color: #c2cbd8;
  padding-right: 7px;
  border-right: 1px solid rgba(255, 255, 255, 0.18);
  white-space: nowrap;
}

.search-box input {
  flex: 1 1 auto;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #fff;
  font-size: 0.8rem;
}

.search-box input::placeholder {
  color: #9ba7b8;
}

.search-box input::-webkit-search-cancel-button {
  display: none;
}

.search-clear {
  border: 0;
  background: transparent;
  color: #c2cbd8;
  cursor: pointer;
  font-size: 1rem;
  line-height: 1;
  padding: 0 2px;
}

.icon-btn {
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: 0;
  background: transparent;
  color: #c9d2df;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.icon-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.avatar-btn {
  position: relative;
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.35);
  background: #0f141b;
  cursor: pointer;
  overflow: visible;
}

.avatar-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.online-dot {
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid var(--topbar-bg);
}

/* ==================== WORKSPACE GRID ==================== */
.workspace-grid {
  flex: 1 1 auto;
  display: grid;
  grid-template-columns: var(--rail-w) var(--sidebar-w) minmax(0, 1fr) var(--right-rail-w);
  min-height: 0;
  position: relative;
}

/* ==================== LEFT APP RAIL ==================== */
.app-rail {
  background: var(--rail-bg);
  border-right: 1px solid var(--border-dark);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 4px;
  overflow-y: auto;
  scrollbar-width: none;
}

.app-rail::-webkit-scrollbar {
  display: none;
}

.rail-item {
  width: 54px;
  padding: 6px 2px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #aeb8c7;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.rail-item:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}

.rail-item.active {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.rail-ico {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  display: grid;
  place-items: center;
  color: #fff;
}

.ico-blue {
  background: #2f80ed;
}

.ico-purple {
  background: #7b61ff;
}

.ico-green {
  background: #22a06b;
}

.ico-amber {
  background: #d97706;
}

.ico-terra {
  background: #b86246;
}

.ico-crimson {
  background: #be3b4e;
}

.ico-slate {
  background: #475569;
}

.rail-label {
  font-size: 0.62rem;
  font-weight: 600;
  line-height: 1;
}

.rail-divider {
  width: 28px;
  height: 1px;
  background: var(--border-dark);
  margin: 4px 0;
}

/* ==================== DARK FOLDER SIDEBAR ==================== */
.sidebar {
  background: var(--sidebar-bg);
  color: var(--sidebar-text);
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-right: 1px solid var(--border-dark);
}

.compose-wrap {
  position: relative;
  padding: 12px 12px 10px;
}

.compose-split {
  display: flex;
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}

.compose-main {
  flex: 1 1 auto;
  height: 36px;
  border: 0;
  background: var(--gold);
  color: var(--gold-text);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s ease;
}

.compose-main:hover {
  background: var(--gold-hover);
}

.compose-caret {
  width: 32px;
  border: 0;
  border-left: 1px solid rgba(0, 0, 0, 0.14);
  background: var(--gold);
  color: var(--gold-text);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.15s ease;
}

.compose-caret:hover {
  background: var(--gold-hover);
}

.compose-dropdown {
  position: absolute;
  top: 52px;
  left: 12px;
  right: 12px;
  background: #2a323e;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4);
  padding: 5px;
  z-index: 30;
}

.compose-dropdown button {
  width: 100%;
  padding: 8px 10px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: #e5ebf3;
  text-align: left;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
}

.compose-dropdown button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.sidebar-scroll {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 4px 8px 16px;
}

.sidebar-scroll::-webkit-scrollbar {
  width: 6px;
}

.sidebar-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 3px;
}

.nav-group {
  margin-bottom: 14px;
}

.nav-group-head {
  padding: 6px 10px 4px;
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--gold-label);
}

.nav-link {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--sidebar-text);
  font-size: 0.83rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}

.nav-link:hover {
  background: var(--sidebar-hover);
  color: #fff;
}

.nav-link.active {
  background: var(--sidebar-active);
  color: #fff;
  font-weight: 700;
}

.nav-count {
  font-size: 0.72rem;
  color: var(--sidebar-muted);
  font-weight: 600;
}

.nav-link.active .nav-count {
  color: #e5ebf3;
}

.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 4px 8px;
}

.sidebar-tag {
  padding: 4px 8px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: #c8d2e0;
  font-size: 0.7rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.12s ease, border-color 0.12s ease, color 0.12s ease;
}

.sidebar-tag:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.sidebar-tag.active {
  background: var(--gold);
  border-color: var(--gold);
  color: var(--gold-text);
}

/* ==================== MAIN WHITE WORKSPACE ==================== */
.main-pane {
  background: var(--surface);
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.content-toolbar {
  flex: 0 0 auto;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
  padding: 12px 18px 10px;
}

.toolbar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.folder-heading {
  display: flex;
  align-items: center;
  gap: 8px;
}

.folder-heading h1 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.folder-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--muted);
}

.layout-switcher {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--surface-alt);
}

.tool-icon-btn {
  width: 28px;
  height: 26px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--muted);
  display: grid;
  place-items: center;
  cursor: pointer;
}

.tool-icon-btn:hover {
  color: var(--text);
}

.tool-icon-btn.active {
  background: var(--surface);
  color: var(--accent);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.toolbar-sub {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid #f0f2f6;
  font-size: 0.76rem;
  color: var(--muted);
}

.sub-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--success-soft);
  color: var(--success);
  font-weight: 700;
  font-size: 0.7rem;
}

.sub-divider {
  width: 1px;
  height: 14px;
  background: var(--border);
}

.sub-hint code {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  font-size: 0.72rem;
  color: var(--text);
}

.filter-reset-btn {
  margin-left: auto;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--surface-alt);
  color: var(--text);
  padding: 3px 9px;
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
}

.filter-reset-btn:hover {
  background: #e9eef5;
}

.content-body {
  flex: 1 1 auto;
  overflow-y: auto;
  min-height: 0;
  background: var(--surface);
}

/* ==================== BUTTONS & BADGES ==================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 38px;
  padding: 0 15px;
  border-radius: 7px;
  border: 1px solid transparent;
  font-size: 0.84rem;
  font-weight: 650;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.12s ease, border-color 0.15s ease;
}

.btn:active {
  transform: scale(0.98);
}

.btn:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
}

.btn-primary:hover {
  background: #155ec2;
}

.btn-gold {
  background: var(--gold);
  color: var(--gold-text);
  font-weight: 700;
}

.btn-gold:hover {
  background: var(--gold-hover);
}

.btn-green {
  background: var(--success);
  color: #fff;
}

.btn-green:hover {
  background: #15803d;
}

.btn-ghost {
  background: var(--surface);
  color: var(--text);
  border-color: var(--border);
}

.btn-ghost:hover {
  background: var(--surface-alt);
}

.btn-linkedin {
  background: #0a66c2;
  color: #fff;
}

.btn-linkedin:hover {
  background: #085199;
}

.btn-scholar {
  background: #3367d6;
  color: #fff;
}

.btn-scholar:hover {
  background: #2855b6;
}

.btn-block {
  width: 100%;
}

.btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--surface-alt);
  color: #394556;
  border: 1px solid var(--border);
  max-width: 100%;
  overflow-wrap: anywhere;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  white-space: nowrap;
  max-width: 100%;
}

.status-published {
  background: var(--success-soft);
  color: var(--success);
}

.status-copyright {
  background: var(--warn-soft);
  color: var(--warn);
}

.status-processing {
  background: var(--accent-soft);
  color: var(--accent);
}

.status-default {
  background: var(--surface-alt);
  color: var(--muted);
}

/* ==================== EMPTY STATE ==================== */
.empty-state {
  padding: 64px 20px;
  text-align: center;
  color: var(--muted);
}

.empty-state h3 {
  margin: 0 0 6px;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--text);
}

.empty-state p {
  margin: 0 0 14px;
  font-size: 0.85rem;
}

/* ==================== HOME / OVERVIEW ==================== */
.home-view {
  padding: 24px;
  max-width: 980px;
}

.hero-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 22px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: linear-gradient(135deg, #f8fafd 0%, #ffffff 70%);
  margin-bottom: 18px;
}

.hero-avatar {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--gold);
  flex: 0 0 auto;
  background: #e9eef5;
}

.hero-copy {
  min-width: 0;
  flex: 1 1 auto;
}

.hero-copy h2 {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.hero-role {
  margin: 2px 0 0;
  color: var(--accent);
  font-size: 0.88rem;
  font-weight: 650;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.hero-intro {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 0.88rem;
  line-height: 1.55;
  max-width: 600px;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.stat-tile {
  position: relative;
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.15s ease, background 0.15s ease, transform 0.12s ease;
}

.stat-tile:hover {
  border-color: var(--accent);
  background: var(--surface-hover);
}

.stat-tile:active {
  transform: scale(0.98);
}

.stat-num {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text);
  line-height: 1.2;
}

.stat-lbl {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--muted);
  margin-top: 2px;
  overflow-wrap: anywhere;
}

.section-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0 10px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 2px;
}

.section-bar h3 {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
}

.link-btn {
  border: 0;
  background: transparent;
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 650;
  cursor: pointer;
}

/* ==================== SECTION BANNER (Research / Freelancing) ==================== */
.inline-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
  background: #f8fafd;
}

.inline-banner.banner-gold {
  background: #fffbeb;
  border-bottom-color: #f3e4a1;
}

.banner-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.banner-ico {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
}

.banner-ico.ico-scholar {
  background: rgba(51, 103, 214, 0.12);
  color: #3367d6;
}

.banner-ico.ico-freelance {
  background: rgba(235, 208, 46, 0.25);
  color: #7c5e00;
}

.banner-left > div {
  min-width: 0;
}

.banner-left h3 {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 700;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.banner-left p {
  margin: 2px 0 0;
  font-size: 0.79rem;
  color: var(--muted);
  overflow-wrap: anywhere;
  word-break: break-word;
}

/* ==================== MAIL-STYLE LIST & SPLIT READING PANE ==================== */
.collection-shell {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  min-width: 0;
  max-width: 100%;
}

.collection-wrap {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  max-width: 100%;
  display: grid;
}

/* Split mode (default on desktop): list on left, reading pane on right */
.collection-wrap.mode-split {
  grid-template-columns: minmax(300px, 42%) minmax(0, 1fr);
}

/* List mode: full-width mail rows */
.collection-wrap.mode-list {
  grid-template-columns: 1fr;
}

.collection-wrap.mode-list .reading-pane {
  display: none;
}

.collection-wrap.mode-list.has-mobile-detail .mail-list {
  display: none;
}

.collection-wrap.mode-list.has-mobile-detail .reading-pane {
  display: block;
}

/* Grid mode: responsive card grid */
.collection-wrap.mode-grid {
  display: block;
  padding: 18px;
  overflow-y: auto;
  overflow-x: hidden;
}

.collection-wrap.mode-grid .reading-pane {
  display: none;
}

.collection-wrap.mode-grid .mail-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  grid-auto-rows: auto;
  gap: 14px;
  border-right: 0;
  overflow: visible;
  align-content: start;
  align-items: stretch;
  min-height: auto;
  height: auto;
  min-width: 0;
}

.mail-list {
  overflow-y: auto;
  overflow-x: hidden;
  border-right: 1px solid var(--border);
  min-height: 0;
  min-width: 0;
  max-width: 100%;
}

.mail-row {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 13px 16px;
  border: 0;
  border-bottom: 1px solid #eef1f6;
  border-left: 3px solid transparent;
  background: var(--surface);
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  transition: background 0.12s ease;
}

.row-chevron {
  display: none;
  flex: 0 0 auto;
  align-self: center;
  color: #9ba7b8;
  margin-left: 2px;
}

.mail-row:hover {
  background: var(--surface-hover);
}

.mail-row.selected {
  background: var(--surface-selected);
  border-left-color: var(--accent);
}

.row-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  font-size: 0.78rem;
  font-weight: 800;
  color: #fff;
  overflow: hidden;
  background: #334155;
}

.row-avatar.lg {
  width: 44px;
  height: 44px;
  font-size: 0.9rem;
}

.row-avatar.has-logo {
  border-radius: 8px;
  background: #fff;
  border: 1px solid var(--border);
  padding: 2px;
}

.row-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.row-avatar.has-logo img {
  object-fit: contain;
}

.row-main {
  flex: 1 1 auto;
  min-width: 0;
}

.row-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.row-sender {
  font-size: 0.74rem;
  font-weight: 650;
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-date {
  font-size: 0.7rem;
  color: var(--muted);
  white-space: nowrap;
  flex: 0 0 auto;
}

.row-subject {
  margin: 2px 0 0;
  font-size: 0.87rem;
  font-weight: 700;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-snippet {
  margin: 2px 0 0;
  font-size: 0.78rem;
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  overflow-wrap: anywhere;
}

.row-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin-top: 6px;
  min-width: 0;
}

.cat-chip {
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  background: #eef2f7;
  color: #465366;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  max-width: 100%;
}

/* Grid Cards */
.grid-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-width: 100%;
  height: auto;
  overflow-wrap: anywhere;
  word-break: break-word;
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.grid-card:hover {
  border-color: #c2d4ec;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);
}

.grid-card-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 7px;
  border: 1px solid var(--border);
  margin-bottom: 12px;
  background: var(--surface-alt);
}

.grid-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-bottom: 10px;
  min-width: 0;
}

.grid-card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 4px;
  min-width: 0;
}

.grid-card-head > div:not(.row-avatar) {
  min-width: 0;
  flex: 1 1 auto;
}

.grid-card h3 {
  margin: 0;
  font-size: 0.94rem;
  font-weight: 750;
  line-height: 1.35;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.grid-card-sub {
  margin: 3px 0 0;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent);
  overflow-wrap: anywhere;
  word-break: break-word;
}

.grid-card-desc {
  margin: 8px 0 10px;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--muted);
  flex: 1 1 auto;
  overflow-wrap: anywhere;
  word-break: break-word;
}

/* Reading Pane */
.reading-pane {
  overflow-y: auto;
  overflow-x: hidden;
  padding: 22px 26px;
  background: var(--surface);
  min-height: 0;
  min-width: 0;
  max-width: 100%;
}

.detail-back-btn {
  display: none;
  margin-bottom: 14px;
}

.collection-wrap.mode-list.has-mobile-detail .detail-back-btn {
  display: inline-flex;
}

.detail-header {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
  min-width: 0;
}

.detail-tags-top {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.detail-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.detail-sender {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
  min-width: 0;
}

.sender-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1 1 auto;
}

.sender-left > div:not(.row-avatar) {
  min-width: 0;
  flex: 1 1 auto;
}

.sender-name {
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--text);
  overflow-wrap: anywhere;
  word-break: break-word;
}

.sender-sub {
  font-size: 0.78rem;
  color: var(--muted);
  overflow-wrap: anywhere;
  word-break: break-word;
}

.sender-date {
  font-size: 0.78rem;
  color: var(--muted);
  font-weight: 600;
  white-space: nowrap;
  flex: 0 0 auto;
}

.detail-body {
  padding-top: 18px;
  min-width: 0;
}

.detail-img {
  width: 100%;
  max-width: 560px;
  max-height: 300px;
  object-fit: cover;
  border-radius: 9px;
  border: 1px solid var(--border);
  margin-bottom: 16px;
  background: var(--surface-alt);
}

.detail-desc {
  margin: 0 0 16px;
  font-size: 0.92rem;
  line-height: 1.65;
  color: #2b3442;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.detail-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
  margin: 0 0 8px;
}

/* ==================== SINGLE VIEWS (About, Connect, Contact) ==================== */
.doc-view {
  padding: 24px;
  max-width: 820px;
  min-width: 0;
}

.doc-card {
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  padding: 20px;
  margin-bottom: 16px;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}

.doc-card h3 {
  margin: 0 0 6px;
  font-size: 1rem;
  font-weight: 750;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.doc-card p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.65;
  color: #2b3442;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.doc-role {
  color: var(--accent) !important;
  font-weight: 650;
  font-size: 0.85rem !important;
}

.doc-meta {
  color: var(--muted) !important;
  font-size: 0.78rem !important;
  margin-top: 4px !important;
}

.contact-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px solid var(--border);
  min-width: 0;
}

.contact-row > div:not(.contact-ico) {
  min-width: 0;
  flex: 1 1 auto;
}

.contact-row:last-of-type {
  border-bottom: 0;
}

.contact-ico {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  color: var(--text);
  display: grid;
  place-items: center;
  flex: 0 0 auto;
}

.contact-label {
  display: block;
  font-size: 0.69rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
}

.contact-value {
  display: inline-block;
  max-width: 100%;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text);
  overflow-wrap: anywhere;
  word-break: break-word;
}

.contact-value:hover {
  color: var(--accent);
}

/* ==================== RIGHT UTILITY RAIL ==================== */
.right-rail {
  background: #f8f9fb;
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 4px;
}

.r-ico {
  position: relative;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #5a6575;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}

.r-ico:hover {
  background: #e9edf4;
  color: var(--text);
}

.r-ico.has-dot::after {
  content: "";
  position: absolute;
  top: 5px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ef4444;
}

.r-sep {
  width: 22px;
  height: 1px;
  background: var(--border);
  margin: 4px 0;
}

/* ==================== DESKTOP BOTTOM STATUS BAR ==================== */
.status-bar {
  height: var(--status-h);
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  background: #f5f7fa;
  border-top: 1px solid var(--border);
  font-size: 0.72rem;
  color: var(--muted);
}

.status-left,
.status-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.status-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 0;
  background: transparent;
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 4px;
}

.status-item:hover {
  background: #e6ebf2;
  color: var(--text);
}

.status-live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 600;
  color: var(--success);
}

.live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--success);
}

/* ==================== MOBILE BOTTOM NAV ==================== */
.bottom-nav {
  display: none;
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: calc(var(--mobile-nav-h) + env(safe-area-inset-bottom, 0px));
  padding: 6px max(4px, env(safe-area-inset-left, 0px)) env(safe-area-inset-bottom, 0px) max(4px, env(safe-area-inset-right, 0px));
  grid-template-columns: repeat(5, minmax(0, 1fr));
  background: rgba(31, 38, 48, 0.96);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.18);
  z-index: 45;
}

.bottom-nav button {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  padding: 4px 2px;
  border: 0;
  background: transparent;
  color: #a9b4c4;
  font-size: 0.64rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s ease, transform 0.12s ease;
}

.bottom-nav button:active {
  transform: scale(0.94);
}

.bnav-ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 28px;
  border-radius: 999px;
  transition: background 0.18s ease, color 0.18s ease;
}

.bnav-lbl {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.1;
}

.bottom-nav button svg {
  width: 19px;
  height: 19px;
}

.bottom-nav button.active {
  color: var(--gold);
  font-weight: 700;
}

.bottom-nav button.active .bnav-ico {
  background: rgba(235, 208, 46, 0.16);
}

/* ==================== APPOINTMENT MODAL ==================== */
body.modal-open {
  overflow: hidden;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 16px;
  background: rgba(15, 23, 42, 0.62);
  backdrop-filter: blur(4px);
}

.modal-backdrop[hidden] {
  display: none;
}

.modal-card {
  width: 100%;
  max-width: 500px;
  max-height: calc(100vh - 32px);
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  padding: 20px;
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}

.modal-header h3 {
  margin: 0;
  font-size: 1.08rem;
  font-weight: 800;
}

.modal-sub {
  margin: 3px 0 0;
  font-size: 0.8rem;
  color: var(--muted);
}

.modal-close {
  width: 32px;
  height: 32px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--surface-alt);
  color: var(--text);
  display: grid;
  place-items: center;
  cursor: pointer;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.hp-field {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.field-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.field label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
}

.field input,
.field textarea {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 9px 11px;
  border: 1px solid #d1d8e2;
  border-radius: 7px;
  background: var(--surface);
  color: var(--text);
  font-size: 0.88rem;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.field input[type="date"],
.field input[type="time"] {
  min-height: 42px;
  line-height: 1.25;
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(26, 115, 232, 0.14);
}

.field textarea {
  resize: vertical;
  min-height: 82px;
}

.form-note {
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid rgba(22, 163, 74, 0.25);
  background: var(--success-soft);
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--success);
}

.form-note.is-error {
  border-color: rgba(217, 48, 37, 0.25);
  background: rgba(217, 48, 37, 0.08);
  color: var(--danger);
}

.modal-btn-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 2px;
}

/* ==================== RESPONSIVE ==================== */
@media (max-width: 1120px) {
  .stats-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .search-box {
    width: 185px;
  }
}

@media (max-width: 900px) {
  :root {
    --sidebar-w: 196px;
  }

  .collection-wrap.mode-split {
    grid-template-columns: minmax(250px, 44%) minmax(0, 1fr);
  }

  .search-scope {
    display: none;
  }
}

@media (max-width: 820px) {
  :root {
    --topbar-h: 54px;
    --mobile-nav-h: 64px;
  }

  .shell {
    height: auto;
    min-height: 100vh;
    min-height: 100dvh;
    max-width: 100%;
    overflow-x: clip;
    overflow-y: visible;
    background: var(--surface-alt);
    padding-bottom: calc(var(--mobile-nav-h) + env(safe-area-inset-bottom, 0px) + 8px);
  }

  .topbar {
    position: sticky;
    top: 0;
    height: auto;
    min-height: calc(var(--topbar-h) + env(safe-area-inset-top, 0px));
    padding-top: env(safe-area-inset-top, 0px);
    padding-left: env(safe-area-inset-left, 0px);
    padding-right: env(safe-area-inset-right, 0px);
    flex-wrap: wrap;
    align-items: center;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.14);
  }

  .topbar-brand {
    width: auto;
    min-width: 0;
    flex: 1 1 auto;
    height: var(--topbar-h);
    padding: 0 6px 0 8px;
    gap: 6px;
    overflow: hidden;
  }

  .brand-mark {
    min-width: 0;
    overflow: hidden;
  }

  .brand-title {
    font-size: 1.02rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .icon-btn.mobile-menu-btn,
  .icon-btn.mobile-search-btn {
    display: inline-grid;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    flex: 0 0 auto;
  }

  .mobile-search-btn[aria-expanded="true"] {
    background: rgba(255, 255, 255, 0.14);
    color: var(--gold);
  }

  .tabs-bar,
  .hide-sm,
  .app-rail,
  .right-rail,
  .status-bar {
    display: none;
  }

  .topbar-right {
    display: contents;
  }

  .avatar-btn {
    width: 34px;
    height: 34px;
    margin: 0 12px 0 4px;
    flex: 0 0 auto;
  }

  .mobile-search-btn {
    order: 1;
  }

  .avatar-btn {
    order: 2;
  }

  /* Expandable full-width app-style search bar */
  .search-box {
    display: none;
    order: 3;
    width: calc(100% - 24px);
    height: 40px;
    margin: 0 12px 10px;
    padding: 0 12px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.14);
  }

  .topbar.is-search-open .search-box {
    display: flex;
  }

  .search-box input {
    font-size: 16px;
    /* prevents iOS Safari auto-zoom on focus */
  }

  .search-clear {
    width: 32px;
    height: 32px;
    display: inline-grid;
    place-items: center;
    font-size: 1.25rem;
  }

  .workspace-grid {
    display: block;
    min-height: calc(100dvh - var(--topbar-h) - var(--mobile-nav-h));
    max-width: 100%;
  }

  .main-pane {
    background: var(--surface-alt);
    max-width: 100%;
    overflow-x: clip;
  }

  .sidebar-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.56);
    -webkit-backdrop-filter: blur(2px);
    backdrop-filter: blur(2px);
    z-index: 48;
  }

  .sidebar-backdrop[hidden] {
    display: none;
  }

  .sidebar {
    position: fixed;
    top: 0;
    bottom: 0;
    left: 0;
    width: min(84vw, 296px);
    padding-top: env(safe-area-inset-top, 0px);
    padding-bottom: env(safe-area-inset-bottom, 0px);
    z-index: 55;
    transform: translateX(-100%);
    transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    box-shadow: 12px 0 36px rgba(0, 0, 0, 0.38);
  }

  .sidebar.is-open {
    transform: translateX(0);
  }

  .drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 12px 12px 10px 14px;
    border-bottom: 1px solid var(--border-dark);
    flex: 0 0 auto;
  }

  .drawer-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .drawer-brand img {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--gold);
    flex: 0 0 auto;
  }

  .drawer-brand-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .drawer-brand-text strong {
    color: #fff;
    font-size: 0.88rem;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .drawer-brand-text span {
    color: #4ade80;
    font-size: 0.7rem;
    font-weight: 600;
  }

  .drawer-close-btn {
    width: 38px;
    height: 38px;
    border-radius: 9px;
    flex: 0 0 auto;
  }

  .compose-main {
    height: 42px;
    font-size: 0.88rem;
  }

  .compose-caret {
    width: 40px;
  }

  .nav-link {
    min-height: 42px;
    padding: 9px 12px;
    font-size: 0.88rem;
    border-radius: 9px;
  }

  .sidebar-tag {
    padding: 6px 10px;
    font-size: 0.74rem;
  }

  /* Compact App Content Toolbar */
  .content-toolbar {
    padding: 10px 14px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
  }

  .folder-heading {
    min-width: 0;
    flex: 1 1 auto;
  }

  .folder-heading h1 {
    font-size: 1.05rem;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .layout-switcher {
    padding: 3px;
    border-radius: 8px;
    flex: 0 0 auto;
  }

  /* Split view behaves identically to list view on mobile, so hide redundant button */
  .layout-switcher [data-layout="split"] {
    display: none;
  }

  .tool-icon-btn {
    width: 34px;
    height: 30px;
    border-radius: 6px;
  }

  .toolbar-sub {
    margin-top: 6px;
    padding-top: 6px;
    gap: 8px;
  }

  .content-body {
    overflow: visible;
    background: var(--surface-alt);
    max-width: 100%;
  }

  /* Original Mobile Home View (keeps text-wrap overflow fixes) */
  .shell:has(.home-view),
  .main-pane:has(.home-view),
  .content-body:has(.home-view) {
    background: var(--surface);
  }

  .home-view {
    padding: 16px;
    max-width: 100%;
  }

  .hero-card {
    flex-direction: column;
    text-align: center;
    align-items: center;
    gap: 20px;
    padding: 22px;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: linear-gradient(135deg, #f8fafd 0%, #ffffff 70%);
    margin-bottom: 18px;
    box-shadow: none;
  }

  .hero-avatar {
    width: 84px;
    height: 84px;
  }

  .hero-copy {
    width: 100%;
  }

  .hero-copy h2 {
    font-size: 1.4rem;
  }

  .hero-role {
    font-size: 0.88rem;
    margin-top: 2px;
  }

  .hero-intro {
    font-size: 0.88rem;
    line-height: normal;
    margin: 8px auto 0;
  }

  .hero-actions {
    justify-content: center;
    gap: 8px;
    margin-top: 12px;
  }

  .hero-actions .btn {
    min-height: 38px;
    border-radius: 7px;
  }

  .stats-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 20px;
  }

  .stat-tile {
    padding: 12px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
    text-align: left;
    box-shadow: none;
  }

  .stat-num {
    font-size: 1.25rem;
    line-height: 1.2;
  }

  .stat-lbl {
    font-size: 0.72rem;
    margin-top: 2px;
  }

  /* Section Banners (Research / Freelancing) */
  .inline-banner {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin: 12px 14px 0;
    padding: 14px;
    border: 1px solid var(--border);
    border-radius: 14px;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);
  }

  .inline-banner.banner-gold {
    border-color: #f3e4a1;
  }

  .inline-banner .btn {
    width: 100%;
    min-height: 42px;
    border-radius: 10px;
    white-space: normal;
    text-align: center;
    padding: 10px 14px;
    line-height: 1.3;
  }

  /* Collection Views (Certificates, Projects, Research, etc.) */
  .collection-wrap.mode-split {
    grid-template-columns: minmax(0, 1fr);
  }

  .collection-wrap.mode-split .reading-pane {
    display: none;
  }

  .collection-wrap.mode-split.has-mobile-detail .mail-list,
  .collection-wrap.mode-list.has-mobile-detail .mail-list {
    display: none;
  }

  .collection-wrap.mode-split.has-mobile-detail .reading-pane,
  .collection-wrap.mode-list.has-mobile-detail .reading-pane {
    display: block;
  }

  .collection-wrap.mode-split.has-mobile-detail .detail-back-btn,
  .collection-wrap.mode-list.has-mobile-detail .detail-back-btn {
    display: inline-flex;
  }

  /* App-style card list rows */
  .mail-list {
    border-right: 0;
    overflow: visible;
    padding: 12px 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .mail-row {
    padding: 13px 12px 13px 13px;
    border: 1px solid var(--border);
    border-left: 3px solid transparent;
    border-radius: 14px;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);
    transition: background 0.12s ease, transform 0.12s ease, border-color 0.12s ease;
  }

  .mail-row.selected {
    background: var(--surface);
    border-color: var(--border);
    border-left-color: transparent;
  }

  .mail-row:active {
    background: var(--surface-selected);
    transform: scale(0.99);
  }

  .row-avatar {
    width: 40px;
    height: 40px;
    font-size: 0.8rem;
  }

  .row-top {
    flex-wrap: wrap;
    align-items: center;
    gap: 2px 8px;
  }

  .row-sender {
    white-space: normal;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    font-size: 0.75rem;
    flex: 1 1 auto;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .row-date {
    white-space: normal;
    font-size: 0.69rem;
    font-weight: 600;
    color: var(--muted);
    background: var(--surface-alt);
    border: 1px solid #edf0f5;
    padding: 1px 6px;
    border-radius: 999px;
    max-width: 100%;
    overflow-wrap: anywhere;
  }

  .row-subject {
    margin-top: 4px;
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: 0.9rem;
    line-height: 1.32;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .row-snippet {
    margin-top: 4px;
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: 0.8rem;
    line-height: 1.42;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .row-meta {
    margin-top: 8px;
  }

  .row-chevron {
    display: inline-flex;
  }

  /* Grid Mode on mobile: guaranteed 1 column on phones, 2 on tablets */
  .collection-wrap.mode-grid {
    padding: 12px 14px 16px;
    overflow: visible;
  }

  .collection-wrap.mode-grid .mail-list {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    padding: 0;
  }

  .grid-card {
    padding: 14px;
    border-radius: 14px;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);
  }

  .grid-card .btn-row .btn {
    width: 100%;
    min-height: 42px;
    border-radius: 10px;
  }

  /* Mobile Full-Screen Detail View */
  .reading-pane {
    padding: 12px 14px 20px;
    background: var(--surface-alt);
    overflow: visible;
  }

  .detail-back-btn {
    min-height: 38px;
    padding: 0 14px;
    border-radius: 999px;
    background: var(--surface);
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.06);
    margin-bottom: 12px;
    font-size: 0.82rem;
  }

  .detail-header {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px 16px 0 0;
    padding: 16px;
    border-bottom: 1px solid var(--border);
  }

  .detail-title {
    font-size: 1.12rem;
    line-height: 1.32;
  }

  .detail-sender {
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 10px;
  }

  .sender-date {
    white-space: normal;
    font-size: 0.74rem;
    background: var(--surface-alt);
    border: 1px solid var(--border);
    padding: 3px 9px;
    border-radius: 999px;
    overflow-wrap: anywhere;
  }

  .detail-body {
    background: var(--surface);
    border: 1px solid var(--border);
    border-top: 0;
    border-radius: 0 0 16px 16px;
    padding: 16px;
    box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
  }

  .detail-img {
    max-width: 100%;
    max-height: 240px;
    border-radius: 12px;
  }

  .detail-desc {
    font-size: 0.9rem;
    line-height: 1.62;
  }

  .detail-body .btn-row .btn {
    width: 100%;
    min-height: 44px;
    border-radius: 10px;
  }

  /* Single Views (About, Connect, Contact) */
  .doc-view {
    padding: 14px;
    max-width: 100%;
  }

  .doc-card {
    padding: 16px;
    border-radius: 14px;
    margin-bottom: 12px;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);
  }

  .doc-card .btn-row .btn {
    width: 100%;
    min-height: 44px;
    border-radius: 10px;
  }

  .empty-state {
    padding: 44px 18px;
  }

  .bottom-nav {
    display: grid;
  }

  .sub-hint,
  .sub-divider {
    display: none;
  }
}

/* Tablet grid: clean 2-column cards between 580px and 820px */
@media (min-width: 580px) and (max-width: 820px) {
  .collection-wrap.mode-grid .mail-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .stats-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* Mobile bottom-sheet style appointment modal */
@media (max-width: 640px) {
  .modal-backdrop {
    align-items: flex-end;
    padding: 0;
  }

  .modal-card {
    max-width: 100%;
    max-height: 92svh;
    max-height: 92dvh;
    border-radius: 20px 20px 0 0;
    border-left: 0;
    border-right: 0;
    border-bottom: 0;
    padding: 10px 18px calc(24px + env(safe-area-inset-bottom, 0px));
  }

  .modal-card::before {
    content: "";
    display: block;
    width: 40px;
    height: 4px;
    margin: 0 auto 12px;
    border-radius: 999px;
    background: #d5dce6;
  }

  .field input,
  .field textarea {
    font-size: 16px;
    /* prevents iOS Safari auto-zoom on focus */
    padding: 11px 12px;
    border-radius: 10px;
  }

  .field input[type="date"],
  .field input[type="time"] {
    min-height: 46px;
  }

  .modal-form .btn {
    min-height: 46px;
    border-radius: 12px;
  }
}

@media (max-width: 480px) {
  .field-row {
    grid-template-columns: 1fr;
  }

  .detail-sender {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}

@media (max-width: 360px) {
  .doc-view {
    padding: 12px;
  }

  .mail-list,
  .collection-wrap.mode-grid,
  .reading-pane {
    padding-left: 10px;
    padding-right: 10px;
  }

  .inline-banner {
    margin-left: 10px;
    margin-right: 10px;
  }

  .mail-row {
    gap: 9px;
    padding: 11px 10px;
  }

  .row-avatar {
    width: 36px;
    height: 36px;
  }

  .bnav-ico {
    width: 38px;
    height: 26px;
  }

  .bottom-nav button {
    font-size: 0.6rem;
  }
}
