/* Jainam Shah — Cinematic Scroll & Opening Choreography */

(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Cinematic Opening Preloader (0% -> 100% -> Split Curtain Wipe)
  const introEl = document.getElementById("cinematic-intro");
  const introBar = document.getElementById("intro-bar");
  const introCounter = document.getElementById("intro-counter");
  const skipBtn = document.getElementById("skip-intro");
  const replayBtn = document.getElementById("replay-intro");
  let rafId = null;
  let introTimers = [];

  function clearIntro() {
    if (rafId) cancelAnimationFrame(rafId);
    introTimers.forEach((t) => clearTimeout(t));
    introTimers = [];
  }

  function finishIntro() {
    clearIntro();
    if (introEl) introEl.classList.add("done");
    document.body.classList.remove("intro-lock");
    document.body.classList.add("hero-ready");
  }

  function playIntro() {
    if (!introEl) {
      document.body.classList.add("hero-ready");
      return;
    }
    if (reduceMotion) {
      finishIntro();
      return;
    }
    clearIntro();
    document.body.classList.remove("hero-ready");
    document.body.classList.add("intro-lock");
    introEl.classList.remove("done", "open", "playing");
    if (introBar) introBar.style.width = "0%";
    if (introCounter) introCounter.textContent = "00%";

    void introEl.offsetWidth;
    introEl.classList.add("playing");

    const duration = 1850;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const pct = Math.round(eased * 100);
      if (introBar) introBar.style.width = `${pct}%`;
      if (introCounter) introCounter.textContent = `${String(pct).padStart(2, "0")}%`;

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        introTimers.push(
          setTimeout(() => {
            introEl.classList.add("open");
            document.body.classList.add("hero-ready");
          }, 160)
        );
        introTimers.push(setTimeout(finishIntro, 1080));
      }
    }
    rafId = requestAnimationFrame(step);
  }

  if (skipBtn) skipBtn.addEventListener("click", finishIntro);
  if (replayBtn) replayBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    playIntro();
  });
  playIntro();

  // 2. Typing Role Effect
  const roles = [
    "AWS Cloud Security",
    "Network Defense & iptables",
    "WireGuard VPN Labs",
    "LanWatch — Encrypted Tooling",
    "Digital Forensics (DFIR)"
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
        setTimeout(tickRole, 260);
        return;
      }
      setTimeout(tickRole, 34);
    } else {
      charIdx++;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tickRole, 1900);
        return;
      }
      setTimeout(tickRole, 66);
    }
  }
  setTimeout(tickRole, 2200);

  // 3. Scroll-Linked Parallax + Progress Bar + Active Rail/Nav + Live Telemetry
  const progressBar = document.getElementById("scroll-progress");
  const heroImg = document.getElementById("hero-img");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const railDots = document.querySelectorAll(".rail-dot");
  const dockItems = document.querySelectorAll(".dock-item");
  const telSec = document.getElementById("tel-sec");
  const telPct = document.getElementById("tel-pct");
  const sections = document.querySelectorAll("section[id]");

  const SEC_LABELS = {
    top: "00_HOME",
    about: "01_DOSSIER",
    skills: "02_ARSENAL",
    projects: "03_LABS",
    console: "04_SHELL",
    certs: "05_CERTS",
    contact: "06_COMMS"
  };

  function onScroll() {
    const sy = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.round((sy / maxScroll) * 100));
    if (progressBar) {
      progressBar.style.width = `${(sy / maxScroll) * 100}%`;
    }
    if (telPct) telPct.textContent = `${String(pct).padStart(2, "0")}%`;
    if (navbar) navbar.classList.toggle("scrolled", sy > 36);

    if (heroImg && sy < window.innerHeight * 1.3) {
      const yShift = sy * 0.2;
      const scale = 1.03 + sy * 0.00024;
      heroImg.style.transform = `translate3d(0, ${yShift}px, 0) scale(${scale})`;
    }

    // Subtle scroll-linked float on section headers
    sections.forEach((sec) => {
      const hdr = sec.querySelector(".section-header");
      if (!hdr) return;
      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const norm = (rect.top - window.innerHeight * 0.5) / window.innerHeight;
        hdr.style.transform = `translate3d(0, ${(norm * 18).toFixed(1)}px, 0)`;
      }
    });

    let current = "top";
    sections.forEach((sec) => {
      if (sy >= sec.offsetTop - 220) current = sec.id;
    });
    if (telSec) telSec.textContent = `SEC: ${SEC_LABELS[current] || current.toUpperCase()}`;
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
    railDots.forEach((d) => d.classList.toggle("active", d.dataset.section === current));
    dockItems.forEach((d) => d.classList.toggle("active", d.dataset.section === current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3b. Developer "Decrypt" Text Effect on Section Tags when scrolled into view
  const cipherChars = "01#@$%&*/_<>";
  function decryptTag(el) {
    const finalText = el.dataset.final || el.textContent;
    el.dataset.final = finalText;
    el.classList.add("decrypting");
    let iter = 0;
    const interval = setInterval(() => {
      el.textContent = finalText
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === "—" || ch === "-") return ch;
          if (idx < iter) return finalText[idx];
          return cipherChars[Math.floor(Math.random() * cipherChars.length)];
        })
        .join("");
      iter += 0.65;
      if (iter >= finalText.length) {
        clearInterval(interval);
        el.textContent = finalText;
        el.classList.remove("decrypting");
      }
    }, 28);
  }

  if ("IntersectionObserver" in window) {
    const tagObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            decryptTag(entry.target);
            tagObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll(".section-tag").forEach((tag) => tagObs.observe(tag));
  }

  // 4. Staggered Scroll Reveals (IntersectionObserver)
  const revealEls = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el, idx) => {
      if (el.classList.contains("skill-card") || el.classList.contains("cert-card")) {
        el.style.transitionDelay = `${(idx % 3) * 65}ms`;
      }
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // 5. Subtle 3D Tilt + Cursor Spotlight on Project Cards
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const x = px / rect.width - 0.5;
        const y = py / rect.height - 0.5;
        card.style.setProperty("--mx", `${px}px`);
        card.style.setProperty("--my", `${py}px`);
        card.style.transform = `perspective(900px) rotateX(${-y * 4.5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 5b. Animated Count-Up Metrics when scrolled into view
  const countEls = document.querySelectorAll(".metric-num[data-count]");
  if (countEls.length && "IntersectionObserver" in window && !reduceMotion) {
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const start = performance.now();
          const dur = 950;
          function tick(now) {
            const p = Math.min(1, (now - start) / dur);
            const val = Math.round((1 - Math.pow(1 - p, 3)) * target);
            el.textContent = String(val).padStart(2, "0");
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          countObs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    countEls.forEach((el) => countObs.observe(el));
  }

  // 6. Skills Filter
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

  // 7. Interactive Terminal
  const termOutput = document.getElementById("terminal-output");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");

  const COMMANDS = {
    help: () => `
      Commands: <span class="term-hi">whoami</span>, <span class="term-hi">skills</span>,
      <span class="term-hi">projects</span>, <span class="term-hi">certs</span>,
      <span class="term-hi">contact</span>, <span class="term-hi">resume</span>,
      <span class="term-hi">clear</span>
    `,
    whoami: () => `
      <strong>Jainam Shah</strong> — B.Sc. Cyber Security @ Indus University ('27)<br>
      Location: Ahmedabad, Gujarat, India<br>
      Focus: AWS Cloud Security &bull; Network Security &bull; LanWatch &bull; DFIR
    `,
    skills: () => `
      AWS: EC2, S3, IAM, VPC, Lambda, RDS, Route 53, Security Hub, GuardDuty<br>
      Security: Pacu, CloudGoat, Prowler, PMapper, Stratus Red Team, TruffleHog<br>
      Network/OS: Linux CLI, iptables, WireGuard, Wireshark, tcpdump, Docker, Terraform<br>
      Code: Python, JSON, YAML
    `,
    projects: () => `
      01. Linux Network Namespaces Lab — <a href="https://github.com/ALEX83-rgb/linux-namespace-enterprise-network-lab" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br>
      02. WireGuard VPN Gateway Lab — <a href="https://github.com/ALEX83-rgb/zero-trust-wireguard-vpn-lab" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br>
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
      Email: <a href="mailto:jainammm2312@outlook.com">jainammm2312@outlook.com</a><br>
      GitHub: <a href="https://github.com/ALEX83-rgb" target="_blank" rel="noopener noreferrer">github.com/ALEX83-rgb</a><br>
      LinkedIn: <a href="https://linkedin.com/in/jainammmshah" target="_blank" rel="noopener noreferrer">linkedin.com/in/jainammmshah</a><br>
      Site: jainamprotfolio.website
    `,
    resume: () => {
      const a = document.createElement("a");
      a.href = "assets/Jainam_Shah_Resume.pdf";
      a.download = "Jainam_Shah_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast("Downloading Jainam_Shah_Resume.pdf");
      return `Downloading <strong>Jainam_Shah_Resume.pdf</strong>...`;
    }
  };

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || !termOutput) return;
    if (cmd === "clear") {
      termOutput.innerHTML = `<div class="term-muted">Cleared. Type <span class="term-hi">help</span> to continue.</div>`;
      return;
    }
    const entry = document.createElement("div");
    entry.className = "term-entry";
    entry.innerHTML = `<span class="term-prompt">jainam@sec:~$</span> ${escapeHtml(raw.trim())}`;
    termOutput.appendChild(entry);

    if (COMMANDS[cmd]) {
      const resp = document.createElement("div");
      resp.className = "term-resp";
      resp.innerHTML = COMMANDS[cmd]();
      termOutput.appendChild(resp);
    } else {
      const err = document.createElement("div");
      err.className = "term-err";
      err.textContent = `command not found: ${cmd}. Try 'help'.`;
      termOutput.appendChild(err);
    }
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCommand(termInput.value);
      termInput.value = "";
    });
  }

  document.querySelectorAll(".chip[data-cmd]").forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
      if (termInput) termInput.focus();
    });
  });

  // 8. Copy + Toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = btn.dataset.copy;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast("Copied to clipboard!");
    });
  });

  // 9. Mobile Menu
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-links");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      menuToggle.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 10. Live IST Clock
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

  // 11. Vivid Live Wallpaper Canvas (Flowing Streaks + Rising Embers + Web Mesh)
  const canvas = document.getElementById("ambient-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const isMobile = w < 780;
    const nodeCount = isMobile ? 28 : Math.min(62, Math.floor((w * h) / 20000));
    const emberCount = isMobile ? 24 : 46;
    const streakCount = isMobile ? 4 : 8;

    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.0
    }));

    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: -(Math.random() * 0.75 + 0.32),
      vx: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2.4 + 0.9,
      a: Math.random() * 0.65 + 0.25,
      color: Math.random() > 0.35 ? "255, 72, 66" : "255, 168, 92"
    }));

    const streaks = Array.from({ length: streakCount }, () => ({
      x: Math.random() * w * 1.4 - w * 0.2,
      y: Math.random() * h,
      len: Math.random() * 160 + 90,
      speed: Math.random() * 1.6 + 0.85,
      alpha: Math.random() * 0.22 + 0.08
    }));

    const mouse = { x: -9999, y: -9999 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }, { passive: true });

    function renderBg() {
      ctx.clearRect(0, 0, w, h);

      // Diagonal crimson energy streaks (live wallpaper motion)
      for (const s of streaks) {
        s.x += s.speed;
        s.y -= s.speed * 0.45;
        if (s.x > w + s.len || s.y < -s.len) {
          s.x = -s.len + Math.random() * (w * 0.4);
          s.y = Math.random() * (h * 1.2) + h * 0.1;
        }
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y + s.len * 0.45);
        grad.addColorStop(0, `rgba(255, 42, 60, ${s.alpha})`);
        grad.addColorStop(0.5, `rgba(255, 107, 74, ${s.alpha * 0.55})`);
        grad.addColorStop(1, "rgba(255, 42, 60, 0)");
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y + s.len * 0.45);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Glowing rising crimson & sunset embers
      for (const e of embers) {
        e.x += e.vx;
        e.y += e.vy;
        if (e.y < -12) {
          e.y = h + 12;
          e.x = Math.random() * w;
        }
        if (e.x < -12) e.x = w + 12;
        if (e.x > w + 12) e.x = -12;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${e.color}, ${e.a})`;
        ctx.shadowColor = `rgba(${e.color}, 0.7)`;
        ctx.shadowBlur = 8;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Dynamic web-mesh constellation lines
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 62, 78, 0.72)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 145) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 185) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(255, 42, 60, ${(1 - md / 185) * 0.55})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      requestAnimationFrame(renderBg);
    }
    renderBg();
  }

  // 12. Custom Small Spider-Web Cursor + Click Web Ripple (desktop only)
  const webCursor = document.getElementById("web-cursor");
  if (webCursor && window.matchMedia("(pointer: fine)").matches) {
    document.body.classList.add("has-web-cursor");
    let tx = -100, ty = -100;
    let cx = -100, cy = -100;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });

    function followCursor() {
      cx += (tx - cx) * 0.28;
      cy += (ty - cy) * 0.28;
      webCursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(followCursor);
    }
    followCursor();

    const hoverSelector = "a, button, input, [role='tab'], .chip, .project-card, .cert-card, .skill-card";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(hoverSelector)) webCursor.classList.add("hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(hoverSelector)) webCursor.classList.remove("hover");
    });

    window.addEventListener("mousedown", (e) => {
      webCursor.classList.add("clicking");
      const ripple = document.createElement("div");
      ripple.className = "web-click-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 580);
    });
    window.addEventListener("mouseup", () => {
      webCursor.classList.remove("clicking");
    });

    document.addEventListener("mouseleave", () => { webCursor.style.opacity = "0"; });
    document.addEventListener("mouseenter", () => { webCursor.style.opacity = "1"; });
  }

  // 13. Hanging Spider-Man playful bounce on click
  const hangingSpidey = document.getElementById("hanging-spidey");
  if (hangingSpidey) {
    const quips = [
      "With great cloud access comes great IAM least-privilege!",
      "Your friendly neighborhood Cyber Security student.",
      "THWIP! Check out the LanWatch lab below.",
      "Just hanging around securing VPCs."
    ];
    let qIdx = 0;
    hangingSpidey.addEventListener("click", () => {
      hangingSpidey.classList.remove("bounce");
      void hangingSpidey.offsetWidth;
      hangingSpidey.classList.add("bounce");
      showToast(quips[qIdx % quips.length]);
      qIdx++;
      setTimeout(() => hangingSpidey.classList.remove("bounce"), 1150);
    });
  }
})();
