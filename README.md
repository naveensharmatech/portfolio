![Naveen Sharma — AI Automation & Integration Engineer](docs/assets/banner.svg)

![Workflow automation in motion](docs/assets/workflow-motion.gif)

<div align="center">

# Naveen Sharma — Portfolio

**The source for [naveensharma.net](https://naveensharma.net/): practical AI automation, SaaS implementation, and workflow systems, presented with honest status labels.**

[![Live site](https://img.shields.io/badge/live-naveensharma.net-172321?style=for-the-badge&labelColor=a7d94f)](https://naveensharma.net/)
[![Opility](https://img.shields.io/badge/Opility-opility.com-172321?style=for-the-badge&labelColor=a7d94f)](https://opility.com/)

![React 18](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=black)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Playwright + axe](https://img.shields.io/badge/CI-Playwright_%2B_axe-2ead33?logo=playwright&logoColor=white)
![Dependabot](https://img.shields.io/badge/Dependabot-enabled-025e8c?logo=dependabot&logoColor=white)
![Last commit](https://img.shields.io/github/last-commit/naveensharmatech/portfolio?color=a7d94f)

[Live site](https://naveensharma.net/) · [Projects](https://naveensharma.net/#projects) · [Contact](https://naveensharma.net/#contact) · [Opility](https://opility.com/)

</div>

## About

I'm **Naveen Sharma**, an **AI Automation & Integration Engineer | SaaS Implementation Specialist**, and founder of [Opility](https://opility.com/). I am also open to suitable full-time roles in AI automation, integration, and SaaS implementation — both are true: Opility is a founder-led venture being built progressively. This repository contains my personal portfolio site — the projects, interactive demonstrations, qualifications, and story behind my work in AI automation and SaaS implementation.

Every project on the site is labelled by its actual status: live, demonstration, reference code, or concept. Figures quoted for projects such as the [Customer Inquiry Router](https://github.com/naveensharmatech/customer-inquiry-router-zapier) are **reported figures, not independently audited** — the README and the site use that same wording so the two never drift apart.

## Background in brief

- **Shivam Institute** — franchisee owner, Aug 2012–Sep 2015; early business ownership and operations (the site's institute demo is illustrative, not production proof).
- **Bolt Healthcare** — SaaS Implementation Specialist & Workflow QA, Aug 2022–May 2026 (contract, remote): configured workflows inside their platform; employment experience, not an Opility client.
- **Education** — BCA, Amity University Online, Cloud & Security, CGPA 7.62/10, First Division (2022–2025).

## Highlights

- **Ella, the site assistant** — a personal assistant embedded in the portfolio (live AI responses depend on provider configuration).
- **Interactive, sample-data demonstrations** — including intake/mapping workbench flows with conditional fields and validation, clearly marked as demonstrations.
- **Accessibility checked in CI** — Playwright acceptance tests with axe-core accessibility checks.
- **Content hygiene checks** — a `check:content` script guards published content, alongside ESLint.
- **Dependency hygiene** — Dependabot keeps packages current.
- **Reduced-motion support** and readable, dimensional design in the site's green identity.

## Architecture

```mermaid
flowchart LR
    Visitor([Visitor]) --> Site[React 18 + Vite 8<br/>Tailwind CSS 4]
    Site --> Ella[Ella assistant UI]
    Ella --> Fn[functions/<br/>serverless endpoints]
    Fn --> Provider[AI provider<br/>when configured]
    Site --> Demos[Sample-data<br/>demonstrations]
    CI[GitHub Actions] --> Tests[Playwright + axe<br/>acceptance tests]
    CI --> Lint[ESLint + content checks]
    Dependabot --> CI
```

## Quick start

```bash
git clone https://github.com/naveensharmatech/portfolio.git
cd portfolio
npm install
npm run dev        # local development (Vite)
```

Other scripts defined in `package.json`:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build (Vite) |
| `npm run preview` | Preview the production build |
| `npm run test:acceptance` | Playwright acceptance tests (incl. axe accessibility checks) |
| `npm run test:chat` | Node test suite for the chat logic |
| `npm run check:content` | Content consistency checks |
| `npm run lint` | ESLint |

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 18, Lucide icons |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 (PostCSS) |
| Testing | Playwright, axe-core, Node test runner |
| Quality | ESLint, content checks, Dependabot |

## Status

The site is live at [naveensharma.net](https://naveensharma.net/) and actively maintained. Demonstration features are labelled as such on the site; live AI behaviour depends on provider configuration. Project impact figures are reported, not audited.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Security reports: see [SECURITY.md](SECURITY.md). Please don't disturb the CI configuration without discussion — the Playwright/axe checks are the site's safety net.

## License

No license is asserted in this README; see the repository for any license file. The content, branding, and personal material are Naveen Sharma's.

---

<div align="center">

**[naveensharma.net](https://naveensharma.net/)** · **[opility.com](https://opility.com/)** · [GitHub profile](https://github.com/naveensharmatech)

</div>
