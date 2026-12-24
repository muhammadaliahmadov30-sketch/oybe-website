/* =========================================================
   OYBE WEBSITE — Interactive Engine, Music Synth & FX
   ========================================================= */

(() => {
  "use strict";

  // Easy config — customize anything right here!
  const CONFIG = {
    robloxUsername: "oybe3333",
    // If you know your numeric Roblox User ID, set it here (e.g., "123456789")
    // to link directly to roblox.com/users/<ID>/profile
    robloxUserId: "",
    // Drop a file named "music.mp3" next to index.html to play it automatically!
    externalMusicFile: "music.mp3",
    bioLines: [
      "Oybe website",
      "Roblox • YouTube • Telegram • Discord",
      "@oybe3333 — welcome in ✨",
      "vip_oybeRBX • stay tuned"
    ],
    baseViews: 1337,
    defaultTheme: "obsidian"
  };

  // Elements
  const body = document.body;
  const welcomeOverlay = document.getElementById("welcomeOverlay");
  const bgImage = document.getElementById("bgImage");
  const cardPerspective = document.getElementById("cardPerspective");
  const profileCard = document.getElementById("profileCard");
  const cardSheen = document.getElementById("cardSheen");
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  const fxCanvas = document.getElementById("fxCanvas");
  const fxCtx = fxCanvas.getContext("2d");
  const fxToggleBtn = document.getElementById("fxToggleBtn");
  const fxLabel = document.getElementById("fxLabel");
  const muteBtn = document.getElementById("muteBtn");
  const iconVolOn = document.getElementById("iconVolOn");
  const iconVolOff = document.getElementById("iconVolOff");
  const volumeSlider = document.getElementById("volumeSlider");
  const typewriterText = document.getElementById("typewriterText");
  const viewCountEl = document.getElementById("viewCount");
  const toastEl = document.getElementById("toast");
  const robloxIconLink = document.getElementById("robloxIconLink");
  const robloxCardLink = document.getElementById("robloxCardLink");
  const bannerEq = document.getElementById("bannerEq");
  const playerVinyl = document.getElementById("playerVinyl");
  const trackTitleEl = document.getElementById("trackTitle");
  const trackArtistEl = document.getElementById("trackArtist");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const prevTrackBtn = document.getElementById("prevTrackBtn");
  const nextTrackBtn = document.getElementById("nextTrackBtn");
  const iconPlay = document.getElementById("iconPlay");
  const iconPause = document.getElementById("iconPause");
  const visualizerCanvas = document.getElementById("visualizer");
  const vCtx = visualizerCanvas.getContext("2d");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");
  const timeCurrentEl = document.getElementById("timeCurrent");
  const timeTotalEl = document.getElementById("timeTotal");
  const mp3Input = document.getElementById("mp3Input");
  const externalAudio = document.getElementById("externalAudio");

  // Apply Roblox URL (direct numeric profile if configured, else username search)
  const robloxUrl = CONFIG.robloxUserId
    ? `https://www.roblox.com/users/${CONFIG.robloxUserId}/profile`
    : `https://www.roblox.com/search/users?keyword=${encodeURIComponent(CONFIG.robloxUsername)}`;
  robloxIconLink.href = robloxUrl;
  robloxCardLink.href = robloxUrl;

  // Initial lock so Welcome sits cleanly on top
  body.classList.add("locked");

  /* =========================================================
     Toast helper
     ========================================================= */
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  /* =========================================================
     Copy buttons
     ========================================================= */
  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || CONFIG.robloxUsername;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(`Copied: ${value}`);
      }
    });
  });

  /* =========================================================
     View Counter (localStorage + animated roll-up)
     ========================================================= */
  let views = CONFIG.baseViews;
  try {
    const saved = parseInt(localStorage.getItem("oybe_views") || "0", 10);
    views = Math.max(CONFIG.baseViews, saved) + 1;
    localStorage.setItem("oybe_views", String(views));
  } catch {
    views = CONFIG.baseViews + 1;
  }

  function animateViews() {
    const start = Math.max(0, views - 140);
    const duration = 1100;
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(start + (views - start) * eased);
      viewCountEl.textContent = current.toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* =========================================================
     Typewriter bio
     ========================================================= */
  let bioIdx = 0;
  let charIdx = CONFIG.bioLines[0].length;
  let deleting = false;
  let bioStarted = false;

  function tickTypewriter() {
    const line = CONFIG.bioLines[bioIdx];
    if (!deleting) {
      charIdx++;
      typewriterText.textContent = line.slice(0, charIdx);
      if (charIdx >= line.length) {
        deleting = true;
        setTimeout(tickTypewriter, 2000);
        return;
      }
      setTimeout(tickTypewriter, 52 + Math.random() * 38);
    } else {
      charIdx--;
      typewriterText.textContent = line.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        bioIdx = (bioIdx + 1) % CONFIG.bioLines.length;
        setTimeout(tickTypewriter, 320);
        return;
      }
      setTimeout(tickTypewriter, 26);
    }
  }

  /* =========================================================
     Theme Switcher
     ========================================================= */
  const themes = ["obsidian", "violet", "cyan", "crimson"];
  const themeNames = {
    obsidian: "Obsidian Silver",
    violet: "Neon Violet",
    cyan: "Cyber Cyan",
    crimson: "Crimson Night"
  };

  function setTheme(name, notify = false) {
    const valid = themes.includes(name) ? name : CONFIG.defaultTheme;
    document.documentElement.setAttribute("data-theme", valid);
    document.querySelectorAll(".theme-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.getAttribute("data-theme-pick") === valid);
    });
    try {
      localStorage.setItem("oybe_theme", valid);
    } catch {}
    if (notify) showToast(`Theme: ${themeNames[valid]}`);
  }

  try {
    setTheme(localStorage.getItem("oybe_theme") || CONFIG.defaultTheme);
  } catch {
    setTheme(CONFIG.defaultTheme);
  }

  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.addEventListener("click", () => setTheme(dot.getAttribute("data-theme-pick"), true));
  });

  function cycleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "obsidian";
    const next = themes[(themes.indexOf(current) + 1) % themes.length];
    setTheme(next, true);
  }

  /* =========================================================
     Custom Cursor + Trail Particles + 3D Tilt + Parallax
     ========================================================= */
  const isPointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  const trails = [];

  if (isPointerFine) {
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursorDot.style.opacity = "1";
      cursorRing.style.opacity = "1";
      cursorDot.style.left = mx + "px";
      cursorDot.style.top = my + "px";

      // Background parallax drift
      const nx = (mx / window.innerWidth - 0.5) * 2;
      const ny = (my / window.innerHeight - 0.5) * 2;
      bgImage.style.backgroundPosition = `${50 + nx * 2.2}% ${50 + ny * 2.2}%`;

      // Add cursor stardust trail
      if (Math.random() < 0.45) {
        trails.push({
          x: mx,
          y: my,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6 - 0.2,
          r: Math.random() * 2 + 0.8,
          a: 0.75
        });
      }
    });

    document.addEventListener("mouseleave", () => {
      cursorDot.style.opacity = "0";
      cursorRing.style.opacity = "0";
    });

    // Hover state for interactive controls
    document.querySelectorAll("a, button, label, input, .progress-bar").forEach((el) => {
      el.addEventListener("mouseenter", () => cursorRing.classList.add("active"));
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("active"));
    });

    // Smooth lagging ring
    (function loopCursor() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cursorRing.style.left = rx + "px";
      cursorRing.style.top = ry + "px";
      requestAnimationFrame(loopCursor);
    })();

    // 3D card tilt + specular sheen
    cardPerspective.addEventListener("mousemove", (e) => {
      const rect = profileCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) - 0.5;
      const py = (y / rect.height) - 0.5;
      profileCard.style.transform = `rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg)`;
      cardSheen.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      cardSheen.style.setProperty("--my", `${(y / rect.height) * 100}%`);
    });

    cardPerspective.addEventListener("mouseleave", () => {
      profileCard.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* =========================================================
     Background Canvas Effects (Stars / Snow / Rain)
     ========================================================= */
  const fxModes = ["Stars", "Snow", "Rain"];
  let fxModeIndex = 0;
  let cw = 0;
  let ch = 0;
  let particles = [];

  function resizeFx() {
    cw = fxCanvas.width = window.innerWidth;
    ch = fxCanvas.height = window.innerHeight;
    initParticles();
  }

  function initParticles() {
    const mode = fxModes[fxModeIndex];
    const count = mode === "Rain" ? 130 : mode === "Snow" ? 95 : 70;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * cw,
      y: Math.random() * ch,
      r: mode === "Stars" ? Math.random() * 1.9 + 0.5 : Math.random() * 2.6 + 1,
      vx: mode === "Rain" ? -1.4 : (Math.random() - 0.5) * 0.45,
      vy: mode === "Rain" ? Math.random() * 9 + 11 : mode === "Snow" ? Math.random() * 1.6 + 0.7 : (Math.random() - 0.5) * 0.32,
      a: Math.random() * 0.65 + 0.2,
      len: Math.random() * 16 + 12
    }));
  }

  function getAccentRGB() {
    return getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || "229, 231, 235";
  }

  function renderFx() {
    fxCtx.clearRect(0, 0, cw, ch);
    const rgb = getAccentRGB();
    const mode = fxModes[fxModeIndex];

    // Draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (mode === "Stars") {
        if (p.x < 0) p.x = cw;
        if (p.x > cw) p.x = 0;
        if (p.y < 0) p.y = ch;
        if (p.y > ch) p.y = 0;

        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        fxCtx.fillStyle = `rgba(${rgb}, ${p.a})`;
        fxCtx.fill();

        // Subtle connecting lines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 13500) {
            fxCtx.beginPath();
            fxCtx.moveTo(p.x, p.y);
            fxCtx.lineTo(q.x, q.y);
            fxCtx.strokeStyle = `rgba(${rgb}, ${(1 - dist / 13500) * 0.14})`;
            fxCtx.lineWidth = 0.7;
            fxCtx.stroke();
          }
        }
      } else if (mode === "Snow") {
        p.x += Math.sin(p.y * 0.014 + i) * 0.35;
        if (p.y > ch + 6) { p.y = -6; p.x = Math.random() * cw; }
        if (p.x < -6) p.x = cw + 6;
        if (p.x > cw + 6) p.x = -6;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        fxCtx.fillStyle = `rgba(245, 248, 255, ${p.a * 0.85})`;
        fxCtx.fill();
      } else {
        if (p.y > ch + 20) { p.y = -20; p.x = Math.random() * (cw + 120); }
        fxCtx.beginPath();
        fxCtx.moveTo(p.x, p.y);
        fxCtx.lineTo(p.x - p.vx * 1.4, p.y - p.len);
        fxCtx.strokeStyle = `rgba(${rgb}, ${p.a * 0.45})`;
        fxCtx.lineWidth = 1;
        fxCtx.stroke();
      }
    }

    // Cursor stardust trail
    for (let i = trails.length - 1; i >= 0; i--) {
      const t = trails[i];
      t.x += t.vx;
      t.y += t.vy;
      t.a -= 0.022;
      if (t.a <= 0) {
        trails.splice(i, 1);
        continue;
      }
      fxCtx.beginPath();
      fxCtx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      fxCtx.fillStyle = `rgba(${rgb}, ${t.a})`;
      fxCtx.fill();
    }

    requestAnimationFrame(renderFx);
  }

  fxToggleBtn.addEventListener("click", () => {
    fxModeIndex = (fxModeIndex + 1) % fxModes.length;
    fxLabel.textContent = fxModes[fxModeIndex];
    initParticles();
    showToast(`Effect: ${fxModes[fxModeIndex]}`);
  });

  window.addEventListener("resize", resizeFx);
  resizeFx();
  renderFx();

  /* =========================================================
     Music Engine: Built-in Web Audio Synth Tracks + MP3 Support
     ========================================================= */
  const TRACKS = [
    {
      title: "Midnight Phonk",
      artist: "Oybe Sound • Dark Drift",
      bpm: 120,
      scale: [220, 261.63, 293.66, 329.63, 392.0, 440, 523.25], // A minor pentatonic
      bass: [55, 55, 55, 55, 43.65, 43.65, 49, 49],
      melody: [0, null, 3, 2, null, 4, 3, null, 2, null, 1, 0, null, 2, 1, null],
      style: "phonk"
    },
    {
      title: "Obsidian Drift",
      artist: "Oybe Sound • Night Synth",
      bpm: 102,
      scale: [196, 233.08, 261.63, 293.66, 349.23, 392, 466.16], // G minor
      bass: [49, 49, 58.27, 58.27, 43.65, 43.65, 55, 55],
      melody: [0, 2, 4, 5, 4, 2, 3, 1, 0, 2, 4, 6, 5, 4, 2, null],
      style: "synth"
    },
    {
      title: "Velvet Night",
      artist: "Oybe Sound • Chill Lo-Fi",
      bpm: 84,
      scale: [261.63, 311.13, 349.23, 392.0, 466.16, 523.25], // C minor 7
      bass: [65.41, 65.41, 58.27, 58.27, 51.91, 51.91, 49, 49],
      melody: [4, null, 3, null, 2, 1, null, 0, 2, null, 3, null, 5, null, 3, 2],
      style: "lofi"
    }
  ];

  let audioCtx = null;
  let masterGain = null;
  let analyser = null;
  let freqData = null;
  let stepTimer = null;
  let noiseBuffer = null;
  let extSourceNode = null;

  let currentTrackIndex = 0;
  let stepIndex = 0;
  let isPlaying = false;
  let isMuted = false;
  let volume = 0.65;
  let useExternalAudio = false;
  let externalTrackName = "";
  let synthStartTime = 0;
  let hasEntered = false;

  function ensureAudioContext() {
    if (audioCtx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AC();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = isMuted ? 0 : volume;
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.82;
    freqData = new Uint8Array(analyser.frequencyBinCount);

    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);

    // Reusable white noise buffer for snare/hi-hat
    const len = audioCtx.sampleRate * 0.5;
    noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  function connectExternalElement() {
    ensureAudioContext();
    if (!extSourceNode) {
      extSourceNode = audioCtx.createMediaElementSource(externalAudio);
      extSourceNode.connect(masterGain);
    }
  }

  function updateVolumeUI() {
    const eff = isMuted ? 0 : volume;
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(eff, audioCtx.currentTime, 0.03);
    }
    externalAudio.volume = eff;
    iconVolOn.classList.toggle("hidden", isMuted || volume === 0);
    iconVolOff.classList.toggle("hidden", !(isMuted || volume === 0));
  }

  function updatePlayingUI() {
    iconPlay.classList.toggle("hidden", isPlaying);
    iconPause.classList.toggle("hidden", !isPlaying);
    playerVinyl.classList.toggle("spinning", isPlaying);
    bannerEq.classList.toggle("playing", isPlaying);
  }

  function setTrackMeta(title, artist) {
    trackTitleEl.textContent = title;
    trackArtistEl.textContent = artist;
  }

  // Synth instruments
  function playKick(time, strength = 0.55) {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(135, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);
    g.gain.setValueAtTime(strength, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.28);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(time);
    osc.stop(time + 0.3);
  }

  function playHat(time, amp = 0.06, decay = 0.045) {
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const hp = audioCtx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 7200;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(amp, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + decay);
    src.connect(hp);
    hp.connect(g);
    g.connect(masterGain);
    src.start(time);
    src.stop(time + decay + 0.02);
  }

  function playSnare(time, amp = 0.16) {
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1850;
    bp.Q.value = 1.2;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(amp, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);
    src.start(time);
    src.stop(time + 0.16);
  }

  function playBass(time, freq, dur, style) {
    const osc = audioCtx.createOscillator();
    const lp = audioCtx.createBiquadFilter();
    const g = audioCtx.createGain();
    osc.type = style === "lofi" ? "triangle" : "sawtooth";
    osc.frequency.setValueAtTime(freq, time);
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(style === "phonk" ? 290 : style === "synth" ? 420 : 240, time);
    lp.Q.value = 3;
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(style === "phonk" ? 0.28 : 0.22, time + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(lp);
    lp.connect(g);
    g.connect(masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  function playLead(time, freq, dur, style) {
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const lp = audioCtx.createBiquadFilter();
    const g = audioCtx.createGain();

    if (style === "phonk") {
      // Moody dark cowbell-inspired dual square
      osc.type = "square";
      osc2.type = "triangle";
      osc.frequency.setValueAtTime(freq * 1.0, time);
      osc2.frequency.setValueAtTime(freq * 1.498, time);
      lp.frequency.setValueAtTime(1650, time);
      lp.frequency.exponentialRampToValueAtTime(520, time + dur);
    } else if (style === "synth") {
      osc.type = "sawtooth";
      osc2.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, time);
      osc2.frequency.setValueAtTime(freq * 1.006, time);
      lp.frequency.setValueAtTime(1400, time);
      lp.frequency.exponentialRampToValueAtTime(380, time + dur);
    } else {
      osc.type = "sine";
      osc2.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);
      osc2.frequency.setValueAtTime(freq * 0.5, time);
      lp.frequency.setValueAtTime(920, time);
    }

    lp.type = "lowpass";
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(style === "phonk" ? 0.095 : 0.11, time + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(lp);
    osc2.connect(lp);
    lp.connect(g);
    g.connect(masterGain);
    osc.start(time);
    osc2.start(time);
    osc.stop(time + dur + 0.04);
    osc2.stop(time + dur + 0.04);
  }

  function playPad(time, baseFreq, dur) {
    [1, 1.189, 1.498].forEach((ratio) => {
      const osc = audioCtx.createOscillator();
      const lp = audioCtx.createBiquadFilter();
      const g = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(baseFreq * ratio, time);
      lp.type = "lowpass";
      lp.frequency.value = 620;
      g.gain.setValueAtTime(0.001, time);
      g.gain.linearRampToValueAtTime(0.042, time + dur * 0.25);
      g.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(lp);
      lp.connect(g);
      g.connect(masterGain);
      osc.start(time);
      osc.stop(time + dur + 0.05);
    });
  }

  function tickSynth() {
    if (!isPlaying || useExternalAudio) return;
    const t = audioCtx.currentTime + 0.02;
    const track = TRACKS[currentTrackIndex];
    const stepDur = (60 / track.bpm) / 2; // 8th notes
    const s = stepIndex % 16;

    // Kick pattern
    if (track.style === "phonk" && (s === 0 || s === 3 || s === 8 || s === 10)) playKick(t, 0.56);
    else if (track.style === "synth" && (s % 4 === 0)) playKick(t, 0.48);
    else if (track.style === "lofi" && (s === 0 || s === 7 || s === 10)) playKick(t, 0.36);

    // Snare on 4 & 12
    if (s === 4 || s === 12) playSnare(t, track.style === "lofi" ? 0.1 : 0.16);

    // Hats
    if (track.style === "phonk") playHat(t, s % 2 === 0 ? 0.07 : 0.04, 0.04);
    else if (s % 2 === 0) playHat(t, 0.045, 0.055);

    // Bass every 2 steps
    if (s % 2 === 0) {
      const bFreq = track.bass[Math.floor(s / 2) % track.bass.length];
      playBass(t, bFreq, stepDur * 1.9, track.style);
    }

    // Pad every 8 steps
    if (s === 0 || s === 8) {
      const pFreq = track.bass[Math.floor(s / 2)] * 4;
      playPad(t, pFreq, stepDur * 8);
    }

    // Lead melody
    const mNote = track.melody[s];
    if (mNote !== null && mNote !== undefined) {
      const freq = track.scale[mNote % track.scale.length];
      playLead(t, freq, stepDur * (track.style === "lofi" ? 2.1 : 1.15), track.style);
    }

    stepIndex++;
  }

  function startSynthLoop() {
    stopSynthLoop();
    const track = TRACKS[currentTrackIndex];
    const stepMs = ((60 / track.bpm) / 2) * 1000;
    setTrackMeta(track.title, track.artist);
    timeTotalEl.textContent = "LOOP";
    synthStartTime = performance.now();
    tickSynth();
    stepTimer = setInterval(tickSynth, stepMs);
  }

  function stopSynthLoop() {
    if (stepTimer) {
      clearInterval(stepTimer);
      stepTimer = null;
    }
  }

  async function startPlayback() {
    ensureAudioContext();
    if (audioCtx.state === "suspended") {
      try { await audioCtx.resume(); } catch {}
    }
    isPlaying = true;
    updateVolumeUI();
    updatePlayingUI();

    if (useExternalAudio) {
      stopSynthLoop();
      setTrackMeta(externalTrackName || "Custom Track", "Oybe Sound • MP3");
      try {
        await externalAudio.play();
      } catch {
        // Fallback to built-in synth if external fails
        useExternalAudio = false;
        startSynthLoop();
      }
    } else {
      externalAudio.pause();
      startSynthLoop();
    }
  }

  function pausePlayback() {
    isPlaying = false;
    stopSynthLoop();
    externalAudio.pause();
    updatePlayingUI();
  }

  function togglePlayback() {
    if (isPlaying) pausePlayback();
    else startPlayback();
  }

  function switchTrack(dir) {
    if (useExternalAudio) {
      useExternalAudio = false;
      externalAudio.pause();
    }
    currentTrackIndex = (currentTrackIndex + dir + TRACKS.length) % TRACKS.length;
    stepIndex = 0;
    const track = TRACKS[currentTrackIndex];
    setTrackMeta(track.title, track.artist);
    if (isPlaying) startSynthLoop();
    showToast(`Now playing: ${track.title}`);
  }

  // Try to detect a local "music.mp3" if the user dropped one in the folder
  function probeLocalMp3() {
    return new Promise((resolve) => {
      if (location.protocol === "file:") {
        resolve(false);
        return;
      }
      fetch(CONFIG.externalMusicFile, { method: "HEAD" })
        .then((res) => {
          if (res.ok && (res.headers.get("content-type") || "").includes("audio")) {
            externalAudio.src = CONFIG.externalMusicFile;
            externalTrackName = "Oybe Theme";
            useExternalAudio = true;
            resolve(true);
          } else resolve(false);
        })
        .catch(() => resolve(false));
    });
  }

  // Allow user to load any MP3 from their computer right in the player
  mp3Input.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    externalAudio.src = url;
    externalTrackName = file.name.replace(/\.[^/.]+$/, "");
    useExternalAudio = true;
    connectExternalElement();
    await startPlayback();
    showToast(`Loaded: ${externalTrackName}`);
  });

  // Progress bar seek (for MP3)
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  progressBar.addEventListener("click", (e) => {
    if (!useExternalAudio || !isFinite(externalAudio.duration)) return;
    const rect = progressBar.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    externalAudio.currentTime = p * externalAudio.duration;
  });

  // Player controls
  playPauseBtn.addEventListener("click", togglePlayback);
  prevTrackBtn.addEventListener("click", () => switchTrack(-1));
  nextTrackBtn.addEventListener("click", () => switchTrack(1));

  muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    updateVolumeUI();
    showToast(isMuted ? "Audio muted" : "Audio unmuted");
  });

  volumeSlider.addEventListener("input", (e) => {
    volume = Number(e.target.value) / 100;
    if (volume > 0 && isMuted) isMuted = false;
    updateVolumeUI();
  });

  // Real-time Visualizer Loop
  function drawVisualizer() {
    const w = visualizerCanvas.width;
    const h = visualizerCanvas.height;
    vCtx.clearRect(0, 0, w, h);

    const bars = 26;
    const gap = 4;
    const barW = (w - gap * (bars - 1)) / bars;
    const rgb = getAccentRGB();

    if (analyser && isPlaying) {
      analyser.getByteFrequencyData(freqData);
    }

    for (let i = 0; i < bars; i++) {
      let amp = 0.08;
      if (isPlaying && freqData) {
        const idx = Math.floor((i / bars) * (freqData.length * 0.78));
        amp = Math.max(0.1, freqData[idx] / 255);
      } else {
        amp = 0.08 + 0.04 * Math.sin(performance.now() * 0.003 + i * 0.4);
      }

      const bh = Math.max(3, amp * (h - 4));
      const x = i * (barW + gap);
      const y = h - bh;

      const grad = vCtx.createLinearGradient(0, y, 0, h);
      grad.addColorStop(0, `rgba(${rgb}, ${isPlaying ? 0.95 : 0.35})`);
      grad.addColorStop(1, `rgba(${rgb}, ${isPlaying ? 0.25 : 0.12})`);
      vCtx.fillStyle = grad;

      vCtx.beginPath();
      vCtx.roundRect(x, y, barW, bh, 3);
      vCtx.fill();
    }

    // Progress readout
    if (useExternalAudio && isFinite(externalAudio.duration) && externalAudio.duration > 0) {
      const pct = (externalAudio.currentTime / externalAudio.duration) * 100;
      progressFill.style.width = pct + "%";
      timeCurrentEl.textContent = fmtTime(externalAudio.currentTime);
      timeTotalEl.textContent = fmtTime(externalAudio.duration);
    } else if (isPlaying) {
      const elapsed = (performance.now() - synthStartTime) / 1000;
      const pct = ((stepIndex % 16) / 15) * 100;
      progressFill.style.width = pct + "%";
      timeCurrentEl.textContent = fmtTime(elapsed);
      timeTotalEl.textContent = "LOOP";
    }

    requestAnimationFrame(drawVisualizer);
  }
  drawVisualizer();

  /* =========================================================
     Welcome Enter Transition (unlocks audio automatically!)
     ========================================================= */
  async function enterSite() {
    if (hasEntered) return;
    hasEntered = true;

    welcomeOverlay.classList.add("entered");
    body.classList.remove("locked");
    body.classList.add("entered");

    animateViews();
    if (!bioStarted) {
      bioStarted = true;
      setTimeout(tickTypewriter, 1600);
    }

    // Check if local music.mp3 exists, otherwise launch built-in synth mix
    const foundMp3 = await probeLocalMp3();
    if (foundMp3) {
      try { connectExternalElement(); } catch {}
    }
    await startPlayback();
  }

  welcomeOverlay.addEventListener("click", enterSite);
  welcomeOverlay.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      enterSite();
    }
  });

  // Keyboard shortcuts once inside
  window.addEventListener("keydown", (e) => {
    if (!hasEntered) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterSite();
      }
      return;
    }
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    const k = e.key.toLowerCase();
    if (k === "m") {
      isMuted = !isMuted;
      updateVolumeUI();
      showToast(isMuted ? "Audio muted" : "Audio unmuted");
    } else if (k === " ") {
      e.preventDefault();
      togglePlayback();
    } else if (k === "n") {
      switchTrack(1);
    } else if (k === "t") {
      cycleTheme();
    }
  });

  // Initial track label
  setTrackMeta(TRACKS[0].title, TRACKS[0].artist);
  updateVolumeUI();
})();
