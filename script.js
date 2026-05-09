/* ============================================================
   SMART CITY PRESENTATION — MAIN SCRIPT
   Rendering, Navigation, Particles, Chart.js, Traffic Simulator
   ============================================================ */

/* ========== RENDERING ========== */
function renderSlides() {
  const stage = document.getElementById('stage');
  const dots = document.getElementById('dots');

  SLIDES.forEach((s, i) => {
    // --- Navigation dot ---
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.title = s.badge;
    d.onclick = () => goTo(i);
    dots.appendChild(d);

    // --- Slide container ---
    const el = document.createElement('section');
    el.className = 'slide' + (i === 0 ? ' active' : '');
    el.id = 'slide-' + i;

    let isFullBg = (s.layout === 'hero' || s.layout === 'cover') && s.img;
    let heroClass = isFullBg ? ' hero-bg' : '';
    let heroStyle = isFullBg ? ` style="background-image:url('${s.img}')"` : '';
    let html = `<div class="s-inner${heroClass}"${heroStyle}>`;
    html += `<div class="s-badge"><i class="fa-solid fa-circle-dot"></i> ${s.badge}</div>`;
    html += `<h2 class="s-title${s.layout === 'center' || s.layout === 'hero' || s.layout === 'cover' ? ' center' : ''}">${s.title}</h2>`;
    if (s.subtitle) html += `<p class="s-subtitle">${s.subtitle}</p>`;

    // --- COVER layout: team members over background image ---
    if (s.layout === 'cover') {
      html += '<div class="cover-team">';
      html += '<h3 class="cover-label"><i class="fa-solid fa-users"></i> Presented by</h3>';
      html += '<div class="cover-grid">';
      s.team.forEach(m => {
        html += `<div class="cover-member"><i class="fa-solid fa-user-graduate"></i><span class="cover-name">${m.name}</span><span class="cover-id">ID: ${m.id}</span></div>`;
      });
      html += '</div>';
      html += `<div class="cover-prof"><i class="fa-solid fa-chalkboard-user"></i> Supervised by: <b>${s.professor}</b></div>`;
      html += '</div>';
    }
    // --- HERO layout: bullets over background image ---
    else if (s.layout === 'hero') {
      if (s.bullets) {
        html += '<ul class="bullets mt1">';
        s.bullets.forEach(b => {
          html += `<li><span class="b-icon"><i class="fa-solid ${b.icon}"></i></span><span>${b.text}</span></li>`;
        });
        html += '</ul>';
      }
    }
    // --- imgGrid layout: image left, bullets right ---
    else if (s.layout === 'imgGrid') {
      html += '<div class="grid2">';
      html += `<div class="slide-img-wrap"><img src="${s.img}" alt="${s.badge}"></div>`;
      html += '<ul class="bullets">';
      s.bullets.forEach(b => {
        html += `<li><span class="b-icon"><i class="fa-solid ${b.icon}"></i></span><span>${b.text}</span></li>`;
      });
      html += '</ul></div>';
    }
    // --- imgCards layout: image top, cards below ---
    else if (s.layout === 'imgCards') {
      html += `<div class="hero-img sm"><img src="${s.img}" alt="${s.badge}"></div>`;
      html += '<div class="grid3 mt1">';
      s.cards.forEach(c => {
        const click = c.targetSlide !== undefined ? ` onclick="goTo(${c.targetSlide})" style="cursor:pointer;"` : '';
        html += `<div class="card"${click}><div class="c-icon"><i class="fa-solid ${c.icon}"></i></div><h3>${c.h}</h3><p>${c.p}</p></div>`;
      });
      html += '</div>';
    }
    // --- grid layout: bullets + animated icon ---
    else if (s.layout === 'grid' && s.bullets) {
      html += '<div class="grid2"><ul class="bullets">';
      s.bullets.forEach(b => {
        html += `<li><span class="b-icon"><i class="fa-solid ${b.icon}"></i></span><span>${b.text}</span></li>`;
      });
      html += '</ul>';
      const iconClass = s.visual || 'fa-city';
      const animClass = s.visual && s.visual.includes('pulse') ? 'pulse' : 'bounce';
      html += `<div style="text-align:center"><i class="fa-solid ${iconClass} big-icon ${animClass}"></i></div></div>`;
    }
    // --- cards layout ---
    else if (s.layout === 'cards' && s.cards) {
      html += '<div class="grid3">';
      s.cards.forEach(c => {
        const click = c.targetSlide !== undefined ? ` onclick="goTo(${c.targetSlide})" style="cursor:pointer;"` : '';
        html += `<div class="card"${click}><div class="c-icon"><i class="fa-solid ${c.icon}"></i></div><h3>${c.h}</h3><p>${c.p}</p></div>`;
      });
      html += '</div>';
    }
    // --- chart layout ---
    else if (s.layout === 'chart') {
      html += '<div class="chart-box"><canvas id="mainChart"></canvas></div>';
      html += '<p class="center-text mt1" style="opacity:.6;font-size:.85rem">Hover over data points for details</p>';
    }
    // --- simulation layout ---
    else if (s.layout === 'simulation') {
      html += '<div class="sim-box"><canvas id="trafficSim" width="700" height="320"></canvas>';
      html += '<div class="sim-ctrls">';
      html += '<button class="btn btn-p" id="addCarBtn"><i class="fa-solid fa-plus"></i> Add Vehicle</button>';
      html += '<button class="btn btn-s" id="toggleAI"><i class="fa-solid fa-brain"></i> Toggle AI Optimization</button>';
      html += '</div></div>';
    }
    // --- default / center layout ---
    else if (s.bullets) {
      const cls = s.layout === 'center' ? 'bullets center-text' : 'bullets';
      html += `<ul class="${cls}">`;
      s.bullets.forEach(b => {
        html += `<li><span class="b-icon"><i class="fa-solid ${b.icon}"></i></span><span>${b.text}</span></li>`;
      });
      html += '</ul>';
    }

    html += '</div>';
    el.innerHTML = html;
    stage.appendChild(el);
  });
}


