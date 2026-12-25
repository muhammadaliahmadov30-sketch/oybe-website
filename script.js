/* =========================================================
   OYBE WEBSITE — Ultra-Smooth Engine, 3s Silent Welcome,
   Pre-Rendered Aurora FX & YouTube Player API (4XnfqCHA6VQ)
   ========================================================= */

(() => {
  "use strict";

  const CONFIG = {
    robloxUsername: "oybe3333",
    robloxUserId: "", // Numeric Roblox ID bo'lsa yozing
    youtubeVideoId: "4XnfqCHA6VQ",
    autoEnterMs: 3000,
    bioLines: [
      "Oybe website",
      "vip_oybe • Roblox • YouTube",
      "@oybe3333 — welcome in ✨",
      "Telegram • Discord • YouTube"
    ],
    baseViews: 1337
  };

  // Elements
  const body = document.body;
  const welcomeOverlay = document.getElementById("welcomeOverlay");
  const cursorGlow = document.getElementById("cursorGlow");
  const cardPerspective = document.getElementById("cardPerspective");
  const profileCard = document.getElementById("profileCard");
  const cardSheen = document.getElementById("cardSheen");
  const fxCanvas = document.getElementById("fxCanvas");
  const fxCtx = fxCanvas.getContext("2d", { alpha: true });
  const fxToggleBtn = document.getElementById("fxToggleBtn");
  const fxLabel = document.getElementById("fxLabel");
  const soundPill = document.getElementById("soundPill");
  const tapSoundLabel = document.getElementById("tapSoundLabel");
  const muteBtn = document.getElementById("muteBtn");
  const iconVolOn = document.getElementById("iconVolOn");
  const iconVolOff = document.getElementById("iconVolOff");
  const volumeSlider = document.getElementById("volumeSlider");
  const typewriterText = document.getElementById("typewriterText");
  const viewCountEl = document.getElementById("viewCount");
  const liveClockEl = document.getElementById("liveClock");
  const toastEl = document.getElementById("toast");
  const robloxIconLink = document.getElementById("robloxIconLink");
  const robloxCardLink = document.getElementById("robloxCardLink");
  const bannerEq = document.getElementById("bannerEq");
  const playerCard = document.getElementById("playerCard");
  const ytThumbWrap = document.getElementById("ytThumbWrap");
  const toggleVideoBtn = document.getElementById("toggleVideoBtn");
  const trackTitleEl = document.getElementById("trackTitle");
  const trackArtistEl = document.getElementById("trackArtist");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const iconPlay = document.getElementById("iconPlay");
  const iconPause = document.getElementById("iconPause");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");
  const timeCurrentEl = document.getElementById("timeCurrent");
  const timeTotalEl = document.getElementById("timeTotal");

  // Roblox URL
  const robloxUrl = CONFIG.robloxUserId
    ? `https://www.roblox.com/users/${CONFIG.robloxUserId}/profile`
    : `https://www.roblox.com/search/users?keyword=${encodeURIComponent(CONFIG.robloxUsername)}`;
  robloxIconLink.href = robloxUrl;
  robloxCardLink.href = robloxUrl;

  body.classList.add("locked");

  /* =========================================================
     Live Clock
     ========================================================= */
  function updateClock() {
    const now = new Date();
    liveClockEl.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  }
  updateClock();
  setInterval(updateClock, 20000);

  /* =========================================================
     Toast
     ========================================================= */
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  /* =========================================================
     Copy Triggers
     ========================================================= */
  document.querySelectorAll(".copy-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || CONFIG.robloxUsername;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = value;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`Nusxalandi: ${value}`);
    });
  });

  /* =========================================================
     View Counter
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
    const start = Math.max(0, views - 90);
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / 950);
      viewCountEl.textContent = Math.round(start + (views - start) * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* =========================================================
     Typewriter Bio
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
        setTimeout(tickTypewriter, 2200);
        return;
      }
      setTimeout(tickTypewriter, 52 + Math.random() * 28);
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
  const themes = ["aurora", "violet", "silver", "crimson"];
  const themeNames = {
    aurora: "Aurora Cyan",
    violet: "Neon Violet",
    silver: "Chrome Silver",
    crimson: "Crimson Glow"
  };

  function setTheme(name, notify = false) {
    const valid = themes.includes(name) ? name : "aurora";
    document.documentElement.setAttribute("data-theme", valid);
    document.querySelectorAll(".theme-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.getAttribute("data-theme-pick") === valid);
    });
    buildGlowSprite();
    try { localStorage.setItem("oybe_theme_v3", valid); } catch {}
    if (notify) showToast(`Tema: ${themeNames[valid]}`);
  }

  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.addEventListener("click", () => setTheme(dot.getAttribute("data-theme-pick"), true));
  });

  function cycleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "aurora";
    setTheme(themes[(themes.indexOf(cur) + 1) % themes.length], true);
  }

  /* =========================================================
     LAG-FREE GPU Pointer Glow & Cached 3D Card Tilt
     (Uses pure transform: translate3d + cached rects in rAF)
     ========================================================= */
  const isPointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let pointerX = -500;
  let pointerY = -500;
  let glowX = -500;
  let glowY = -500;
  let glowActive = false;

  let cardRect = null;
  let cardHover = false;
  let targetTiltX = 0;
  let targetTiltY = 0;
  let tiltX = 0;
  let tiltY = 0;

  if (isPointerFine) {
    window.addEventListener("pointermove", (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!glowActive) {
        glowActive = true;
        cursorGlow.style.opacity = "1";
      }
      if (cardHover && cardRect) {
        const px = (pointerX - cardRect.left) / cardRect.width - 0.5;
        const py = (pointerY - cardRect.top) / cardRect.height - 0.5;
        targetTiltX = -py * 6.5;
        targetTiltY = px * 7.5;
        cardSheen.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
        cardSheen.style.setProperty("--my", `${(py + 0.5) * 100}%`);
      }
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      glowActive = false;
      cursorGlow.style.opacity = "0";
    }, { passive: true });

    cardPerspective.addEventListener("pointerenter", () => {
      cardRect = profileCard.getBoundingClientRect();
      cardHover = true;
    }, { passive: true });

    cardPerspective.addEventListener("pointerleave", () => {
      cardHover = false;
      targetTiltX = 0;
      targetTiltY = 0;
    }, { passive: true });

    window.addEventListener("resize", () => {
      if (cardHover) cardRect = profileCard.getBoundingClientRect();
    }, { passive: true });
  }

  /* =========================================================
     High-FPS Background Canvas FX (Pre-rendered Glow Sprites)
     Zero shadowBlur per frame -> buttery smooth on every PC!
     ========================================================= */
  const fxModes = ["Aurora", "Cosmos", "Minimal"];
  let fxModeIndex = 0;
  let cw = 0;
  let ch = 0;
  let stars = [];
  let shooters = [];
  let nextShootAt = performance.now() + 2600;
  let glowSprite = document.createElement("canvas");
  glowSprite.width = 32;
  glowSprite.height = 32;

  function buildGlowSprite() {
    const rgb = getComputedStyle(document.documentElement).getPropertyValue("--accent-2-rgb").trim() || "56, 189, 248";
    const sCtx = glowSprite.getContext("2d");
    sCtx.clearRect(0, 0, 32, 32);
    const grad = sCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    grad.addColorStop(0.28, `rgba(${rgb}, 0.72)`);
    grad.addColorStop(0.65, `rgba(${rgb}, 0.16)`);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 32, 32);
  }

  function resizeFx() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cw = window.innerWidth;
    ch = window.innerHeight;
    fxCanvas.width = Math.floor(cw * dpr);
    fxCanvas.height = Math.floor(ch * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
  }

  function initStars() {
    const mode = fxModes[fxModeIndex];
    const count = mode === "Cosmos" ? 90 : mode === "Aurora" ? 60 : 28;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * cw,
      y: Math.random() * ch,
      size: 4 + Math.random() * (mode === "Aurora" ? 13 : 9),
      vx: (Math.random() - 0.5) * 0.24,
      vy: -(0.08 + Math.random() * 0.28),
      phase: Math.random() * Math.PI * 2,
      speed: 0.014 + Math.random() * 0.025,
      baseAlpha: 0.28 + Math.random() * 0.58
    }));
  }

  function spawnShooter() {
    shooters.push({
      x: Math.random() * cw * 0.75 + cw * 0.1,
      y: Math.random() * ch * 0.35,
      vx: 7.5 + Math.random() * 4,
      vy: 3.2 + Math.random() * 2.2,
      len: 75 + Math.random() * 55,
      life: 1
    });
  }

  try {
    setTheme(localStorage.getItem("oybe_theme_v3") || "aurora");
  } catch {
    setTheme("aurora");
  }

  fxToggleBtn.addEventListener("click", () => {
    fxModeIndex = (fxModeIndex + 1) % fxModes.length;
    fxLabel.textContent = fxModes[fxModeIndex];
    initStars();
    showToast(`Effekt: ${fxModes[fxModeIndex]}`);
  });

  window.addEventListener("resize", resizeFx, { passive: true });
  resizeFx();

  // Single unified rAF loop for cursor glow + 3D tilt + canvas FX
  function frame(now) {
    // 1) GPU pointer glow
    if (isPointerFine && glowActive) {
      glowX += (pointerX - glowX) * 0.18;
      glowY += (pointerY - glowY) * 0.18;
      cursorGlow.style.transform = `translate3d(${(glowX - 130).toFixed(1)}px, ${(glowY - 130).toFixed(1)}px, 0)`;
    }

    // 2) Smooth damped 3D card tilt
    if (isPointerFine) {
      const dx = targetTiltX - tiltX;
      const dy = targetTiltY - tiltY;
      if (Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01) {
        tiltX += dx * 0.14;
        tiltY += dy * 0.14;
        profileCard.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      }
    }

    // 3) Canvas luminous particles & shooting stars
    fxCtx.clearRect(0, 0, cw, ch);
    const mode = fxModes[fxModeIndex];

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x += s.vx;
      s.y += s.vy;
      s.phase += s.speed;
      if (s.y < -20) { s.y = ch + 20; s.x = Math.random() * cw; }
      if (s.x < -20) s.x = cw + 20;
      if (s.x > cw + 20) s.x = -20;
      const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(s.phase));
      fxCtx.globalAlpha = alpha;
      fxCtx.drawImage(glowSprite, s.x - s.size * 0.5, s.y - s.size * 0.5, s.size, s.size);
    }

    // Subtle shooting stars in Aurora & Cosmos modes
    if (mode !== "Minimal" && now >= nextShootAt) {
      spawnShooter();
      nextShootAt = now + 2800 + Math.random() * 3400;
    }

    if (shooters.length > 0) {
      const rgb = getComputedStyle(document.documentElement).getPropertyValue("--accent-2-rgb").trim() || "56, 189, 248";
      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life -= 0.022;
        if (sh.life <= 0 || sh.x > cw + 120 || sh.y > ch + 120) {
          shooters.splice(i, 1);
          continue;
        }
        const tx = sh.x - sh.vx * (sh.len / 9);
        const ty = sh.y - sh.vy * (sh.len / 9);
        const g = fxCtx.createLinearGradient(sh.x, sh.y, tx, ty);
        g.addColorStop(0, `rgba(255, 255, 255, ${sh.life})`);
        g.addColorStop(0.35, `rgba(${rgb}, ${sh.life * 0.7})`);
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        fxCtx.globalAlpha = 1;
        fxCtx.strokeStyle = g;
        fxCtx.lineWidth = 1.8;
        fxCtx.beginPath();
        fxCtx.moveTo(sh.x, sh.y);
        fxCtx.lineTo(tx, ty);
        fxCtx.stroke();
      }
    }

    fxCtx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* =========================================================
     YouTube IFrame Player API — videoId: 4XnfqCHA6VQ
     ========================================================= */
  let ytPlayer = null;
  let ytReady = false;
  let isPlaying = false;
  let isMuted = false;
  let volume = 75;
  let wantPlay = false;

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  }

  function updateVolumeIcons() {
    const off = isMuted || volume === 0;
    iconVolOn.classList.toggle("hidden", off);
    iconVolOff.classList.toggle("hidden", !off);
  }

  function updatePlayIcons(playing) {
    isPlaying = playing;
    iconPlay.classList.toggle("hidden", playing);
    iconPause.classList.toggle("hidden", !playing);
    bannerEq.classList.toggle("playing", playing);
  }

  function tryStartYouTube(fromGesture = false) {
    wantPlay = true;
    if (!ytReady || !ytPlayer) return;
    try {
      if (fromGesture) {
        ytPlayer.unMute();
        isMuted = false;
        ytPlayer.setVolume(volume);
        updateVolumeIcons();
      }
      ytPlayer.playVideo();
    } catch {}
  }

  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new YT.Player("ytPlayer", {
      videoId: CONFIG.youtubeVideoId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        loop: 1,
        modestbranding: 1,
        playlist: CONFIG.youtubeVideoId,
        playsinline: 1,
        rel: 0
      },
      events: {
        onReady: (e) => {
          ytReady = true;
          try {
            const data = e.target.getVideoData();
            if (data && data.title) {
              trackTitleEl.textContent = data.title;
              trackArtistEl.textContent = data.author || "YouTube Music • Loop";
            }
            e.target.setVolume(volume);
            if (!isMuted) e.target.unMute();
            if (wantPlay) e.target.playVideo();
          } catch {}
        },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.PLAYING) {
            updatePlayIcons(true);
            try {
              const data = e.target.getVideoData();
              if (data && data.title) {
                trackTitleEl.textContent = data.title;
                trackArtistEl.textContent = data.author || "YouTube Music • Loop";
              }
              const mutedNow = e.target.isMuted();
              soundPill.classList.toggle("needs-tap", mutedNow && !isMuted);
              tapSoundLabel.classList.toggle("hidden", !(mutedNow && !isMuted));
            } catch {}
          } else if (e.data === YT.PlayerState.PAUSED) {
            updatePlayIcons(false);
          } else if (e.data === YT.PlayerState.ENDED) {
            try { e.target.seekTo(0); e.target.playVideo(); } catch {}
          }
        }
      }
    });
  };

  // Load YouTube IFrame API asynchronously
  const ytScript = document.createElement("script");
  ytScript.src = "https://www.youtube.com/iframe_api";
  ytScript.async = true;
  document.head.appendChild(ytScript);

  // Sync progress bar smoothly (every 400ms, ultra-light)
  setInterval(() => {
    if (!ytReady || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
    try {
      const cur = ytPlayer.getCurrentTime() || 0;
      const dur = ytPlayer.getDuration() || 0;
      if (dur > 0) {
        progressFill.style.width = `${(cur / dur) * 100}%`;
        timeCurrentEl.textContent = fmtTime(cur);
        timeTotalEl.textContent = fmtTime(dur);
      }
    } catch {}
  }, 400);

  // Controls
  playPauseBtn.addEventListener("click", () => {
    if (!ytReady || !ytPlayer) return;
    try {
      if (isPlaying) {
        ytPlayer.pauseVideo();
      } else {
        if (!isMuted) ytPlayer.unMute();
        ytPlayer.setVolume(volume);
        ytPlayer.playVideo();
        soundPill.classList.remove("needs-tap");
        tapSoundLabel.classList.add("hidden");
      }
    } catch {}
  });

  muteBtn.addEventListener("click", () => {
    if (!ytReady || !ytPlayer) return;
    try {
      if (ytPlayer.isMuted() || isMuted) {
        isMuted = false;
        ytPlayer.unMute();
        ytPlayer.setVolume(volume);
        if (!isPlaying) ytPlayer.playVideo();
        soundPill.classList.remove("needs-tap");
        tapSoundLabel.classList.add("hidden");
        showToast("Ovoz yoqildi");
      } else {
        isMuted = true;
        ytPlayer.mute();
        showToast("Ovoz o'chirildi");
      }
      updateVolumeIcons();
    } catch {}
  });

  volumeSlider.addEventListener("input", (e) => {
    volume = Number(e.target.value);
    if (volume > 0 && isMuted) isMuted = false;
    updateVolumeIcons();
    if (ytReady && ytPlayer) {
      try {
        ytPlayer.setVolume(volume);
        if (volume > 0) ytPlayer.unMute();
        else ytPlayer.mute();
      } catch {}
    }
  });

  progressBar.addEventListener("click", (e) => {
    if (!ytReady || !ytPlayer) return;
    try {
      const dur = ytPlayer.getDuration() || 0;
      if (dur <= 0) return;
      const rect = progressBar.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      ytPlayer.seekTo(p * dur, true);
    } catch {}
  });

  toggleVideoBtn.addEventListener("click", () => {
    const open = ytThumbWrap.classList.toggle("expanded");
    playerCard.classList.toggle("video-open", open);
  });

  // Unlock unmuted audio cleanly on the very first interaction anywhere
  function unlockAudio() {
    if (!ytReady || !ytPlayer) return;
    try {
      if (!isMuted && (ytPlayer.isMuted() || !isPlaying)) {
        ytPlayer.unMute();
        ytPlayer.setVolume(volume);
        ytPlayer.playVideo();
        soundPill.classList.remove("needs-tap");
        tapSoundLabel.classList.add("hidden");
      }
    } catch {}
  }
  window.addEventListener("pointerdown", unlockAudio, { once: true, passive: true });
  window.addEventListener("keydown", unlockAudio, { once: true, passive: true });

  /* =========================================================
     Silent 3-Second Auto-Enter Welcome Screen
     (NO countdown numbers shown — pure animated text!)
     ========================================================= */
  let hasEntered = false;
  let enterTimer = setTimeout(() => enterSite(false), CONFIG.autoEnterMs);

  function enterSite(fromGesture = false) {
    if (hasEntered) return;
    hasEntered = true;
    clearTimeout(enterTimer);

    welcomeOverlay.classList.add("entered");
    body.classList.remove("locked");
    body.classList.add("entered");

    animateViews();
    if (!bioStarted) {
      bioStarted = true;
      setTimeout(tickTypewriter, 1500);
    }

    tryStartYouTube(fromGesture);
    // If autoplay was blocked without gesture, softly prompt "Ovoz"
    setTimeout(() => {
      if (!isPlaying) {
        soundPill.classList.add("needs-tap");
        tapSoundLabel.classList.remove("hidden");
      }
    }, 900);
  }

  welcomeOverlay.addEventListener("click", () => enterSite(true));
  welcomeOverlay.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      enterSite(true);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (!hasEntered) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        enterSite(true);
      }
      return;
    }
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    const k = e.key.toLowerCase();
    if (k === "m") muteBtn.click();
    else if (k === " ") { e.preventDefault(); playPauseBtn.click(); }
    else if (k === "t") cycleTheme();
  });

  updateVolumeIcons();
})();
