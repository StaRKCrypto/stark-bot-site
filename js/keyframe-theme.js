/* StaRK Keyframe-bar polish: ambient constellation canvas + scroll reveals. Lightweight, pauses when hidden. */
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  // scroll reveal
  var sel = '.hud-hero-copy,.hud-console,.hud-cmd,.cvb,.su-apps-head,.su-app,.sec-head,.arm-feature,.arm-card,.arm-more,.partners,.hub-section-head,.tool-card,.scanner-card,.guide-card,.gumroad-card,.gumroad-bundle,.toolkit-cta,.cta-banner,#launch .win,#receipts .win,#bots .win,#film .win,#proof .win,#roadmap .win,#community .win,#faq .win,#risk .win,.big,.footer';
  var els = [].slice.call(document.querySelectorAll(sel));
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('sk-in'); io.unobserve(en.target); } });
    }, {rootMargin:'0px 0px -8% 0px', threshold:0.05});
    els.forEach(function(el){
      var r = el.getBoundingClientRect();
      el.classList.add('sk-rv');
      var sib = el.parentElement ? [].slice.call(el.parentElement.children).indexOf(el) : 0;
      el.style.setProperty('--sk-d', Math.min(sib,6)*0.06 + 's');
      if (r.top < innerHeight*0.92) { requestAnimationFrame(function(){ el.classList.add('sk-in'); }); }
      else io.observe(el);
    });
    // safety: never leave content hidden
    setTimeout(function(){ els.forEach(function(el){ if (el.getBoundingClientRect().top < innerHeight) el.classList.add('sk-in'); }); }, 2500);
  }
  if (reduce) return;
  // ambient canvas: sparse drifting points with hairline links, only near the top of the page
  var c = document.createElement('canvas'); c.id = 'sk-ambient'; c.setAttribute('aria-hidden','true');
  document.body.insertBefore(c, document.body.firstChild);
  var ctx = c.getContext('2d'), dpr = Math.min(devicePixelRatio||1, 2), W=0, H=0, pts=[], raf=0, running=false;
  function size(){ W = innerWidth; H = innerHeight; c.width = W*dpr; c.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    var n = Math.round(Math.min(70, Math.max(24, W*H/26000))); pts = [];
    for (var i=0;i<n;i++) pts.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.12, vy:(Math.random()-.5)*.12, r:Math.random()*1.1+.4}); }
  var mx = -9999, my = -9999;
  addEventListener('pointermove', function(e){ mx = e.clientX; my = e.clientY; }, {passive:true});
  function frame(){
    if (!running) return;
    ctx.clearRect(0,0,W,H);
    var fade = Math.max(0, 1 - scrollY/(H*1.1));
    if (fade > 0.01) {
      for (var i=0;i<pts.length;i++){ var p=pts[i]; p.x+=p.vx; p.y+=p.vy; if(p.x<-10)p.x=W+10; if(p.x>W+10)p.x=-10; if(p.y<-10)p.y=H+10; if(p.y>H+10)p.y=-10; }
      for (var a=0;a<pts.length;a++) for (var b=a+1;b<pts.length;b++){
        var dx=pts[a].x-pts[b].x, dy=pts[a].y-pts[b].y, d2=dx*dx+dy*dy;
        if (d2 < 150*150){ ctx.strokeStyle='rgba(255,255,255,'+(0.055*(1-Math.sqrt(d2)/150)*fade)+')'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(pts[a].x,pts[a].y); ctx.lineTo(pts[b].x,pts[b].y); ctx.stroke(); } }
      for (var k=0;k<pts.length;k++){ var q=pts[k]; var md=Math.hypot(q.x-mx,q.y-my); var boost = md<180 ? (1-md/180)*0.5 : 0;
        ctx.fillStyle='rgba(255,255,255,'+((0.28+boost)*fade)+')'; ctx.beginPath(); ctx.arc(q.x,q.y,q.r,0,6.2832); ctx.fill(); }
    }
    raf = requestAnimationFrame(frame);
  }
  function start(){ if(!running){ running=true; raf=requestAnimationFrame(frame);} }
  function stop(){ running=false; cancelAnimationFrame(raf); }
  document.addEventListener('visibilitychange', function(){ document.hidden ? stop() : start(); });
  var rt; addEventListener('resize', function(){ clearTimeout(rt); rt=setTimeout(size,150); });
  size(); start();
})();
