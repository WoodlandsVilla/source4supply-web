/*
 * Source4Supply - World Data Dashboard welcome overlay
 * Served from /public/world/overlay.js and loaded site-wide from src/routes/__root.tsx.
 * The dashboard itself lives at /world/index.html (public/world/index.html).
 * - ?nodash=1 on any URL skips the overlay.
 * - CONFIG.REMEMBER_HOURS: hours to stay hidden after a visitor closes it (0 = show on every load).
 * - Closing stores a timestamp in localStorage key s4s_dashboard_dismissed (list it in the cookie policy).
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;  // never run during SSR
  try { if (window.self !== window.top) return; } catch (e) { return; }  // never run inside the dashboard iframe (or any other frame)
  /* ================== CONFIG - edit these ================== */
  var CONFIG = {
    DASHBOARD_URL: '/world/index.html',  // where index.html is served (same site). Or a full https URL if hosted elsewhere
    TITLE: 'World Data Dashboard',
    REMEMBER_HOURS: 24,    // after closing (X or Esc), hide it on this browser for this many hours; 0 = show every load
    STORAGE_KEY: 's4s_dashboard_dismissed', // localStorage key holding the close timestamp
    PATHS: [],             // [] = open on EVERY page load. Or list paths, e.g. ['/'] to open only on the home page
    OPEN_DELAY_MS: 400,    // small pause after page load before opening
    SHOW_REOPEN_BUTTON: true, // small "World data" button to reopen after closing
    REOPEN_LABEL: '\uD83C\uDF0D World data',
    BYPASS_PARAM: 'nodash' // add ?nodash=1 to any URL to skip the overlay (handy for testing/support)
  };
  /* ========================================================= */

  if (window.S4SDashboard) return;                      // already installed
  var host, root, closeBtn, frame, reopenBtn, prevFocus, prevHtmlOverflow, prevBodyOverflow, inerted = [], isOpen = false, loaded = false;

  /* ---- remember dismissal (localStorage; falls back to in-memory if storage is blocked) ---- */
  var memStamp = 0;
  function dismissedRecently() {
    if (!CONFIG.REMEMBER_HOURS || CONFIG.REMEMBER_HOURS <= 0) return false;
    var t = memStamp;
    try { t = parseInt(window.localStorage.getItem(CONFIG.STORAGE_KEY) || '0', 10) || t; } catch (e) {}
    return t > 0 && Date.now() - t < CONFIG.REMEMBER_HOURS * 3600e3;
  }
  function rememberDismissal() {
    if (!CONFIG.REMEMBER_HOURS || CONFIG.REMEMBER_HOURS <= 0) return;
    memStamp = Date.now();
    try { window.localStorage.setItem(CONFIG.STORAGE_KEY, String(memStamp)); } catch (e) {}
  }

  /* ---- build UI inside a shadow root so the site's CSS can't break it ---- */
  var CSS = ':host{all:initial}[hidden]{display:none!important}' +
    '*{box-sizing:border-box}' +
    '.ov{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;background:#0a0f1e;color:#e8edf7;font:15px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;height:100vh;height:100dvh;padding-top:env(safe-area-inset-top);padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right);padding-bottom:env(safe-area-inset-bottom);animation:in .22s ease-out}' +
    '@keyframes in{from{opacity:0}to{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){.ov{animation:none}}' +
    '.bar{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:8px 12px;background:#0e1528;border-bottom:1px solid #24324f}' +
    '.ttl{flex:1;min-width:0;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.ttl span{color:#38bdf8}' +
    'a.new{color:#38bdf8;text-decoration:none;font-size:13px;white-space:nowrap}a.new:hover{text-decoration:underline}' +
    '.x{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;min-height:44px;min-width:44px;justify-content:center;padding:8px 16px;border-radius:999px;border:2px solid #38bdf8;background:#38bdf8;color:#04121f;font:700 15px/1 system-ui,sans-serif;cursor:pointer}' +
    '.x:hover{background:#7dd3fc;border-color:#7dd3fc}.x:focus-visible{outline:3px solid #fbbf24;outline-offset:3px}' +
    '.x svg{width:18px;height:18px}' +
    '@media (max-width:480px){.x .lbl{display:none}.x{padding:8px}a.new{display:none}}' +
    '.body{position:relative;flex:1 1 auto;min-height:0;background:#0a0f1e}' +
    'iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#0a0f1e}' +
    '.ld{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8fa0c2;pointer-events:none}' +
    '.re{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;min-height:44px;padding:8px 16px;border-radius:999px;border:1px solid #24324f;background:#0e1528;color:#e8edf7;font:600 14px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.35)}' +
    '.re:hover{border-color:#38bdf8}.re:focus-visible{outline:3px solid #fbbf24;outline-offset:2px}';

  function build() {
    host = document.createElement('div');
    host.setAttribute('data-s4s-dashboard', '');
    root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + CSS + '</style>' +
      '<button class="re" type="button" hidden></button>' +
      '<div class="ov" role="dialog" aria-modal="true" aria-label="' + CONFIG.TITLE + '" hidden>' +
        '<div class="bar"><div class="ttl">\uD83C\uDF0D <span>' + CONFIG.TITLE + '</span> \u00B7 Source4Supply</div>' +
        '<a class="new" target="_blank" rel="noopener">Open in new tab \u2197</a>' +
        '<button class="x" type="button" aria-label="Close dashboard and continue to the website">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg><span class="lbl">Close</span></button></div>' +
        '<div class="body"><div class="ld">Loading dashboard\u2026</div></div></div>';
    document.body.appendChild(host);
    closeBtn = root.querySelector('.x');
    reopenBtn = root.querySelector('.re');
    reopenBtn.textContent = CONFIG.REOPEN_LABEL;
    root.querySelector('a.new').href = CONFIG.DASHBOARD_URL;
    closeBtn.addEventListener('click', function () { close(); });
    reopenBtn.addEventListener('click', function () { open(); });
  }

  function inertSiblings(on) {
    if (on) {
      inerted = [];
      Array.prototype.forEach.call(document.body.children, function (el) {
        if (el === host || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
        if (!el.hasAttribute('inert')) { el.setAttribute('inert', ''); el.setAttribute('data-s4s-inert', ''); inerted.push(el); }
      });
    } else {
      inerted.forEach(function (el) { el.removeAttribute('inert'); el.removeAttribute('data-s4s-inert'); });
      inerted = [];
    }
  }

  function onKey(e) {
    if (!isOpen) return;
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); return; }
  }
  function onMessage(e) {            // Esc pressed inside the dashboard iframe
    if (frame && e.source === frame.contentWindow && e.data && e.data.s4sDashboardClose) close();
  }

  function open() {
    if (isOpen) return;
    if (!host) build();
    var ov = root.querySelector('.ov');
    if (!loaded) {
      frame = document.createElement('iframe');
      frame.title = CONFIG.TITLE;
      frame.setAttribute('allow', 'fullscreen');
      frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      frame.addEventListener('load', function () { var l = root.querySelector('.ld'); if (l) l.remove(); });
      frame.src = CONFIG.DASHBOARD_URL;
      root.querySelector('.body').appendChild(frame);
      loaded = true;
    }
    prevFocus = document.activeElement;
    prevHtmlOverflow = document.documentElement.style.overflow;
    prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    inertSiblings(true);
    ov.hidden = false;
    reopenBtn.hidden = true;
    isOpen = true;
    closeBtn.focus();
  }

  function close() {
    if (!isOpen) return;
    root.querySelector('.ov').hidden = true;
    document.documentElement.style.overflow = prevHtmlOverflow || '';
    document.body.style.overflow = prevBodyOverflow || '';
    inertSiblings(false);
    isOpen = false;
    rememberDismissal();
    if (CONFIG.SHOW_REOPEN_BUTTON) reopenBtn.hidden = false;
    try { if (prevFocus && prevFocus.focus) prevFocus.focus(); } catch (e) {}
  }

  window.S4SDashboard = { open: open, close: function () { close(); }, config: CONFIG,
    forget: function () { memStamp = 0; try { window.localStorage.removeItem(CONFIG.STORAGE_KEY); } catch (e) {} } };

  function shouldAutoOpen() {
    if (new RegExp('[?&]' + CONFIG.BYPASS_PARAM + '=').test(location.search)) return false;
    if (window.self !== window.top) return false;          // never open inside another iframe
    if (CONFIG.PATHS && CONFIG.PATHS.length && CONFIG.PATHS.indexOf(location.pathname) === -1) return false;
    return !dismissedRecently();
  }

  function init() {
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('message', onMessage);
    if (shouldAutoOpen()) setTimeout(open, CONFIG.OPEN_DELAY_MS);
    else if (CONFIG.SHOW_REOPEN_BUTTON && window.self === window.top) setTimeout(function () { if (!host) build(); reopenBtn.hidden = isOpen; }, CONFIG.OPEN_DELAY_MS);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
