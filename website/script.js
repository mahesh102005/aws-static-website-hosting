const $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const links = $$('nav a'), pill = document.querySelector('.pill'), sections = $$('section');
let current;

// Glass pill slides to the active menu item
function movePill(a) {
  Object.assign(pill.style, {
    width: a.offsetWidth + 'px', height: a.offsetHeight + 'px',
    transform: `translate(${a.offsetLeft}px, ${a.offsetTop}px)`
  });
}
function spy() {
  let s = sections.filter(x => x.getBoundingClientRect().top < innerHeight * 0.4).pop() || sections[0];
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) s = sections.at(-1);
  const a = links.find(l => l.hash === '#' + s.id);
  if (a === current) return;
  current = a;
  links.forEach(l => l.toggleAttribute('aria-current', l === a));
  movePill(a);
}
addEventListener('scroll', spy, { passive: true });
addEventListener('resize', () => movePill(current));
links.forEach(a => {
  a.onmouseenter = () => movePill(a);
  a.onmouseleave = () => movePill(current);
});
spy();
document.fonts.ready.then(() => movePill(current));

// Reveal sections on scroll
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('show');
  }), { threshold: 0.08 });
  sections.forEach(s => io.observe(s));
}

// Copy email
const copy = document.getElementById('copy');
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText('maheshganorkar102005@mail.com');
    copy.textContent = 'Email address copied';
  } catch {
    copy.textContent = 'Copy failed, please select the email above';
  }
};

if (!calm) {
  // Typing effect
  const words = ['DevOps and AWS Cloud', 'CI/CD pipelines', 'Kubernetes on EKS', 'Infrastructure as Code'];
  const el = document.getElementById('typed');
  let w = 0, n = words[0].length, dir = -1;
  (function type() {
    n += dir;
    el.textContent = words[w].slice(0, n);
    let wait = dir > 0 ? 80 : 40;
    if (dir > 0 && n === words[w].length) { dir = -1; wait = 1600; }
    else if (n === 0) { dir = 1; w = (w + 1) % words.length; }
    setTimeout(type, wait);
  })();

  // Pipeline lights up stage by stage
  const stages = $$('.pipeline li');
  let i = 0;
  setInterval(() => {
    stages.forEach((s, k) => s.classList.toggle('on', k <= i));
    i = (i + 1) % stages.length;
  }, 700);

  // 3D tilt on mouse move
  $$('.tilt').forEach(c => {
    c.onpointermove = e => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    };
    c.onpointerleave = () => c.style.transform = '';
  });
}

// Cluster background: hexagon nodes, links and travelling data packets
(() => {
  const cv = document.getElementById('cluster'), c = cv.getContext('2d');
  let W, H, nodes, mouse = { x: -999, y: -999 };

  function setup() {
    const d = devicePixelRatio || 1;
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d;
    c.setTransform(d, 0, 0, d, 0, 0);
    nodes = Array.from({ length: Math.min(60, Math.round(W * H / 22000)) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: 4 + Math.random() * 9
    }));
  }

  function hexagon(n, lit) {
    c.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = Math.PI / 3 * k + Math.PI / 6;
      c.lineTo(n.x + n.r * Math.cos(a), n.y + n.r * Math.sin(a));
    }
    c.closePath();
    c.fillStyle = lit ? 'rgba(244,160,182,.55)' : 'rgba(108,233,216,.12)';
    c.strokeStyle = lit ? '#f4a0b6' : 'rgba(108,233,216,.6)';
    c.fill(); c.stroke();
  }

  function draw(t) {
    c.clearRect(0, 0, W, H);
    nodes.forEach((n, i) => {
      n.x = (n.x + n.vx + W) % W;
      n.y = (n.y + n.vy + H) % H;
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j], dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist > 150) continue;
        c.strokeStyle = `rgba(160,200,255,${0.35 * (1 - dist / 150)})`;
        c.beginPath(); c.moveTo(n.x, n.y); c.lineTo(m.x, m.y); c.stroke();
        if ((i + j) % 7 === 0) {
          const p = (t / 2000 + i * 0.13) % 1;
          c.fillStyle = '#fff';
          c.fillRect(n.x + (m.x - n.x) * p - 1.5, n.y + (m.y - n.y) * p - 1.5, 3, 3);
        }
      }
      hexagon(n, Math.hypot(n.x - mouse.x, n.y - mouse.y) < 130);
    });
    if (!calm) requestAnimationFrame(draw);
  }

  addEventListener('pointermove', e => mouse = { x: e.clientX, y: e.clientY });
  addEventListener('resize', () => { setup(); if (calm) draw(0); });
  setup();
  requestAnimationFrame(draw);
})();
