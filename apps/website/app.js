"use strict";
/* Mobile nav */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

/* Animated counters (honest values from the repo) */
const counters = document.querySelectorAll(".count");
const counterObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 900);
      el.textContent = String(Math.round(target * p));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  }
}, { threshold: 0.4 });
counters.forEach((el) => counterObserver.observe(el));

/* Sparklines (illustrative) */
document.querySelectorAll(".spark").forEach((canvas) => {
  const ctx = canvas.getContext("2d");
  canvas.width = 120; canvas.height = 36;
  let seed = Number(canvas.dataset.seed) * 997;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  ctx.strokeStyle = "#00d9ff"; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let x = 0; x <= 120; x += 8) {
    const y = 8 + rand() * 20;
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
});

/* Globe: rotating point sphere + orbit rings, canvas only */
const globe = document.querySelector("#globe");
if (globe) {
  const ctx = globe.getContext("2d");
  const points = [];
  for (let lat = -78; lat <= 78; lat += 4) {
    const phi = (lat * Math.PI) / 180;
    const ring = Math.max(8, Math.round(64 * Math.cos(phi)));
    for (let j = 0; j < ring; j++) {
      const theta = (j / ring) * Math.PI * 2 + lat * 0.11;
      points.push([Math.cos(phi) * Math.cos(theta), Math.sin(phi), Math.cos(phi) * Math.sin(theta)]);
    }
  }
  let angle = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const draw = () => {
    const w = globe.width, h = globe.height, cx = w / 2, cy = h / 2, r = w * 0.38;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(0,217,255,.5)";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    for (const ring of [1.12, 1.28]) {
      ctx.strokeStyle = "rgba(0,217,255,.28)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * ring, r * ring * 0.32, -0.35, 0, Math.PI * 2);
      ctx.stroke();
    }
    const cos = Math.cos(angle), sin = Math.sin(angle);
    for (const [x, y, z] of points) {
      const rx = x * cos - z * sin;
      const rz = x * sin + z * cos;
      if (rz < -0.15) continue;
      const alpha = 0.25 + 0.75 * ((rz + 1) / 2);
      ctx.fillStyle = `rgba(0,217,255,${alpha.toFixed(2)})`;
      ctx.fillRect(cx + rx * r, cy + y * r, 2.6, 2.6);
    }
    angle += 0.0025;
    if (!reduced) requestAnimationFrame(draw);
  };
  draw();
}

/* Gate simulation — mirrors the real Auditor's fail-closed logic */
const scenarios = {
  safe: {
    title: "SAFE_MINT_1 · full evidence",
    checks: [["risk_level", true], ["min_score 92>=70", true], ["mint authority revoked", true],
      ["freeze authority revoked", true], ["honeypot = false", true], ["age >= 1h", true],
      ["top holder 8.5% <= 40%", true], ["top10 18% <= 25%", true], ["liquidity ok", true],
      ["net edge 345bps >= 50", true], ["kill switch off", true]],
    verdict: "APPROVE — paper fill allowed. Balance moves only after approval.",
  },
  danger: {
    title: "DANGER_MINT_1 · 900bps bait edge",
    checks: [["risk_level DANGER", false], ["min_score 18<70", false], ["mint authority active", false],
      ["freeze authority active", false], ["honeypot = true", false], ["age 300s < 1h", false],
      ["top holder 65% > 40%", false], ["top10 85% > 25%", false], ["liquidity thin", false]],
    verdict: "VETO — 12/18 checks fail in the real gate. Bait edge ignored. Balance untouched.",
  },
  unknown: {
    title: "HTTP candidate · DexScreener discovery",
    checks: [["risk_level WARNING", false], ["score unknown = 0", false],
      ["honeypot unknown", false], ["holder concentration unknown", false],
      ["authority status unknown", false], ["age known", true]],
    verdict: "VETO — discovery is not approval. Enrichment must prove security fields first.",
  },
};
const output = document.querySelector("#demo-output");
document.querySelectorAll(".scenario").forEach((btn) => {
  btn.addEventListener("click", () => {
    const s = scenarios[btn.dataset.scenario];
    const lines = s.checks.map(([name, ok]) => `${ok ? "PASS" : "FAIL"}  ${name}`);
    output.textContent = `SIMULATION · ${s.title}\n${lines.join("\n")}\n\n${s.verdict}`;
  });
});

/* Architecture explorer */
const detail = document.querySelector("#flow-detail");
document.querySelectorAll(".flow button").forEach((btn) => {
  btn.setAttribute("aria-pressed", "false");
  btn.addEventListener("click", () => {
    document.querySelectorAll(".flow button").forEach((b) => b.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");
    detail.textContent = `${btn.textContent.trim()} — ${btn.dataset.detail}`;
  });
});

/* Contact form: validate locally, open mail client, store nothing */
const form = document.querySelector("#contact-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const status = document.querySelector("#form-status");
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = "Please complete name, a valid email, and your use case.";
    return;
  }
  const subject = encodeURIComponent(`Design partner pilot — ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  status.textContent = "Opening your mail client. Nothing was stored or sent by this site.";
  location.href = `mailto:?subject=${subject}&body=${body}`;
});
