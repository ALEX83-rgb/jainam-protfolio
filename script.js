/* Jainam Shah — Stark HUD (Marvel) & Stealth Dev Portfolio JS */

(() => {
  const htmlEl = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 0. Spider-Man Full Opening Animation (Swing -> Land -> THWIP -> Pull Open)
  const introEl = document.getElementById("spidey-intro");
  const introStatus = document.getElementById("intro-status");
  const skipBtn = document.getElementById("skip-intro");
  const replayBtn = document.getElementById("replay-intro");
  let introTimers = [];

  function clearIntroTimers() {
    introTimers.forEach((t) => clearTimeout(t));
    introTimers = [];
  }

  function finishIntro() {
    clearIntroTimers();
    if (!introEl) return;
    introEl.classList.add("done");
    document.body.classList.remove("intro-lock");
  }

  function playSpideyIntro() {
    if (!introEl) return;
    if (reduceMotion) {
      finishIntro();
      return;
    }
    clearIntroTimers();
    introEl.classList.remove("done", "swing", "shoot", "open");
    document.body.classList.add("intro-lock");
    if (introStatus) introStatus.textContent = "SPIDER-SENSE TINGLING...";

    // Force reflow so replaying restarts CSS animations cleanly
    void introEl.offsetWidth;

    introTimers.push(
      setTimeout(() => {
        introEl.classList.add("swing");
        if (introStatus) introStatus.textContent = "INCOMING SWING...";
      }, 120)
    );

    introTimers.push(
      setTimeout(() => {
        introEl.classList.add("shoot");
        if (introStatus) introStatus.textContent = "LOCKING WEBS TO VAULT...";
      }, 1480)
    );

    introTimers.push(
      setTimeout(() => {
        introEl.classList.add("open");
        if (introStatus) introStatus.textContent = "PORTFOLIO UNLOCKED!";
      }, 2280)
    );

    introTimers.push(
      setTimeout(() => {
        finishIntro();
      }, 3350)
    );
  }

  if (skipBtn) skipBtn.addEventListener("click", finishIntro);
  if (replayBtn) replayBtn.addEventListener("click", playSpideyIntro);
  playSpideyIntro();

  // 1. Theme Switcher (Stark HUD <-> Stealth Dev)
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const savedTheme = localStorage.getItem("js_portfolio_theme") || "stark";
  htmlEl.setAttribute("data-theme", savedTheme);
  if (themeLabel) themeLabel.textContent = savedTheme === "stark" ? "STARK HUD" : "STEALTH DEV";

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = htmlEl.getAttribute("data-theme") === "stark" ? "stealth" : "stark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("js_portfolio_theme", next);
      if (themeLabel) themeLabel.textContent = next === "stark" ? "STARK HUD" : "STEALTH DEV";
      showToast(next === "stark" ? "STARK HUD Engaged — Mark LXXXV Online" : "Stealth Dev Mode Enabled");
    });
  }

  // 2. Interactive Arc Reactor Pulse
  const reactorStage = document.getElementById("reactor-stage");
  const reactorStatus = document.getElementById("reactor-status");
  if (reactorStage && reactorStatus) {
    reactorStage.addEventListener("click", () => {
      reactorStage.classList.add("pulse-burst");
      reactorStatus.textContent = "OVERDRIVE";
      showToast("Arc Reactor Surge: 400% Capacity (Just kidding — stay least-privilege)");
      setTimeout(() => {
        reactorStage.classList.remove("pulse-burst");
        reactorStatus.textContent = "ONLINE";
      }, 950);
    });
  }

  // 3. Typing Role Animation
  const roles = [
    "cloud-security-aws",
    "network-defense-ops",
    "wireguard-vpn-labs",
    "lanwatch-encrypted",
    "dfir-artifact-analysis"
  ];
  const roleEl = document.getElementById("role-typed");
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tickRole() {
    if (!roleEl) return;
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickRole, 250);
        return;
      }
      setTimeout(tickRole, 38);
    } else {
      charIdx++;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tickRole, 1800);
        return;
      }
      setTimeout(tickRole, 70);
    }
  }
  setTimeout(tickRole, 1500);

  // 4. Interactive J.A.R.V.I.S. Console
  const termOutput = document.getElementById("terminal-output");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  const cmdChips = document.querySelectorAll(".chip[data-cmd]");

  const COMMANDS = {
    help: () => `
      Available protocols:<br>
      <span class="cmd-hint">whoami</span> &nbsp;&nbsp;&nbsp;&nbsp;— agent dossier<br>
      <span class="cmd-hint">skills</span> &nbsp;&nbsp;&nbsp;&nbsp;— tactical arsenal<br>
      <span class="cmd-hint">projects</span> &nbsp;&nbsp;— 4 deployed security labs<br>
      <span class="cmd-hint">certs</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— verified clearances<br>
      <span class="cmd-hint">contact</span> &nbsp;&nbsp;&nbsp;— comms channels<br>
      <span class="cmd-hint">resume</span> &nbsp;&nbsp;&nbsp;&nbsp;— download PDF dossier<br>
      <span class="cmd-hint">jarvis</span> &nbsp;&nbsp;&nbsp;&nbsp;— AI status greeting<br>
      <span class="cmd-hint">arc</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— reactor diagnostics<br>
      <span class="cmd-hint">avengers</span> &nbsp;&nbsp;— initiative check<br>
      <span class="cmd-hint">clear</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— wipe console
    `,
    whoami: () => `
      <strong>Jainam Shah</strong> — B.Sc. Cyber Security @ Indus University ('27)<br>
      Base: Ahmedabad, Gujarat, India<br>
      Specialty: AWS Cloud Sec &bull; Network Sec &bull; LanWatch &bull; DFIR
    `,
    jarvis: () => `
      At your service. All defensive subroutines are nominal.<br>
      Firewall: <span class="cmd-hint">ACTIVE</span> &bull; IAM Least-Privilege: <span class="cmd-hint">ENFORCED</span> &bull; Coffee: <span class="cmd-hint">NEEDED</span>
    `,
    arc: () => `
      Core: MK-85 Clean Energy Unit &bull; Output: 8 GJ/s<br>
      Status: <span class="cmd-hint">NOMINAL (100%)</span> &bull; Encryption: AES-128-CBC + HMAC-SHA256
    `,
    avengers: () => `
      <em>"Sometimes you gotta run before you can walk."</em> — Tony Stark<br>
      Ready for Cloud Security, Network Security &amp; SOC/DFIR missions.
    `,
    stark: () => `
      Stark Industries style HUD active. Toggle <strong>STARK HUD / STEALTH DEV</strong> in the top bar anytime.
    `,
    skills: () => `
      AWS: EC2, S3, IAM, VPC, Lambda, RDS, Route 53, Security Hub, GuardDuty<br>
      Audit/Red: Pacu, CloudGoat, Prowler, PMapper, Stratus Red Team, TruffleHog<br>
      Network: Linux CLI, iptables, WireGuard, Wireshark, tcpdump, Docker, Terraform<br>
      Code: Python, JSON, YAML
    `,
    projects: () => `
      01. Linux Network Namespaces Lab — <a href="https://github.com/ALEX83-rgb/linux-namespace-enterprise-network-lab" target="_blank" rel="noopener">GitHub ↗</a><br>
      02. WireGuard VPN Gateway Lab — <a href="https://github.com/ALEX83-rgb/zero-trust-wireguard-vpn-lab" target="_blank" rel="noopener">GitHub ↗</a><br>
      03. DFIR Mini Project: Windows Startup Persistence<br>
      04. LanWatch — Consent-Based LAN Monitoring Tool (Python, AES-128 + HMAC)
    `,
    certs: () => `
      &bull; Cyber Security and Privacy — NPTEL SWAYAM<br>
      &bull; Network Fundamentals — Fortinet<br>
      &bull; Threat Intelligence and Hunting — IBM SkillsBuild<br>
      &bull; Cybersecurity Fundamentals — IBM SkillsBuild<br>
      &bull; Dark Web, Anonymity &amp; Cryptocurrency — EC-Council<br>
      &bull; Intro to Cyber Security — Simplilearn SkillUp<br>
      &bull; Intro to Cyber Security — SWAYAM / UOU (72%)
    `,
    contact: () => `
      Email: <a href="mailto:jainammm2312@gmail.com">jainammm2312@gmail.com</a><br>
      GitHub: <a href="https://github.com/ALEX83-rgb" target="_blank" rel="noopener">github.com/ALEX83-rgb</a><br>
      LinkedIn: <a href="https://linkedin.com/in/jainammmshah" target="_blank" rel="noopener">linkedin.com/in/jainammmshah</a><br>
      Web: jainamprotfolio.website
    `,
    resume: () => {
      const link = document.createElement("a");
      link.href = "assets/Jainam_Shah_Resume.pdf";
      link.download = "Jainam_Shah_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast("Downloading Jainam_Shah_Resume.pdf");
      return `Transmitting <strong>Jainam_Shah_Resume.pdf</strong>...`;
    },
    ls: () => `dossier/ &nbsp; arsenal/ &nbsp; protocols/ &nbsp; clearance/ &nbsp; comms/ &nbsp; Jainam_Shah_Resume.pdf`
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      termOutput.innerHTML = `<div class="term-line muted">Console cleared. Type <span class="cmd-hint">help</span> or <span class="cmd-hint">jarvis</span>.</div>`;
      return;
    }

    const entry = document.createElement("div");
    entry.className = "term-entry";
    entry.innerHTML = `<span class="term-prompt">jarvis:~$</span> <span class="term-cmd">${escapeHtml(raw.trim())}</span>`;
    termOutput.appendChild(entry);

    const handler = COMMANDS[cmd];
    if (handler) {
      const resp = document.createElement("div");
      resp.className = "term-response";
      resp.innerHTML = handler();
      termOutput.appendChild(resp);
    } else {
      const err = document.createElement("div");
      err.className = "term-err";
      err.textContent = `unknown protocol: ${cmd}. Try 'help' or 'jarvis'.`;
      termOutput.appendChild(err);
    }

    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(termInput.value);
      termInput.value = "";
    });
  }

  cmdChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
      if (termInput) termInput.focus();
    });
  });

  // 5. Skills Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      skillCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
        if (match) card.classList.add("visible");
      });
    });
  });

  // 6. Copy to clipboard + Toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Copied to clipboard!");
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("Copied to clipboard!");
      }
    });
  });

  // 7. Scroll Reveal + Active Nav + Mobile Menu
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener(
    "scroll",
    () => {
      if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 24);
      let current = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) current = sec.getAttribute("id");
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
      });
    },
    { passive: true }
  );

  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-links");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 8. Live IST Clock
  const clockEl = document.getElementById("live-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
      clockEl.textContent = `IST ${fmt.format(new Date())}`;
    } catch {
      clockEl.textContent = "IST";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 9. Interactive HUD Network Node Canvas
  const canvas = document.getElementById("network-canvas");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const nodeCount = Math.min(56, Math.floor((width * height) / 25000));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: Math.random() * 1.4 + 1
    }));
    const mouse = { x: -9999, y: -9999 };

    window.addEventListener(
      "resize",
      () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      },
      { passive: true }
    );

    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isStark = htmlEl.getAttribute("data-theme") === "stark";
      const nodeColor = isStark ? "rgba(0, 229, 255, 0.6)" : "rgba(52, 211, 153, 0.55)";
      const lineRGB = isStark ? "0, 229, 255" : "34, 211, 238";
      const mouseRGB = isStark ? "245, 176, 65" : "16, 185, 129";

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 135) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (mdist < 160) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${mouseRGB}, ${(1 - mdist / 160) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
})();
