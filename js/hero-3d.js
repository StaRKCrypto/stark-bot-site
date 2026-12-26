/* ==========================================================================
   StaRK Systems — Interactive 3D Quantum Orbital Lattice (Three.js WebGL)
   With graceful 2D Canvas 3D-projection fallback if WebGL is unavailable
   ========================================================================== */
(function () {
  "use strict";

  const canvas = document.getElementById("stark-hero-3d");
  if (!canvas) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener(
    "pointermove",
    function (e) {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  function initThreeWebGL() {
    if (typeof window.THREE === "undefined") return false;
    const THREE = window.THREE;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (e) {
      return false;
    }

    const parent = canvas.parentElement;
    const width = parent ? parent.clientWidth : window.innerWidth;
    const height = parent ? parent.clientHeight : window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.045);

    const camera = new THREE.PerspectiveCamera(46, width / Math.max(height, 1), 0.1, 100);
    camera.position.set(0, 0.2, 8.6);

    // Group positioned slightly right on desktop, centered on mobile
    const root = new THREE.Group();
    function updateRootPosition() {
      const isMobile = window.innerWidth < 960;
      root.position.set(isMobile ? 0 : 2.15, isMobile ? 0.35 : 0.1, 0);
      root.scale.setScalar(isMobile ? 0.78 : 1.0);
    }
    updateRootPosition();
    scene.add(root);

    // Depth lighting
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.55);
    scene.add(ambient);

    const lightCyan = new THREE.PointLight(0x38bdf8, 4.2, 24);
    lightCyan.position.set(4, 3, 5);
    scene.add(lightCyan);

    const lightEmerald = new THREE.PointLight(0x34d399, 3.2, 22);
    lightEmerald.position.set(-4, -3, 3);
    scene.add(lightEmerald);

    // 1. Outer crystalline icosahedron wireframe
    const outerGeo = new THREE.IcosahedronGeometry(2.15, 2);
    const outerWire = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.26,
    });
    const outerLattice = new THREE.LineSegments(outerWire, outerMat);
    root.add(outerLattice);

    // 2. Mid geodesic shell with crisp vertices
    const midGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const midMat = new THREE.MeshStandardMaterial({
      color: 0x0b1629,
      emissive: 0x072638,
      emissiveIntensity: 0.9,
      metalness: 0.75,
      roughness: 0.22,
      flatShading: true,
      transparent: true,
      opacity: 0.76,
    });
    const midMesh = new THREE.Mesh(midGeo, midMat);
    root.add(midMesh);

    const midEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(midGeo),
      new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.52 })
    );
    midMesh.add(midEdge);

    // 3. Inner luminous octahedral core
    const coreGeo = new THREE.OctahedronGeometry(0.62, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    // 4. Dual tilted luminous orbital torus rings
    const ring1Geo = new THREE.TorusGeometry(2.85, 0.014, 12, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    root.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.35, 0.01, 12, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.32,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = -Math.PI * 0.22;
    root.add(ring2);

    // Travelling orbital signal nodes on rings
    const satGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const sat1 = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial({ color: 0x7dd3fc }));
    const sat2 = new THREE.Mesh(satGeo, new THREE.MeshBasicMaterial({ color: 0x34d399 }));
    root.add(sat1);
    root.add(sat2);

    // 5. Floating 3D Data Node Constellation
    const nodeCount = 280;
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);
    const cCyan = new THREE.Color(0x38bdf8);
    const cEmerald = new THREE.Color(0x34d399);
    const cWhite = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < nodeCount; i++) {
      const r = 2.4 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi);

      const pick = i % 5 === 0 ? cEmerald : i % 3 === 0 ? cWhite : cCyan;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    ptsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const ptsMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    root.add(points);

    // Resize handler
    function onResize() {
      const p = canvas.parentElement;
      const w = p ? p.clientWidth : window.innerWidth;
      const h = p ? p.clientHeight : window.innerHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      updateRootPosition();
    }
    window.addEventListener("resize", onResize);

    // Animation loop
    let startTime = performance.now();
    function animate(now) {
      const t = (now - startTime) * 0.001;
      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      if (!prefersReduced) {
        outerLattice.rotation.y = t * 0.16;
        outerLattice.rotation.x = Math.sin(t * 0.25) * 0.18;

        midMesh.rotation.y = -t * 0.24;
        midMesh.rotation.z = t * 0.12;

        coreMesh.rotation.y = t * 0.55;
        coreMesh.rotation.x = t * 0.35;

        ring1.rotation.z = t * 0.18;
        ring2.rotation.z = -t * 0.14;

        points.rotation.y = t * 0.05;
        points.rotation.x = Math.sin(t * 0.12) * 0.06;

        // Orbiting satellites
        sat1.position.set(
          Math.cos(t * 0.85) * 2.85,
          Math.sin(t * 0.85) * 2.85 * Math.cos(Math.PI * 0.38),
          Math.sin(t * 0.85) * 2.85 * Math.sin(Math.PI * 0.38)
        );
        sat2.position.set(
          Math.cos(-t * 0.62 + 1.4) * 3.35,
          Math.sin(-t * 0.62 + 1.4) * 3.35 * Math.cos(-Math.PI * 0.32),
          Math.sin(-t * 0.62 + 1.4) * 3.35 * Math.sin(-Math.PI * 0.32)
        );
      }

      root.rotation.y = pointerX * 0.32;
      root.rotation.x = pointerY * 0.22;

      renderer.render(scene, camera);
      if (!prefersReduced) {
        requestAnimationFrame(animate);
      }
    }

    canvas.setAttribute("data-engine", "three-webgl");
    requestAnimationFrame(animate);
    return true;
  }

  // Graceful 2D Canvas 3D-projection fallback (zero blank canvas ever)
  function initFallback2D() {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.setAttribute("data-engine", "canvas-3d-fallback");

    const pts = [];
    for (let i = 0; i < 160; i++) {
      const r = 110 + Math.random() * 170;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pts.push({
        x: r * Math.sin(ph) * Math.cos(th),
        y: r * Math.sin(ph) * Math.sin(th),
        z: r * Math.cos(ph),
        c: i % 4 === 0 ? "#34d399" : "#38bdf8",
      });
    }

    function resize() {
      const p = canvas.parentElement;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = p ? p.clientWidth : window.innerWidth;
      const h = p ? p.clientHeight : window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    let start = performance.now();
    function frame(now) {
      const t = (now - start) * 0.0005;
      const p = canvas.parentElement;
      const w = p ? p.clientWidth : window.innerWidth;
      const h = p ? p.clientHeight : window.innerHeight;
      const cx = window.innerWidth < 960 ? w * 0.5 : w * 0.68;
      const cy = h * 0.5;

      ctx.clearRect(0, 0, w, h);

      // Orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 210, 74, t * 0.35 + 0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(52, 211, 153, 0.24)";
      ctx.beginPath();
      ctx.ellipse(0, 0, 250, 88, -t * 0.28 - 0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const cosY = Math.cos(t);
      const sinY = Math.sin(t);
      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        const rx = pt.x * cosY - pt.z * sinY;
        const rz = pt.x * sinY + pt.z * cosY;
        const scale = 420 / (420 + rz);
        const sx = cx + rx * scale;
        const sy = cy + pt.y * scale;
        ctx.fillStyle = pt.c;
        ctx.globalAlpha = Math.max(0.15, Math.min(0.9, scale * 0.7));
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!prefersReduced) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // Wait for deferred Three.js if needed
  if (!initThreeWebGL()) {
    window.addEventListener("load", function () {
      if (!initThreeWebGL()) {
        initFallback2D();
      }
    });
  }
})();
