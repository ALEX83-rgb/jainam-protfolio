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

  // 3. Scroll-Linked Parallax + Progress Bar + Active Rail/Nav
  const progressBar = document.getElementById("scroll-progress");
  const heroImg = document.getElementById("hero-img");
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const railDots = document.querySelectorAll(".rail-dot");
  const dockItems = document.querySelectorAll(".dock-item");
  const sections = document.querySelectorAll("section[id]");

  function onScroll() {
    const sy = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && maxScroll > 0) {
      progressBar.style.width = `${(sy / maxScroll) * 100}%`;
    }
    if (navbar) navbar.classList.toggle("scrolled", sy > 36);

    if (heroImg && !reduceMotion && sy < window.innerHeight * 1.2) {
      const yShift = sy * 0.16;
      const scale = 1.03 + sy * 0.00018;
      heroImg.style.transform = `translate3d(0, ${yShift}px, 0) scale(${scale})`;
    }

    let current = "top";
    sections.forEach((sec) => {
      if (sy >= sec.offsetTop - 220) current = sec.id;
    });
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
    railDots.forEach((d) => d.classList.toggle("active", d.dataset.section === current));
    dockItems.forEach((d) => d.classList.toggle("active", d.dataset.section === current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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

  // 5. Subtle 3D Tilt on Project Cards
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-y * 4.5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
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
})();
