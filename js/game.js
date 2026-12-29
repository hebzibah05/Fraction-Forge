/**
 * Fraction Forge — Welcome Screen & Main Gameplay Screen
 * Colorful fantasy workshop theme with interactive fraction puzzles.
 */

const TILE_THEMES = [
  "tile-teal",
  "tile-violet",
  "tile-rose",
  "tile-amber",
  "tile-sky",
  "tile-emerald",
];

const PUZZLES = [
  {
    level: 1,
    title: "Addition Basics",
    mode: "add",
    targetNum: 3,
    targetDen: 4,
    unitDen: 4,
    pieces: [
      { num: 1, den: 4 },
      { num: 2, den: 4 },
      { num: 1, den: 4 },
      { num: 1, den: 3 },
    ],
    hint: "Puzzle 1 (Addition): Select two quarters-based tiles that add up to 3/4.",
  },
  {
    level: 1,
    title: "Simplification",
    mode: "add",
    targetNum: 1,
    targetDen: 2,
    unitDen: 4,
    pieces: [
      { num: 2, den: 4 },
      { num: 1, den: 4 },
      { num: 1, den: 3 },
      { num: 2, den: 6 },
    ],
    hint: "Puzzle 2 (Simplification): Select a fraction that simplifies to 1/2 (like 2/4).",
  },
  {
    level: 1,
    title: "Simple Subtraction",
    mode: "sub",
    targetNum: 1,
    targetDen: 3,
    unitDen: 3,
    pieces: [
      { num: 2, den: 3 },
      { num: 1, den: 3 },
      { num: 1, den: 2 },
      { num: 1, den: 4 },
    ],
    hint: "Puzzle 3 (Subtraction): Subtract the smaller third from the larger one to get 1/3.",
  },
  {
    level: 1,
    title: "Different Denominators (+)",
    mode: "add",
    targetNum: 5,
    targetDen: 6,
    unitDen: 6,
    pieces: [
      { num: 1, den: 2 },
      { num: 1, den: 3 },
      { num: 1, den: 6 },
      { num: 1, den: 4 },
    ],
    hint: "Puzzle 4 (Addition): Add two fractions with different denominators to make 5/6.",
  },
  {
    level: 1,
    title: "Challenge (− & Simplify)",
    mode: "sub",
    targetNum: 1,
    targetDen: 4,
    unitDen: 4,
    pieces: [
      { num: 3, den: 4 },
      { num: 1, den: 2 },
      { num: 1, den: 3 },
      { num: 2, den: 6 },
    ],
    hint: "Puzzle 5 (Subtraction): Select 3/4 first, then subtract 1/2 to forge 1/4!",
  },
];

