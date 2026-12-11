(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------
     1. Boot Sequence Preloader
  ---------------------------------------- */
  const bootScreen = document.getElementById("boot-screen");
  const bootLog = document.getElementById("boot-log");
  const bootProgress = document.getElementById("boot-progress-bar");
  const skipBootBtn = document.getElementById("skip-boot");

  const bootLines = [
    "[OK] Initializing SEC_OPS kernel modules...",
    "[OK] Mounting isolated Linux namespaces (ns-hq, ns-branch)...",
    "[OK] Activating WireGuard interface wg0 & iptables policy...",
    "[OK] Loading DFIR artifact signatures & packet inspector...",
    "[GRANTED] Session ready -> JAINAM SHAH // CYBER SECURITY DOSSIER"
  ];

  let bootDismissed = false;
  function dismissBoot() {
    if (bootDismissed || !bootScreen) return;
    bootDismissed = true;
    bootScreen.classList.add("hidden");
  }

  if (skipBootBtn) {
    skipBootBtn.addEventListener("click", dismissBoot);
  }

  if (prefersReducedMotion) {
    dismissBoot();
  } else if (bootLog && bootProgress) {
    bootLines.forEach((line, idx) => {
      setTimeout(() => {
        if (bootDismissed) return;
        const p = document.createElement("div");
        p.innerHTML = line
          .replace("[OK]", '<span style="color:#00ff88">[OK]</span>')
          .replace("[GRANTED]", '<span style="color:#00e5ff">[GRANTED]</span>');
        bootLog.appendChild(p);
        bootProgress.style.width = `${Math.round(((idx + 1) / bootLines.length) * 100)}%`;
      }, idx * 240);
    });
    setTimeout(dismissBoot, bootLines.length * 240 + 420);
  }

  /* ----------------------------------------
     2. Live Clock & Footer Year
  ---------------------------------------- */
  const clockEl = document.getElementById("live-clock");
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const ist = now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour12: false
      });
      clockEl.textContent = `IST ${ist}`;
    } catch {
      clockEl.textContent = "IST LIVE";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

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
     4. Cipher Scramble Role Switcher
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

      iteration += 0.65;
      if (iteration >= targetText.length) {
        roleEl.textContent = targetText;
        clearInterval(interval);
      }
    }, 28);
  }

  if (roleEl && !prefersReducedMotion) {
    setInterval(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      scrambleTo(roles[roleIdx]);
    }, 3800);
  }

  /* ----------------------------------------
     5. Intersection Observer Reveals
  ---------------------------------------- */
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
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  /* ----------------------------------------
     6. Skill Category Filtering
  ---------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      skillCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("visible");
      });
    });
  });

  /* ----------------------------------------
     7. DFIR Artifact Console Tabs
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
     8. Interactive Terminal Emulator
  ---------------------------------------- */
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  const termOutput = document.getElementById("terminal-output");
  const cmdChips = document.querySelectorAll(".cmd-chip");
  const cmdHistory = [];
  let historyIdx = -1;

  const commands = {
    help: () =>
      `Available commands: <span class="t-cyan">whoami</span>, <span class="t-cyan">skills</span>, <span class="t-cyan">projects</span>, <span class="t-cyan">certs</span>, <span class="t-cyan">education</span>, <span class="t-cyan">contact</span>, <span class="t-cyan">nmap</span>, <span class="t-cyan">clear</span>`,
    whoami: () =>
      `Jainam Shah — B.Sc. Cyber Security student at Indus University (Expected 2027), Ahmedabad, India. Focused on Network Security, Linux, Firewalls, WireGuard VPN, Traffic Analysis & DFIR.`,
    skills: () =>
      `[CORE] CIA Triad, Threat Intel | [NET] TCP/IP, DNS, DHCP, VLANs, OSPF | [SEC] iptables, VPNs, Traffic Filtering | [TOOLS] Wireshark, tcpdump, Cisco Packet Tracer, Docker, WireGuard | [DFIR] Windows Startup Persistence`,
    projects: () =>
      `1) Linux Network Namespaces & Enterprise Routing Lab (github.com/ALEX83-rgb/linux-namespace-enterprise-network-lab)<br/>2) Containerized VPN Gateway & Traffic Inspection Lab (github.com/ALEX83-rgb/zero-trust-wireguard-vpn-lab)<br/>3) DFIR Mini Project: Detecting Windows Startup Persistence`,
    certs: () =>
      `7 Verified Certifications: NPTEL SWAYAM (Cyber Security & Privacy), Fortinet (Network Fundamentals), IBM SkillsBuild (Threat Intel & Hunting, Cybersecurity Fundamentals), EC-Council (Dark Web & Anonymity), Simplilearn SkillUp, SWAYAM UOU (72%).`,
    education: () =>
      `• Indus University, Ahmedabad — B.Sc. Cyber Security (Expected 2027)<br/>• Tapovan Sanskarpith, Ahmedabad — HSC (March 2024)`,
    contact: () =>
      `Email: jainammm2312@gmail.com | Phone: +91 6353537903 | GitHub: github.com/ALEX83-rgb | LinkedIn: linkedin.com/in/jainammmshah`,
    nmap: () =>
      `Starting Nmap scan on jainam.sec...<br/>PORT 22/tcp   OPEN  ssh-ops (Linux CLI &amp; Namespaces)<br/>PORT 51820/udp OPEN  wireguard-vpn (Encrypted Tunnel)<br/>PORT 443/tcp  OPEN  dfir-triage (Windows Persistence &amp; Wireshark)<br/><span class="t-ok">Host is up (0.04ms latency). Ready for cybersecurity operations.</span>`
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
     9. Copy Buttons, Toast & Contact Form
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

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name")?.value.trim() || "Visitor";
      const email = document.getElementById("sender-email")?.value.trim() || "";
      const message = document.getElementById("sender-msg")?.value.trim() || "";
      const subject = encodeURIComponent(`[Portfolio Inquiry] from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:jainammm2312@gmail.com?subject=${subject}&body=${body}`;
      showToast("[TRANSMITTING] Launching mail client...");
    });
  }

  /* ----------------------------------------
     10. Cyber Network Mesh & Packet Canvas
  ---------------------------------------- */
  const canvas = document.getElementById("cyber-canvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2 };
    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );

    const nodeCount = Math.min(58, Math.max(24, Math.floor((width * height) / 28000)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.2
    }));

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 255, 136, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0, 229, 255, ${(1 - dist / 145) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 170) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 255, 136, ${(1 - mDist / 170) * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(draw);
    }
    draw();
  }
})();
