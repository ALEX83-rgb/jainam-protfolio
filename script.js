(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------
     0. Dynamic Per-Skill Spectrum Engine
  ---------------------------------------- */
  const themeMap = {
    cyber:   { label: "CYBER_OPS",     rgb1: [0, 255, 136],   rgb2: [0, 229, 255],  freq: "SCAN: 51820/UDP" },
    emerald: { label: "EMERALD_CORE",  rgb1: [0, 255, 136],   rgb2: [0, 229, 255],  freq: "MODE: CIA_TRIAD" },
    cyan:    { label: "CYAN_NET",      rgb1: [0, 229, 255],   rgb2: [59, 130, 246], freq: "OSPF: 10.20.0.0/24" },
    crimson: { label: "RED_FIREWALL",  rgb1: [255, 77, 109],  rgb2: [255, 158, 0],  freq: "IPTABLES: DROP_ALL" },
    violet:  { label: "VIOLET_TOOLS",  rgb1: [185, 103, 255], rgb2: [0, 229, 255],  freq: "TCPDUMP: WG0_ENC" },
    lime:    { label: "LIME_KERNEL",   rgb1: [163, 255, 18],  rgb2: [0, 255, 136],  freq: "SHELL: /BIN/BASH" },
    amber:   { label: "AMBER_DFIR",    rgb1: [255, 176, 0],   rgb2: [255, 94, 58],  freq: "DFIR: HKCU_RUN" },
    magenta: { label: "MAGENTA_INTEL", rgb1: [255, 46, 147],  rgb2: [0, 229, 255],  freq: "INTEL: IOC_HUNT" }
  };

  let currentRgb1 = [...themeMap.cyber.rgb1];
  let currentRgb2 = [...themeMap.cyber.rgb2];
  let targetRgb1 = [...themeMap.cyber.rgb1];
  let targetRgb2 = [...themeMap.cyber.rgb2];

  const spectrumLabelEl = document.getElementById("active-spectrum-label");
  const hudModeBadgeEl = document.getElementById("hud-mode-badge");
  const radarFreqEl = document.getElementById("radar-freq");

  function setActiveTheme(themeKey) {
    const cfg = themeMap[themeKey] || themeMap.cyber;
    document.body.setAttribute("data-skill-theme", themeKey);
    targetRgb1 = [...cfg.rgb1];
    targetRgb2 = [...cfg.rgb2];
    if (spectrumLabelEl) spectrumLabelEl.textContent = cfg.label;
    if (hudModeBadgeEl) hudModeBadgeEl.textContent = `THEME: ${cfg.label}`;
    if (radarFreqEl) radarFreqEl.textContent = cfg.freq;
  }

  /* ----------------------------------------
     1. Hi-Tech Boot Sequence & Shutter Reveal
  ---------------------------------------- */
  const bootScreen = document.getElementById("boot-screen");
  const bootLog = document.getElementById("boot-log");
  const bootProgress = document.getElementById("boot-progress-bar");
  const bootPct = document.getElementById("boot-pct");
  const bootHex = document.getElementById("boot-hex");
  const bootGranted = document.getElementById("boot-granted");
  const skipBootBtn = document.getElementById("skip-boot");

  const bootLines = [
    "[0.014s] [OK] Initializing CYBER_HUD v3.5 & adaptive color matrix...",
    "[0.238s] [OK] Mounting Linux namespaces (ns-hq <-> ns-branch)...",
    "[0.512s] [OK] Activating WireGuard wg0 & iptables packet rules...",
    "[0.845s] [OK] Loading DFIR Windows startup persistence signatures...",
    "[1.180s] [GRANTED] Handshake verified -> JAINAM SHAH // SEC_OPS"
  ];

  let bootDismissed = false;
  let hexTimer = null;
  let pctTimer = null;

  function dismissBoot(immediate = false) {
    if (bootDismissed || !bootScreen) return;
    bootDismissed = true;
    clearInterval(hexTimer);
    clearInterval(pctTimer);
    if (immediate) {
      bootScreen.classList.add("hidden");
      document.body.classList.add("boot-done");
      return;
    }
    bootScreen.classList.add("opening");
    setTimeout(() => {
      bootScreen.classList.add("hidden");
      document.body.classList.add("boot-done");
    }, 680);
  }

  if (skipBootBtn) {
    skipBootBtn.addEventListener("click", () => dismissBoot(true));
  }

  if (prefersReducedMotion) {
    dismissBoot(true);
  } else if (bootLog && bootProgress) {
    let pct = 0;
    pctTimer = setInterval(() => {
      if (bootDismissed) return;
      pct = Math.min(100, pct + 4);
      bootProgress.style.width = `${pct}%`;
      if (bootPct) bootPct.textContent = `${pct}%`;
      if (pct >= 100) clearInterval(pctTimer);
    }, 52);

    hexTimer = setInterval(() => {
      if (!bootHex || bootDismissed) return;
      const randHex = Math.floor(Math.random() * 0xffffffff)
        .toString(16)
        .toUpperCase()
        .padStart(8, "0");
      bootHex.textContent = `KEY_EXCHANGE: 0x${randHex} :: CHACHA20_TLS1.3`;
    }, 95);

    bootLines.forEach((line, idx) => {
      setTimeout(() => {
        if (bootDismissed) return;
        const p = document.createElement("div");
        p.innerHTML = line
          .replace("[OK]", '<span style="color:#00ff88">[OK]</span>')
          .replace("[GRANTED]", '<span style="color:#00e5ff">[GRANTED]</span>');
        bootLog.appendChild(p);
      }, idx * 250);
    });

    setTimeout(() => {
      if (!bootDismissed && bootGranted) bootGranted.classList.add("active");
    }, 1350);

    setTimeout(() => dismissBoot(false), 1850);
  }

  /* ----------------------------------------
     2. Live Clock, Ticker & Footer Year
  ---------------------------------------- */
  const clockEl = document.getElementById("live-clock");
  const yearEl = document.getElementById("year");
  const tickerEl = document.getElementById("packet-ticker");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function updateClock() {
    if (!clockEl) return;
    try {
      const ist = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
      clockEl.textContent = `IST ${ist}`;
    } catch {
      clockEl.textContent = "IST LIVE";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  const tickerMessages = [
    "WG0 TUNNEL UP :: IPTABLES ACTIVE :: DFIR READY",
    "TCPDUMP CAPTURE :: UDP 51820 ENCRYPTED FLOW",
    "NETNS TOPOLOGY :: VETH-HQ <-> VETH-BR ROUTING",
    "DFIR TRIAGE :: WINDOWS STARTUP ARTIFACT MONITOR"
  ];
  let tickerIdx = 0;
  if (tickerEl && !prefersReducedMotion) {
    setInterval(() => {
      tickerIdx = (tickerIdx + 1) % tickerMessages.length;
      tickerEl.style.opacity = "0";
      setTimeout(() => {
        tickerEl.textContent = tickerMessages[tickerIdx];
        tickerEl.style.opacity = "1";
      }, 220);
    }, 3400);
  }

  /* ----------------------------------------
     3. Mobile Navigation & Scroll Progress
  ---------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const scrollProgress = document.getElementById("scroll-progress");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollProgress) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );

  /* ----------------------------------------
     4. Cursor Spotlight, HUD Coords & 3D Tilt
  ---------------------------------------- */
  const cursorAura = document.getElementById("cursor-aura");
  const ptrXy = document.getElementById("ptr-xy");

  if (!prefersReducedMotion) {
    window.addEventListener(
      "mousemove",
      (e) => {
        if (cursorAura) {
          cursorAura.style.left = `${e.clientX}px`;
          cursorAura.style.top = `${e.clientY}px`;
        }
        if (ptrXy) {
          const x = String(Math.round(e.clientX)).padStart(4, "0");
          const y = String(Math.round(e.clientY)).padStart(4, "0");
          ptrXy.textContent = `${x}:${y}`;
        }
      },
      { passive: true }
    );

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ----------------------------------------
     5. Cipher Scramble Role Switcher
  ---------------------------------------- */
  const roleEl = document.getElementById("typed-role");
  const roles = [
    "Ethical Hacker & Cyber Security Student",
    "Network Security & iptables Architect",
    "WireGuard VPN & Traffic Analysis Builder",
    "DFIR & Threat Intelligence Enthusiast"
  ];
  const cipherChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>";
  let roleIdx = 0;

  function scrambleTo(targetText) {
    if (!roleEl) return;
    if (prefersReducedMotion) {
      roleEl.textContent = targetText;
      return;
    }
    let iteration = 0;
    const interval = setInterval(() => {
      roleEl.textContent = targetText
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < iteration) return targetText[index];
          return cipherChars[Math.floor(Math.random() * cipherChars.length)];
        })
        .join("");

      iteration += 0.7;
      if (iteration >= targetText.length) {
        roleEl.textContent = targetText;
        clearInterval(interval);
      }
    }, 26);
  }

  if (roleEl && !prefersReducedMotion) {
    setInterval(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      scrambleTo(roles[roleIdx]);
    }, 3600);
  }

  /* ----------------------------------------
     6. Animated Counters & Scroll Reveals
  ---------------------------------------- */
  document.querySelectorAll(".counter").forEach((el) => {
    const target = Number(el.getAttribute("data-target") || 0);
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    let current = 0;
    const stepTime = 85;
    const timer = setInterval(() => {
      current += 1;
      el.textContent = String(current);
      if (current >= target) clearInterval(timer);
    }, stepTime);
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.getAttribute("data-delay") || 0);
            setTimeout(() => entry.target.classList.add("visible"), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  /* ----------------------------------------
     7. Per-Skill Color Shift + Filtering
  ---------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");
  let lockedTheme = "cyber";

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      const theme = btn.getAttribute("data-theme") || "cyber";
      lockedTheme = theme;
      setActiveTheme(theme);

      skillCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("visible");
      });
    });
  });

  // Hover or click any skill/project card to morph global HUD color live!
  document.querySelectorAll("[data-theme]").forEach((el) => {
    if (el.classList.contains("filter-btn")) return;
    const cardTheme = el.getAttribute("data-theme");
    el.addEventListener("mouseenter", () => {
      if (cardTheme) setActiveTheme(cardTheme);
    });
    el.addEventListener("click", () => {
      if (cardTheme) {
        lockedTheme = cardTheme;
        setActiveTheme(cardTheme);
      }
    });
    el.addEventListener("mouseleave", () => {
      setActiveTheme(lockedTheme);
    });
  });

  /* ----------------------------------------
     8. DFIR Artifact Console Tabs
  ---------------------------------------- */
  const dfirOutput = document.getElementById("dfir-output");
  const dfirTabs = document.querySelectorAll(".dfir-tab");
  const dfirSnippets = {
    registry: `
      <div class="dfir-path">PATH: HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run</div>
      <div class="dfir-entry ok">[BENIGN] OneDrive -&gt; %LocalAppData%\\Microsoft\\OneDrive\\OneDrive.exe</div>
      <div class="dfir-entry alert">[FLAGGED] UpdaterSvc -&gt; %AppData%\\Temp\\svchost_upd.vbs (Unsigned / User Temp Path)</div>
    `,
    startup: `
      <div class="dfir-path">PATH: %AppData%\\Microsoft\\Windows\\Start Menu\\Programs\\Startup</div>
      <div class="dfir-entry ok">[BENIGN] desktop.ini (Standard system hidden file)</div>
      <div class="dfir-entry alert">[FLAGGED] sync_helper.lnk -&gt; powershell.exe -WindowStyle Hidden -EncodedCommand ...</div>
    `,
    tasks: `
      <div class="dfir-path">PATH: C:\\Windows\\System32\\Tasks\\</div>
      <div class="dfir-entry ok">[BENIGN] \\Microsoft\\Windows\\Defrag\\ScheduledDefrag</div>
      <div class="dfir-entry alert">[FLAGGED] \\UserUpdateTask -&gt; Trigger: At Logon | Action: C:\\Users\\Public\\beacon.exe</div>
    `
  };

  dfirTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      dfirTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const key = tab.getAttribute("data-artifact");
      if (dfirOutput && key && dfirSnippets[key]) {
        dfirOutput.innerHTML = dfirSnippets[key];
      }
    });
  });

  /* ----------------------------------------
     9. Interactive Terminal Emulator
  ---------------------------------------- */
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  const termOutput = document.getElementById("terminal-output");
  const cmdChips = document.querySelectorAll(".cmd-chip");
  const cmdHistory = [];
  let historyIdx = -1;

  const commands = {
    help: () =>
      `Commands: <span class="t-cyan">whoami</span>, <span class="t-cyan">skills</span>, <span class="t-cyan">projects</span>, <span class="t-cyan">certs</span>, <span class="t-cyan">education</span>, <span class="t-cyan">contact</span>, <span class="t-cyan">nmap</span>, <span class="t-cyan">clear</span>`,
    whoami: () =>
      `Jainam Shah — B.Sc. Cyber Security student at Indus University (Expected 2027), Ahmedabad, India.`,
    skills: () =>
      `[CORE] CIA Triad, Threat Intel | [NET] TCP/IP, DNS, DHCP, VLANs, OSPF | [SEC] iptables, VPNs, Traffic Filtering | [TOOLS] Wireshark, tcpdump, Cisco Packet Tracer, Docker, WireGuard | [DFIR] Windows Startup Persistence`,
    projects: () =>
      `1) Linux Network Namespaces & Enterprise Routing Lab<br/>2) Containerized VPN Gateway & Traffic Inspection Lab<br/>3) DFIR Mini Project: Detecting Windows Startup Persistence`,
    certs: () =>
      `7 Verified Certifications: NPTEL SWAYAM, Fortinet, IBM SkillsBuild (x2), EC-Council, Simplilearn SkillUp, SWAYAM UOU (72%).`,
    education: () =>
      `• Indus University, Ahmedabad — B.Sc. Cyber Security (Expected 2027)<br/>• Tapovan Sanskarpith, Ahmedabad — HSC (March 2024)`,
    contact: () =>
      `Email: jainammm2312@gmail.com | Phone: +91 6353537903 | GitHub: github.com/ALEX83-rgb | LinkedIn: linkedin.com/in/jainammmshah`,
    nmap: () =>
      `Starting Nmap scan on jainamprotfolio.website...<br/>PORT 22/tcp   OPEN  ssh-ops (Linux CLI &amp; Namespaces)<br/>PORT 51820/udp OPEN  wireguard-vpn (Encrypted Tunnel)<br/>PORT 443/tcp  OPEN  dfir-triage (Windows Persistence &amp; Wireshark)<br/><span class="t-ok">Host is up (0.04ms latency). Spectrum: ${spectrumLabelEl?.textContent || "CYBER_OPS"}.</span>`
  };

  function runTerminalCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || !termOutput) return;

    if (cmd === "clear") {
      termOutput.innerHTML = `<div class="term-line muted">Terminal cleared. Type 'help' for commands.</div>`;
      return;
    }

    const promptLine = document.createElement("div");
    promptLine.className = "term-line";
    promptLine.innerHTML = `<span class="t-prompt">jainam@kali:~$</span> <span class="t-cmd"></span>`;
    promptLine.querySelector(".t-cmd").textContent = raw.trim();
    termOutput.appendChild(promptLine);

    const response = document.createElement("div");
    response.className = "term-block";
    if (commands[cmd]) {
      response.innerHTML = commands[cmd]();
    } else {
      response.innerHTML = `bash: ${raw.trim().replace(/</g, "&lt;")}: command not found. Try <span class="t-cyan">help</span>.`;
    }
    termOutput.appendChild(response);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = termInput.value;
      if (val.trim()) {
        cmdHistory.unshift(val.trim());
        historyIdx = -1;
      }
      runTerminalCmd(val);
      termInput.value = "";
    });

    termInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && cmdHistory.length > 0) {
        e.preventDefault();
        historyIdx = Math.min(cmdHistory.length - 1, historyIdx + 1);
        termInput.value = cmdHistory[historyIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        historyIdx = Math.max(-1, historyIdx - 1);
        termInput.value = historyIdx === -1 ? "" : cmdHistory[historyIdx];
      }
    });
  }

  cmdChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      if (cmd) runTerminalCmd(cmd);
    });
  });

  /* ----------------------------------------
     10. Copy Buttons & Toast
  ---------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`[COPIED] ${value}`);
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });

  /* ----------------------------------------
     11. Dual Hi-Tech Canvases (Matrix Rain + Packet Mesh)
  ---------------------------------------- */
  const matrixCanvas = document.getElementById("matrix-canvas");
  const cyberCanvas = document.getElementById("cyber-canvas");

  if (matrixCanvas && cyberCanvas && !prefersReducedMotion) {
    const mCtx = matrixCanvas.getContext("2d");
    const cCtx = cyberCanvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    matrixCanvas.width = cyberCanvas.width = width;
    matrixCanvas.height = cyberCanvas.height = height;

    const mouse = { x: width / 2, y: height / 2 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    // Matrix Rain Setup
    const glyphs = "01AF9C#$%<>";
    const fontSize = 14;
    let columns = Math.floor(width / fontSize);
    let drops = Array.from({ length: columns }, () => Math.random() * -40);

    // Cyber Node Mesh + Traveling Packets Setup
    const nodeCount = Math.min(64, Math.max(26, Math.floor((width * height) / 25000)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2 + 1.3
    }));

    const packets = Array.from({ length: 14 }, () => ({
      from: Math.floor(Math.random() * nodeCount),
      to: Math.floor(Math.random() * nodeCount),
      t: Math.random(),
      speed: 0.012 + Math.random() * 0.016
    }));

    window.addEventListener("resize", () => {
      width = window.innerWidth;
      height = window.innerHeight;
      matrixCanvas.width = cyberCanvas.width = width;
      matrixCanvas.height = cyberCanvas.height = height;
      columns = Math.floor(width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -30);
    });

    function lerpColor(cur, tgt, factor = 0.08) {
      cur[0] += (tgt[0] - cur[0]) * factor;
      cur[1] += (tgt[1] - cur[1]) * factor;
      cur[2] += (tgt[2] - cur[2]) * factor;
    }

    let frame = 0;
    function animate() {
      frame++;
      lerpColor(currentRgb1, targetRgb1);
      lerpColor(currentRgb2, targetRgb2);

      const r1 = Math.round(currentRgb1[0]);
      const g1 = Math.round(currentRgb1[1]);
      const b1 = Math.round(currentRgb1[2]);
      const r2 = Math.round(currentRgb2[0]);
      const g2 = Math.round(currentRgb2[1]);
      const b2 = Math.round(currentRgb2[2]);

      // 1. Matrix Rain (throttled every 2 frames for sleek cadence)
      if (frame % 2 === 0) {
        mCtx.fillStyle = "rgba(4, 7, 13, 0.14)";
        mCtx.fillRect(0, 0, width, height);
        mCtx.font = `${fontSize}px "JetBrains Mono", monospace`;
        mCtx.fillStyle = `rgba(${r1}, ${g1}, ${b1}, 0.52)`;

        for (let i = 0; i < drops.length; i++) {
          if (i % 2 !== 0) continue; // keep matrix airy & legible
          const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
          mCtx.fillText(ch, i * fontSize, drops[i] * fontSize);
          if (drops[i] * fontSize > height && Math.random() > 0.975) drops[i] = 0;
          drops[i] += 0.8;
        }
      }

      // 2. Cyber Network Mesh + Animated Packets
      cCtx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        cCtx.beginPath();
        cCtx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        cCtx.fillStyle = `rgba(${r1}, ${g1}, ${b1}, 0.68)`;
        cCtx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 155) {
            cCtx.beginPath();
            cCtx.moveTo(a.x, a.y);
            cCtx.lineTo(b.x, b.y);
            cCtx.strokeStyle = `rgba(${r2}, ${g2}, ${b2}, ${(1 - dist / 155) * 0.22})`;
            cCtx.lineWidth = 1;
            cCtx.stroke();
          }
        }

        const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (mDist < 190) {
          cCtx.beginPath();
          cCtx.moveTo(a.x, a.y);
          cCtx.lineTo(mouse.x, mouse.y);
          cCtx.strokeStyle = `rgba(${r1}, ${g1}, ${b1}, ${(1 - mDist / 190) * 0.34})`;
          cCtx.lineWidth = 1.2;
          cCtx.stroke();
        }
      }

      // Traveling Glowing Data Packets
      for (const p of packets) {
        const a = nodes[p.from];
        const b = nodes[p.to];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist > 260) {
          p.from = Math.floor(Math.random() * nodes.length);
          p.to = Math.floor(Math.random() * nodes.length);
          p.t = 0;
          continue;
        }
        p.t += p.speed;
        if (p.t >= 1) {
          p.from = p.to;
          p.to = Math.floor(Math.random() * nodes.length);
          p.t = 0;
        }
        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;
        cCtx.beginPath();
        cCtx.arc(px, py, 2.6, 0, Math.PI * 2);
        cCtx.fillStyle = `rgba(${r2}, ${g2}, ${b2}, 0.95)`;
        cCtx.fill();
      }

      requestAnimationFrame(animate);
    }
    animate();
  }
})();