/* ========== NAVIGATION ========== */
let cur = 0;
const total = () => SLIDES.length;

function goTo(n) {
  if (n < 0 || n >= total() || n === cur) return;
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prev = cur;

  slides[prev].classList.remove('active');
  if (n > prev) slides[prev].classList.add('exit-left');

  cur = n;
  slides[cur].classList.add('active');
  dots.forEach((d, i) => d.classList.toggle('active', i === cur));

  document.getElementById('counter').textContent = `${cur + 1}/${total()}`;
  document.getElementById('progressBar').style.width = `${(cur / (total() - 1)) * 100}%`;
  document.getElementById('prevBtn').disabled = cur === 0;
  document.getElementById('nextBtn').disabled = cur === total() - 1;

  // Speaker notes
  document.getElementById('notesContent').textContent = SLIDES[cur].notes || '';

  // Trigger chart / simulation dynamically
  const chartIdx = SLIDES.findIndex(s => s.layout === 'chart');
  const simIdx = SLIDES.findIndex(s => s.layout === 'simulation');
  if (cur === chartIdx) initChart();
  if (cur === simIdx) startSim(); else stopSim();

  // Clean previous transition
  setTimeout(() => { slides[prev].classList.remove('exit-left'); }, 600);
}


/* ========== EVENTS ========== */
function initEvents() {
  document.getElementById('nextBtn').onclick = () => goTo(cur + 1);
  document.getElementById('prevBtn').onclick = () => goTo(cur - 1);

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === ' ') goTo(cur + 1);
    if (e.key === 'ArrowLeft') goTo(cur - 1);
  });

  // Theme toggle
  document.getElementById('themeToggle').onclick = () => {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('#themeToggle i');
    icon.classList.toggle('fa-sun');
    icon.classList.toggle('fa-moon');
    initParticles();
  };

  // Speaker notes toggle
  document.getElementById('notesToggle').onclick = () => {
    document.getElementById('notesPanel').classList.toggle('hidden');
  };

  // Fullscreen
  document.getElementById('fullscreenBtn').onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  };

  // Initial state
  document.getElementById('notesContent').textContent = SLIDES[0].notes || '';
  document.getElementById('prevBtn').disabled = true;
}


/* ========== PARTICLE BACKGROUND ========== */
let particles = [], pAnimId = null;

