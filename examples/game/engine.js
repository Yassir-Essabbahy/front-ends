/**
 * FROSTLINE — Original Atmospheric Traversal Engine
 * Zero-dependency HTML5 Canvas 2D + Fixed 60 Hz Physics + Verlet Cloth + Web Audio
 * Runs both the live title-screen automatic demo (via real input commands)
 * and interactive human gameplay with keyboard & touch parity.
 */
(function () {
  "use strict";

  const FIXED_DT = 1 / 60;
  const MAX_FRAME_DT = 0.05;
  const WORLD_HEIGHT = 520;
  const WORLD_WIDTH = 3580;

  const DEFAULT_TUNING = {
    gravity: 1620,
    jumpVelocity: 575,
    coyoteMs: 110,
    bufferMs: 120,
    dashSpeed: 540,
    airAccel: 2200,
    runSpeed: 285,
    groundAccel: 2800,
    fallMultiplier: 1.38
  };

  function clamp(val, min, max) {
    return val < min ? min : val > max ? max : val;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /**
   * Procedural Web Audio Synthesizer (Muted by default; unlocked on user gesture)
   */
  class SoundRig {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.windGain = null;
    }

    setEnabled(on) {
      this.enabled = Boolean(on);
      if (this.enabled) {
        this._ensureContext();
        if (this.ctx && this.ctx.state === "suspended") {
          this.ctx.resume().catch(function () {});
        }
        if (this.windGain && this.ctx) {
          this.windGain.gain.setTargetAtTime(0.032, this.ctx.currentTime, 0.25);
        }
      } else if (this.windGain && this.ctx) {
        this.windGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
      }
    }

    _ensureContext() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      try {
        this.ctx = new AudioCtx();
        // Subtle filtered arctic wind bed
        const bufferSize = this.ctx.sampleRate * 2;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let last = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.035 * white) / 1.035;
          data[i] = last * 2.2;
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 340;
        filter.Q.value = 1.6;

        this.windGain = this.ctx.createGain();
        this.windGain.gain.value = 0.0001;

        noise.connect(filter);
        filter.connect(this.windGain);
        this.windGain.connect(this.ctx.destination);
        noise.start();
      } catch (_err) {
        this.ctx = null;
      }
    }

    playJump() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.11);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    }

    playDash() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.18);
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 900;
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    }

    playBeacon(index) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [293.66, 349.23, 440.0, 523.25, 587.33]; // D minor pentatonic ascent
      const base = notes[index % notes.length];
      [1, 1.5, 2].forEach((mult, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(base * mult, now + idx * 0.045);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
        gain.gain.linearRampToValueAtTime(0.085 / (idx + 1), now + idx * 0.045 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.045 + 0.72);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.75);
      });
    }

    playLand() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.07);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    }
  }

  /**
   * Level Geometry — Handcrafted Glacial Fjord Course
   */
  function buildWorld() {
    const platforms = [
      // Starting cliff plateau (visible in Frame 0 vista)
      { x: -120, y: 378, w: 460, h: 220, type: "ridge", accent: true },
      // First stepping spire (Beacon 1 sits on platform 2)
      { x: 435, y: 344, w: 235, h: 250, type: "ridge", accent: true },
      // High glacier shelf
      { x: 765, y: 304, w: 215, h: 290, type: "ice" },
      // Low fjord basin before thermal vent 1
      { x: 1060, y: 368, w: 220, h: 225, type: "ridge" },
      // Elevated relay bridge (Beacon 2)
      { x: 1385, y: 266, w: 245, h: 325, type: "ridge", accent: true },
      // Suspended frost span
      { x: 1715, y: 296, w: 155, h: 36, type: "bridge" },
      // Crag pillar (Beacon 3)
      { x: 1955, y: 262, w: 235, h: 330, type: "ridge", accent: true },
      // Wide ice drop before thermal vent 2
      { x: 2275, y: 332, w: 195, h: 260, type: "ice" },
      // High weather platform (Beacon 4)
      { x: 2595, y: 224, w: 235, h: 370, type: "ridge", accent: true },
      // Stepped approach span
      { x: 2925, y: 254, w: 160, h: 34, type: "bridge" },
      // Summit Observatory Plateau (Beacon 5)
      { x: 3165, y: 214, w: 410, h: 380, type: "summit", accent: true }
    ];

    const updrafts = [
      { x: 1292, y: 170, w: 74, h: 260, strength: 1320 },
      { x: 2486, y: 140, w: 84, h: 280, strength: 1420 }
    ];

    const beacons = [
      { id: 1, x: 558, y: 344, label: "RELAY 01", lit: false, pulse: 0, glow: 0 },
      { id: 2, x: 1515, y: 266, label: "RELAY 02", lit: false, pulse: 0, glow: 0 },
      { id: 3, x: 2075, y: 262, label: "RELAY 03", lit: false, pulse: 0, glow: 0 },
      { id: 4, x: 2718, y: 224, label: "RELAY 04", lit: false, pulse: 0, glow: 0 },
      { id: 5, x: 3340, y: 214, label: "SUMMIT 05", lit: false, pulse: 0, glow: 0 }
    ];

    // Background steel weather pylons & broken cables for parallax depth
    const pylons = [
      { x: 195, y: 378, h: 126, lit: true },
      { x: 865, y: 304, h: 112, lit: false },
      { x: 1600, y: 266, h: 138, lit: false },
      { x: 2350, y: 332, h: 116, lit: false },
      { x: 3455, y: 214, h: 164, lit: false }
    ];

    // Pre-generate deterministic starfield & distant mountain ranges
    const stars = [];
    let seed = 4219;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    for (let i = 0; i < 95; i++) {
      stars.push({
        x: rand() * 1800,
        y: rand() * 250,
        r: 0.7 + rand() * 1.45,
        phase: rand() * Math.PI * 2,
        alpha: 0.25 + rand() * 0.65
      });
    }

    const farPeaks = [];
    let px = -300;
    while (px < 2600) {
      const w = 150 + rand() * 220;
      const h = 115 + rand() * 145;
      farPeaks.push({ x: px, w: w, h: h, ridgeOffset: 0.34 + rand() * 0.3 });
      px += w * 0.62;
    }

    const midPeaks = [];
    px = -300;
    while (px < 3000) {
      const w = 130 + rand() * 210;
      const h = 85 + rand() * 120;
      midPeaks.push({ x: px, w: w, h: h, ridgeOffset: 0.3 + rand() * 0.35 });
      px += w * 0.58;
    }

    const snow = [];
    for (let i = 0; i < 85; i++) {
      snow.push({
        x: rand() * 1400,
        y: rand() * WORLD_HEIGHT,
        r: 0.9 + rand() * 2.1,
        vx: -28 - rand() * 44,
        vy: 18 + rand() * 42,
        depth: 0.35 + rand() * 0.85,
        phase: rand() * Math.PI * 2
      });
    }

    return { platforms, updrafts, beacons, pylons, stars, farPeaks, midPeaks, snow };
  }

  /**
   * Main Frostline Game Engine
   */
  class FrostlineEngine {
    constructor(canvas, options) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.options = options || {};
      this.onStateChange = typeof this.options.onStateChange === "function"
        ? this.options.onStateChange
        : function () {};

      this.reducedMotion = Boolean(
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );

      this.tuning = Object.assign({}, DEFAULT_TUNING, this.options.tuning || {});
      this.sound = new SoundRig();
      this.world = buildWorld();

      // Mode: 'demo' (title screen live autopilot) | 'play' (human controlled)
      this.mode = "demo";
      this.paused = this.reducedMotion;
      this.completed = false;
      this.completeTimer = 0;
      this.runTime = 0;
      this.time = 0.85; // Start at visually dramatic aurora/glow phase
      this.hitStop = 0;
      this.shake = 0;
      this.fps = 60;
      this._fpsSamples = [];
      this._lastFrameTs = 0;
      this._accumulator = 0;
      this._rafId = null;

      // Particles & shockwaves
      this.particles = [];
      this.rings = [];

      // Input state (human keyboard + touch)
      this.keys = {
        left: false,
        right: false,
        jump: false,
        dash: false
      };
      this.touch = {
        left: false,
        right: false,
        jump: false,
        dash: false
      };
      this._prevJumpHeld = false;
      this._prevDashHeld = false;
      this._queuedJumpPress = false;
      this._queuedDashPress = false;

      // Telemetry snapshot for live debugger section
      this.telemetry = {
        state: "GROUNDED",
        vx: 0,
        vy: 0,
        coyoteMs: 0,
        bufferMs: 0,
        dashReady: true,
        beaconsLit: 0,
        totalBeacons: this.world.beacons.length,
        fps: 60,
        mode: this.mode,
        paused: this.paused,
        runTime: 0,
        completed: false
      };

      this._initPlayer();
      this._seedOpeningEmbers();
      this._resize();
      this._bindEvents();

      // Render crisp Frame 0 immediately (crucial for first paint & reduced-motion)
      this.render();
      this._emitState();

      if (!this.paused) {
        this._startLoop();
      }
    }

    _initPlayer() {
      const startX = 248;
      const startY = 378 - 32;
      this.checkpoint = { x: startX, y: startY };
      this.player = {
        x: startX,
        y: startY,
        w: 18,
        h: 32,
        vx: 0,
        vy: 0,
        facing: 1,
        onGround: true,
        coyoteTimer: this.tuning.coyoteMs / 1000,
        jumpBuffer: 0,
        dashAvailable: true,
        dashTimer: 0,
        dashCooldown: 0,
        dashDir: 1,
        runCycle: 0,
        inUpdraft: false,
        squashX: 1,
        squashY: 1,
        scarf: []
      };

      // 6-node Verlet cloth scarf trailing naturally in the wind
      for (let i = 0; i < 6; i++) {
        this.player.scarf.push({
          x: startX - i * 6.5,
          y: startY + 9 + Math.sin(i * 0.6) * 1.5,
          ox: startX - i * 6.5,
          oy: startY + 9
        });
      }

      // Frame 0 camera positioned so left ~42% holds title overlay cleanly
      // while courier, glowing outpost lamp, and Relay 01 command the right focal area
      this.camera = {
        x: 15,
        y: 0,
        targetX: 15,
        viewWidth: 920
      };
    }

    _seedOpeningEmbers() {
      this.particles = [];
      // Seed warm rising embers around the starting outpost lamp & Relay 01 for Frame 0 richness
      const sources = [
        { x: 195, y: 260, count: 10 },
        { x: 558, y: 300, count: 14 }
      ];
      let s = 917;
      function r() {
        s = (s * 48271) % 2147483647;
        return s / 2147483647;
      }
      sources.forEach((src) => {
        for (let i = 0; i < src.count; i++) {
          this.particles.push({
            x: src.x + (r() - 0.5) * 44,
            y: src.y - r() * 70,
            vx: -12 + (r() - 0.5) * 20,
            vy: -18 - r() * 28,
            life: 0.45 + r() * 0.9,
            maxLife: 1.4,
            size: 1.4 + r() * 2.2,
            color: i % 3 === 0 ? "#ffd89b" : "#ff9b26"
          });
        }
      });
    }

    _bindEvents() {
      this._onResize = () => {
        this._resize();
        this.render();
      };
      window.addEventListener("resize", this._onResize);

      this._onKeyDown = (e) => {
        // Ignore typing inside form inputs
        const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
        if (tag === "input" || tag === "textarea" || tag === "select") return;

        const key = e.key;
        const code = e.code;

        if (key === "p" || key === "P") {
          // Only intercept P when stage is in view or in play mode
          if (this.mode === "play" || window.scrollY < 420) {
            e.preventDefault();
            this.togglePause();
          }
          return;
        }

        if (this.mode !== "play") return;

        if (key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          this.exitToTitle();
          return;
        }
        if (key === "r" || key === "R") {
          e.preventDefault();
          this.respawnAtCheckpoint();
          return;
        }

        let handled = false;
        if (key === "ArrowLeft" || key === "a" || key === "A") {
          this.keys.left = true;
          handled = true;
        }
        if (key === "ArrowRight" || key === "d" || key === "D") {
          this.keys.right = true;
          handled = true;
        }
        if (key === "ArrowUp" || key === "w" || key === "W" || code === "Space" || key === " ") {
          if (!this.keys.jump) this._queuedJumpPress = true;
          this.keys.jump = true;
          handled = true;
        }
        if (key === "Shift" || key === "k" || key === "K" || key === "x" || key === "X") {
          if (!this.keys.dash) this._queuedDashPress = true;
          this.keys.dash = true;
          handled = true;
        }

        if (handled) {
          e.preventDefault();
          e.stopPropagation();
        }
      };

      this._onKeyUp = (e) => {
        const key = e.key;
        const code = e.code;
        if (key === "ArrowLeft" || key === "a" || key === "A") this.keys.left = false;
        if (key === "ArrowRight" || key === "d" || key === "D") this.keys.right = false;
        if (key === "ArrowUp" || key === "w" || key === "W" || code === "Space" || key === " ") {
          this.keys.jump = false;
        }
        if (key === "Shift" || key === "k" || key === "K" || key === "x" || key === "X") {
          this.keys.dash = false;
        }
      };

      this._onBlur = () => {
        this.keys.left = this.keys.right = this.keys.jump = this.keys.dash = false;
        this.touch.left = this.touch.right = this.touch.jump = this.touch.dash = false;
      };

      this.canvas.closest("dialog").addEventListener("keydown", this._onKeyDown, { capture: true });
      this.canvas.closest("dialog").addEventListener("keyup", this._onKeyUp);
      window.addEventListener("blur", this._onBlur);
    }

    _resize() {
      const rect = this.canvas.getBoundingClientRect();
      const width = Math.max(320, Math.round(rect.width || this.canvas.parentElement.clientWidth || 1080));
      const height = Math.max(320, Math.round(rect.height || this.canvas.parentElement.clientHeight || 648));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.displayWidth = width;
      this.displayHeight = height;
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Compute visible world width from virtual WORLD_HEIGHT
      this.scale = height / WORLD_HEIGHT;
      this.camera.viewWidth = width / this.scale;
      this._snapCameraForOpening();
    }

    _snapCameraForOpening() {
      if (this.mode === "demo" && this.player.x < 320 && this.runTime < 0.2) {
        // Place runner & Relay 01 in right focal third on wide screens, centered on narrow mobile
        const isWide = this.displayWidth >= 820;
        const focusFraction = isWide ? 0.56 : 0.34;
        const desired = this.player.x - this.camera.viewWidth * focusFraction;
        this.camera.x = clamp(desired, -120, Math.max(0, WORLD_WIDTH - this.camera.viewWidth));
        this.camera.targetX = this.camera.x;
      }
    }

    // ---- Public API ----

    startPlay() {
      this.mode = "play";
      this.paused = false;
      this.resetRun(true);
      this._startLoop();
      this._emitState();
    }

    exitToTitle() {
      this.mode = "demo";
      this.keys.left = this.keys.right = this.keys.jump = this.keys.dash = false;
      this.touch.left = this.touch.right = this.touch.jump = this.touch.dash = false;
      this.resetRun(false);
      if (this.reducedMotion) {
        this.paused = true;
        this.render();
      } else {
        this.paused = false;
        this._startLoop();
      }
      this._emitState();
    }

    togglePause() {
      this.paused = !this.paused;
      if (!this.paused) {
        this._lastFrameTs = 0;
        this._startLoop();
      } else {
        this._stopLoop();
        this.render();
      }
      this._emitState();
      return this.paused;
    }

    setPaused(isPaused) {
      if (this.paused === Boolean(isPaused)) return;
      this.togglePause();
    }

    resetRun(isPlayMode) {
      this.completed = false;
      this.completeTimer = 0;
      this.runTime = 0;
      this.hitStop = 0;
      this.shake = 0;
      this.rings = [];
      this.world.beacons.forEach((b) => {
        b.lit = false;
        b.pulse = 0;
        b.glow = 0;
      });
      this._initPlayer();
      this._seedOpeningEmbers();
      if (isPlayMode) {
        this.camera.x = clamp(this.player.x - this.camera.viewWidth * 0.3, -90, WORLD_WIDTH - this.camera.viewWidth);
        this.camera.targetX = this.camera.x;
      } else {
        this._snapCameraForOpening();
      }
      this.render();
      this._emitState();
    }

    respawnAtCheckpoint() {
      this.player.x = this.checkpoint.x;
      this.player.y = this.checkpoint.y - 6;
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.dashAvailable = true;
      this.player.dashTimer = 0;
      this.shake = Math.max(this.shake, 0.28);
      for (let i = 0; i < this.player.scarf.length; i++) {
        this.player.scarf[i].x = this.player.x - i * 5;
        this.player.scarf[i].y = this.player.y + 9;
        this.player.scarf[i].ox = this.player.scarf[i].x;
        this.player.scarf[i].oy = this.player.scarf[i].y;
      }
      this._spawnBurst(this.player.x + 9, this.player.y + 16, "#9fd8ff", 14);
    }

    setTouchInput(control, active) {
      if (!(control in this.touch)) return;
      const wasActive = this.touch[control];
      this.touch[control] = Boolean(active);
      if (active && !wasActive) {
        if (control === "jump") this._queuedJumpPress = true;
        if (control === "dash") this._queuedDashPress = true;
      }
    }

    setAudioEnabled(on) {
      this.sound.setEnabled(on);
      this._emitState();
    }

    updateTuning(partial) {
      this.tuning = Object.assign({}, this.tuning, partial);
      this._emitState();
    }

    getTelemetry() {
      this.telemetry.paused = this.paused;
      this.telemetry.mode = this.mode;
      this.telemetry.completed = this.completed;
      this.telemetry.runTime = this.runTime;
      return Object.assign({}, this.telemetry);
    }

    // ---- Simulation Loop ----

    _startLoop() {
      if (this._rafId !== null) return;
      this._lastFrameTs = 0;
      const tick = (ts) => {
        this._rafId = null;
        if (this.paused) return;

        if (!this._lastFrameTs) this._lastFrameTs = ts;
        const rawDt = Math.max(0, (ts - this._lastFrameTs) / 1000);
        this._lastFrameTs = ts;

        if (rawDt > 0.001) {
          this._fpsSamples.push(1 / rawDt);
          if (this._fpsSamples.length > 20) this._fpsSamples.shift();
          const avg = this._fpsSamples.reduce((a, b) => a + b, 0) / this._fpsSamples.length;
          this.fps = Math.round(clamp(avg, 15, 144));
        }

        const dt = Math.min(rawDt, MAX_FRAME_DT);
        this._accumulator += dt;
        while (this._accumulator >= FIXED_DT) {
          this._step(FIXED_DT);
          this._accumulator -= FIXED_DT;
        }

        this.render();
        this._emitState();
        this._rafId = window.requestAnimationFrame(tick);
      };
      this._rafId = window.requestAnimationFrame(tick);
    }

    _stopLoop() {
      if (this._rafId !== null) {
        window.cancelAnimationFrame(this._rafId);
        this._rafId = null;
      }
    }

    _gatherInput() {
      if (this.mode === "demo") {
        return this._computeAutopilotInput();
      }
      const left = this.keys.left || this.touch.left;
      const right = this.keys.right || this.touch.right;
      const jumpHeld = this.keys.jump || this.touch.jump;
      const dashHeld = this.keys.dash || this.touch.dash;

      const jumpPressed = this._queuedJumpPress || (jumpHeld && !this._prevJumpHeld);
      const dashPressed = this._queuedDashPress || (dashHeld && !this._prevDashHeld);

      this._prevJumpHeld = jumpHeld;
      this._prevDashHeld = dashHeld;
      this._queuedJumpPress = false;
      this._queuedDashPress = false;

      return {
        moveX: (right ? 1 : 0) - (left ? 1 : 0),
        jumpHeld: jumpHeld,
        jumpPressed: jumpPressed,
        dashPressed: dashPressed
      };
    }

    /**
     * Real Deterministic AI Autopilot — feeds genuine input commands
     * into the exact same physics controller humans play.
     */
    _computeAutopilotInput() {
      const p = this.player;
      const input = { moveX: 0, jumpHeld: false, jumpPressed: false, dashPressed: false };

      if (this.completed) {
        // Stand triumphantly at summit before seamless loop reset
        return input;
      }

      // Brief 0.65s dramatic opening pause on the cliff overlook so Frame 0 reads clearly
      if (this.runTime < 0.65) {
        return input;
      }

      input.moveX = 1;
      const footX = p.x + p.w * 0.5;
      const footY = p.y + p.h;

      // Find current standing platform
      let currentPlat = null;
      for (let i = 0; i < this.world.platforms.length; i++) {
        const pl = this.world.platforms[i];
        if (footX >= pl.x - 4 && footX <= pl.x + pl.w + 4 && Math.abs(footY - pl.y) <= 10) {
          currentPlat = pl;
          break;
        }
      }

      // Jump cleanly near cliff lip
      if (p.onGround && currentPlat) {
        const distToEdge = currentPlat.x + currentPlat.w - footX;
        if (distToEdge < 34 && distToEdge > -6) {
          input.jumpPressed = true;
          input.jumpHeld = true;
        }
      }

      // Keep jump held while ascending across chasms
      if (!p.onGround && p.vy < 40) {
        input.jumpHeld = true;
      }

      // Find next platform ahead to decide whether a thermal air-dash is needed
      if (!p.onGround && p.dashAvailable && p.dashCooldown <= 0) {
        let nextPlat = null;
        for (let i = 0; i < this.world.platforms.length; i++) {
          const pl = this.world.platforms[i];
          if (pl.x > footX - 10) {
            nextPlat = pl;
            break;
          }
        }
        if (nextPlat) {
          const gapAhead = nextPlat.x - footX;
          const nearApex = p.vy > -75 && p.vy < 145;
          // Dash across wide chasms or out of thermal updraft apex onto high shelves
          if (nearApex && gapAhead > 48 && gapAhead < 220 && footY <= nextPlat.y + 42) {
            input.dashPressed = true;
          }
        }
      }

      // Gently slow on final summit plateau after lighting Beacon 5
      if (footX > 3355) {
        input.moveX = 0;
      }

      return input;
    }

    _step(dt) {
      this.time += dt;

      if (this.hitStop > 0) {
        this.hitStop = Math.max(0, this.hitStop - dt);
        this._updateParticles(dt * 0.35);
        return;
      }

      this.runTime += dt;
      if (this.shake > 0) {
        this.shake = Math.max(0, this.shake - dt * 2.4);
      }

      if (this.completed) {
        this.completeTimer += dt;
        if (this.mode === "demo" && this.completeTimer > 2.8) {
          this.resetRun(false);
          return;
        }
      }

      const input = this._gatherInput();
      const p = this.player;
      const t = this.tuning;

      // Update coyote & jump buffer timers
      if (p.onGround) {
        p.coyoteTimer = t.coyoteMs / 1000;
        p.dashAvailable = true;
      } else {
        p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
      }

      if (input.jumpPressed) {
        p.jumpBuffer = t.bufferMs / 1000;
      } else {
        p.jumpBuffer = Math.max(0, p.jumpBuffer - dt);
      }

      if (p.dashCooldown > 0) p.dashCooldown = Math.max(0, p.dashCooldown - dt);

      // Facing
      if (input.moveX !== 0) {
        p.facing = input.moveX > 0 ? 1 : -1;
      }

      // Dash initiation
      if (input.dashPressed && p.dashAvailable && p.dashCooldown <= 0) {
        p.dashAvailable = false;
        p.dashTimer = 0.16;
        p.dashCooldown = 0.32;
        p.dashDir = input.moveX !== 0 ? (input.moveX > 0 ? 1 : -1) : p.facing;
        p.vx = p.dashDir * t.dashSpeed;
        p.vy = -42; // Slight lift for crisp horizontal glide
        p.squashX = 1.32;
        p.squashY = 0.76;
        this.shake = Math.max(this.shake, 0.18);
        this.sound.playDash();
        this._spawnBurst(p.x + p.w * 0.5, p.y + p.h * 0.5, "#ff9b26", 12);
      }

      // Horizontal & Vertical velocity integration
      if (p.dashTimer > 0) {
        p.dashTimer = Math.max(0, p.dashTimer - dt);
        p.vx = p.dashDir * t.dashSpeed;
        p.vy = lerp(p.vy, 0, 0.25);
        // Amber dash contrail sparks
        if (Math.random() < 0.85) {
          this.particles.push({
            x: p.x + p.w * 0.5 - p.dashDir * 6,
            y: p.y + p.h * 0.45 + (Math.random() - 0.5) * 12,
            vx: -p.dashDir * (40 + Math.random() * 60),
            vy: (Math.random() - 0.5) * 28,
            life: 0.28 + Math.random() * 0.16,
            maxLife: 0.44,
            size: 1.8 + Math.random() * 2.2,
            color: Math.random() < 0.5 ? "#ffb74d" : "#bce6ff"
          });
        }
      } else {
        // Horizontal acceleration / friction
        const targetVx = input.moveX * t.runSpeed;
        const accel = p.onGround ? t.groundAccel : t.airAccel;
        if (p.vx < targetVx) {
          p.vx = Math.min(targetVx, p.vx + accel * dt);
        } else if (p.vx > targetVx) {
          p.vx = Math.max(targetVx, p.vx - accel * dt);
        }

        // Consume buffered jump inside grounded or coyote window
        if (p.jumpBuffer > 0 && (p.onGround || p.coyoteTimer > 0)) {
          p.vy = -t.jumpVelocity;
          p.onGround = false;
          p.coyoteTimer = 0;
          p.jumpBuffer = 0;
          p.squashX = 0.8;
          p.squashY = 1.24;
          this.sound.playJump();
          this._spawnBurst(p.x + p.w * 0.5, p.y + p.h, "#cfe9ff", 8);
        }

        // Variable jump release cut
        if (!input.jumpHeld && p.vy < -150) {
          p.vy *= 0.84;
        }

        // Thermal updraft check
        p.inUpdraft = false;
        const cx = p.x + p.w * 0.5;
        const cy = p.y + p.h * 0.5;
        for (let i = 0; i < this.world.updrafts.length; i++) {
          const u = this.world.updrafts[i];
          if (cx >= u.x && cx <= u.x + u.w && cy >= u.y && cy <= u.y + u.h) {
            p.inUpdraft = true;
            p.vy -= u.strength * dt;
            p.vy = Math.max(p.vy, -460);
            p.dashAvailable = true; // Thermal vents recharge dash
            break;
          }
        }

        // Gravity (higher during descent for crisp platformer landings)
        const grav = p.vy > 0 ? t.gravity * t.fallMultiplier : t.gravity;
        p.vy = Math.min(820, p.vy + grav * dt);
      }

      // Move X & resolve solid platforms
      const prevOnGround = p.onGround;
      p.x += p.vx * dt;
      p.x = clamp(p.x, -40, WORLD_WIDTH - p.w - 30);

      for (let i = 0; i < this.world.platforms.length; i++) {
        const pl = this.world.platforms[i];
        if (this._aabbOverlap(p.x, p.y, p.w, p.h, pl.x, pl.y, pl.w, pl.h)) {
          // Small step-up lip tolerance (6 px) for smooth ledge climbs
          const stepUp = p.y + p.h - pl.y;
          if (stepUp > 0 && stepUp <= 7 && p.vy >= -40) {
            p.y = pl.y - p.h;
          } else if (p.vx > 0) {
            p.x = pl.x - p.w;
            p.vx = 0;
          } else if (p.vx < 0) {
            p.x = pl.x + pl.w;
            p.vx = 0;
          }
        }
      }

      // Move Y & resolve solid platforms
      p.y += p.vy * dt;
      p.onGround = false;

      for (let i = 0; i < this.world.platforms.length; i++) {
        const pl = this.world.platforms[i];
        if (this._aabbOverlap(p.x, p.y, p.w, p.h, pl.x, pl.y, pl.w, pl.h)) {
          if (p.vy >= 0) {
            p.y = pl.y - p.h;
            if (!prevOnGround && p.vy > 210) {
              p.squashX = 1.24;
              p.squashY = 0.78;
              this.sound.playLand();
              this._spawnBurst(p.x + p.w * 0.5, p.y + p.h, "#d8eeff", 6);
            }
            p.vy = 0;
            p.onGround = true;
          } else if (p.vy < 0) {
            p.y = pl.y + pl.h;
            p.vy = 0;
          }
        }
      }

      // Run cycle & snow footstep puffs
      if (p.onGround && Math.abs(p.vx) > 25) {
        p.runCycle += Math.abs(p.vx) * dt * 0.045;
        if (Math.random() < 0.22) {
          this.particles.push({
            x: p.x + p.w * 0.5,
            y: p.y + p.h - 1,
            vx: -p.facing * (18 + Math.random() * 28),
            vy: -14 - Math.random() * 22,
            life: 0.26,
            maxLife: 0.26,
            size: 1.4 + Math.random() * 1.4,
            color: "#cce6ff"
          });
        }
      } else {
        p.runCycle = lerp(p.runCycle, 0, 0.12);
      }

      // Squash & stretch elastic recovery
      p.squashX = lerp(p.squashX, 1, 0.18);
      p.squashY = lerp(p.squashY, 1, 0.18);

      // Update 6-node Verlet scarf
      this._updateScarf(dt);

      // Check Beacon Ignitions
      let litCount = 0;
      for (let i = 0; i < this.world.beacons.length; i++) {
        const b = this.world.beacons[i];
        if (b.lit) {
          litCount++;
          b.glow = lerp(b.glow, 1, 0.08);
          b.pulse += dt * 3.2;
          // Continuous warm embers from lit beacon
          if (Math.random() < 0.24) {
            this.particles.push({
              x: b.x + (Math.random() - 0.5) * 16,
              y: b.y - 44 + (Math.random() - 0.5) * 10,
              vx: -14 + (Math.random() - 0.5) * 18,
              vy: -24 - Math.random() * 34,
              life: 0.7 + Math.random() * 0.55,
              maxLife: 1.25,
              size: 1.3 + Math.random() * 2.1,
              color: Math.random() < 0.4 ? "#ffe0a3" : "#ff9b26"
            });
          }
        } else {
          const dx = p.x + p.w * 0.5 - b.x;
          const dy = p.y + p.h * 0.5 - (b.y - 30);
          if (dx * dx + dy * dy < 44 * 44) {
            b.lit = true;
            b.glow = 0.35;
            litCount++;
            this.checkpoint = { x: b.x - 10, y: b.y - p.h };
            p.dashAvailable = true;
            this.hitStop = 0.035;
            this.shake = 0.42;
            this.sound.playBeacon(i);
            this.rings.push({ x: b.x, y: b.y - 44, r: 10, maxR: 155, alpha: 1 });
            this._spawnBurst(b.x, b.y - 44, "#ff9b26", 24);
            this._spawnBurst(b.x, b.y - 44, "#ffe7b5", 10);
          }
        }
      }

      if (litCount === this.world.beacons.length && !this.completed) {
        this.completed = true;
        this.completeTimer = 0;
        this.rings.push({ x: 3340, y: 170, r: 16, maxR: 320, alpha: 1 });
      }

      // Respawn if fallen into glacial fjord crevasse
      if (p.y > WORLD_HEIGHT + 90) {
        this.respawnAtCheckpoint();
      }

      // Critically-damped look-ahead camera
      const isOpeningDemo = this.mode === "demo" && this.runTime < 0.75;
      if (!isOpeningDemo) {
        const focusFrac = this.mode === "demo" && this.displayWidth >= 820 ? 0.54 : 0.34;
        const lookAhead = p.facing * 68 + p.vx * 0.14;
        this.camera.targetX = clamp(
          p.x + lookAhead - this.camera.viewWidth * focusFrac,
          -120,
          Math.max(0, WORLD_WIDTH - this.camera.viewWidth)
        );
        this.camera.x = lerp(this.camera.x, this.camera.targetX, 1 - Math.exp(-6.5 * dt));
      }

      // Ambient wind embers around Base Outpost Lamp
      if (Math.random() < 0.18) {
        this.particles.push({
          x: 195 + (Math.random() - 0.5) * 14,
          y: 256,
          vx: -18 + (Math.random() - 0.5) * 14,
          vy: -16 - Math.random() * 24,
          life: 0.8 + Math.random() * 0.5,
          maxLife: 1.3,
          size: 1.2 + Math.random() * 1.8,
          color: "#ff9b26"
        });
      }

      this._updateSnow(dt);
      this._updateParticles(dt);

      // Update live telemetry snapshot
      let stateLabel = "AIRBORNE";
      if (p.dashTimer > 0) stateLabel = "THERMAL DASH";
      else if (p.inUpdraft) stateLabel = "UPDRAFT LIFT";
      else if (p.onGround) stateLabel = Math.abs(p.vx) > 20 ? "RUNNING" : "GROUNDED";

      this.telemetry = {
        state: stateLabel,
        vx: Math.round(p.vx),
        vy: Math.round(p.vy),
        coyoteMs: Math.round(p.coyoteTimer * 1000),
        bufferMs: Math.round(p.jumpBuffer * 1000),
        dashReady: p.dashAvailable,
        beaconsLit: litCount,
        totalBeacons: this.world.beacons.length,
        fps: this.fps,
        mode: this.mode,
        paused: this.paused,
        runTime: this.runTime,
        completed: this.completed
      };
    }

    _updateScarf(dt) {
      const p = this.player;
      const anchorX = p.x + p.w * 0.5 - p.facing * 2;
      const anchorY = p.y + 9;
      const nodes = p.scarf;
      nodes[0].x = anchorX;
      nodes[0].y = anchorY;

      const windX = -58 - Math.sin(this.time * 2.8) * 26 - p.vx * 0.18;
      const windY = Math.cos(this.time * 4.2) * 14;

      for (let i = 1; i < nodes.length; i++) {
        const n = nodes[i];
        const vx = (n.x - n.ox) * 0.86;
        const vy = (n.y - n.oy) * 0.86;
        n.ox = n.x;
        n.oy = n.y;
        n.x += vx + windX * dt * 0.5;
        n.y += vy + (24 + windY) * dt * 0.5;
      }

      // 3 constraint relaxation passes
      const segLen = 6.2;
      for (let pass = 0; pass < 3; pass++) {
        nodes[0].x = anchorX;
        nodes[0].y = anchorY;
        for (let i = 1; i < nodes.length; i++) {
          const a = nodes[i - 1];
          const b = nodes[i];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const diff = (dist - segLen) / dist;
          b.x -= dx * diff;
          b.y -= dy * diff;
        }
      }
    }

    _updateSnow(dt) {
      const spanW = Math.max(1200, this.camera.viewWidth + 240);
      for (let i = 0; i < this.world.snow.length; i++) {
        const s = this.world.snow[i];
        s.x += (s.vx + Math.sin(this.time * 1.4 + s.phase) * 12) * dt * s.depth;
        s.y += s.vy * dt * s.depth;
        if (s.y > WORLD_HEIGHT + 10) {
          s.y = -10;
          s.x = ((s.x % spanW) + spanW) % spanW;
        }
        if (s.x < -20) s.x += spanW;
      }
    }

    _updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) this.particles.splice(i, 1);
      }
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const rg = this.rings[i];
        rg.r = lerp(rg.r, rg.maxR, 0.11);
        rg.alpha -= dt * 1.6;
        if (rg.alpha <= 0.01) this.rings.splice(i, 1);
      }
    }

    _spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const spd = 45 + Math.random() * 145;
        this.particles.push({
          x: x,
          y: y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 30,
          life: 0.38 + Math.random() * 0.45,
          maxLife: 0.85,
          size: 1.5 + Math.random() * 2.4,
          color: color
        });
      }
    }

    _aabbOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
      return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
    }

    // ---- Cinematic Renderer ----

    render() {
      const ctx = this.ctx;
      const w = this.displayWidth;
      const h = this.displayHeight;
      if (!w || !h) return;

      ctx.save();

      // 1. Deep Midnight Arctic Sky Gradient
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#050912");
      sky.addColorStop(0.46, "#0b1629");
      sky.addColorStop(0.78, "#132844");
      sky.addColorStop(1, "#1b3656");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Pale lunar horizon mist glow on right focal horizon
      const moonX = w * 0.72;
      const moonY = h * 0.28;
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, w * 0.42);
      moonGlow.addColorStop(0, "rgba(186, 224, 255, 0.22)");
      moonGlow.addColorStop(0.35, "rgba(116, 178, 232, 0.09)");
      moonGlow.addColorStop(1, "rgba(10, 20, 38, 0)");
      ctx.fillStyle = moonGlow;
      ctx.fillRect(0, 0, w, h);

      // Crisp pale-ice transparent crescent moon (true two-arc crescent, zero shadow artifact)
      ctx.save();
      const mr = Math.max(14, h * 0.027);
      ctx.translate(moonX, moonY);
      ctx.rotate(-0.35);
      ctx.fillStyle = "rgba(232, 245, 255, 0.92)";
      ctx.beginPath();
      ctx.arc(0, 0, mr, -Math.PI * 0.48, Math.PI * 0.48, false);
      ctx.bezierCurveTo(mr * 0.34, mr * 0.56, mr * 0.34, -mr * 0.56, Math.cos(-Math.PI * 0.48) * mr, Math.sin(-Math.PI * 0.48) * mr);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 2. Starfield (subtle parallax)
      ctx.save();
      const camX = this.camera.x;
      for (let i = 0; i < this.world.stars.length; i++) {
        const st = this.world.stars[i];
        const sx = ((st.x - camX * 0.04) % (w + 40) + (w + 40)) % (w + 40) - 20;
        const sy = (st.y / WORLD_HEIGHT) * h;
        const twinkle = 0.65 + 0.35 * Math.sin(this.time * 1.6 + st.phase);
        ctx.fillStyle = "rgba(220, 239, 255, " + (st.alpha * twinkle).toFixed(3) + ")";
        ctx.fillRect(sx, sy, st.r, st.r);
      }
      ctx.restore();

      // 3. Sweeping Pale-Ice Aurora Ribbons
      this._renderAurora(ctx, w, h, camX);

      // Switch to virtual world coordinates with camera shake
      const shakeMag = this.shake * this.shake * 8;
      const shakeX = shakeMag ? (Math.sin(this.time * 58) * shakeMag) : 0;
      const shakeY = shakeMag ? (Math.cos(this.time * 67) * shakeMag) : 0;

      ctx.scale(this.scale, this.scale);
      ctx.translate(shakeX, shakeY);

      const vw = this.camera.viewWidth;

      // 4. Far & Mid Parallax Glacial Peaks
      this._renderPeaks(ctx, this.world.farPeaks, camX * 0.14, vw, 376, "#0d1c33", "rgba(176, 218, 252, 0.2)");
      this._renderPeaks(ctx, this.world.midPeaks, camX * 0.32, vw, 424, "#10233d", "rgba(195, 229, 255, 0.28)");

      // Low fjord ice mist band
      const mist = ctx.createLinearGradient(0, 320, 0, WORLD_HEIGHT);
      mist.addColorStop(0, "rgba(17, 36, 62, 0)");
      mist.addColorStop(0.65, "rgba(24, 52, 84, 0.34)");
      mist.addColorStop(1, "rgba(130, 185, 232, 0.2)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, 320, vw, WORLD_HEIGHT - 320);

      // 5. World Space Entities
      ctx.save();
      ctx.translate(-camX, 0);

      // Distant suspension cables connecting pylons & beacons
      this._renderCables(ctx);

      // Thermal updraft columns
      this._renderUpdrafts(ctx);

      // Background steel pylons (including lit Base Outpost Lamp at x=195)
      this._renderPylons(ctx);

      // Glacial cliff platforms & ice bridges
      this._renderPlatforms(ctx, camX, vw);

      // 5 Relay Beacons
      this._renderBeacons(ctx);

      // Courier Runner & Verlet Scarf
      this._renderPlayer(ctx);

      // Shockwaves & Glowing Particles
      this._renderParticles(ctx);

      ctx.restore();

      // 6. Foreground Angled Snowfall
      this._renderSnow(ctx, vw);

      ctx.restore();
    }

    _renderAurora(ctx, w, h, camX) {
      ctx.save();
      const litRatio = this.telemetry.beaconsLit / this.world.beacons.length;
      const ribbons = [
        { yBase: h * 0.22, amp: 26, height: 118, freq: 0.0038, speed: 0.42, rgb: "136, 214, 255", alpha: 0.18 },
        { yBase: h * 0.30, amp: 20, height: 96, freq: 0.0052, speed: -0.31, rgb: litRatio > 0.6 ? "255, 184, 92" : "104, 192, 248", alpha: 0.14 }
      ];

      ribbons.forEach((rb, idx) => {
        // Soft sculpted ribbon curtain
        ctx.beginPath();
        const step = 28;
        for (let x = -20; x <= w + 40; x += step) {
          const wave =
            Math.sin(x * rb.freq + this.time * rb.speed + camX * 0.0007 + idx * 1.4) * rb.amp +
            Math.cos(x * rb.freq * 1.9 - this.time * 0.26) * (rb.amp * 0.42);
          const y = rb.yBase + wave;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(w + 40, rb.yBase - rb.height);
        ctx.lineTo(-20, rb.yBase - rb.height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, rb.yBase + rb.amp, 0, rb.yBase - rb.height);
        grad.addColorStop(0, "rgba(" + rb.rgb + ", " + rb.alpha + ")");
        grad.addColorStop(0.35, "rgba(" + rb.rgb + ", " + (rb.alpha * 0.45).toFixed(3) + ")");
        grad.addColorStop(1, "rgba(" + rb.rgb + ", 0)");
        ctx.fillStyle = grad;
        ctx.fill();

        // Vertical auroral curtain rays for genuine arctic atmosphere
        ctx.strokeStyle = "rgba(" + rb.rgb + ", " + (rb.alpha * 0.42).toFixed(3) + ")";
        ctx.lineWidth = 1.4;
        for (let rx = 40; rx < w; rx += 54) {
          const wave =
            Math.sin(rx * rb.freq + this.time * rb.speed + camX * 0.0007 + idx * 1.4) * rb.amp +
            Math.cos(rx * rb.freq * 1.9 - this.time * 0.26) * (rb.amp * 0.42);
          const baseY = rb.yBase + wave;
          const rayH = 38 + (Math.sin(rx * 0.03 + this.time * 0.9 + idx) * 0.5 + 0.5) * (rb.height * 0.65);
          ctx.beginPath();
          ctx.moveTo(rx, baseY);
          ctx.lineTo(rx - 7, baseY - rayH);
          ctx.stroke();
        }
      });
      ctx.restore();
    }

    _renderPeaks(ctx, peaks, offset, vw, baseY, fill, rimColor) {
      ctx.save();
      for (let i = 0; i < peaks.length; i++) {
        const pk = peaks[i];
        const x = pk.x - offset;
        if (x + pk.w < -40 || x > vw + 40) continue;
        const apexX = x + pk.w * pk.ridgeOffset;
        const apexY = baseY - pk.h;

        // Shadow face
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(x, WORLD_HEIGHT + 20);
        ctx.lineTo(x, baseY);
        ctx.lineTo(apexX, apexY);
        ctx.lineTo(x + pk.w, baseY);
        ctx.lineTo(x + pk.w, WORLD_HEIGHT + 20);
        ctx.closePath();
        ctx.fill();

        // Moonlit pale-ice right snow facet
        ctx.fillStyle = rimColor;
        ctx.beginPath();
        ctx.moveTo(apexX, apexY);
        ctx.lineTo(x + pk.w, baseY);
        ctx.lineTo(apexX + pk.w * 0.16, baseY);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    _renderCables(ctx) {
      ctx.save();
      const anchors = [
        { x: 195, y: 256, lit: true },
        ...this.world.beacons.map((b) => ({ x: b.x, y: b.y - 54, lit: b.lit }))
      ];

      for (let i = 0; i < anchors.length - 1; i++) {
        const a = anchors[i];
        const b = anchors[i + 1];
        const midX = (a.x + b.x) * 0.5;
        const sag = 34 + Math.sin(this.time * 1.4 + i) * 3;
        const midY = Math.max(a.y, b.y) + sag;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(midX, midY, b.x, b.y);
        if (a.lit && b.lit) {
          ctx.strokeStyle = "rgba(255, 168, 56, 0.72)";
          ctx.lineWidth = 2;
        } else if (a.lit) {
          ctx.strokeStyle = "rgba(182, 220, 255, 0.34)";
          ctx.lineWidth = 1.4;
        } else {
          ctx.strokeStyle = "rgba(130, 175, 220, 0.18)";
          ctx.lineWidth = 1.2;
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    _renderUpdrafts(ctx) {
      ctx.save();
      for (let i = 0; i < this.world.updrafts.length; i++) {
        const u = this.world.updrafts[i];
        const midX = u.x + u.w * 0.5;
        // Tapered natural wind funnel (no boxy rectangle silhouette)
        const grad = ctx.createLinearGradient(0, u.y + u.h, 0, u.y);
        grad.addColorStop(0, "rgba(154, 220, 255, 0.22)");
        grad.addColorStop(0.55, "rgba(148, 214, 255, 0.08)");
        grad.addColorStop(1, "rgba(148, 214, 255, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(midX - u.w * 0.28, u.y + u.h);
        ctx.quadraticCurveTo(midX - u.w * 0.52, u.y + u.h * 0.45, midX - u.w * 0.62, u.y);
        ctx.lineTo(midX + u.w * 0.62, u.y);
        ctx.quadraticCurveTo(midX + u.w * 0.52, u.y + u.h * 0.45, midX + u.w * 0.28, u.y + u.h);
        ctx.closePath();
        ctx.fill();

        // Swirling upward pale-ice streamlines
        ctx.lineCap = "round";
        for (let r = 0; r < 5; r++) {
          const prog = (this.time * 0.8 + r * 0.21) % 1;
          const ry = u.y + u.h - prog * u.h;
          const sway = Math.sin(this.time * 3.8 + r * 1.4 + prog * 4) * (10 + prog * 14);
          const rx = midX + (r - 2) * 11 + sway * 0.55;
          const alpha = Math.sin(prog * Math.PI) * 0.55;
          ctx.strokeStyle = "rgba(214, 240, 255, " + alpha.toFixed(3) + ")";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.quadraticCurveTo(rx + sway * 0.3, ry - 18, rx - sway * 0.2, ry - 36);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    _renderPylons(ctx) {
      ctx.save();
      for (let i = 0; i < this.world.pylons.length; i++) {
        const py = this.world.pylons[i];
        const topY = py.y - py.h;

        // Tapered steel lattice silhouette
        ctx.strokeStyle = "#1c3350";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(py.x - 14, py.y);
        ctx.lineTo(py.x - 4, topY);
        ctx.lineTo(py.x + 4, topY);
        ctx.lineTo(py.x + 14, py.y);
        ctx.stroke();

        // Cross-bracing
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = "rgba(130, 178, 224, 0.28)";
        for (let step = 22; step < py.h - 10; step += 26) {
          const t = step / py.h;
          const halfW = lerp(14, 4, t);
          ctx.beginPath();
          ctx.moveTo(py.x - halfW, py.y - step);
          ctx.lineTo(py.x + halfW, py.y - step - 14);
          ctx.moveTo(py.x + halfW, py.y - step);
          ctx.lineTo(py.x - halfW, py.y - step - 14);
          ctx.stroke();
        }

        // Cross-arm
        ctx.strokeStyle = "#2b4a6e";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(py.x - 16, topY + 12);
        ctx.lineTo(py.x + 16, topY + 12);
        ctx.stroke();

        // Warm lit Base Outpost Lamp (gives Frame 0 immediate warm focal accent)
        if (py.lit) {
          const pulse = 0.88 + 0.12 * Math.sin(this.time * 3.1);
          const glow = ctx.createRadialGradient(py.x, topY + 4, 2, py.x, topY + 4, 92 * pulse);
          glow.addColorStop(0, "rgba(255, 196, 102, 0.65)");
          glow.addColorStop(0.35, "rgba(245, 158, 11, 0.22)");
          glow.addColorStop(1, "rgba(245, 158, 11, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(py.x, topY + 4, 92 * pulse, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffe6b3";
          ctx.beginPath();
          ctx.arc(py.x, topY + 4, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    _renderPlatforms(ctx, camX, vw) {
      ctx.save();
      for (let i = 0; i < this.world.platforms.length; i++) {
        const pl = this.world.platforms[i];
        if (pl.x + pl.w < camX - 40 || pl.x > camX + vw + 40) continue;

        // Cliff body gradient
        const bodyGrad = ctx.createLinearGradient(0, pl.y, 0, pl.y + Math.min(pl.h, 190));
        if (pl.type === "bridge") {
          bodyGrad.addColorStop(0, "#1c3350");
          bodyGrad.addColorStop(1, "#0b1626");
        } else {
          bodyGrad.addColorStop(0, "#132640");
          bodyGrad.addColorStop(0.28, "#0d1b30");
          bodyGrad.addColorStop(1, "#070f1c");
        }

        // Faceted jagged glacial crag silhouette
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.moveTo(pl.x, pl.y + 8);
        ctx.lineTo(pl.x + 8, pl.y);
        ctx.lineTo(pl.x + pl.w - 8, pl.y);
        ctx.lineTo(pl.x + pl.w, pl.y + 8);
        if (pl.type === "bridge") {
          ctx.lineTo(pl.x + pl.w - 14, pl.y + pl.h);
          ctx.lineTo(pl.x + pl.w * 0.68, pl.y + pl.h - 6);
          ctx.lineTo(pl.x + pl.w * 0.5, pl.y + pl.h + 4);
          ctx.lineTo(pl.x + pl.w * 0.3, pl.y + pl.h - 5);
          ctx.lineTo(pl.x + 14, pl.y + pl.h);
        } else {
          ctx.lineTo(pl.x + pl.w + 6, pl.y + 52);
          ctx.lineTo(pl.x + pl.w - 7, pl.y + 115);
          ctx.lineTo(pl.x + pl.w + 4, pl.y + pl.h);
          ctx.lineTo(pl.x - 4, pl.y + pl.h);
          ctx.lineTo(pl.x + 8, pl.y + 128);
          ctx.lineTo(pl.x - 6, pl.y + 56);
        }
        ctx.closePath();
        ctx.fill();

        // Sculpted glacial rock facets (lit pale-ice edge + deep shadow plane)
        ctx.fillStyle = "rgba(164, 214, 255, 0.065)";
        ctx.beginPath();
        ctx.moveTo(pl.x + 12, pl.y + 5);
        ctx.lineTo(pl.x + pl.w * 0.48, pl.y + 5);
        ctx.lineTo(pl.x + pl.w * 0.28, pl.y + Math.min(pl.h, 118));
        ctx.lineTo(pl.x + 6, pl.y + Math.min(pl.h, 76));
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "rgba(5, 11, 22, 0.38)";
        ctx.beginPath();
        ctx.moveTo(pl.x + pl.w * 0.56, pl.y + 6);
        ctx.lineTo(pl.x + pl.w - 4, pl.y + 6);
        ctx.lineTo(pl.x + pl.w - 6, pl.y + Math.min(pl.h, 130));
        ctx.lineTo(pl.x + pl.w * 0.72, pl.y + Math.min(pl.h, 88));
        ctx.closePath();
        ctx.fill();

        // Crisp pale-ice snow crust along runnable top edge
        ctx.fillStyle = "#d2ecff";
        ctx.beginPath();
        ctx.moveTo(pl.x + 8, pl.y);
        ctx.lineTo(pl.x + pl.w - 8, pl.y);
        ctx.lineTo(pl.x + pl.w - 1, pl.y + 5);
        ctx.lineTo(pl.x + 1, pl.y + 5);
        ctx.closePath();
        ctx.fill();

        // Subtle ice rim specular glow
        ctx.fillStyle = "rgba(176, 224, 255, 0.24)";
        ctx.fillRect(pl.x + 4, pl.y + 5, pl.w - 8, 5);
      }
      ctx.restore();
    }

    _renderBeacons(ctx) {
      ctx.save();
      for (let i = 0; i < this.world.beacons.length; i++) {
        const b = this.world.beacons[i];
        const baseY = b.y;
        const headY = baseY - 46;

        // Volumetric amber light cone when lit (and soft pilot halo when unlit so player spots targets instantly)
        if (b.lit) {
          const pulse = 0.92 + 0.08 * Math.sin(b.pulse);
          // Upward atmospheric light beam
          const beam = ctx.createLinearGradient(0, headY, 0, headY - 210);
          beam.addColorStop(0, "rgba(255, 166, 48, 0.34)");
          beam.addColorStop(0.55, "rgba(245, 158, 11, 0.1)");
          beam.addColorStop(1, "rgba(245, 158, 11, 0)");
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(b.x - 10, headY);
          ctx.lineTo(b.x + 10, headY);
          ctx.lineTo(b.x + 54, headY - 210);
          ctx.lineTo(b.x - 54, headY - 210);
          ctx.closePath();
          ctx.fill();

          // Warm radial cliff wash
          const wash = ctx.createRadialGradient(b.x, headY, 4, b.x, headY, 128 * pulse);
          wash.addColorStop(0, "rgba(255, 206, 118, 0.72)");
          wash.addColorStop(0.32, "rgba(245, 158, 11, 0.28)");
          wash.addColorStop(1, "rgba(245, 158, 11, 0)");
          ctx.fillStyle = wash;
          ctx.beginPath();
          ctx.arc(b.x, headY, 128 * pulse, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Warm amber standby pulse so unlit Relay 01 reads vividly at Frame 0
          const standby = 0.78 + 0.22 * Math.sin(this.time * 2.4 + i);
          const halo = ctx.createRadialGradient(b.x, headY, 2, b.x, headY, 54 * standby);
          halo.addColorStop(0, "rgba(255, 164, 52, 0.42)");
          halo.addColorStop(0.5, "rgba(245, 158, 11, 0.12)");
          halo.addColorStop(1, "rgba(245, 158, 11, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(b.x, headY, 54 * standby, 0, Math.PI * 2);
          ctx.fill();
        }

        // Warm amber snow-surface bounce reflection directly under beacon
        const snowGlowW = b.lit ? 76 : 42;
        const snowGrad = ctx.createLinearGradient(b.x - snowGlowW, baseY, b.x + snowGlowW, baseY);
        snowGrad.addColorStop(0, "rgba(245, 158, 11, 0)");
        snowGrad.addColorStop(0.5, b.lit ? "rgba(255, 196, 98, 0.9)" : "rgba(255, 168, 58, 0.48)");
        snowGrad.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = snowGrad;
        ctx.fillRect(b.x - snowGlowW, baseY, snowGlowW * 2, 5);

        // Anchor guy-wires
        ctx.strokeStyle = b.lit ? "rgba(255, 186, 90, 0.34)" : "rgba(130, 175, 220, 0.24)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(b.x - 24, baseY);
        ctx.lineTo(b.x - 4, headY + 12);
        ctx.moveTo(b.x + 24, baseY);
        ctx.lineTo(b.x + 4, headY + 12);
        ctx.stroke();

        // Beacon tower mast
        ctx.fillStyle = "#0e1d32";
        ctx.beginPath();
        ctx.moveTo(b.x - 11, baseY);
        ctx.lineTo(b.x - 5, headY + 6);
        ctx.lineTo(b.x + 5, headY + 6);
        ctx.lineTo(b.x + 11, baseY);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = b.lit ? "#ffba5a" : "#6b93bc";
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Lantern housing diamond
        ctx.fillStyle = b.lit ? "#fff0c4" : "#ff9f2e";
        ctx.beginPath();
        ctx.moveTo(b.x, headY - 12);
        ctx.lineTo(b.x + 8, headY);
        ctx.lineTo(b.x, headY + 10);
        ctx.lineTo(b.x - 8, headY);
        ctx.closePath();
        ctx.fill();

        // Crisp antenna spire above lantern
        ctx.strokeStyle = b.lit ? "#ffd89b" : "#9dc4e8";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(b.x, headY - 12);
        ctx.lineTo(b.x, headY - 26);
        ctx.stroke();
      }
      ctx.restore();
    }

    _renderPlayer(ctx) {
      const p = this.player;
      const cx = p.x + p.w * 0.5;
      const cy = p.y + p.h * 0.5;

      ctx.save();

      // Subtle warm personal lantern aura around courier
      const aura = ctx.createRadialGradient(cx, cy - 2, 3, cx, cy - 2, 54);
      aura.addColorStop(0, "rgba(255, 174, 66, 0.28)");
      aura.addColorStop(0.5, "rgba(154, 214, 255, 0.1)");
      aura.addColorStop(1, "rgba(10, 20, 38, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy - 2, 54, 0, Math.PI * 2);
      ctx.fill();

      // Verlet Amber Scarf (drawn behind cloak)
      ctx.beginPath();
      ctx.moveTo(p.scarf[0].x, p.scarf[0].y);
      for (let i = 1; i < p.scarf.length; i++) {
        ctx.lineTo(p.scarf[i].x, p.scarf[i].y);
      }
      ctx.strokeStyle = p.dashAvailable ? "#f59e0b" : "#8ec5ec";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      ctx.strokeStyle = p.dashAvailable ? "#ffd68a" : "#d8efff";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Transform around feet for squash & stretch (slightly larger sculpted courier silhouette)
      ctx.translate(cx, p.y + p.h);
      ctx.scale(p.squashX * p.facing * 1.14, p.squashY * 1.14);

      // Animated stride legs
      const stride = p.onGround ? Math.sin(p.runCycle) * 5.5 : 4.5;
      ctx.strokeStyle = "#d9ecff";
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-2, -10);
      ctx.lineTo(-2 + stride, -1);
      ctx.moveTo(2, -10);
      ctx.lineTo(2 - stride, -1);
      ctx.stroke();

      // Parka / Arctic Cloak silhouette
      ctx.fillStyle = "#0b1628";
      ctx.strokeStyle = "#b8dcff";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-8, -8);
      ctx.lineTo(-5, -24);
      ctx.lineTo(5, -24);
      ctx.lineTo(8, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Thermal pack on back (glows amber when dash ready)
      ctx.fillStyle = p.dashAvailable ? "#ff9b26" : "#4b7198";
      ctx.fillRect(-8, -21, 3.5, 9);

      // Hood & Helmet
      ctx.fillStyle = "#10203a";
      ctx.beginPath();
      ctx.arc(0.5, -27.5, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#cfe8ff";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Luminous Pale-Ice Visor
      ctx.fillStyle = "#e8f6ff";
      ctx.fillRect(1.5, -29.5, 5.2, 3.2);

      ctx.restore();
    }

    _renderParticles(ctx) {
      ctx.save();
      for (let i = 0; i < this.rings.length; i++) {
        const rg = this.rings[i];
        ctx.strokeStyle = "rgba(255, 184, 77, " + clamp(rg.alpha, 0, 1).toFixed(3) + ")";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < this.particles.length; i++) {
        const pt = this.particles[i];
        const a = clamp(pt.life / pt.maxLife, 0, 1);
        ctx.globalAlpha = a;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    _renderSnow(ctx, vw) {
      ctx.save();
      for (let i = 0; i < this.world.snow.length; i++) {
        const s = this.world.snow[i];
        const sx = ((s.x - this.camera.x * 0.55 * s.depth) % (vw + 60) + (vw + 60)) % (vw + 60) - 30;
        ctx.fillStyle = "rgba(218, 238, 255, " + (0.2 + s.depth * 0.42).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(sx, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _emitState() {
      this.onStateChange(this.getTelemetry());
    }
  }

  window.FrostlineEngine = FrostlineEngine;
})();
