const copy = {
  tr: {
    eyebrow: "Resmi Windows Kurulum Dosyası",
    lede: "Windows setup dosyasını indirin. Kurulum sırasında SmartScreen ekranı çıkarsa aşağıdaki iki adımlı yardımcıyı izleyin.",
    hero_download: "INDIR",
    hero_note: "Dosya: LiqAnalyst-V5.0-Setup.exe",
    fact_one: "Windows setup",
    fact_two: "Sürüm 5.0",
    guide_kicker: "Kurulum yardımcısı",
    guide_title: "SmartScreen ekranı görünürse",
    guide_intro: "Dosyayı bu resmi sayfadan indirdiyseniz, Windows kurulumdan önce aşağıdaki onay ekranını gösterebilir.",
    step1_title: "Ek bilgi bağlantısına basın",
    step1_callout: "Ek bilgi",
    step2_title: "Yine de çalıştır butonuna basın",
    step2_callout: "Yine de çalıştır",
    callout_action: "Tıklanacak alan",
    footer_rights: "© 2026 LiqAnalyst-V5.0 · Tüm hakları saklıdır ®"
  },
  en: {
    eyebrow: "Official Windows Setup",
    lede: "Download the Windows setup file. If SmartScreen appears during installation, follow the two-step helper below.",
    hero_download: "DOWNLOAD",
    hero_note: "File: LiqAnalyst-V5.0-Setup.exe",
    fact_one: "Windows setup",
    fact_two: "Version 5.0",
    guide_kicker: "Installation helper",
    guide_title: "If SmartScreen appears",
    guide_intro: "If you downloaded the setup from this official page, Windows may show the confirmation screen below before installation.",
    step1_title: "Click More info",
    step1_callout: "More info",
    step2_title: "Click Run anyway",
    step2_callout: "Run anyway",
    callout_action: "Target area",
    footer_rights: "© 2026 LiqAnalyst-V5.0 · All rights reserved ®"
  }
};

document.body.classList.add("is-enhanced");

const langButtons = document.querySelectorAll("[data-lang-choice]");
const i18nNodes = document.querySelectorAll("[data-i18n]");

function setLanguage(lang) {
  const dictionary = copy[lang] ?? copy.tr;
  document.documentElement.lang = lang;

  i18nNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  langButtons.forEach((button) => {
    const isActive = button.dataset.langChoice === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  try {
    localStorage.setItem("liqanalyst-site-lang", lang);
  } catch {
    // Language selection still works if localStorage is blocked.
  }
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langChoice));
});

let savedLanguage = "tr";
try {
  savedLanguage = localStorage.getItem("liqanalyst-site-lang") || "tr";
} catch {
  savedLanguage = "tr";
}

setLanguage(savedLanguage === "en" ? "en" : "tr");

const primaryDownload = document.querySelector("[data-primary-download]");
primaryDownload?.addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("install-guide")?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  window.setTimeout(() => {
    window.location.assign(primaryDownload.href);
  }, 850);
});

const revealNodes = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealNodes.forEach((node) => revealObserver.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}

window.setTimeout(() => {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
}, 120);

const canvas = document.querySelector("[data-geo-canvas]");
const ctx = canvas?.getContext("2d");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let width = 0;
let height = 0;
let animationFrame = 0;
let scrollDepth = 0;

