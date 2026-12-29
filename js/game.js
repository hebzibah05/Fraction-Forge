/**
 * Fraction Forge — Welcome Screen & Main Gameplay Screen
 * Colorful fantasy workshop theme with interactive fraction puzzles.
 */

const PUZZLES = [
  {
    level: 1,
    targetNum: 1,
    targetDen: 2,
    unitDen: 4,
    pieces: [1, 1, 1, 1],
    hint: "Select crystal quarters that add up to 1/2.",
  },
  {
    level: 2,
    targetNum: 3,
    targetDen: 4,
    unitDen: 4,
    pieces: [1, 1, 1, 1],
    hint: "Combine three 1/4 shards to forge 3/4.",
  },
  {
    level: 3,
    targetNum: 2,
    targetDen: 3,
    unitDen: 6,
    pieces: [1, 2, 1, 2],
    hint: "Mix sixths so your potion equals 2/3.",
  },
  {
    level: 4,
    targetNum: 5,
    targetDen: 6,
    unitDen: 6,
    pieces: [1, 2, 2, 1],
    hint: "Forge 5/6 using the glowing rune pieces.",
  },
  {
    level: 5,
    targetNum: 3,
    targetDen: 5,
    unitDen: 10,
    pieces: [2, 2, 2, 1, 1],
    hint: "Match 3/5 using tenths (remember: 3/5 = 6/10).",
  },
];

