![Naveen Sharma — AI Automation & Integration Engineer](docs/assets/banner.svg)

![Workflow automation in motion](docs/assets/workflow-motion.gif)

<div align="center">

# Naveen Sharma — Portfolio

**The source for [naveensharma.net](https://naveensharma.net/): practical AI automation, SaaS implementation, and workflow systems.**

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

I'm **Naveen Sharma**, an **AI Automation & Integration Engineer | SaaS Implementation Specialist**, and founder of [Opility](https://opility.com/). I am also open to suitable full-time roles in AI automation, integration, and SaaS implementation. This repository contains my personal portfolio site — the projects, interactive demonstrations, qualifications, and story behind my work in AI automation and SaaS implementation.

Projects on the site include live work, interactive demonstrations with sample data, and reference implementations, each presented in context.

## Background in brief

- **Shivam Institute** — franchisee owner, Aug 2012–Sep 2015; early business ownership and operations.
- **Bolt Healthcare** — SaaS Implementation Specialist & Workflow QA, Aug 2022–May 2026 (contract, remote): configured workflows inside their platform.
- **Education** — BCA, Amity University Online, Cloud & Security, CGPA 7.62/10, First Division (2022–2025).

## Education and professional development

Completed learning includes Zapier Academy paths (AI Builder, MCP and Account Admin Essentials), JSM Fundamentals with AI (Atlassian), QA Manual & Automation (Smart College / Great Learning Academy), and the be10x Certificate of Mastery for the AI Agents & Autonomous Systems crash course. Make Academy Foundation and Advanced training is in progress. Additional self-directed learning spans HubSpot Academy, Postman Academy, OpenAI Academy, Anthropic Academy and Microsoft Learn.

[View qualifications and certificate evidence](https://naveensharma.net/#qualifications) · [View the AI Agents certificate](https://naveensharma.net/certifications.html?group=ai-agents)

## Highlights

- **Ella, the site assistant** — an AI assistant embedded in the portfolio that answers questions about Naveen's work.
- **Interactive demonstrations** — sample-data workbench flows with conditional fields and validation, including intake, manufacturing, and institute demos.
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
    Fn --> Provider[AI provider]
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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Security reports: see [SECURITY.md](SECURITY.md). The Playwright/axe checks are the site's safety net — please keep them green.

## License

The content, branding, and personal material in this repository are Naveen Sharma's; no licence is granted for reuse.

---

<div align="center">

**[naveensharma.net](https://naveensharma.net/)** · **[opility.com](https://opility.com/)** · [GitHub profile](https://github.com/naveensharmatech)

</div>