const LEVEL_2_PUZZLES = [
  {
    level: 2,
    title: "Equivalent Flux",
    mode: "add",
    targetNum: 3,
    targetDen: 4,
    unitDen: 8,
    prompt: "Find equivalent fractions that sum to 3/4 using different denominators.",
    pieces: [
      { num: 2, den: 8 },
      { num: 1, den: 2 },
      { num: 2, den: 6 },
      { num: 1, den: 3 },
    ],
    hint: "Reactor 1: 2/8 simplifies to 1/4, and 1/4 + 1/2 = 3/4!",
  },
  {
    level: 2,
    title: "Different Denominators (+)",
    mode: "add",
    targetNum: 7,
    targetDen: 8,
    unitDen: 8,
    prompt: "Add two fractions with different denominators to hit 7/8.",
    pieces: [
      { num: 1, den: 2 },
      { num: 3, den: 8 },
      { num: 1, den: 4 },
      { num: 1, den: 6 },
    ],
    hint: "Reactor 2: Convert 1/2 to 4/8, then add 3/8 to reach 7/8.",
  },
  {
    level: 2,
    title: "Coolant Difference (−)",
    mode: "sub",
    targetNum: 5,
    targetDen: 12,
    unitDen: 12,
    prompt: "Subtract two fractions with different denominators to forge 5/12.",
    pieces: [
      { num: 3, den: 4 },
      { num: 1, den: 3 },
      { num: 1, den: 2 },
      { num: 1, den: 6 },
    ],
    hint: "Reactor 3: Select 3/4 first, then subtract 1/3 (9/12 − 4/12 = 5/12).",
  },
  {
    level: 2,
    title: "Mixed Number Surge (+)",
    mode: "add",
    targetNum: 5,
    targetDen: 4,
    unitDen: 4,
    targetLabel: "1 1/4",
    prompt: "Combine fractions to build the mixed number 1 1/4 (equivalent to 5/4).",
    pieces: [
      { num: 3, den: 4 },
      { num: 1, den: 2 },
      { num: 2, den: 4 },
      { num: 1, den: 3 },
    ],
    hint: "Reactor 4: Add 3/4 + 1/2 = 5/4 = 1 1/4 (or 3/4 + 2/4).",
  },
  {
    level: 2,
    title: "Master Reactor Mixed (+)",
    mode: "add",
    targetNum: 3,
    targetDen: 2,
    unitDen: 6,
    targetLabel: "1 1/2",
    prompt: "Final challenge: combine equivalent fractions & different denominators to reach 1 1/2 (3/2).",
    pieces: [
      { num: 2, den: 3 },
      { num: 5, den: 6 },
      { num: 1, den: 2 },
      { num: 1, den: 4 },
    ],
    hint: "Reactor 5: Add 2/3 (4/6) + 5/6 = 9/6 = 3/2 = 1 1/2!",
  },
];

const LEVELS = {
  1: { name: "Fraction Workshop", puzzles: PUZZLES, hasEnergy: false },
  2: { name: "Resource Reactor", puzzles: LEVEL_2_PUZZLES, hasEnergy: true, maxEnergy: 5 },
};

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

/** Lightweight Web Audio synthesizer (respects the Sound toggle). */
const SoundFX = {
  ctx: null,
  ensure() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    return this.ctx;
  },
  tone(freq, duration = 0.12, type = "sine", delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  },
  play(kind, enabled) {
    if (!enabled) return;
    if (kind === "click") this.tone(520, 0.08, "triangle");
    else if (kind === "correct") {
      this.tone(523, 0.12, "triangle", 0);
      this.tone(659, 0.12, "triangle", 0.09);
      this.tone(784, 0.2, "triangle", 0.18);
    } else if (kind === "wrong") {
      this.tone(220, 0.16, "sawtooth", 0);
      this.tone(180, 0.2, "sawtooth", 0.12);
    } else if (kind === "win") {
      [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.22, "triangle", i * 0.1));
    } else if (kind === "lose") {
      [330, 277, 220].forEach((f, i) => this.tone(f, 0.22, "sawtooth", i * 0.14));
    }
  },
};

/**
 * Reduces a fraction to its simplest form using the greatest common divisor (GCD).
 * Example: simplifyFraction(6, 9) => { num: 2, den: 3, divisor: 3, text: "2/3" }
 */