const ForgeApp = {
  canvas: null,
  ctx: null,
  width: 960,
  height: 540,
  rafId: null,
  time: 0,
  inGame: false,
  soundEnabled: true,
  embers: [],
  pulseBoost: 0,

  puzzleIndex: 0,
  selectedIndices: new Set(),
  score: 0,
  solvedCurrent: false,

  init() {
    this.canvas = document.getElementById("forgeCanvas");
    if (this.canvas) {
      this.ctx = this.canvas.getContext("2d");
      this.width = this.canvas.width;
      this.height = this.canvas.height;
    }

    this.seedAmbientSparkles();
    this.seedEmbers(28);
    this.bindUI();
    this.loadPuzzle(0);
    this.startLoop();
  },

  bindUI() {
    const startGameBtn = document.getElementById("startGameBtn");
    const backHomeBtn = document.getElementById("backHomeBtn");
    const toggleAudioBtn = document.getElementById("toggleAudioBtn");
    const checkBtn = document.getElementById("checkBtn");
    const resetBtn = document.getElementById("resetBtn");
    const nextBtn = document.getElementById("nextBtn");
    const welcomeScreen = document.getElementById("welcomeScreen");
    const gameScreen = document.getElementById("gameScreen");

    const openGameScreen = () => {
      this.inGame = true;
      if (welcomeScreen) welcomeScreen.classList.add("is-hidden");
      if (gameScreen) gameScreen.classList.remove("is-hidden");
    };

    const openWelcomeScreen = () => {
      this.inGame = false;
      if (gameScreen) gameScreen.classList.add("is-hidden");
      if (welcomeScreen) welcomeScreen.classList.remove("is-hidden");
    };

    if (startGameBtn) startGameBtn.addEventListener("click", openGameScreen);
    if (backHomeBtn) backHomeBtn.addEventListener("click", openWelcomeScreen);

    if (toggleAudioBtn) {
      toggleAudioBtn.addEventListener("click", () => {
        this.soundEnabled = !this.soundEnabled;
        toggleAudioBtn.setAttribute("aria-pressed", String(this.soundEnabled));
        toggleAudioBtn.textContent = `Sound: ${this.soundEnabled ? "On" : "Off"}`;
      });
    }

    if (checkBtn) checkBtn.addEventListener("click", () => this.checkAnswer());
    if (resetBtn) resetBtn.addEventListener("click", () => this.resetSelection());
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextIdx = (this.puzzleIndex + 1) % PUZZLES.length;
        this.loadPuzzle(nextIdx);
      });
    }

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.inGame) {
        openWelcomeScreen();
      }
    });
  },

  loadPuzzle(index) {
    this.puzzleIndex = index;
    this.selectedIndices.clear();
    this.solvedCurrent = false;

    const puzzle = PUZZLES[this.puzzleIndex];
    const levelDisplay = document.getElementById("levelDisplay");
    const targetFraction = document.getElementById("targetFraction");
    const instructionText = document.getElementById("instructionText");
    const feedbackText = document.getElementById("feedbackText");
    const puzzleStatus = document.getElementById("puzzleStatus");
    const pieceGrid = document.getElementById("pieceGrid");

    if (levelDisplay) levelDisplay.textContent = String(puzzle.level);
    if (targetFraction) targetFraction.textContent = `${puzzle.targetNum}/${puzzle.targetDen}`;
    if (instructionText) instructionText.textContent = puzzle.hint;
    if (feedbackText) feedbackText.textContent = "";
    if (puzzleStatus) {
      puzzleStatus.textContent = "Ready";
      puzzleStatus.className = "status-chip";
    }

    if (pieceGrid) {
      pieceGrid.innerHTML = "";
      puzzle.pieces.forEach((num, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "piece-btn";
        btn.textContent = `${num}/${puzzle.unitDen}`;
        btn.setAttribute("aria-pressed", "false");
        btn.addEventListener("click", () => this.togglePiece(idx, btn));
        pieceGrid.appendChild(btn);
      });
    }

    this.updateCurrentReadout();
  },

  togglePiece(index, buttonEl) {
    if (this.selectedIndices.has(index)) {
      this.selectedIndices.delete(index);
      buttonEl.classList.remove("is-selected");
      buttonEl.setAttribute("aria-pressed", "false");
    } else {
      this.selectedIndices.add(index);
      buttonEl.classList.add("is-selected");
      buttonEl.setAttribute("aria-pressed", "true");
    }
    this.pulseBoost = 0.5;
    this.updateCurrentReadout();
  },

  getSelectedSum() {
    const puzzle = PUZZLES[this.puzzleIndex];
    let total = 0;
    this.selectedIndices.forEach((idx) => {
      total += puzzle.pieces[idx];
    });
    return { num: total, den: puzzle.unitDen };
  },

  updateCurrentReadout() {
    const currentFraction = document.getElementById("currentFraction");
    const { num, den } = this.getSelectedSum();
    if (currentFraction) {
      currentFraction.textContent = `${num}/${den}`;
    }
  },

  checkAnswer() {
    const puzzle = PUZZLES[this.puzzleIndex];
    const { num, den } = this.getSelectedSum();
    const feedbackText = document.getElementById("feedbackText");
    const puzzleStatus = document.getElementById("puzzleStatus");
    const scoreDisplay = document.getElementById("scoreDisplay");

    const isMatch = num * puzzle.targetDen === puzzle.targetNum * den;

    if (isMatch) {
      if (!this.solvedCurrent) {
        this.solvedCurrent = true;
        this.score += 100;
        if (scoreDisplay) scoreDisplay.textContent = String(this.score);
      }
      this.pulseBoost = 1.6;
      if (feedbackText) {
        feedbackText.textContent = "✨ Forged perfectly! +100 points. Try the next puzzle!";
      }
      if (puzzleStatus) {
        puzzleStatus.textContent = "Forged!";
        puzzleStatus.className = "status-chip is-success";
      }
    } else {
      if (feedbackText) {
        feedbackText.textContent =
          `Not quite — ${num}/${den} doesn't match ${puzzle.targetNum}/${puzzle.targetDen}. Adjust your pieces and try again!`;
      }
      if (puzzleStatus) {
        puzzleStatus.textContent = "Try Again";
        puzzleStatus.className = "status-chip is-warn";
      }
    }
  },

  resetSelection() {
    this.selectedIndices.clear();
    const buttons = document.querySelectorAll("#pieceGrid .piece-btn");
    buttons.forEach((btn) => {
      btn.classList.remove("is-selected");
      btn.setAttribute("aria-pressed", "false");
    });
    const feedbackText = document.getElementById("feedbackText");
    const puzzleStatus = document.getElementById("puzzleStatus");
    if (feedbackText) feedbackText.textContent = "";
    if (puzzleStatus) {
      puzzleStatus.textContent = "Ready";
      puzzleStatus.className = "status-chip";
    }
    this.updateCurrentReadout();
  },

  seedAmbientSparkles() {
    const container = document.getElementById("sparkles");
    if (!container) return;

    const count = 22;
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
      if (this.inGame && this.ctx) {
        this.render();
      }
      this.rafId = requestAnimationFrame(frame);
    };

    this.rafId = requestAnimationFrame(frame);
  },

  update(dt) {
    this.time += dt;
    this.pulseBoost = Math.max(0, this.pulseBoost - dt * 1.4);

    for (let i = 0; i < this.embers.length; i += 1) {
      const ember = this.embers[i];
      ember.y -= ember.speedY * (1 + this.pulseBoost) * dt;
      ember.x += Math.sin(this.time * 2 + ember.life) * ember.drift * dt;

      if (ember.y < 120) {
        this.embers[i] = this.createEmber(false);
      }
    }
  },

  render() {
    const { ctx, width, height } = this;
    const puzzle = PUZZLES[this.puzzleIndex];
    const { num, den } = this.getSelectedSum();
    const fillRatio = Math.max(0, Math.min(1, num / den));

    // Workshop backdrop gradient
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    bg.addColorStop(0, "#35215c");
    bg.addColorStop(0.55, "#462666");
    bg.addColorStop(1, "#2a1638");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Warm arched hearth alcove (brightens as you select/forge)
    const glowRadius = 260 + this.pulseBoost * 45;
    const archGlow = ctx.createRadialGradient(width / 2, 330, 30, width / 2, 330, glowRadius);
    archGlow.addColorStop(0, `rgba(255, 198, 96, ${0.55 + this.pulseBoost * 0.2})`);
    archGlow.addColorStop(0.55, "rgba(255, 118, 72, 0.22)");
    archGlow.addColorStop(1, "rgba(255, 118, 72, 0)");
    ctx.fillStyle = archGlow;
    ctx.beginPath();
    ctx.arc(width / 2, 330, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    // Stone arch silhouette
    ctx.fillStyle = "#2b1940";
    ctx.beginPath();
    ctx.arc(width / 2, 360, 175, Math.PI, 0, false);
    ctx.lineTo(width / 2 + 175, 430);
    ctx.lineTo(width / 2 - 175, 430);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 203, 87, 0.34)";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Visual Fraction Bar above the hearth
    this.drawFractionMeter(width / 2 - 170, 56, 340, 36, num, den, fillRatio, puzzle);

    // Decorative shelves + potion vials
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
      ctx.globalAlpha = alpha * 0.88;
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

    // Center fantasy anvil
    this.drawAnvil(width / 2, 420);
  },

  drawFractionMeter(x, y, w, h, num, den, fillRatio, puzzle) {
    const { ctx } = this;
    ctx.save();

    // Label
    ctx.fillStyle = "#fff7e8";
    ctx.font = "700 16px 'Trebuchet MS', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      `Target: ${puzzle.targetNum}/${puzzle.targetDen}   •   Current Mix: ${num}/${den}`,
      x + w / 2,
      y - 12
    );

    // Track
    ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
    ctx.fillRect(x, y, w, h);

    // Fill
    const fillGrad = ctx.createLinearGradient(x, y, x + w, y);
    fillGrad.addColorStop(0, "#34d3c4");
    fillGrad.addColorStop(1, "#ffcb57");
    ctx.fillStyle = fillGrad;
    ctx.fillRect(x, y, w * fillRatio, h);

    // Segment dividers
    ctx.strokeStyle = "rgba(27, 18, 48, 0.65)";
    ctx.lineWidth = 2;
    for (let i = 1; i < den; i += 1) {
      const sx = x + (w / den) * i;
      ctx.beginPath();
      ctx.moveTo(sx, y);
      ctx.lineTo(sx, y + h);
      ctx.stroke();
    }

    // Target marker line
    const targetRatio = puzzle.targetNum / puzzle.targetDen;
    const tx = x + w * targetRatio;
    ctx.strokeStyle = "#ffcb57";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(tx, y - 6);
    ctx.lineTo(tx, y + h + 6);
    ctx.stroke();

    // Border
    ctx.strokeStyle = "rgba(255, 203, 87, 0.65)";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);

    ctx.restore();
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

    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.beginPath();
    ctx.arc(cx, baseY - 18, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, baseY - 18, 13, 0, Math.PI * 2);
    ctx.clip();
    const liquidTop = baseY - 5 - 26 * fillRatio;
    ctx.fillStyle = color;
    ctx.fillRect(cx - 16, liquidTop, 32, 34);
    ctx.restore();

    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.fillRect(cx - 5, baseY - 40, 10, 10);
    ctx.fillStyle = "#c98b55";
    ctx.fillRect(cx - 6, baseY - 45, 12, 6);
  },

  drawAnvil(cx, floorY) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(cx, floorY);

    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 96, 12, 0, 0, Math.PI * 2);
    ctx.fill();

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

    ctx.strokeStyle = this.solvedCurrent ? "#34d3c4" : "#ffcb57";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, -40);
    ctx.lineTo(14, -40);
    ctx.stroke();

    ctx.restore();
  },
};

window.addEventListener("DOMContentLoaded", () => ForgeApp.init());
