/* StaRK Systems — Flagship motion v2. GPU-friendly rAF, pauses when hidden, reduced-motion safe. */
(function(){
  if (window.__skFlagship) return; window.__skFlagship = 1;
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
  var light = function(){ return root.getAttribute('data-theme') === 'light'; };
  root.classList.add('sk-on');
  if (!reduce) root.classList.add('sk-enter');

  /* ---------- kinetic headline: split hero h1 into rising words ---------- */
  function splitWords(el){
    if (el.classList.contains('sk-kin') || el.closest('[contenteditable]')) return;
    var i = 0;
    (function walk(node){
      var kids = [].slice.call(node.childNodes);
      kids.forEach(function(n){
        if (n.nodeType === 3){
          var parts = n.nodeValue.split(/(\s+)/); var frag = document.createDocumentFragment();
          parts.forEach(function(p){
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var w = document.createElement('span'); w.className = 'sk-w';
            var inner = document.createElement('span'); inner.className = 'sk-wi'; inner.style.setProperty('--i', i++); inner.textContent = p;
            w.appendChild(inner); frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !/^(SCRIPT|STYLE|SVG|BR)$/i.test(n.tagName)) walk(n);
      });
    })(el);
    el.classList.add('sk-kin');
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ el.classList.add('sk-in'); }); });
  }
  function heroes(){
    var hs = [].slice.call(document.querySelectorAll('h1'));
    hs.forEach(function(h, idx){
      if (h.closest('.modal,[role=dialog],.su-ov')) return;
      h.classList.add('sk-metal');
      if (!reduce && idx === 0 && (h.textContent || '').length < 160) splitWords(h);
    });
  }

  /* ---------- staggered spring scroll reveals ---------- */
  var RV = 'main section, .hero, section.hero, .post-hero, .tool-hero, .hub-section-head, .section-head, .sec-head, .hud-cmd, .su-app, .tool-card, .scanner-card, .arm-card, .arm-feature, .win, .card, .panel, .kpi-card, .price-card, .plan, .post-card, .blog-card, .svc-card, .feature-card, .guide-card, .gumroad-card, .gumroad-bundle, .toolkit-cta, .cta-banner, .cvb, .big, article, .faq details, .dropzone, .drop, footer';
  var io = null;
  function reveals(){
    if (reduce || !('IntersectionObserver' in window)) return;
    if (!io) io = new IntersectionObserver(function(es){ es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('sk-in'); io.unobserve(en.target); } }); }, {rootMargin:'0px 0px -6% 0px', threshold:0.04});
    var els = [].slice.call(document.querySelectorAll(RV));
    els = els.filter(function(el){
      if (el.dataset.skRv) return false;
      if (el.closest('.modal,[role=dialog],.su-ov,dialog,[hidden]')) return false;
      var cs = getComputedStyle(el); if (cs.display === 'none' || cs.position === 'fixed' || cs.position === 'sticky') return false;
      // skip if an ancestor is already a reveal target (avoid nested transforms)
      var p = el.parentElement; while (p && p !== document.body){ if (p.dataset.skRv && p.matches(RV) && !p.matches('main section, section.hero, .hero')) return false; p = p.parentElement; }
      return true;
    });
    els.forEach(function(el){
      el.dataset.skRv = '1';
      el.classList.add('sk-rv');
      var sib = el.parentElement ? [].slice.call(el.parentElement.children).indexOf(el) : 0;
      el.style.setProperty('--sk-d', Math.min(sib, 8) * 0.07 + 's');
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.95 && r.bottom > 0) requestAnimationFrame(function(){ el.classList.add('sk-in'); });
      else io.observe(el);
    });
  }
  function rescue(){ [].slice.call(document.querySelectorAll('.sk-rv:not(.sk-in)')).forEach(function(el){ var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('sk-in'); }); }

  /* ---------- cursor-tracking luminous borders + 3D tilt ---------- */
  var CARDS = '.hud-cmd, .su-app, .tool-card, .scanner-card, .arm-card, .arm-feature, .card, .panel, .kpi-card, .price-card, .plan, .post-card, .blog-card, .svc-card, .feature-card, .guide-card, .gumroad-card, .partner, .hud-console, .win, .big, .dropzone, .drop, .cvb, .toolkit-cta';
  var TILT = '.hud-console, .su-app, .tool-card, .scanner-card, .hud-cmd, .arm-card, .price-card, .plan, .post-card, .blog-card, .svc-card, .kpi-card, .feature-card, .guide-card, .gumroad-card';
  function decorate(scope){
    [].slice.call((scope || document).querySelectorAll(CARDS)).forEach(function(el){
      if (el.dataset.skCard) return;
      if (el.closest('.modal,[role=dialog],.su-ov')) return;
      var cs = getComputedStyle(el);
      if (cs.display === 'inline') return;
      el.dataset.skCard = '1';
      el.classList.add('sk-card');
      if (cs.position === 'static') el.style.position = 'relative';
      var bd = document.createElement('span'); bd.className = 'sk-bd'; bd.setAttribute('aria-hidden','true');
      var sh = document.createElement('span'); sh.className = 'sk-sh'; sh.setAttribute('aria-hidden','true');
      el.appendChild(sh); el.appendChild(bd);
      if (fine && !reduce && el.matches(TILT) && el.getBoundingClientRect().width < 760) el.classList.add('sk-tilt');
    });
  }
  var active = null;
  if (fine && !reduce){
    document.addEventListener('pointermove', function(e){
      var t = e.target && e.target.closest ? e.target.closest('.sk-card') : null;
      if (active && active !== t){ active.classList.remove('sk-hov'); if (active.classList.contains('sk-tilt')) active.style.transform = ''; active = null; }
      if (!t || light()) return;
      active = t; t.classList.add('sk-hov');
      var r = t.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      t.style.setProperty('--mx', x + 'px'); t.style.setProperty('--my', y + 'px');
      if (t.classList.contains('sk-tilt')){
        var px = (x / r.width - .5), py = (y / r.height - .5);
        var max = t.classList.contains('hud-console') ? 5 : 6;
        t.style.transform = 'perspective(1100px) rotateX(' + (-py * max).toFixed(2) + 'deg) rotateY(' + (px * max).toFixed(2) + 'deg) translate3d(' + (px*4).toFixed(1) + 'px,' + (py*4 - 2).toFixed(1) + 'px,0)';
      }
    }, {passive:true});
    document.addEventListener('pointerleave', function(){ if (active){ active.classList.remove('sk-hov'); active.style.transform=''; active = null; } });

    /* magnetic buttons */
    var MAG = '.btn-primary, .hud-btn-primary, .hud-btn, .btn, .su-open, .cvb-primary';
    var mag = null;
    document.addEventListener('pointermove', function(e){
      var b = e.target && e.target.closest ? e.target.closest(MAG) : null;
      if (mag && mag !== b){ mag.style.transform = ''; mag = null; }
      if (!b || light()) return;
      var r = b.getBoundingClientRect(); if (r.width > 420) return;
      mag = b; b.classList.add('sk-mag');
      var dx = (e.clientX - (r.left + r.width/2)) * 0.18, dy = (e.clientY - (r.top + r.height/2)) * 0.28;
      b.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + (dy - 1).toFixed(1) + 'px,0)';
    }, {passive:true});
  }

  /* ---------- glass nav: sliding active/hover pill + scroll state ---------- */
  function navIndicator(){
    var navs = [].slice.call(document.querySelectorAll('.topbar .nav, .topbar .topbar-links, header.nav .nav-links, .hdr .nav'));
    navs.forEach(function(nav){
      if (nav.dataset.skInd) return; nav.dataset.skInd = '1';
      nav.classList.add('sk-indhost');
      var ind = document.createElement('span'); ind.className = 'sk-ind'; ind.setAttribute('aria-hidden','true'); nav.insertBefore(ind, nav.firstChild);
      var links = [].slice.call(nav.querySelectorAll('a')).filter(function(a){ return !a.classList.contains('btn-outline') && !a.classList.contains('btn'); });
      function move(a){ if (!a || getComputedStyle(nav).display === 'none') { ind.style.opacity = 0; return; } var nr = nav.getBoundingClientRect(), r = a.getBoundingClientRect(); if (!r.width) { ind.style.opacity = 0; return; } ind.style.width = (r.width + 18) + 'px'; ind.style.height = (r.height + 10) + 'px'; ind.style.transform = 'translate(' + (r.left - nr.left - 9) + 'px,' + (r.top - nr.top - 5) + 'px)'; ind.style.opacity = 1; ind.style.left = 0; ind.style.top = 0; }
      var current = function(){
        var c = nav.querySelector('a.current, a.active, a[aria-current]'); if (c) return c;
        var path = location.pathname.replace(/index\.html$/, '');
        return links.filter(function(a){ try { var u = new URL(a.href); return u.origin === location.origin && u.pathname.replace(/index\.html$/, '') === path && !u.hash; } catch(e){ return false; } })[0] || null;
      };
      links.forEach(function(a){ a.addEventListener('pointerenter', function(){ move(a); }); });
      nav.addEventListener('pointerleave', function(){ move(current()); });
      setTimeout(function(){ move(current()); }, 300);
      addEventListener('resize', function(){ move(current()); });
    });
    var onScroll = function(){ root.classList.toggle('sk-scrolled', scrollY > 12); };
    addEventListener('scroll', onScroll, {passive:true}); onScroll();
  }

  /* ---------- rich hero canvas: aurora mesh + constellation + pointer wave ---------- */
  function canvas(){
    if (reduce || document.getElementById('sk-fx')) return;
    var c = document.createElement('canvas'); c.id = 'sk-fx'; c.setAttribute('aria-hidden','true');
    document.body.insertBefore(c, document.body.firstChild);
    var ctx = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 1.75), W = 0, H = 0, pts = [], raf = 0, run = false, t0 = performance.now();
    var mx = -9999, my = -9999, sx = -9999, sy = -9999;
    var blobs = [
      {x:.22,y:.18,r:.42,hue:215,sat:60,a:.11,sp:.00007,ph:0},
      {x:.78,y:.12,r:.38,hue:265,sat:50,a:.09,sp:.00005,ph:2},
      {x:.55,y:.42,r:.46,hue:190,sat:55,a:.07,sp:.00006,ph:4},
      {x:.12,y:.62,r:.34,hue:160,sat:45,a:.05,sp:.00008,ph:1}
    ];
    function size(){
      W = innerWidth; H = innerHeight; c.width = W*dpr; c.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
      var n = Math.round(Math.min(90, Math.max(28, W*H/22000))); pts = [];
      for (var i=0;i<n;i++) pts.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.16, vy:(Math.random()-.5)*.16, r:Math.random()*1.2+.4, z:Math.random()*.6+.4});
    }
    addEventListener('pointermove', function(e){ mx = e.clientX; my = e.clientY; if (sx < -999) { sx = mx; sy = my; } }, {passive:true});
    function frame(now){
      if (!run) return;
      var t = now - t0;
      ctx.clearRect(0,0,W,H);
      if (light()){ raf = requestAnimationFrame(frame); return; }
      var fade = Math.max(0.18, 1 - scrollY / (H * 1.3));
      // aurora / mesh light
      ctx.globalCompositeOperation = 'lighter';
      blobs.forEach(function(b){
        var cx = (b.x + Math.sin(t*b.sp*6 + b.ph)*.08) * W, cy = (b.y + Math.cos(t*b.sp*5 + b.ph)*.06) * H, rr = b.r * Math.max(W,H) * .6;
        var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
        g.addColorStop(0, 'hsla(' + b.hue + ',' + b.sat + '%,70%,' + (b.a*fade).toFixed(3) + ')');
        g.addColorStop(.5, 'hsla(' + b.hue + ',' + b.sat + '%,60%,' + (b.a*.35*fade).toFixed(3) + ')');
        g.addColorStop(1, 'hsla(' + b.hue + ',' + b.sat + '%,50%,0)');
        ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
      });
      // pointer light
      if (sx > -999){ sx += (mx - sx) * .08; sy += (my - sy) * .08;
        var pg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 360);
        pg.addColorStop(0, 'rgba(255,255,255,' + (.07*fade).toFixed(3) + ')'); pg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = pg; ctx.fillRect(sx-360, sy-360, 720, 720);
      }
      ctx.globalCompositeOperation = 'source-over';
      // flowing wave lines
      ctx.lineWidth = 1;
      for (var wI = 0; wI < 3; wI++){
        ctx.beginPath();
        var base = H * (.30 + wI * .16);
        for (var x = 0; x <= W; x += 14){
          var y = base + Math.sin(x*.0045 + t*.00045 + wI*1.7) * 26 + Math.sin(x*.011 - t*.0003 + wI) * 10;
          if (sx > -999){ var d = Math.abs(x - sx); if (d < 260) y += Math.sin((x - sx)*.02 + t*.004) * (1 - d/260) * 22 * Math.max(0, 1 - Math.abs(base - sy)/420); }
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(255,255,255,' + ((.045 - wI*.01) * fade).toFixed(3) + ')'; ctx.stroke();
      }
      // constellation with pointer reactivity
      for (var i=0;i<pts.length;i++){ var p = pts[i]; p.x += p.vx*p.z; p.y += p.vy*p.z;
        if (sx > -999){ var dxp = p.x - sx, dyp = p.y - sy, dd = Math.hypot(dxp, dyp); if (dd < 150 && dd > 1){ var f = (1 - dd/150) * .35; p.x += dxp/dd*f; p.y += dyp/dd*f; } }
        if (p.x<-10) p.x=W+10; if (p.x>W+10) p.x=-10; if (p.y<-10) p.y=H+10; if (p.y>H+10) p.y=-10; }
      var L = 140;
      for (var a=0;a<pts.length;a++) for (var b2=a+1;b2<pts.length;b2++){
        var dx = pts[a].x-pts[b2].x, dy = pts[a].y-pts[b2].y, d2 = dx*dx+dy*dy;
        if (d2 < L*L){ ctx.strokeStyle = 'rgba(255,255,255,' + (.07*(1-Math.sqrt(d2)/L)*fade).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b2].x, pts[b2].y); ctx.stroke(); } }
      for (var k=0;k<pts.length;k++){ var q = pts[k]; var md = sx>-999 ? Math.hypot(q.x-sx, q.y-sy) : 999; var boost = md < 200 ? (1 - md/200) * .55 : 0;
        ctx.fillStyle = 'rgba(255,255,255,' + ((.22*q.z + boost) * fade).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(q.x, q.y, q.r*q.z + boost, 0, 6.2832); ctx.fill();
        if (md < 200){ ctx.strokeStyle = 'rgba(255,255,255,' + (.12*(1-md/200)*fade).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(sx, sy); ctx.stroke(); }
      }
      raf = requestAnimationFrame(frame);
    }
    function start(){ if (!run){ run = true; raf = requestAnimationFrame(frame); } }
    function stop(){ run = false; cancelAnimationFrame(raf); }
    document.addEventListener('visibilitychange', function(){ document.hidden ? stop() : start(); });
    var rt; addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(size, 150); });
    size(); start();
  }

  function init(){
    heroes(); reveals(); decorate(); navIndicator(); canvas();
    setTimeout(rescue, 2600);
    // late-rendered content (apps render lists dynamically)
    var mo, t;
    if ('MutationObserver' in window){
      mo = new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ decorate(); reveals(); }, 250); });
      mo.observe(document.body, {childList:true, subtree:true});
    }
    addEventListener('scroll', function(){ rescue(); }, {passive:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
