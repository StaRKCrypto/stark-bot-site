/* StaRK USDC on Base payments + Buy Me a Beer tip jar (shared) */
(function () {
  if (window.__starkUsdc) return; window.__starkUsdc = true;
  var ADDR = '0x969c18604f5463c179a5d9d2c837162eabce452e';
  var USDC = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913';
  var PRODUCTS = {
    'stark-quant-toolkit': { name: 'StaRK Quant Trader Toolkit', amount: '19', unit: 'USDC' },
    'all-access-quant-bundle': { name: 'StaRK All-Access Quant Bundle', amount: '39', unit: 'USDC' },
    'polymarket-edge-workbook': { name: 'Polymarket Edge Workbook', amount: '12', unit: 'USDC' },
    'perp-funding-arb-tracker': { name: 'Perp Funding Arb Tracker', amount: '14', unit: 'USDC' },
    'india-crypto-tax-tracker': { name: 'India Crypto Tax & 1% TDS Tracker', amount: '15', unit: 'USDC' },
    'stark-quant-alerts-pro': { name: 'Pro Real-Time Telegram Alerts', amount: '12', unit: 'USDC / month' },
    'stark-tools-featured-launch': { name: 'Featured Launch slot', amount: '29', unit: 'USDC' },
    'safeshare-pro': { name: 'SafeShare Pro', amount: '9', unit: 'USDC' },
    'voicedrop-pro': { name: 'VoiceDrop Lifetime Pro', amount: '9', unit: 'USDC' }
  };
  var TIERS = [
    { amt: '3', icon: '&#9749;', label: 'Espresso' },
    { amt: '7', icon: '&#127866;', label: 'Cold Beer' },
    { amt: '15', icon: '&#127829;', label: 'Pizza &amp; GPUs' }
  ];
  var css = '' +
  '.su-btn{display:inline-flex;align-items:center;gap:6px;margin:6px 0 0 6px;padding:7px 12px;border-radius:8px;border:1px solid rgba(0,229,255,.55);background:rgba(0,229,255,.08);color:#7fefff;font:600 12.5px/1.2 ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;white-space:nowrap;vertical-align:middle;transition:background .15s,box-shadow .15s}' +
  '.su-btn:hover,.su-btn:focus-visible{background:rgba(0,229,255,.18);box-shadow:0 0 14px rgba(0,229,255,.25);outline:none}' +
  '.su-btn .su-dot{width:8px;height:8px;border-radius:50%;background:#2775ca;box-shadow:0 0 0 2px rgba(255,255,255,.15)}' +
  '.su-btn-in{display:flex;width:100%;justify-content:center;margin:10px 0 0;align-self:stretch}' +
  '.su-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(2,5,10,.74);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .18s}' +
  '.su-ov.open{opacity:1}' +
  '.su-modal{width:100%;max-width:440px;max-height:92vh;overflow:auto;background:linear-gradient(180deg,#0d1522,#070b12);border:1px solid #22324a;border-radius:18px;box-shadow:0 24px 80px rgba(0,0,0,.6),0 0 0 1px rgba(0,229,255,.08) inset;color:#eef5ff;font:15px/1.5 ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:22px;position:relative;transform:translateY(8px) scale(.98);transition:transform .18s}' +
  '.su-ov.open .su-modal{transform:none}' +
  '.su-x{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;border:1px solid #22324a;background:#0a0f18;color:#8fa4c2;font-size:18px;cursor:pointer}' +
  '.su-x:hover{color:#fff}' +
  '.su-kicker{font:700 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;color:#00e5ff;text-transform:uppercase}' +
  '.su-modal h3{margin:10px 34px 4px 0;font-size:20px;line-height:1.25;color:#fff}' +
  '.su-sub{color:#8fa4c2;font-size:13.5px;margin:0 0 14px}' +
  '.su-amt{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:14px 16px;border-radius:12px;background:rgba(0,229,255,.06);border:1px solid rgba(0,229,255,.25);margin-bottom:14px}' +
  '.su-amt span{color:#8fa4c2;font-size:13px}' +
  '.su-amt b{font-size:26px;color:#fff;font-variant-numeric:tabular-nums}' +
  '.su-amt b small{font-size:13px;color:#7fefff;font-weight:600;margin-left:4px}' +
  '.su-lab{display:block;font-size:12px;color:#8fa4c2;margin:12px 0 6px;letter-spacing:.04em;text-transform:uppercase}' +
  '.su-addr{display:flex;gap:8px;align-items:stretch}' +
  '.su-addr code{flex:1;min-width:0;padding:10px 12px;border-radius:10px;background:#0a0f18;border:1px solid #22324a;color:#eef5ff;font:12.5px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;word-break:break-all}' +
  '.su-copy{flex:none;padding:0 14px;border-radius:10px;border:1px solid #00e5ff;background:#00e5ff;color:#03121a;font-weight:700;cursor:pointer;font-size:13px}' +
  '.su-copy.ok{background:#10e58c;border-color:#10e58c}' +
  '.su-net{display:flex;gap:8px;align-items:flex-start;margin-top:14px;padding:10px 12px;border-radius:10px;background:rgba(255,176,32,.08);border:1px solid rgba(255,176,32,.3);color:#ffd68a;font-size:13px}' +
  '.su-links{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px;font-size:13px}' +
  '.su-links a{color:#7fefff;text-decoration:none}.su-links a:hover{text-decoration:underline}' +
  '.su-note{margin:14px 0 0;color:#8fa4c2;font-size:12.5px}' +
  '.su-tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:6px}' +
  '.su-tier{padding:12px 6px;border-radius:12px;border:1px solid #22324a;background:#0a0f18;color:#eef5ff;cursor:pointer;text-align:center;font:inherit}' +
  '.su-tier .i{display:block;font-size:24px;line-height:1.2}' +
  '.su-tier .a{display:block;font-weight:800;font-size:16px;margin-top:4px}' +
  '.su-tier .l{display:block;font-size:11.5px;color:#8fa4c2}' +
  '.su-tier.on{border-color:#ffb020;background:rgba(255,176,32,.1);box-shadow:0 0 16px rgba(255,176,32,.18)}' +
  '.su-custom{display:flex;align-items:center;gap:8px;margin-top:8px}' +
  '.su-custom input{flex:1;min-width:0;padding:9px 12px;border-radius:10px;border:1px solid #22324a;background:#0a0f18;color:#fff;font:inherit}' +
  '.su-beer{position:relative;overflow:hidden}' +
  '.su-fab{position:fixed;right:16px;bottom:16px;z-index:2147482000;display:inline-flex;align-items:center;gap:8px;padding:11px 16px;border-radius:999px;border:1px solid rgba(255,176,32,.7);background:linear-gradient(180deg,#1a1408,#0d0a05);color:#ffd68a;font:700 13.5px/1 ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;box-shadow:0 8px 28px rgba(0,0,0,.5),0 0 18px rgba(255,176,32,.18)}' +
  '.su-fab:hover{box-shadow:0 8px 28px rgba(0,0,0,.5),0 0 26px rgba(255,176,32,.35)}' +
  '.su-beersec{position:relative;z-index:2;width:min(1200px,calc(100% - 32px));box-sizing:border-box;margin:28px auto;padding:26px;border-radius:18px;border:1px solid rgba(255,176,32,.35);background:radial-gradient(600px 200px at 10% 0%,rgba(255,176,32,.12),transparent 70%),linear-gradient(180deg,#0d131d,#070a0f);color:#eef5ff;display:flex;flex-wrap:wrap;align-items:center;gap:20px;justify-content:space-between;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
  '.su-beersec .t{flex:1 1 320px}' +
  '.su-beersec h2{margin:0 0 6px;font-size:22px;color:#fff}' +
  '.su-beersec p{margin:0;color:#8fa4c2;font-size:14.5px}' +
  '.su-beersec .acts{display:flex;flex-wrap:wrap;gap:8px}' +
  '.su-chip{padding:10px 14px;border-radius:12px;border:1px solid #2a3b57;background:#0a0f18;color:#eef5ff;cursor:pointer;font:600 13.5px/1.2 inherit}' +
  '.su-chip:hover{border-color:#ffb020}' +
  '.su-chip.main{background:linear-gradient(180deg,#ffc04d,#ffb020);border-color:#ffb020;color:#1a1000;font-weight:800}' +
  '.su-apps{margin:22px 0;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
  '.su-apps-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}' +
  '.su-apps-head h2{margin:0;font-size:22px;color:var(--text,#eef5ff)}' +
  '.su-apps-head .k{font:700 11px/1 ui-monospace,Menlo,monospace;letter-spacing:.14em;color:#00e5ff}' +
  '.su-apps-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}' +
  '.su-app{position:relative;display:flex;flex-direction:column;gap:10px;padding:20px;border-radius:16px;border:1px solid #22324a;background:linear-gradient(180deg,#0d1522,#070b12);color:#eef5ff;text-decoration:none;transition:border-color .15s,transform .15s,box-shadow .15s}' +
  '.su-app:hover{border-color:#00e5ff;transform:translateY(-2px);box-shadow:0 12px 36px rgba(0,229,255,.12)}' +
  '.su-app-top{display:flex;align-items:center;gap:12px}' +
  '.su-app-ic{width:46px;height:46px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:24px;background:rgba(0,229,255,.1);border:1px solid rgba(0,229,255,.3)}' +
  '.su-app.vd .su-app-ic{background:rgba(255,176,32,.1);border-color:rgba(255,176,32,.35)}' +
  '.su-app h3{margin:0;font-size:19px;color:#fff}' +
  '.su-app .tag{font-size:12px;color:#8fa4c2}' +
  '.su-new{margin-left:auto;font:700 10.5px/1 ui-monospace,Menlo,monospace;letter-spacing:.12em;padding:5px 8px;border-radius:999px;background:rgba(16,229,140,.12);border:1px solid rgba(16,229,140,.4);color:#10e58c}' +
  '.su-app p{margin:0;color:#b6c4d9;font-size:14px;line-height:1.5}' +
  '.su-app ul{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}' +
  '.su-app li{font-size:12px;padding:4px 9px;border-radius:999px;border:1px solid #22324a;color:#c9d6e8}' +
  '.su-app-cta{margin-top:auto;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:6px}' +
  '.su-open{display:inline-flex;padding:9px 14px;border-radius:10px;background:#00e5ff;color:#03121a;font-weight:800;font-size:13.5px}' +
  '.su-app.vd .su-open{background:#ffb020}' +
  '.su-price{font-size:12.5px;color:#8fa4c2}' +
  '.su-app-top>div{min-width:0}.su-app .tag{word-break:break-all}' +
  '.su-app.pl .su-app-ic{background:rgba(16,229,140,.1);border-color:rgba(16,229,140,.35)}' +
  '.su-app.wp .su-app-ic{background:rgba(139,124,255,.12);border-color:rgba(139,124,255,.4)}' +
  '.su-app.dd .su-app-ic{background:rgba(255,107,157,.1);border-color:rgba(255,107,157,.35)}' +
  '.su-app.cg .su-app-ic{background:rgba(0,229,255,.1);border-color:rgba(0,229,255,.3)}' +
  '.su-app.pl:hover{border-color:#10e58c;box-shadow:0 12px 36px rgba(16,229,140,.12)}' +
  '.su-app.wp:hover{border-color:#8b7cff;box-shadow:0 12px 36px rgba(139,124,255,.14)}' +
  '.su-app.dd:hover{border-color:#ff6b9d;box-shadow:0 12px 36px rgba(255,107,157,.12)}' +
  '.su-app.pl .su-open{background:#10e58c}.su-app.wp .su-open{background:#8b7cff;color:#0b0620}.su-app.dd .su-open{background:#ff6b9d;color:#1a0510}' +
  '.su-app.wm .su-app-ic{background:rgba(56,189,248,.12);border-color:rgba(56,189,248,.4)}.su-app.ll .su-app-ic{background:rgba(251,146,60,.12);border-color:rgba(251,146,60,.4)}.su-app.as_ .su-app-ic{background:rgba(232,121,249,.12);border-color:rgba(232,121,249,.4)}.su-app.wm:hover{border-color:#38bdf8;box-shadow:0 12px 36px rgba(56,189,248,.14)}.su-app.ll:hover{border-color:#fb923c;box-shadow:0 12px 36px rgba(251,146,60,.14)}.su-app.as_:hover{border-color:#e879f9;box-shadow:0 12px 36px rgba(232,121,249,.14)}.su-app.wm .su-open{background:#38bdf8}.su-app.ll .su-open{background:#fb923c;color:#1a0c00}.su-app.as_ .su-open{background:#e879f9;color:#1a051c}.su-app.js_ .su-app-ic{background:rgba(250,204,21,.12);border-color:rgba(250,204,21,.4)}.su-app.js_:hover{border-color:#facc15;box-shadow:0 12px 36px rgba(250,204,21,.14)}.su-app.js_ .su-open{background:#facc15;color:#1a1400}' +
  '@media (min-width:1024px){.su-apps-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
  '@media (max-width:980px){.arm-feature .buy{flex-wrap:wrap}.arm-feature .buy .su-btn{margin-left:0}}' +
  '@media (max-width:720px){.su-apps-grid{grid-template-columns:1fr}.su-fab{right:12px;bottom:12px;padding:10px 13px}.su-beersec{padding:20px}}' +
  '@media (prefers-reduced-motion:reduce){.su-ov,.su-modal,.su-app{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var lastFocus = null, ov = null;
  function close() { if (!ov) return; ov.classList.remove('open'); var o = ov; ov = null; setTimeout(function () { o.remove(); }, 180); document.removeEventListener('keydown', onKey); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function onKey(e) { if (e.key === 'Escape') close(); }
  function openModal(html) {
    close(); lastFocus = document.activeElement;
    ov = document.createElement('div'); ov.className = 'su-ov';
    ov.innerHTML = '<div class="su-modal" role="dialog" aria-modal="true" aria-labelledby="su-title"><button type="button" class="su-x" aria-label="Close">&times;</button>' + html + '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.classList.contains('su-x')) close(); });
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(function () { if (ov) ov.classList.add('open'); });
    var x = ov.querySelector('.su-x'); if (x) x.focus();
    return ov;
  }
  function copyText(t, btn) {
    function done() { var o = btn.textContent; btn.textContent = 'Copied ✓'; btn.classList.add('ok'); setTimeout(function () { btn.textContent = o; btn.classList.remove('ok'); }, 1800); }
    function fallback() { var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fallback); else fallback();
  }
  function payBlock() {
    return '<span class="su-lab">Send USDC on Base to</span>' +
      '<div class="su-addr"><code id="su-addr">' + ADDR + '</code><button type="button" class="su-copy" data-su-copy="' + ADDR + '">Copy address</button></div>' +
      '<div class="su-net"><span aria-hidden="true">&#9888;&#65039;</span><span><b>Base network only.</b> Send native USDC on Base (contract <span style="font-family:ui-monospace,Menlo,monospace;font-size:11.5px">' + USDC.slice(0, 6) + '&hellip;' + USDC.slice(-4) + '</span>). USDC sent on another network can be lost.</span></div>' +
      '<div class="su-links"><a href="https://basescan.org/address/' + ADDR + '" target="_blank" rel="noopener">View address on BaseScan &#8599;</a><a href="https://basescan.org/token/' + USDC + '" target="_blank" rel="noopener">USDC contract &#8599;</a></div>';
  }
  function wireCopy(root) { root.querySelectorAll('[data-su-copy]').forEach(function (b) { b.addEventListener('click', function () { copyText(b.getAttribute('data-su-copy'), b); }); }); }

  function openPay(p) {
    var m = openModal(
      '<span class="su-kicker">Pay with USDC on Base</span>' +
      '<h3 id="su-title">' + esc(p.name) + '</h3>' +
      '<p class="su-sub">Prefer crypto? Pay directly in USDC on Base, no card needed.</p>' +
      '<div class="su-amt"><span>Amount to send</span><b>' + esc(p.amount) + '<small>' + esc(p.unit) + '</small></b></div>' +
      payBlock() +
      '<p class="su-note">After sending, reply on X to <a href="https://x.com/StaRKCryptoBots" target="_blank" rel="noopener" style="color:#7fefff">@StaRKCryptoBots</a> with your transaction hash and the email you want delivery to. We confirm on-chain and deliver. Or pay by card via Gumroad.</p>');
    wireCopy(m);
  }
  function openBeer(preset) {
    var sel = preset || '7';
    var m = openModal(
      '<span class="su-kicker" style="color:#ffb020">Tip jar &middot; USDC on Base</span>' +
      '<h3 id="su-title">Buy Me a Beer &#127866; &mdash; Fuel the Bots</h3>' +
      '<p class="su-sub">Every tip keeps the servers, GPUs and free tools running. Thank you!</p>' +
      '<div class="su-tiers" role="radiogroup" aria-label="Tip amount">' + TIERS.map(function (t) { return '<button type="button" class="su-tier' + (t.amt === sel ? ' on' : '') + '" role="radio" aria-checked="' + (t.amt === sel) + '" data-amt="' + t.amt + '"><span class="i">' + t.icon + '</span><span class="a">$' + t.amt + '</span><span class="l">' + t.label + '</span></button>'; }).join('') + '</div>' +
      '<div class="su-custom"><label for="su-cust" style="font-size:13px;color:#8fa4c2">Custom</label><input id="su-cust" type="number" min="1" step="1" inputmode="decimal" placeholder="Any amount in USDC" /></div>' +
      '<div class="su-amt" style="margin-top:12px"><span>Suggested tip</span><b><span id="su-tip">' + esc(sel) + '</span><small>USDC</small></b></div>' +
      payBlock() +
      '<p class="su-note">Tips are optional and don\'t unlock paid products. Send any amount you like. &#129505;</p>');
    wireCopy(m);
    var tip = m.querySelector('#su-tip'), cust = m.querySelector('#su-cust');
    m.querySelectorAll('.su-tier').forEach(function (b) {
      b.addEventListener('click', function () {
        m.querySelectorAll('.su-tier').forEach(function (o) { o.classList.remove('on'); o.setAttribute('aria-checked', 'false'); });
        b.classList.add('on'); b.setAttribute('aria-checked', 'true'); cust.value = ''; tip.textContent = b.getAttribute('data-amt');
      });
    });
    cust.addEventListener('input', function () { var v = parseFloat(cust.value); if (v > 0) { tip.textContent = String(v); m.querySelectorAll('.su-tier').forEach(function (o) { o.classList.remove('on'); }); } });
  }
  window.starkOpenUsdcPay = openPay; window.starkOpenBeer = openBeer;

  function slugOf(a) { var m = /gumroad\.com\/l\/([a-z0-9-]+)/i.exec(a.getAttribute('href') || ''); return m ? m[1].toLowerCase() : null; }
  function injectPayButtons() {
    document.querySelectorAll('a[href*="gumroad.com/l/"]').forEach(function (a) {
      var s = slugOf(a), p = s && PRODUCTS[s]; if (!p) return;
      if (a.querySelector(':scope > .su-btn[data-su-prod="' + s + '"]')) return;
      var n = a.nextElementSibling; if (n && n.classList && n.classList.contains('su-btn') && n.getAttribute('data-su-prod') === s) return;
      var inside = a.classList.contains('gumroad-card') || a.classList.contains('gumroad-bundle');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'su-btn'; b.setAttribute('data-su-prod', s);
      b.innerHTML = '<span class="su-dot" aria-hidden="true"></span>Pay ' + p.amount + ' USDC on Base';
      b.setAttribute('aria-label', 'Pay ' + p.amount + ' USDC on Base for ' + p.name);
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openPay(p); });
      if (inside) { b.classList.add('su-btn-in'); a.appendChild(b); } else a.insertAdjacentElement('afterend', b);
    });
  }
  function beerSection(host) {
    if (!host || document.querySelector('.su-beersec')) return;
    var sec = document.createElement('section'); sec.className = 'su-beersec'; sec.id = 'buy-me-a-beer'; sec.setAttribute('aria-label', 'Buy Me a Beer tip jar');
    sec.innerHTML = '<div class="t"><h2>Buy Me a Beer &#127866; &mdash; Fuel the Bots</h2><p>Enjoy the free tools? Tip in USDC on Base to keep the servers, GPUs and bots running.</p></div>' +
      '<div class="acts"><button type="button" class="su-chip" data-beer="3">&#9749; $3 Espresso</button><button type="button" class="su-chip main" data-beer="7">&#127866; $7 Cold Beer</button><button type="button" class="su-chip" data-beer="15">&#127829; $15 Pizza &amp; GPUs</button></div>';
    host.parentNode.insertBefore(sec, host);
    sec.querySelectorAll('[data-beer]').forEach(function (b) { b.addEventListener('click', function () { openBeer(b.getAttribute('data-beer')); }); });
  }
  function fab() {
    if (document.querySelector('.su-fab')) return;
    var f = document.createElement('button'); f.type = 'button'; f.className = 'su-fab'; f.innerHTML = '&#127866; Buy me a beer'; f.setAttribute('aria-label', 'Buy Me a Beer, tip in USDC on Base');
    f.addEventListener('click', function () { openBeer('7'); }); document.body.appendChild(f);
  }
  function appsSection() {
    var host = document.querySelector('[data-su-apps]'); if (!host || host.children.length) return;
    host.className = 'su-apps'; host.id = 'stark-apps';
    host.innerHTML = '<div class="su-apps-head"><div><span class="k">NEW // STARK APPS</span><h2>Private browser apps from StaRK</h2></div><span style="color:#8fa4c2;font-size:13px">Free to use &middot; Pro $9 once &middot; card or USDC on Base</span></div>' +
      '<div class="su-apps-grid">' +
      '<div class="su-app"><div class="su-app-top"><span class="su-app-ic" aria-hidden="true">&#128737;&#65039;</span><div><h3>SafeShare</h3><span class="tag">safeshare.stark-bot.com</span></div><span class="su-new">NEW</span></div>' +
      '<p>Redact screenshots and PDFs privately. Drop a PNG, JPG, WebP or PDF and it finds emails, phone numbers, cards, API keys, wallet addresses and IPs. Everything runs in your browser; files are never uploaded.</p>' +
      '<ul><li>Auto-detect + manual boxes</li><li>Blur &middot; pixelate &middot; black</li><li>Beautify frames</li></ul>' +
      '<div class="su-app-cta"><a class="su-open" href="https://safeshare.stark-bot.com/?utm_source=tools&amp;utm_medium=site&amp;utm_campaign=apps" target="_blank" rel="noopener">Open SafeShare &rarr;</a><span class="su-price">Free &middot; Pro $9 once</span></div></div>' +
      '<div class="su-app vd"><div class="su-app-top"><span class="su-app-ic" aria-hidden="true">&#127908;</span><div><h3>VoiceDrop</h3><span class="tag">voicedrop.stark-bot.com</span></div><span class="su-new">NEW</span></div>' +
      '<p>Turn voice notes into a transcript, a 3-bullet summary, action items and ready-to-send reply drafts. Drop WhatsApp or Telegram notes, or record live. Free mode transcribes on your device.</p>' +
      '<ul><li>Transcript + TL;DR</li><li>Action items</li><li>Reply drafts</li></ul>' +
      '<div class="su-app-cta"><a class="su-open" href="https://voicedrop.stark-bot.com/?utm_source=tools&amp;utm_medium=site&amp;utm_campaign=apps" target="_blank" rel="noopener">Open VoiceDrop &rarr;</a><span class="su-price">Free &middot; Lifetime Pro $9 once</span></div></div>' +
      '</div>';
  }
  function init() {
    appsSection();
    injectPayButtons();
    var f = document.querySelector('footer');
    var isHome = document.body.hasAttribute('data-su-home');
    if (isHome && f) beerSection(f);
    if (document.body.hasAttribute('data-su-fab')) fab();
    var mo = new MutationObserver(function () { injectPayButtons(); });
    mo.observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll('[data-su-beer]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); openBeer(b.getAttribute('data-su-beer') || '7'); }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
