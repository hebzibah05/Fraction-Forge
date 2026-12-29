/**
 * Fraction Forge — Project Scaffold
 * Colorful fantasy workshop theme shell.
 * Gameplay mechanics are intentionally not implemented yet.
 */

const ForgeApp = {
  canvas: null,
  ctx: null,
  width: 960,
  height: 540,
  rafId: null,
  time: 0,
  previewActive: false,
  soundEnabled: true,
  embers: [],

  init() {
    this.canvas = document.getElementById("forgeCanvas");
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext("2d");
    this.width = this.canvas.width;
    this.height = this.canvas.height;

    this.seedAmbientSparkles();
    this.seedEmbers(28);
    this.bindUI();
    this.startLoop();
  },

  bindUI() {
    const previewBtn = document.getElementById("previewBtn");
    const toggleAudioBtn = document.getElementById("toggleAudioBtn");
    const titleOverlay = document.getElementById("titleOverlay");
    const statusText = document.querySelector("#engineStatus span:last-child");

    if (previewBtn && titleOverlay) {
      previewBtn.addEventListener("click", () => {
        this.previewActive = true;
        titleOverlay.classList.add("is-hidden");
        if (statusText) statusText.textContent = "Workshop Preview Active";
      });
    }

    if (toggleAudioBtn) {
      toggleAudioBtn.addEventListener("click", () => {
        this.soundEnabled = !this.soundEnabled;
        toggleAudioBtn.setAttribute("aria-pressed", String(this.soundEnabled));
        toggleAudioBtn.textContent = `Sound: ${this.soundEnabled ? "On" : "Off"}`;
      });
    }

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.previewActive && titleOverlay) {
        this.previewActive = false;
        titleOverlay.classList.remove("is-hidden");
        if (statusText) statusText.textContent = "Workshop Ready";
      }
    });
  },

  seedAmbientSparkles() {
    const container = document.getElementById("sparkles");
    if (!container) return;

    const count = 18;
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement("span");
      dot.className = "sparkle";
      const size = 2 + Math.random() * 4;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.animationDelay = `${Math.random() * 3.5}s`;
      dot.style.animationDuration = `${2.6 + Math.random() * 2.4}s`;
      container.appendChild(dot);
    }
  },

  seedEmbers(count) {
    this.embers = Array.from({ length: count }, () => this.createEmber(true));
  },

  createEmber(randomY = false) {
    return {
      x: 340 + Math.random() * 280,
      y: randomY ? 180 + Math.random() * 250 : 390 + Math.random() * 30,
      radius: 1.8 + Math.random() * 3.4,
      speedY: 18 + Math.random() * 36,
      drift: (Math.random() - 0.5) * 24,
      life: Math.random() * Math.PI * 2,
      color: Math.random() > 0.35 ? "#ffcb57" : "#ff6b9d",
    };
  },

  startLoop() {
    let lastTime = performance.now();

    const frame = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame(frame);
    };

    this.rafId = requestAnimationFrame(frame);
  },

  update(dt) {
    this.time += dt;

    for (let i = 0; i < this.embers.length; i += 1) {
      const ember = this.embers[i];
      ember.y -= ember.speedY * dt;
      ember.x += Math.sin(this.time * 2 + ember.life) * ember.drift * dt;

      if (ember.y < 120) {
        this.embers[i] = this.createEmber(false);
      }
    }
  },

  render() {
    const { ctx, width, height } = this;

    // Workshop backdrop gradient
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, "#35215c");
    bg.addColorStop(0.55, "#462666");
    bg.addColorStop(1, "#2a1638");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Warm arched hearth alcove
    const archGlow = ctx.createRadialGradient(width / 2, 330, 30, width / 2, 330, 260);
    archGlow.addColorStop(0, "rgba(255, 192, 92, 0.55)");
    archGlow.addColorStop(0.55, "rgba(255, 118, 72, 0.22)");
    archGlow.addColorStop(1, "rgba(255, 118, 72, 0)");
    ctx.fillStyle = archGlow;
    ctx.beginPath();
    ctx.arc(width / 2, 330, 260, 0, Math.PI * 2);
    ctx.fill();

    // Stone arch silhouette
    ctx.fillStyle = "#2b1940";
    ctx.beginPath();
    ctx.arc(width / 2, 360, 175, Math.PI, 0, false);
    ctx.lineTo(width / 2 + 175, 430);
    ctx.lineTo(width / 2 - 175, 430);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 203, 87, 0.28)";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Decorative floating shelf + potion vials (purely visual)
    this.drawShelf(115, 210, 150);
    this.drawPotionVial(150, 210, "#34d3c4", 0.9);
    this.drawPotionVial(195, 210, "#ff6b9d", 0.65);
    this.drawPotionVial(235, 210, "#a78bfa", 0.8);

    this.drawShelf(695, 210, 150);
    this.drawPotionVial(730, 210, "#ffcb57", 0.75);
    this.drawPotionVial(775, 210, "#34d3c4", 0.6);
    this.drawPotionVial(815, 210, "#ff8c42", 0.95);

    // Rising forge embers
    for (const ember of this.embers) {
      const alpha = Math.max(0, Math.min(1, (ember.y - 120) / 220));
      ctx.globalAlpha = alpha * 0.85;
      ctx.fillStyle = ember.color;
      ctx.beginPath();
      ctx.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Wooden workbench floor
    const benchGrad = ctx.createLinearGradient(0, 420, 0, height);
    benchGrad.addColorStop(0, "#7c472e");
    benchGrad.addColorStop(0.25, "#5e3220");
    benchGrad.addColorStop(1, "#3b1d14");
    ctx.fillStyle = benchGrad;
    ctx.fillRect(0, 420, width, height - 420);

    // Brass trim along workbench edge
    ctx.fillStyle = "#e09f3e";
    ctx.fillRect(0, 418, width, 6);

    // Center fantasy anvil silhouette
    this.drawAnvil(width / 2, 420);

    // Subtle preview hint when overlay is dismissed
    if (this.previewActive) {
      ctx.fillStyle = "rgba(255, 246, 229, 0.9)";
      ctx.font = "600 18px 'Trebuchet MS', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        "Workshop Scene Ready — Gameplay Coming Soon (Press Esc to return)",
        width / 2,
        62
      );
    }
  },

  drawShelf(x, y, w) {
    const { ctx } = this;
    ctx.fillStyle = "#693926";
    ctx.fillRect(x, y, w, 12);
    ctx.fillStyle = "#ffcb57";
    ctx.fillRect(x, y + 10, w, 3);
  },

  drawPotionVial(cx, shelfY, color, fillRatio) {
    const { ctx } = this;
    const bob = Math.sin(this.time * 2 + cx * 0.05) * 1.5;
    const baseY = shelfY + bob;

    // Glass bulb
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.beginPath();
    ctx.arc(cx, baseY - 18, 16, 0, Math.PI * 2);
    ctx.fill();

    // Glowing liquid
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, baseY - 18, 13, 0, Math.PI * 2);
    ctx.clip();
    const liquidTop = baseY - 5 - 26 * fillRatio;
    ctx.fillStyle = color;
    ctx.fillRect(cx - 16, liquidTop, 32, 34);
    ctx.restore();

    // Neck & cork
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.fillRect(cx - 5, baseY - 40, 10, 10);
    ctx.fillStyle = "#c98b55";
    ctx.fillRect(cx - 6, baseY - 45, 12, 6);
  },

  drawAnvil(cx, floorY) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(cx, floorY);

    // Base shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 96, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Anvil body
    const metal = ctx.createLinearGradient(0, -76, 0, 0);
    metal.addColorStop(0, "#8f98c2");
    metal.addColorStop(0.5, "#596088");
    metal.addColorStop(1, "#353957");
    ctx.fillStyle = metal;

    ctx.beginPath();
    ctx.moveTo(-70, 0);
    ctx.lineTo(70, 0);
    ctx.lineTo(54, -22);
    ctx.lineTo(36, -22);
    ctx.lineTo(36, -46);
    ctx.lineTo(95, -56);
    ctx.lineTo(106, -68);
    ctx.lineTo(66, -74);
    ctx.lineTo(-78, -74);
    ctx.quadraticCurveTo(-116, -66, -110, -52);
    ctx.lineTo(-42, -46);
    ctx.lineTo(-42, -22);
    ctx.lineTo(-56, -22);
    ctx.closePath();
    ctx.fill();

    // Golden rune accent
    ctx.strokeStyle = "#ffcb57";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-14, -40);
    ctx.lineTo(14, -40);
    ctx.stroke();

    ctx.restore();
  },
};

window.addEventListener("DOMContentLoaded", () => ForgeApp.init());
