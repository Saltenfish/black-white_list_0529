/*
 * 舊版提示彈窗 Legacy notice
 * 每次開啟瀏覽器後，第一次進入本站（任一頁）時顯示一次；
 * 之後在站內切換頁面不再顯示，關閉瀏覽器再開才會重新出現。
 * 使用「工作階段 cookie」（不設到期日，關閉瀏覽器即清除）。
 */
(function () {
  var KEY = 'cd_legacy_seen';

  function seen() {
    if (document.cookie.split('; ').indexOf(KEY + '=1') !== -1) return true;
    try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  function markSeen() {
    // 限定在本站路徑，不影響同網域下的其他專案
    var path = location.pathname.replace(/[^\/]*$/, '') || '/';
    document.cookie = KEY + '=1; path=' + path + '; SameSite=Lax';
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
  }

  if (seen()) return;
  markSeen();

  var css = '' +
'.lg-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:1rem;' +
'  background:rgba(0,0,0,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:lgFade .25s ease;' +
'  font-family:"SF Mono","Fira Code","Cascadia Code",ui-monospace,monospace;line-height:1.6;overflow-y:auto}' +
'[data-theme="light"] .lg-overlay{background:rgba(40,40,30,.35)}' +
'.lg-overlay *{box-sizing:border-box;margin:0;padding:0}' +
'.lg-overlay a{text-decoration:none}' +
'.lg-overlay.closing{animation:lgFadeOut .2s ease forwards}' +
'.lg-box{position:relative;width:100%;max-width:440px;margin:auto;background:var(--card-bg,#0e0e0e);color:var(--text,#ddd);' +
'  border:1px solid var(--border,#222);border-radius:14px;overflow:hidden;' +
'  box-shadow:0 24px 60px rgba(0,0,0,.55);animation:lgPop .32s cubic-bezier(.2,.9,.3,1.2)}' +
'.lg-overlay.closing .lg-box{animation:lgPopOut .2s ease forwards}' +
'.lg-stripe{height:4px;background:repeating-linear-gradient(-45deg,var(--yellow,#f0c14d) 0 10px,var(--bg,#0c0c0c) 10px 20px)}' +
'.lg-x{position:absolute;top:14px;right:12px;width:32px;height:32px;border-radius:8px;border:1px solid var(--border,#222);' +
'  background:var(--bg3,#171717);color:var(--muted,#aaa);font-size:16px;line-height:1;cursor:pointer;display:flex;' +
'  align-items:center;justify-content:center;font-family:inherit;transition:all .2s;-webkit-tap-highlight-color:transparent}' +
'.lg-x:hover{color:var(--red,#e86050);border-color:var(--red-bd,#280f08);background:var(--red-bg,#140806);transform:rotate(90deg)}' +
'.lg-body{padding:1.5rem 1.5rem 1.3rem}' +
'.lg-badge{display:inline-flex;align-items:center;gap:.4rem;font-size:9px;font-weight:700;letter-spacing:.12em;padding:3px 9px;' +
'  border-radius:20px;background:var(--yellow-bg,#141008);color:var(--yellow,#f0c14d);border:1px solid var(--yellow-bd,#2a2008)}' +
'.lg-dot{width:6px;height:6px;border-radius:50%;background:var(--yellow,#f0c14d);animation:lgBlink 1.4s infinite}' +
'.lg-title{font-size:18px;font-weight:700;letter-spacing:.04em;margin:.8rem 0 .5rem;padding-right:2.2rem}' +
'.lg-title b{color:var(--green,#3ec97a)}' +
'.lg-text{font-size:11px;color:var(--muted,#aaa);line-height:1.85}' +
'.lg-text .en{display:block;margin-top:.35rem;opacity:.7;font-size:10px}' +
'.lg-main,.lg-sub{display:flex;align-items:center;gap:.8rem;border-radius:10px;color:var(--text,#ddd);transition:all .2s;-webkit-tap-highlight-color:transparent}' +
'.lg-main{margin-top:1.2rem;padding:.9rem 1rem;background:var(--green-bg,#061410);border:1px solid var(--green-bd,#0d2818)}' +
'.lg-main:hover{border-color:var(--green,#3ec97a);transform:translateY(-2px);box-shadow:0 8px 22px rgba(62,201,122,.15)}' +
'.lg-ic{font-size:20px;line-height:1;flex-shrink:0}' +
'.lg-lt{flex:1;min-width:0}' +
'.lg-lt strong{display:block;font-size:13px;color:var(--green,#3ec97a)}' +
'.lg-lt small{display:block;font-size:9px;color:var(--muted,#aaa);letter-spacing:.04em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
'.lg-arrow{color:var(--green,#3ec97a);font-size:16px;transition:transform .2s;flex-shrink:0}' +
'.lg-main:hover .lg-arrow,.lg-sub:hover .lg-arrow{transform:translateX(4px)}' +
'.lg-sep{display:flex;align-items:center;gap:.6rem;margin:1rem 0 .6rem;font-size:9px;letter-spacing:.12em;color:var(--muted,#aaa);text-transform:uppercase}' +
'.lg-sep::after{content:"";flex:1;height:1px;background:var(--border,#222)}' +
'.lg-sub{padding:.75rem 1rem;background:var(--bg2,#111);border:1px solid var(--border,#222);border-left:3px solid var(--purple,#b48ef0)}' +
'.lg-sub:hover{border-color:var(--purple-bd,#231040);border-left-color:var(--purple,#b48ef0);transform:translateY(-2px)}' +
'.lg-sub strong{font-size:12px;color:var(--purple,#b48ef0)}' +
'.lg-sub .lg-arrow{color:var(--purple,#b48ef0)}' +
'.lg-foot{margin-top:1rem;font-size:9px;color:var(--muted,#aaa);opacity:.6;text-align:center;letter-spacing:.04em}' +
/* 手機排版 */
'@media (max-width:480px){' +
'  .lg-overlay{padding:.75rem}' +
'  .lg-body{padding:1.25rem 1.1rem 1.1rem}' +
'  .lg-title{font-size:16px}' +
'  .lg-main{padding:.8rem .85rem}' +
'  .lg-sub{padding:.7rem .85rem}' +
'  .lg-x{top:12px;right:10px;width:36px;height:36px}' +
'  .lg-main,.lg-sub{gap:.65rem}' +
'}' +
'@media (hover:none){.lg-main:hover,.lg-sub:hover{transform:none;box-shadow:none}.lg-x:hover{transform:none}}' +
'@keyframes lgFade{from{opacity:0}to{opacity:1}}' +
'@keyframes lgFadeOut{to{opacity:0}}' +
'@keyframes lgPop{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}' +
'@keyframes lgPopOut{to{opacity:0;transform:translateY(10px) scale(.97)}}' +
'@keyframes lgBlink{0%,100%{opacity:1}50%{opacity:.25}}' +
'@media (prefers-reduced-motion:reduce){.lg-overlay,.lg-box,.lg-dot{animation:none!important}}';

  var html = '' +
'<div class="lg-box">' +
'  <div class="lg-stripe"></div>' +
'  <button class="lg-x" type="button" aria-label="關閉 Close">✕</button>' +
'  <div class="lg-body">' +
'    <span class="lg-badge"><span class="lg-dot"></span>舊版 LEGACY · 0529</span>' +
'    <div class="lg-title" id="lgTitle">這裡是<b>舊版</b>白名單</div>' +
'    <div class="lg-text">CaveDuck 平台已更新，這個網站的資料不再同步維護，部分內容可能已經過時。請前往新版網站查詢最新的支援狀態。' +
'      <span class="en">CaveDuck has been updated and this site is no longer maintained. Please use the new version for up-to-date results.</span></div>' +
'    <a class="lg-main" href="https://saltenfish.github.io/Cvdk_black-whitelist_v2/">' +
'      <span class="lg-ic">🚀</span>' +
'      <span class="lg-lt"><strong>前往新版白名單 Go to v2</strong><small>saltenfish.github.io/Cvdk_black-whitelist_v2</small></span>' +
'      <span class="lg-arrow">→</span></a>' +
'    <div class="lg-sep">也可以看看 See also</div>' +
'    <a class="lg-sub" href="https://saltenfish.github.io/Cvdk_layout_studio/" target="_blank" rel="noopener">' +
'      <span class="lg-ic">🧩</span>' +
'      <span class="lg-lt"><strong>CaveDuck 排版室 Layout Studio</strong><small>即時編輯與預覽排版 · Edit &amp; preview layouts</small></span>' +
'      <span class="lg-arrow">↗</span></a>' +
'    <div class="lg-foot">按右上角 ✕ 可繼續瀏覽舊版 · Close to keep using this version</div>' +
'  </div>' +
'</div>';

  function init() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var box = document.createElement('div');
    box.className = 'lg-overlay';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'lgTitle');
    box.innerHTML = html;
    document.body.appendChild(box);

    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // 彈窗開啟時背景不捲動（手機）

    function close() {
      box.classList.add('closing');
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { box.remove(); }, 200);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    box.querySelector('.lg-x').addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', onKey);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
