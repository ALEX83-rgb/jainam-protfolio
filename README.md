# Jainam Shah — Portfolio (`jainamprotfolio.website`)

Creative developer & cybersecurity portfolio website built for **Jainam Shah** (B.Sc. Cyber Security @ Indus University, Ahmedabad).

## Features
- **Interactive CLI Terminal** — Run commands like `whoami`, `skills`, `projects`, `certs`, `contact`, `resume`, `ls`, `clear`.
- **Network Canvas Background** — Lightweight interactive node-mesh reacting to mouse movement.
- **Filterable Skill Matrix** — Browse AWS, IAM/Cloud Security, Networking, Security Monitoring, DevSecOps/IaC, Offensive Tools, and DFIR.
- **Project Lab Showcase** — Detailed cards with direct GitHub links, copyable clone commands, and expandable lab specs.
- **One-Click Resume Download** — Serves `assets/Jainam_Shah_Resume.pdf`.
- **GitHub Pages Ready** — Static zero-build deployment with `CNAME` preconfigured for `jainamprotfolio.website`.

## Deploying on GitHub Pages + Custom Domain (`jainamprotfolio.website`)

1. Push this repository to GitHub (e.g., `https://github.com/ALEX83-rgb/jainam-portfolio`).
2. In your GitHub repo: **Settings → Pages → Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)` → Save
3. In your domain registrar's **DNS Zone Editor** (for `jainamprotfolio.website`), add:
   - **4 `A` records** pointing `@` to:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **1 `CNAME` record**:
     - Name: `www` → Target: `alex83-rgb.github.io`
4. Wait 5–30 minutes for DNS propagation, then enable **Enforce HTTPS** in GitHub Pages settings.