function simplifyFraction(num, den) {
  if (den === 0) {
    throw new Error("Denominator cannot be zero.");
  }
  if (num === 0) {
    return { num: 0, den: 1, divisor: Math.abs(den), text: "0" };
  }
  const sign = den < 0 ? -1 : 1;
  const n = num * sign;
  const d = den * sign;
  const divisor = gcd(n, d);
  const simpleNum = n / divisor;
  const simpleDen = d / divisor;
  return {
    num: simpleNum,
    den: simpleDen,
    divisor,
    text: simpleDen === 1 ? String(simpleNum) : `${simpleNum}/${simpleDen}`,
  };
}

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

  currentLevel: 1,
  puzzleIndex: 0,
  selectedIndices: new Set(),
  solvedPuzzles: new Set(),
  usedHint: false,
  operationMode: "add",
  score: 0,
  solvedCurrent: false,
  energy: 5,
  maxEnergy: 5,
  outOfEnergy: false,
  timeLeft: 60,
  timerInterval: null,
  timeExpired: false,

  getActivePuzzles() {
    return LEVELS[this.currentLevel].puzzles;
  },

  getPuzzleKey(index) {
    return `${this.currentLevel}-${index}`;
  },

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
    const selectBtn = document.getElementById("selectBtn");
    const checkBtn = document.getElementById("checkBtn");
    const resetBtn = document.getElementById("resetBtn");
    const nextBtn = document.getElementById("nextBtn");
    const modeAddBtn = document.getElementById("modeAddBtn");
    const modeSubBtn = document.getElementById("modeSubBtn");
    const welcomeScreen = document.getElementById("welcomeScreen");
    const gameScreen = document.getElementById("gameScreen");
    const levelCompleteScreen = document.getElementById("levelCompleteScreen");
    const loseScreen = document.getElementById("loseScreen");
    const playAgainBtn = document.getElementById("playAgainBtn");
    const nextLevelBtn = document.getElementById("nextLevelBtn");
    const completeHomeBtn = document.getElementById("completeHomeBtn");
    const loseRetryBtn = document.getElementById("loseRetryBtn");
    const loseHomeBtn = document.getElementById("loseHomeBtn");

    const openGameScreen = () => {
      this.inGame = true;
      if (welcomeScreen) welcomeScreen.classList.add("is-hidden");
      if (levelCompleteScreen) levelCompleteScreen.classList.add("is-hidden");
      if (loseScreen) loseScreen.classList.add("is-hidden");
      if (gameScreen) gameScreen.classList.remove("is-hidden");
      if (!this.solvedCurrent && !this.timeExpired) {
        this.startTimer();
      }
    };

    const openWelcomeScreen = () => {
      this.inGame = false;
      this.stopTimer();
      if (gameScreen) gameScreen.classList.add("is-hidden");
      if (levelCompleteScreen) levelCompleteScreen.classList.add("is-hidden");
      if (loseScreen) loseScreen.classList.add("is-hidden");
      if (welcomeScreen) welcomeScreen.classList.remove("is-hidden");
    };

    const restartLevel = (levelNum = this.currentLevel) => {
      this.currentLevel = levelNum;
      this.score = 0;
      this.solvedPuzzles.clear();
      this.energy = LEVELS[levelNum].maxEnergy || 5;
      this.outOfEnergy = false;
      const scoreDisplay = document.getElementById("scoreDisplay");
      if (scoreDisplay) scoreDisplay.textContent = "0";
      this.loadPuzzle(0);
      openGameScreen();
    };

    const hintBtn = document.getElementById("hintBtn");
    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        this.usedHint = true;
        SoundFX.play("click", this.soundEnabled);
        const instructionText = document.getElementById("instructionText");
        const activePuzzles = this.getActivePuzzles();
        if (instructionText) {
          instructionText.textContent = activePuzzles[this.puzzleIndex].hint;
        }
        hintBtn.disabled = true;
        hintBtn.textContent = "Hint Used";
      });
    }

    if (startGameBtn) startGameBtn.addEventListener("click", openGameScreen);
    if (backHomeBtn) backHomeBtn.addEventListener("click", openWelcomeScreen);
    if (playAgainBtn) playAgainBtn.addEventListener("click", () => restartLevel(this.currentLevel));
    if (nextLevelBtn) nextLevelBtn.addEventListener("click", () => restartLevel(2));
    if (completeHomeBtn) completeHomeBtn.addEventListener("click", openWelcomeScreen);
    if (loseRetryBtn) loseRetryBtn.addEventListener("click", () => restartLevel(this.currentLevel));
    if (loseHomeBtn) loseHomeBtn.addEventListener("click", openWelcomeScreen);

    if (toggleAudioBtn) {
      toggleAudioBtn.addEventListener("click", () => {
        this.soundEnabled = !this.soundEnabled;
        toggleAudioBtn.setAttribute("aria-pressed", String(this.soundEnabled));
        toggleAudioBtn.textContent = `Sound: ${this.soundEnabled ? "On" : "Off"}`;
      });
    }

    if (modeAddBtn) modeAddBtn.addEventListener("click", () => this.setOperationMode("add"));
    if (modeSubBtn) modeSubBtn.addEventListener("click", () => this.setOperationMode("sub"));
    if (selectBtn) selectBtn.addEventListener("click", () => this.selectNextTile());
    if (checkBtn) checkBtn.addEventListener("click", () => this.checkAnswer());
    if (resetBtn) resetBtn.addEventListener("click", () => this.resetSelection());
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const activePuzzles = this.getActivePuzzles();
        if (this.puzzleIndex + 1 >= activePuzzles.length) {
          this.showLevelComplete();
        } else {
          this.loadPuzzle(this.puzzleIndex + 1);
        }
      });
    }

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && this.inGame) {
        openWelcomeScreen();
      }
    });
  },

  startTimer() {
    this.stopTimer();
    this.updateTimerDisplay();
    this.timerInterval = setInterval(() => {
      if (!this.inGame || this.solvedCurrent || this.timeExpired) return;
      this.timeLeft -= 1;
      this.updateTimerDisplay();
      if (this.timeLeft <= 0) {
        this.handleTimeUp();
      }
    }, 1000);
  },

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  },

  updateTimerDisplay() {
    const timerDisplay = document.getElementById("timerDisplay");
    const timerPill = document.getElementById("timerPill");
    if (timerDisplay) timerDisplay.textContent = `${Math.max(0, this.timeLeft)}s`;
    if (timerPill) timerPill.classList.toggle("is-low", this.timeLeft <= 10);
  },

  showLoseScreen(reason = "Out of Energy", message = "The Resource Reactor ran out of energy. Give it another shot!") {
    this.inGame = false;
    this.stopTimer();
    SoundFX.play("lose", this.soundEnabled);
    const gameScreen = document.getElementById("gameScreen");
    const loseScreen = document.getElementById("loseScreen");
    const loseEyebrow = document.getElementById("loseEyebrow");
    const loseDescription = document.getElementById("loseDescription");
    if (loseEyebrow) loseEyebrow.textContent = reason;
    if (loseDescription) loseDescription.textContent = message;
    if (gameScreen) gameScreen.classList.add("is-hidden");
    if (loseScreen) loseScreen.classList.remove("is-hidden");
  },

  handleTimeUp() {
    this.stopTimer();
    this.timeExpired = true;
    const feedbackText = document.getElementById("feedbackText");
    const puzzleStatus = document.getElementById("puzzleStatus");
    const checkBtn = document.getElementById("checkBtn");
    const resetBtn = document.getElementById("resetBtn");
    if (feedbackText) {
      feedbackText.textContent = "⏰ Time's up! Click Retry to try this puzzle again.";
      feedbackText.className = "feedback-line is-error";
    }
    if (puzzleStatus) {
      puzzleStatus.textContent = "Time's Up";
      puzzleStatus.className = "status-chip is-warn";
    }
    if (checkBtn) checkBtn.disabled = true;
    if (resetBtn) resetBtn.textContent = "Retry";
    SoundFX.play("lose", this.soundEnabled);
  },

  showLevelComplete() {
    this.inGame = false;
    this.stopTimer();
    SoundFX.play("win", this.soundEnabled);
    const levelInfo = LEVELS[this.currentLevel];
    const gameScreen = document.getElementById("gameScreen");
    const levelCompleteScreen = document.getElementById("levelCompleteScreen");
    const completeEyebrow = document.getElementById("completeEyebrow");
    const completeTitle = document.getElementById("completeTitle");
    const completeDescription = document.getElementById("completeDescription");
    const finalScoreDisplay = document.getElementById("finalScoreDisplay");
    const nextLevelBtn = document.getElementById("nextLevelBtn");

    if (completeEyebrow) completeEyebrow.textContent = `Level ${this.currentLevel} Complete`;
    if (completeTitle) completeTitle.textContent = levelInfo.name;
    if (completeDescription) {
      completeDescription.textContent =
        this.currentLevel === 2
          ? `Incredible work! You stabilized the Resource Reactor with ${this.energy} energy remaining!`
          : "Amazing job, Master Fraction Smith! You solved all 5 puzzles using addition, subtraction, and simplification.";
    }
    if (nextLevelBtn) {
      nextLevelBtn.classList.toggle("is-hidden", this.currentLevel !== 1);
    }
    if (finalScoreDisplay) finalScoreDisplay.textContent = String(this.score);
    if (gameScreen) gameScreen.classList.add("is-hidden");
    if (levelCompleteScreen) levelCompleteScreen.classList.remove("is-hidden");
  },

  updateEnergyDisplay() {
    const energyPill = document.getElementById("energyPill");
    const energyDisplay = document.getElementById("energyDisplay");
    const hasEnergy = LEVELS[this.currentLevel].hasEnergy;
    if (energyPill) {
      energyPill.classList.toggle("is-hidden", !hasEnergy);
      energyPill.classList.toggle("is-low", hasEnergy && this.energy <= 1);
    }
    if (energyDisplay && hasEnergy) {
      energyDisplay.textContent = `${this.energy} / ${this.maxEnergy}`;
    }
  },

  loadPuzzle(index) {
    const levelInfo = LEVELS[this.currentLevel];
    const activePuzzles = levelInfo.puzzles;
    this.puzzleIndex = index;
    this.selectedIndices.clear();
    this.usedHint = false;
    this.solvedCurrent = this.solvedPuzzles.has(this.getPuzzleKey(index));
    this.timeLeft = 60;
    this.timeExpired = false;

    const levelLabel = document.getElementById("levelLabel");
    const levelDisplay = document.getElementById("levelDisplay");
    if (levelLabel) levelLabel.textContent = `Level ${this.currentLevel}`;
    if (levelDisplay) levelDisplay.textContent = levelInfo.name;

    const checkBtn = document.getElementById("checkBtn");
    const resetBtn = document.getElementById("resetBtn");
    if (checkBtn) checkBtn.disabled = this.outOfEnergy;
    if (resetBtn) resetBtn.textContent = this.outOfEnergy ? "Retry Level" : "Clear";
    this.updateEnergyDisplay();
    this.updateTimerDisplay();
    if (this.inGame && !this.outOfEnergy) {
      this.startTimer();
    }

    const puzzle = activePuzzles[this.puzzleIndex];
    const progressDisplay = document.getElementById("progressDisplay");
    const targetFraction = document.getElementById("targetFraction");
    const instructionText = document.getElementById("instructionText");
    const hintBtn = document.getElementById("hintBtn");
    const feedbackText = document.getElementById("feedbackText");
    const puzzleStatus = document.getElementById("puzzleStatus");
    const pieceGrid = document.getElementById("pieceGrid");

    if (progressDisplay) {
      progressDisplay.textContent = `${this.puzzleIndex + 1} / ${activePuzzles.length}`;
    }
    if (targetFraction) {
      targetFraction.textContent =
        puzzle.targetLabel || `${puzzle.targetNum}/${puzzle.targetDen}`;
    }
    if (instructionText) {
      instructionText.textContent =
        puzzle.prompt ||
        "Select fraction tiles to match the Target Fraction. Earn +10 pts, plus +5 bonus pts without a hint!";
    }
    if (hintBtn) {
      hintBtn.disabled = false;
      hintBtn.textContent = "💡 Hint";
    }
    if (feedbackText) feedbackText.textContent = "";
    if (puzzleStatus) {
      puzzleStatus.textContent = "Ready";
      puzzleStatus.className = "status-chip";
    }
    this.setOperationMode(puzzle.mode || "add");

    if (pieceGrid) {
      pieceGrid.innerHTML = "";
      puzzle.pieces.forEach((piece, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const theme = TILE_THEMES[idx % TILE_THEMES.length];
        btn.className = `piece-btn ${theme}`;
        btn.setAttribute("aria-pressed", "false");
        btn.setAttribute("aria-label", `${piece.num} over ${piece.den}`);
        btn.innerHTML = `
          <span class="frac-num">${piece.num}</span>
          <span class="frac-bar" aria-hidden="true"></span>
          <span class="frac-den">${piece.den}</span>
        `;
        btn.addEventListener("click", () => this.togglePiece(idx, btn));
        pieceGrid.appendChild(btn);
      });
    }

    this.updateCurrentReadout();
  },

  selectNextTile() {
    const buttons = Array.from(document.querySelectorAll("#pieceGrid .piece-btn"));
    const nextIdx = buttons.findIndex((_, idx) => !this.selectedIndices.has(idx));
    if (nextIdx >= 0) {
      this.togglePiece(nextIdx, buttons[nextIdx]);
    } else {
      const feedbackText = document.getElementById("feedbackText");
      if (feedbackText) {
        feedbackText.textContent = "All fraction tiles are already selected!";
        feedbackText.className = "feedback-line";
      }
    }
  },

  togglePiece(index, buttonEl) {
    if (this.selectedIndices.has(index)) {
      this.selectedIndices.delete(index);
      buttonEl.classList.remove("is-selected", "is-pop");
      buttonEl.setAttribute("aria-pressed", "false");
    } else {
      this.selectedIndices.add(index);
      buttonEl.classList.add("is-selected");
      buttonEl.classList.remove("is-pop");
      void buttonEl.offsetWidth;
      buttonEl.classList.add("is-pop");
      buttonEl.setAttribute("aria-pressed", "true");
    }
    this.pulseBoost = 0.55;
    SoundFX.play("click", this.soundEnabled);
    this.updateCurrentReadout();
  },

  setOperationMode(mode) {
    this.operationMode = mode === "sub" ? "sub" : "add";
    const modeAddBtn = document.getElementById("modeAddBtn");
    const modeSubBtn = document.getElementById("modeSubBtn");
    if (modeAddBtn) {
      modeAddBtn.classList.toggle("is-active", this.operationMode === "add");
      modeAddBtn.setAttribute("aria-pressed", String(this.operationMode === "add"));
    }
    if (modeSubBtn) {
      modeSubBtn.classList.toggle("is-active", this.operationMode === "sub");
      modeSubBtn.setAttribute("aria-pressed", String(this.operationMode === "sub"));
    }
    this.updateCurrentReadout();
  },

  getCalculationBreakdown() {
    const puzzle = this.getActivePuzzles()[this.puzzleIndex];
    const selected = Array.from(this.selectedIndices).map((idx) => puzzle.pieces[idx]);
    const isSub = this.operationMode === "sub";
    const opSymbol = isSub ? "−" : "+";

    if (selected.length === 0) {
      return {
        selected,
        commonDen: puzzle.targetDen,
        rawNum: 0,
        num: 0,
        den: puzzle.targetDen,
        equationText: isSub
          ? "Select two fractions to see their subtraction."
          : "Select two fractions to see their addition.",
      };
    }

    let commonDen = 1;
    selected.forEach((piece) => {
      commonDen = lcm(commonDen, piece.den);
    });

    const converted = selected.map((piece) => ({
      num: piece.num * (commonDen / piece.den),
      den: commonDen,
    }));

    const rawNum = converted.reduce(
      (acc, p, idx) => (idx === 0 ? p.num : isSub ? acc - p.num : acc + p.num),
      0
    );
    const simplified = simplifyFraction(rawNum, commonDen);
    const { num, den, divisor } = simplified;

    const origExpr = selected.map((p) => `${p.num}/${p.den}`).join(` ${opSymbol} `);
    const hasDiffDen = new Set(selected.map((p) => p.den)).size > 1;
    const resultStr = simplified.text;

    let equationText = origExpr;
    if (selected.length === 1 && divisor > 1) {
      equationText = `${origExpr} = ${resultStr} (simplified)`;
    } else if (selected.length >= 2) {
      if (hasDiffDen) {
        const convExpr = converted.map((p) => `${p.num}/${p.den}`).join(` ${opSymbol} `);
        equationText = `${origExpr} = ${convExpr} = ${rawNum}/${commonDen}`;
        if (divisor > 1 || rawNum === 0 || den === 1) {
          equationText += ` = ${resultStr}`;
        }
      } else {
        equationText = `${origExpr} = ${rawNum}/${commonDen}`;
        if (divisor > 1 || rawNum === 0 || den === 1) {
          equationText += ` = ${resultStr}`;
        }
      }
    }

    return { selected, commonDen, rawNum, num, den, equationText };
  },

  getSelectedSum() {
    const { num, den } = this.getCalculationBreakdown();
    return { num, den };
  },

  updateCurrentReadout() {
    const currentFraction = document.getElementById("currentFraction");
    const equationBox = document.getElementById("equationBox");
    const breakdown = this.getCalculationBreakdown();
    if (currentFraction) {
      currentFraction.textContent = `${breakdown.num}/${breakdown.den}`;
    }
    if (equationBox) {
      equationBox.textContent = breakdown.equationText;
    }
    this.renderSelectedTray();
  },

  renderSelectedTray() {
    const selectedCount = document.getElementById("selectedCount");
    const selectedChips = document.getElementById("selectedChips");
    const count = this.selectedIndices.size;

    if (selectedCount) {
      selectedCount.textContent = `${count} selected`;
    }

    if (!selectedChips) return;

    selectedChips.innerHTML = "";
    if (count === 0) {
      const empty = document.createElement("span");
      empty.className = "selected-empty";
      empty.textContent = "Tap tiles above to add them here.";
      selectedChips.appendChild(empty);
      return;
    }

    const puzzle = this.getActivePuzzles()[this.puzzleIndex];
    const gridButtons = document.querySelectorAll("#pieceGrid .piece-btn");

    this.selectedIndices.forEach((idx) => {
      const piece = puzzle.pieces[idx];
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "selected-chip";
      chip.title = `Remove ${piece.num}/${piece.den}`;
      chip.setAttribute("aria-label", `Remove ${piece.num} over ${piece.den}`);
      chip.innerHTML = `<span>${piece.num}/${piece.den}</span><span class="selected-chip-remove" aria-hidden="true">✕</span>`;
      chip.addEventListener("click", () => {
        const targetBtn = gridButtons[idx];
        if (targetBtn) {
          this.togglePiece(idx, targetBtn);
        }
      });
      selectedChips.appendChild(chip);
    });
  },

  checkAnswer() {
    const puzzle = this.getActivePuzzles()[this.puzzleIndex];
    const feedbackText = document.getElementById("feedbackText");
    const puzzleStatus = document.getElementById("puzzleStatus");
    const scoreDisplay = document.getElementById("scoreDisplay");
    const puzzleCard = document.querySelector(".puzzle-card");

    if (puzzleCard) {
      puzzleCard.classList.remove("flash-success", "flash-error");
      void puzzleCard.offsetWidth;
    }

    // Prevent empty submissions
    if (this.selectedIndices.size === 0) {
      if (puzzleCard) puzzleCard.classList.add("flash-error");
      if (feedbackText) {
        feedbackText.textContent =
          "Please select at least one fraction tile before submitting!";
        feedbackText.className = "feedback-line is-error";
      }
      if (puzzleStatus) {
        puzzleStatus.textContent = "Select Tiles";
        puzzleStatus.className = "status-chip is-warn";
      }
      return;
    }

    const breakdown = this.getCalculationBreakdown();
    const { num, den } = breakdown;

    // Accept equivalent fractions (e.g., 2/4 and 1/2) via cross-multiplication
    const isMatch = num * puzzle.targetDen === puzzle.targetNum * den;

    if (isMatch) {
      this.stopTimer();
      SoundFX.play("correct", this.soundEnabled);
      const key = this.getPuzzleKey(this.puzzleIndex);
      let pointsMsg = "Already scored for this puzzle.";
      if (!this.solvedPuzzles.has(key)) {
        this.solvedPuzzles.add(key);
        this.solvedCurrent = true;
        const basePoints = 10;
        const bonusPoints = this.usedHint ? 0 : 5;
        const earned = basePoints + bonusPoints;
        this.score += earned;
        if (scoreDisplay) scoreDisplay.textContent = String(this.score);
        pointsMsg =
          bonusPoints > 0
            ? `+${basePoints} pts + ${bonusPoints} no-hint bonus!`
            : `+${basePoints} pts!`;
      }
      this.pulseBoost = 1.6;
      if (puzzleCard) puzzleCard.classList.add("flash-success");
      if (feedbackText) {
        feedbackText.textContent =
          `✅ Correct! ${breakdown.equationText} equals ${puzzle.targetNum}/${puzzle.targetDen}! (${pointsMsg})`;
        feedbackText.className = "feedback-line is-success";
      }
      if (puzzleStatus) {
        puzzleStatus.textContent = "Correct!";
        puzzleStatus.className = "status-chip is-success";
      }
    } else {
      SoundFX.play("wrong", this.soundEnabled);
      if (puzzleCard) puzzleCard.classList.add("flash-error");
      if (LEVELS[this.currentLevel].hasEnergy && this.energy > 0) {
        this.energy -= 1;
        this.updateEnergyDisplay();
        if (this.energy === 0) {
          this.outOfEnergy = true;
          this.showLoseScreen(
            "Out of Energy",
            "The Resource Reactor ran out of energy. Restart Level 2 and try again!"
          );
          return;
        }
      }
      if (feedbackText) {
        const playerVal = num / den;
        const targetVal = puzzle.targetNum / puzzle.targetDen;
        let hint = " Try adjusting your tiles or switching between + Add and − Subtract.";
        if (this.operationMode === "sub" && num < 0) {
          hint = " Hint: select the larger fraction first when subtracting!";
        } else if (playerVal < targetVal) {
          hint = " Hint: your mix is too small — try adding a larger fraction tile!";
        } else if (playerVal > targetVal) {
          hint = " Hint: your mix is too large — try removing a tile or subtracting!";
        }
        feedbackText.textContent =
          `Not quite — ${num}/${den} doesn't match ${puzzle.targetNum}/${puzzle.targetDen}.${hint}`;
        feedbackText.className = "feedback-line is-error";
      }
      if (puzzleStatus) {
        puzzleStatus.textContent = "Try Again";
        puzzleStatus.className = "status-chip is-warn";
      }
    }
  },

  resetSelection() {
    if (this.outOfEnergy) {
      this.energy = LEVELS[this.currentLevel].maxEnergy || 5;
      this.outOfEnergy = false;
      this.score = 0;
      this.solvedPuzzles.clear();
      const scoreDisplay = document.getElementById("scoreDisplay");
      if (scoreDisplay) scoreDisplay.textContent = "0";
      this.loadPuzzle(0);
      return;
    }
    if (this.timeExpired) {
      this.loadPuzzle(this.puzzleIndex);
      return;
    }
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
    const puzzle = this.getActivePuzzles()[this.puzzleIndex];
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
