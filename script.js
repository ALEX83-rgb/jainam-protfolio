/* Jainam Shah — Interactive Developer & Cloud Security Portfolio */

(() => {
  // 1. Typing Role Animation
  const roles = [
    "cloud-security-aws",
    "network-security",
    "wireguard-vpn-labs",
    "dfir-artifact-analysis",
    "iam-hardening"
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
      setTimeout(tickRole, 40);
    } else {
      charIdx++;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tickRole, 1800);
        return;
      }
      setTimeout(tickRole, 72);
    }
  }
  setTimeout(tickRole, 1600);

  // 2. Interactive Terminal
  const termOutput = document.getElementById("terminal-output");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  const cmdChips = document.querySelectorAll(".chip[data-cmd]");

  const COMMANDS = {
    help: () => `
      Available commands:<br>
      <span class="cmd-hint">whoami</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— about Jainam Shah<br>
      <span class="cmd-hint">skills</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— core cloud &amp; security stack<br>
      <span class="cmd-hint">projects</span> &nbsp;&nbsp;&nbsp;— featured networking &amp; DFIR labs<br>
      <span class="cmd-hint">certs</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— verified certifications<br>
      <span class="cmd-hint">contact</span> &nbsp;&nbsp;&nbsp;&nbsp;— email, LinkedIn, GitHub<br>
      <span class="cmd-hint">resume</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— download PDF resume<br>
      <span class="cmd-hint">ls</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— list portfolio sections<br>
      <span class="cmd-hint">clear</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— clear terminal output
    `,
    whoami: () => `
      <strong>Jainam Shah</strong> — B.Sc. Cyber Security @ Indus University ('27)<br>
      Location: Ahmedabad, Gujarat, India<br>
      Focus: AWS Cloud Security &bull; Network Security &bull; DFIR
    `,
    skills: () => `
      AWS: EC2, S3, IAM, VPC, Lambda, RDS, Route 53, Security Hub, GuardDuty<br>
      Offensive/Audit: Pacu, CloudGoat, Prowler, PMapper, Stratus Red Team, TruffleHog<br>
      Network/OS: Linux CLI, iptables, WireGuard, Wireshark, tcpdump, Docker, Terraform<br>
      Code: Python, JSON, YAML
    `,
    projects: () => `
      01. Linux Network Namespaces &amp; Enterprise Routing Lab — <a href="https://github.com/ALEX83-rgb/linux-namespace-enterprise-network-lab" target="_blank" rel="noopener">GitHub ↗</a><br>
      02. Containerized WireGuard VPN Gateway Lab — <a href="https://github.com/ALEX83-rgb/zero-trust-wireguard-vpn-lab" target="_blank" rel="noopener">GitHub ↗</a><br>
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
      return `Downloading <strong>Jainam_Shah_Resume.pdf</strong>...`;
    },
    ls: () => `about/ &nbsp; skills/ &nbsp; projects/ &nbsp; certs/ &nbsp; contact/ &nbsp; Jainam_Shah_Resume.pdf`,
    "cat summary.txt": () =>
      `Seeking an entry-level cybersecurity, network security, or cloud security opportunity to apply practical skills and contribute to security operations.`
  };

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      termOutput.innerHTML = `<div class="term-line muted">Terminal cleared. Type <span class="cmd-hint">help</span> to list commands.</div>`;
      return;
    }

    const entry = document.createElement("div");
    entry.className = "term-entry";
    entry.innerHTML = `<span class="term-prompt">jainam@sec-lab:~$</span> <span class="term-cmd">${escapeHtml(raw.trim())}</span>`;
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
      err.textContent = `command not found: ${cmd}. Try 'help'.`;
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

  // 3. Skills Filter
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

  // 4. Copy to clipboard + Toast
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

  // 5. Scroll Reveal + Active Nav + Navbar Shadow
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
      { threshold: 0.12 }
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

  // Mobile Menu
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

  // 6. Live IST Clock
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

  // 7. Subtle Interactive Network Canvas
  const canvas = document.getElementById("network-canvas");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const nodeCount = Math.min(54, Math.floor((width * height) / 26000));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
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
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(52, 211, 153, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 135) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 150) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - mdist / 150) * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }
})();