function initParticles() {
  if (pAnimId) cancelAnimationFrame(pAnimId);
  const c = document.getElementById('particleCanvas');
  const ctx = c.getContext('2d');
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  const dark = document.body.classList.contains('dark-mode');

  particles = Array.from({ length: 65 }, () => ({
    x: Math.random() * c.width,
    y: Math.random() * c.height,
    r: Math.random() * 1.5 + 1.5,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6,
    color: dark ? 'rgba(56,189,248,0.6)' : 'rgba(59,130,246,0.5)'
  }));

  function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    
    // Draw Diamonds (Electrons/Nodes)
    particles.forEach(p => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > c.width) p.dx *= -1;
      if (p.y < 0 || p.y > c.height) p.dy *= -1;
      
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.PI / 4); // Rotate 45 degrees to make a diamond
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
      ctx.restore();
    });

    // Connection lines (Electric current)
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = dark
            ? `rgba(56,189,248,${0.15 * (1 - dist / 140)})`
            : `rgba(59,130,246,${0.12 * (1 - dist / 140)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    pAnimId = requestAnimationFrame(draw);
  }
  draw();
}

window.addEventListener('resize', () => {
  const c = document.getElementById('particleCanvas');
  c.width = window.innerWidth;
  c.height = window.innerHeight;
});


/* ========== CHART.JS — SMART CITY GROWTH ========== */
let chart = null;

function initChart() {
  if (chart) return;
  const el = document.getElementById('mainChart');
  if (!el) return;

  const dark = document.body.classList.contains('dark-mode');
  Chart.defaults.color = dark ? '#e2e8f0' : '#1a202c';

  chart = new Chart(el, {
    type: 'line',
    data: {
      labels: ['2016', '2018', '2020', '2022', '2024', '2026', '2028', '2030'],
      datasets: [
        {
          label: 'IoT Devices (Billions)',
          data: [6, 10, 15, 25, 35, 48, 62, 75],
          borderColor: '#38bdf8',
          backgroundColor: 'rgba(56,189,248,.15)',
          borderWidth: 3, fill: true, tension: 0.4,
          pointRadius: 5, pointHoverRadius: 8
        },
        {
          label: 'Carbon Emissions Index (base 100)',
          data: [100, 96, 90, 82, 74, 65, 55, 42],
          borderColor: '#a78bfa',
          backgroundColor: 'rgba(167,139,250,.1)',
          borderWidth: 3, fill: true, tension: 0.4,
          borderDash: [6, 4], pointRadius: 5, pointHoverRadius: 8
        },
        {
          label: 'Smart City Investment ($B)',
          data: [80, 95, 120, 155, 190, 240, 310, 400],
          borderColor: '#2dd4bf',
          backgroundColor: 'rgba(45,212,191,.1)',
          borderWidth: 3, fill: true, tension: 0.4,
          pointRadius: 5, pointHoverRadius: 8,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      scales: {
        y: { position: 'left', title: { display: true, text: 'IoT Devices / Emissions Index' } },
        y1: { position: 'right', title: { display: true, text: 'Investment ($B)' }, grid: { drawOnChartArea: false } }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          backgroundColor: 'rgba(15,23,42,.9)',
          titleFont: { size: 13 },
          bodyFont: { size: 12 },
          padding: 10,
          cornerRadius: 8
        }
      }
    }
  });
}


/* ========== TRAFFIC INTERSECTION SIMULATOR ========== */
let simRunning = false, simId = null, aiOn = false, cars = [];
let tl = { state: 0, timer: 0 };

function spawnCar() {
  const laneY = 155 + Math.floor(Math.random() * 2) * 30;
  // Prevent spawning if another car is already at the start of this lane
  if (cars.some(c => Math.abs(c.y - laneY) < 10 && c.x < 10)) return;

  cars.push({
    x: -40,
    y: laneY,
    speed: 1.5 + Math.random() * 1.5,
    w: 28, h: 14,
    color: `hsl(${Math.random() * 360},70%,55%)`,
    stopped: false
  });
}

function startSim() {
  if (simRunning) return;
  simRunning = true;
  cars = [];
  for (let i = 0; i < 4; i++) spawnCar();

  const cv = document.getElementById('trafficSim');
  if (!cv) return;
  const c = cv.getContext('2d');

  const addBtn = document.getElementById('addCarBtn');
  const aiBtn = document.getElementById('toggleAI');
  if (addBtn) addBtn.onclick = () => spawnCar();
  if (aiBtn) aiBtn.onclick = () => {
    aiOn = !aiOn;
    aiBtn.innerHTML = aiOn
      ? '<i class="fa-solid fa-brain"></i> AI: ON'
      : '<i class="fa-solid fa-brain"></i> Toggle AI Optimization';
    aiBtn.className = aiOn ? 'btn btn-p' : 'btn btn-s';
  };

  function frame() {
    if (!simRunning) return;
    c.clearRect(0, 0, cv.width, cv.height);

    // Background
    c.fillStyle = '#0f172a'; c.fillRect(0, 0, cv.width, cv.height);
    c.fillStyle = '#166534'; c.fillRect(0, 0, cv.width, 135); c.fillRect(0, 215, cv.width, cv.height - 215);
    c.fillStyle = '#334155'; c.fillRect(0, 135, cv.width, 80);

    // Road markings
    c.setLineDash([18, 14]); c.strokeStyle = '#fbbf24'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, 175); c.lineTo(cv.width, 175); c.stroke();
    c.setLineDash([]);

    // Crosswalk
    c.fillStyle = 'rgba(255,255,255,.15)';
    for (let y = 135; y < 215; y += 10) c.fillRect(330, y, 6, 6);

    // Traffic light pole & housing
    c.fillStyle = '#64748b'; c.fillRect(345, 85, 6, 50);
    c.fillStyle = '#1e293b'; c.strokeStyle = '#475569'; c.lineWidth = 1;
    roundRect(c, 330, 55, 36, 32, 6); c.fill(); c.stroke();

    // Timer logic
    tl.timer++;
    if (aiOn) {
      const waiting = cars.some(car => car.x > 200 && car.x < 320 && car.y > 150);
      tl.state = waiting ? 1 : 0;
    } else {
      if (tl.timer > 90) { tl.state = tl.state === 0 ? 1 : 0; tl.timer = 0; }
    }

    // Red light
    c.beginPath(); c.arc(348, 71, 8, 0, Math.PI * 2);
    c.fillStyle = tl.state === 0 ? '#ef4444' : '#334155'; c.fill();
    if (tl.state === 0) { c.shadowColor = '#ef4444'; c.shadowBlur = 15; c.fill(); c.shadowBlur = 0; }

    // Green light
    c.beginPath(); c.arc(362, 71, 8, 0, Math.PI * 2);
    c.fillStyle = tl.state === 1 ? '#22c55e' : '#334155'; c.fill();
    if (tl.state === 1) { c.shadowColor = '#22c55e'; c.shadowBlur = 15; c.fill(); c.shadowBlur = 0; }

    // AI overlay
    if (aiOn) {
      c.fillStyle = '#2dd4bf'; c.font = 'bold 11px Inter'; c.fillText('AI ACTIVE', 10, 20);
      c.fillStyle = 'rgba(45,212,191,.08)'; c.fillRect(200, 135, 140, 80);
    }

    // Cars
    cars.sort((a, b) => a.x - b.x);
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      const distToLight = 320 - (car.x + car.w);
      let shouldStop = false;
      let moveSpeed = car.speed;

      if (tl.state === 0 && distToLight > 0 && distToLight < 60 && car.y > 150) {
        shouldStop = true;
      } else {
        const ahead = cars.find((o, j) => j !== i && Math.abs(o.y - car.y) < 10 && o.x > car.x && o.x - (car.x + car.w) < 35);
        if (ahead) {
          const gap = ahead.x - (car.x + car.w);
          if (ahead.stopped || gap < 12) {
            shouldStop = true;
          } else {
            moveSpeed = Math.min(car.speed, ahead.speed);
          }
        }
      }
      
      car.stopped = shouldStop;
      if (!car.stopped) car.x += moveSpeed;

      // Car body
      c.fillStyle = car.color;
      roundRect(c, car.x, car.y, car.w, car.h, 3); c.fill();
      // Windshield
      c.fillStyle = 'rgba(56,189,248,.4)';
      c.fillRect(car.x + car.w - 8, car.y + 2, 6, car.h - 4);
      // Wheels
      c.fillStyle = '#0f172a';
      c.fillRect(car.x + 3, car.y - 2, 5, 2);
      c.fillRect(car.x + car.w - 8, car.y - 2, 5, 2);
      c.fillRect(car.x + 3, car.y + car.h, 5, 2);
      c.fillRect(car.x + car.w - 8, car.y + car.h, 5, 2);
      // Headlights
      c.fillStyle = '#fbbf24';
      c.fillRect(car.x + car.w, car.y + 2, 2, 3);
      c.fillRect(car.x + car.w, car.y + car.h - 5, 2, 3);
    }

    // Remove off-screen cars & spawn new ones
    cars = cars.filter(car => car.x < cv.width + 60);
    if (Math.random() < 0.02) spawnCar();

    // HUD
    c.fillStyle = 'rgba(255,255,255,.7)'; c.font = '12px Inter';
    c.fillText(`Vehicles: ${cars.length}`, cv.width - 110, 20);
    c.fillText(`Mode: ${aiOn ? 'AI Adaptive' : 'Fixed Timer'}`, cv.width - 160, 36);

    simId = requestAnimationFrame(frame);
  }
  frame();
}

function stopSim() {
  simRunning = false;
  if (simId) { cancelAnimationFrame(simId); simId = null; }
}

function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y);
  c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h - r);
  c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c.lineTo(x + r, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - r);
  c.lineTo(x, y + r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.closePath();
}


/* ========== INIT ========== */
document.addEventListener('DOMContentLoaded', () => {
  renderSlides();
  initEvents();
  initParticles();
});