function resizeCanvas() {
  if (!canvas || !ctx) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawGeoBackground(time = 0) {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, width, height);

  const t = time * 0.00018;
  const isMobile = width < 720;
  const doc = document.documentElement;
  const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
  const scrollRatio = Math.max(0, Math.min(1, scrollDepth / maxScroll));
  const scrollMeters = scrollRatio * 18;
  const depthTop = 96;
  const depthBottom = height - 70;
  const depthHeight = Math.max(360, depthBottom - depthTop);
  const meterCount = isMobile ? 24 : 30;
  const meterStep = depthHeight / meterCount;
  const leftGaugeX = isMobile ? 34 : Math.max(42, width * 0.075);
  const rightGaugeX = Math.min(width - 48, width * 0.925);
  const showRightGauge = !isMobile;

  const layerColors = [
    "rgba(44, 114, 150, 0.10)",
    "rgba(50, 223, 174, 0.075)",
    "rgba(180, 116, 56, 0.070)",
    "rgba(86, 165, 255, 0.080)",
    "rgba(244, 105, 102, 0.050)"
  ];

  for (let i = 0; i < 9; i += 1) {
    const y = depthTop + i * (depthHeight / 8) - (scrollMeters % 4) * meterStep * 0.18;
    const h = depthHeight / 8 + 18;
    ctx.fillStyle = layerColors[i % layerColors.length];
    ctx.fillRect(0, y, width, h);
  }

  ctx.save();
  ctx.globalAlpha = isMobile ? 0.34 : 0.48;
  const copperGrad = ctx.createLinearGradient(0, depthTop, width, depthBottom);
  copperGrad.addColorStop(0, "rgba(195, 128, 61, 0.03)");
  copperGrad.addColorStop(0.45, "rgba(210, 132, 58, 0.46)");
  copperGrad.addColorStop(1, "rgba(195, 128, 61, 0.04)");
  ctx.strokeStyle = copperGrad;
  ctx.lineWidth = Math.max(34, width * (isMobile ? 0.08 : 0.055));
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(210, 132, 58, 0.44)";
  ctx.shadowBlur = isMobile ? 12 : 24;
  ctx.beginPath();
  for (let x = -width * 0.08; x <= width * 1.08; x += 18) {
    const y =
      depthTop +
      depthHeight * 0.52 +
      Math.sin(x * 0.0046 + t * 1.8 + scrollMeters * 0.055) * depthHeight * 0.11;
    if (x === -width * 0.08) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
  ctx.restore();

  ctx.font = "12px Segoe UI, sans-serif";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 1;

  const gauges = showRightGauge ? [leftGaugeX, rightGaugeX] : [leftGaugeX];
  gauges.forEach((x, gaugeIndex) => {
    ctx.strokeStyle = "rgba(175, 210, 229, 0.38)";
    ctx.beginPath();
    ctx.moveTo(x, depthTop);
    ctx.lineTo(x, depthBottom);
    ctx.stroke();

    for (let m = 0; m <= meterCount; m += 1) {
      const y = depthTop + m * meterStep;
      const labelDepth = Math.round((m + scrollMeters) * 10) / 10;
      const major = m % 5 === 0;
      const tick = major ? 22 : 10;
      ctx.strokeStyle = major ? "rgba(50, 223, 174, 0.58)" : "rgba(175, 210, 229, 0.26)";
      ctx.beginPath();
      ctx.moveTo(x - tick, y);
      ctx.lineTo(x + tick, y);
      ctx.stroke();

      if (major) {
        ctx.fillStyle = "rgba(214, 237, 244, 0.72)";
        const label = `${labelDepth} m`;
        const offset = gaugeIndex === 0 ? (isMobile ? 16 : -58) : 30;
        ctx.fillText(label, x + offset, y);
      }
    }
  });

  const profileLeft = isMobile ? 82 : leftGaugeX + 76;
  const profileRight = isMobile ? width - 34 : Math.min(width * 0.45, profileLeft + 320);
  const profileWidth = profileRight - profileLeft;
  const plotTop = depthTop + meterStep * 1.2;
  const plotBottom = depthBottom - meterStep;
  const plotHeight = plotBottom - plotTop;

  ctx.save();
  ctx.globalAlpha = isMobile ? 0.48 : 0.68;
  ctx.fillStyle = "rgba(4, 11, 17, 0.36)";
  ctx.fillRect(profileLeft - 18, plotTop - 20, profileWidth + 36, plotHeight + 40);
  ctx.strokeStyle = "rgba(175, 210, 229, 0.18)";
  ctx.strokeRect(profileLeft - 18, plotTop - 20, profileWidth + 36, plotHeight + 40);

  for (let i = 0; i <= 4; i += 1) {
    const x = profileLeft + (i / 4) * profileWidth;
    ctx.strokeStyle = "rgba(175, 210, 229, 0.08)";
    ctx.beginPath();
    ctx.moveTo(x, plotTop);
    ctx.lineTo(x, plotBottom);
    ctx.stroke();
  }
  ctx.restore();

  function yForDepth(m) {
    return depthTop + m * meterStep;
  }

  function roundedLabel(text, x, y, color, align = "left") {
    const padX = 7;
    const padY = 4;
    ctx.save();
    ctx.font = `${isMobile ? 10 : 12}px Segoe UI, sans-serif`;
    const textWidth = ctx.measureText(text).width;
    const boxW = textWidth + padX * 2;
    const boxH = (isMobile ? 18 : 20);
    const boxX = align === "right" ? x - boxW : x;
    const boxY = y - boxH / 2;
    ctx.fillStyle = "rgba(4, 11, 17, 0.74)";
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    if (ctx.roundRect) {
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 6);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeRect(boxX, boxY, boxW, boxH);
    }
    ctx.fillStyle = color;
    ctx.fillText(text, boxX + padX, y + 1);
    ctx.restore();
  }

  function curvePoint(m, options) {
    const { phase, amp, base, freq } = options;
    const response =
      base +
      Math.sin((m + scrollMeters * 0.28) * freq + phase + t * 4.2) * amp +
      Math.cos((m + scrollMeters) * 0.23 + phase) * amp * 0.42;
    return {
      x: profileLeft + Math.max(0.04, Math.min(0.96, response)) * profileWidth,
      y: yForDepth(m)
    };
  }

  function drawCurve(options) {
    const { color, width: lineWidth, label, labelDepth, labelAlign = "left" } = options;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.shadowColor = color;
    ctx.shadowBlur = isMobile ? 4 : 9;
    ctx.beginPath();
    for (let m = 0; m <= meterCount; m += 0.25) {
      const { x, y } = curvePoint(m, options);
      if (m === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    const labelPoint = curvePoint(labelDepth, options);
    const labelOffset = labelAlign === "right" ? -12 : 12;
    roundedLabel(label, labelPoint.x + labelOffset, labelPoint.y, color, labelAlign);
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha = isMobile ? 0.64 : 0.88;
  const qcCurve = { color: "rgba(75, 225, 190, 0.82)", width: 2.3, phase: 0.2, amp: 0.18, base: 0.43, freq: 0.82, label: "qc", labelDepth: isMobile ? 5.5 : 4.5 };
  const crrCurve = { color: "rgba(255, 209, 102, 0.82)", width: 2.1, phase: 1.9, amp: 0.13, base: 0.56, freq: 0.54, label: "CRR", labelDepth: isMobile ? 9 : 7.5 };
  const csrCurve = { color: "rgba(86, 165, 255, 0.76)", width: 2.0, phase: 3.1, amp: 0.11, base: 0.36, freq: 0.68, label: "CSR", labelDepth: isMobile ? 13 : 11 };
  const fsCurve = { color: "rgba(244, 105, 102, 0.78)", width: 2.4, phase: 4.2, amp: 0.15, base: 0.67, freq: 0.48, label: "FS", labelDepth: isMobile ? 17 : 14.5, labelAlign: "right" };
  drawCurve(qcCurve);
  drawCurve(crrCurve);
  drawCurve(csrCurve);
  drawCurve(fsCurve);
  ctx.restore();

  if (!isMobile) {
    const limitPanelX = Math.max(width * 0.59, profileRight + 80);
    const limitPanelW = Math.min(330, rightGaugeX - limitPanelX - 52);
    const limitPanelY = depthTop + meterStep * 3;
    const limitPanelH = meterStep * 13;
    const limitX = limitPanelX + limitPanelW * 0.58;

    ctx.save();
    ctx.fillStyle = "rgba(4, 11, 17, 0.38)";
    ctx.fillRect(limitPanelX, limitPanelY, limitPanelW, limitPanelH);
    ctx.strokeStyle = "rgba(175, 210, 229, 0.18)";
    ctx.strokeRect(limitPanelX, limitPanelY, limitPanelW, limitPanelH);

    const grad = ctx.createLinearGradient(limitPanelX, 0, limitX, 0);
    grad.addColorStop(0, "rgba(244, 105, 102, 0.18)");
    grad.addColorStop(1, "rgba(244, 105, 102, 0.03)");
    ctx.fillStyle = grad;
    ctx.fillRect(limitPanelX, limitPanelY, limitX - limitPanelX, limitPanelH);

    ctx.strokeStyle = "rgba(255, 209, 102, 0.86)";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(limitX, limitPanelY);
    ctx.lineTo(limitX, limitPanelY + limitPanelH);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = "rgba(244, 105, 102, 0.78)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let m = 0; m <= 12; m += 0.25) {
      const y = limitPanelY + (m / 12) * limitPanelH;
      const value = 0.48 + Math.sin(m * 0.72 + t * 8 + scrollMeters * 0.2) * 0.22;
      const x = limitPanelX + Math.max(0.08, Math.min(0.92, value)) * limitPanelW;
      if (m === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    roundedLabel("FS limit 1.1", limitX + 10, limitPanelY + 24, "rgba(255, 209, 102, 0.88)");
    roundedLabel("liquefaction potential", limitPanelX + 14, limitPanelY + 52, "rgba(244, 105, 102, 0.82)");
    ctx.restore();
  }

  ctx.fillStyle = "rgba(50, 223, 174, 0.34)";
  for (let i = 0; i < 38; i += 1) {
    const x = (i * 173 + Math.sin(t + i) * 38) % (width + 120) - 60;
    const y = (i * 97 + Math.cos(t * 1.5 + i) * 34) % (height + 120) - 60;
    ctx.beginPath();
    ctx.arc(x, y, i % 5 === 0 ? 2.1 : 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!prefersReducedMotion.matches) {
    animationFrame = window.requestAnimationFrame(drawGeoBackground);
  }
}

if (canvas && ctx) {
  resizeCanvas();
  drawGeoBackground();
  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener("scroll", () => {
    scrollDepth = window.scrollY || 0;
    if (prefersReducedMotion.matches) {
      drawGeoBackground();
    }
  }, { passive: true });
  prefersReducedMotion.addEventListener?.("change", () => {
    window.cancelAnimationFrame(animationFrame);
    drawGeoBackground();
  });
}
