"use client";

import { EllaChat, Approach, AboutDetails } from "./RestoredContent";

import { useState, useEffect, useRef } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, ChevronDown, Code2, FileCheck2,
  Github, Linkedin, Menu, Workflow, X, CircleUserRound, Mail,
} from "lucide-react";

const skillGroups = [
  { title: "Workflow & AI Automation", items: ["Make", "Zapier", "n8n", "OpenAI / LLM APIs", "Apify"] },
  { title: "APIs & Data", items: ["REST APIs", "Webhooks", "JSON parsing", "Data mapping", "Validation"] },
  { title: "SaaS & CRM Operations", items: ["HubSpot", "Jira Service Management", "Client onboarding", "UAT / QA testing", "eSignatures"] },
];

const qualifications = [
  { category: "Certifications & Completed Training", items: [
    { title: "Zapier Academy — AI Builder, MCP & Account Admin Essentials", organization: "Zapier · Completed", status: "Completed" },
    { title: "JSM Fundamentals with AI", organization: "Atlassian · Completed", status: "Completed", certificateGroup: "jira", certificateLabel: "View Atlassian credentials" },
    { title: "QA Manual & Automation", organization: "Smart College · Great Learning Academy", status: "Completed", certificateGroup: "qa", certificateLabel: "View QA certificates" },
    { title: "AI Agents & Autonomous Systems", organization: "be10x · Certificate of Mastery · 8 November 2026", status: "Completed", certificateGroup: "ai-agents", certificateLabel: "View Certificate of Mastery" },
  ]},
  { category: "Education", items: [
    { title: "Bachelor of Computer Applications (BCA)", organization: "Amity University Online · Cloud & Security · CGPA 7.62/10 · First Division", status: "Completed" },
  ]},
  { category: "Ongoing Professional Development", items: [
    { title: "Foundation & Advanced training", organization: "Make Academy", status: "In progress" },
    { title: "Workflow automation, CRM & API testing", organization: "HubSpot Academy · Postman Academy", status: "Self-directed learning" },
    { title: "AI tools & development", organization: "OpenAI Academy · Anthropic Academy · Microsoft Learn", status: "Self-directed learning" },
  ]},
];

const projects = [
  { number:"01", type:"AI-assisted workflow orchestration", title:"Customer Inquiry Router", problem:"Inbound enquiries can be delayed when teams manually review messages, decide priority and create CRM follow-ups.", architecture:"Gmail trigger → filtering → Claude priority classification / local JavaScript fallback → HIGH / MEDIUM / LOW Zapier Paths → approved email response + optional HubSpot action", stack:["Zapier","Claude API","HubSpot","Gmail","JavaScript"], reliability:"Three explicit priority routes, a deterministic local keyword-classifier fallback, human escalation for ambiguous cases, and separate checkpoints for trigger capture, classification, CRM writes and email delivery. The local classifier includes 10 deterministic test cases.", impact:"Reported case-study outcomes: approximately 98% less manual triage · initial acknowledgment reduced from about 24 hours to about 5 minutes · lead capture increased from 60% to 100%.", proof:"Architecture documentation, local classifier and test suite", href:"https://github.com/naveensharmatech/customer-inquiry-router-zapier", proofHref:"https://github.com/naveensharmatech/customer-inquiry-router-zapier", linkLabel:"Inspect source & workflow" },
  { number:"02", type:"Lead research & data extraction", title:"B2B Lead Generator", problem:"Manual company research and copying publicly available business details into prospecting sheets is repetitive and difficult to standardize.", architecture:"Apify actor input → business discovery / extraction → structured company records → export for prospect research", stack:["Apify","Crawlee","Node.js"], reliability:"Published actor provides a repeatable extraction interface and structured output. Validate target-specific coverage, deduplication and field completeness against each use case.", impact:"50+ records per run · ~30 minutes saved per batch compared with manual research.", proof:"Published Apify actor", href:"https://apify.com/opility/b2b-leads-scraper-1-5-1k-leads-emails-phones", proofHref:"https://apify.com/opility/b2b-leads-scraper-1-5-1k-leads-emails-phones", linkLabel:"View published actor" },
  { number:"03", type:"E-commerce data extraction", title:"Shopify Store Lead Extractor", problem:"Store research requires collecting and organizing public storefront information across multiple sites.", architecture:"Actor input → storefront discovery → public store details / catalog signals → structured research output", stack:["Apify","Python","BeautifulSoup"], reliability:"A published actor packages the extraction workflow. Output quality should be checked for missing fields, duplicate stores and site-specific markup changes before downstream use.", impact:"50+ stores per run · ~40 minutes saved per batch compared with manual research.", proof:"Published Apify actor", href:"https://apify.com/opility/shopify-store-lead-extractor-emails-catalog-size-apps", proofHref:"https://apify.com/opility/shopify-store-lead-extractor-emails-catalog-size-apps", linkLabel:"View published actor" },
  { number:"04", type:"SaaS onboarding data transformation", title:"SaaS Onboarding Request Mapper", problem:"Nested onboarding payloads are harder to use downstream when key company, contact and subscription values are not normalized.", architecture:"Webhook request → nested JSON parsing → field mapping → four normalized variables", stack:["Make","Webhooks","JSON","Data mapping"], reliability:"Functionally tested with a 25-seat synthetic request. The recorded execution completed two modules with zero errors in 93 ms; it did not provision an account or represent a real customer.", impact:"Verified technical result: 2 modules · 0 errors · 93 ms on the documented synthetic test. Operational savings require a live baseline.", proof:"Workflow blueprint and shared scenario", href:"https://opility.com/projects/saas-onboarding-request-mapper", proofHref:"https://us2.make.com/public/shared-scenario/I3VIsZ2Uq7F/saa-s-onboarding-request-mapper", linkLabel:"Open case study" },
];
const capabilities = [
  { icon: Bot, title: "AI & workflow automation", text: "Build practical automations and assistants that connect business processes.", source: "Independent workflow projects", skills: ["AI Automation","Workflow Automation","AI Agents","No-Code Development"] },
  { icon: Workflow, title: "SaaS implementation & integration", text: "Configure intake workflows, map fields, and connect systems around operational requirements.", source: "Bolt Healthcare", skills: ["SaaS Implementation","System Configuration","Data Mapping & Schema Design","REST APIs"] },
  { icon: FileCheck2, title: "Workflow QA & validation", text: "Test forms, dropdowns, mappings, and document outputs; track defects before handoff.", source: "Bolt Healthcare · QA certification", skills: ["Quality Assurance (QA/UAT)","Functional Testing","Regression Testing","Defect Management"] },
  { icon: Code2, title: "Technical operations & quality", text: "Manage institute operations and lab systems, and follow production quality procedures.", source: "Shivam Institute & Vishay", skills: ["IT Operations","Operations Management","Quality Control","Standard Operating Procedure (SOP)"] },
  { icon: FileCheck2, title: "Administration & governance", text: "Apply concepts studied across Zapier Academy’s administration, security, and MCP courses.", source: "Completed Zapier Academy learning", skills: ["Zapier Administration","Monitoring and Alerting","AI Governance","Model Context Protocol (MCP)"] },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const [mobileExpertiseOpen, setMobileExpertiseOpen] = useState(false);

  const expertiseRef = useRef(null);
  const expertiseButtonRef = useRef(null);
  const mobileMenuButtonRef = useRef(null);
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => {
      if (desktop.matches) {
        setMenuOpen(false);
        setMobileExpertiseOpen(false);
      }
    };
    const closeOnEscape = event => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setMobileExpertiseOpen(false);
        mobileMenuButtonRef.current?.focus();
      }
    };
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);
  useEffect(() => {
    if (!expertiseOpen) return;
    const closeOutside = event => { if (!expertiseRef.current?.contains(event.target)) setExpertiseOpen(false); };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [expertiseOpen]);

  const closeMobileMenu = event => {
    setMenuOpen(false);
    setMobileExpertiseOpen(false);
    const href = event?.currentTarget.getAttribute("href");
    if (href?.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        target.tabIndex = -1;
        target.focus();
      }
    }
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink selection:bg-[#c5f16b] selection:text-[#172321]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-surface focus:p-4">Skip to content</a>
      <header onKeyDown={event => { if (event.key === "Escape") { if (menuOpen) { closeMobileMenu(); mobileMenuButtonRef.current?.focus(); } else if (expertiseOpen) { setExpertiseOpen(false); expertiseButtonRef.current?.focus(); } } }} className="site-header sticky top-0 z-50 bg-canvas/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="header-frame portfolio-frame flex h-[76px] items-center justify-between">
          <a href="#top" className="brand-link flex items-center gap-3" aria-label="Naveen Sharma home">
            <img src="/favicon.png" alt="Naveen Sharma" width="40" height="40" className="h-10 w-10 rounded-full object-cover" />
            <span className="text-sm font-semibold tracking-tight">Naveen Sharma</span>
          </a>
          <nav className="nav-capsule hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            <a href="#projects" className="nav-link text-sm font-semibold"><Code2 size={17} aria-hidden="true"/>Projects</a>
            <a href="#experience" className="nav-link text-sm font-semibold"><FileCheck2 size={17} aria-hidden="true"/>Experience</a>
            <div ref={expertiseRef} className="relative">
              <button ref={expertiseButtonRef} aria-controls="expertise-links" type="button" className="nav-link flex items-center gap-1 text-sm font-semibold" aria-expanded={expertiseOpen} onClick={() => setExpertiseOpen(!expertiseOpen)}>
                <Bot size={17} aria-hidden="true"/> Expertise <ChevronDown size={15} className={`transition-transform ${expertiseOpen ? "rotate-180" : ""}`}/>
              </button>
              {expertiseOpen && <div id="expertise-links" className="nav-dropdown absolute left-0 top-full z-20 mt-3 w-56 rounded-xl border border-[#172321]/10 bg-white p-2 shadow-lg">
                {[["Work demos", "#demos"], ["Capabilities", "#capabilities"], ["Tools & Platforms", "#tools"], ["Qualifications", "#qualifications"]].map(([label, href]) => <a key={href} href={href} onClick={() => setExpertiseOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-[#52615c] hover:bg-[#f0f3ef] hover:text-[#172321]">{label}</a>)}
              </div>}
            </div>
            <a href="#about" className="nav-link text-sm font-semibold"><CircleUserRound size={17} aria-hidden="true"/>About</a>
            <a href="#contact" className="nav-link text-sm font-semibold"><Mail size={17} aria-hidden="true"/>Contact</a>
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <a href="https://www.linkedin.com/in/naveensharmatech" target="_blank" rel="noreferrer" className="justify-center rounded-full p-2 text-muted hover:bg-surface" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <div className="grid w-64 shrink-0 grid-cols-2 gap-2">
              <a href="/cv.html" className="flex min-h-11 min-w-0 items-center justify-center gap-1 rounded-full bg-[#172321] px-2 py-2 text-sm font-semibold text-white hover:bg-[#30443e]">English CV <ArrowUpRight size={15}/></a>
              <a href="/cv-he.html" lang="he" dir="rtl" className="flex min-h-11 min-w-0 items-center justify-center gap-1 rounded-full bg-[#172321] px-2 py-2 text-sm font-semibold text-white hover:bg-[#30443e]">קורות חיים <ArrowUpRight size={15}/></a>
            </div>
          </div>
          <button ref={mobileMenuButtonRef} type="button" aria-controls="mobile-navigation" className="shrink-0 rounded-lg p-3 xl:hidden" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => { setMenuOpen(!menuOpen); setMobileExpertiseOpen(false); }}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        <nav id="mobile-navigation" hidden={!menuOpen} className={`${menuOpen ? "flex" : "hidden"} max-h-[calc(100dvh-76px-env(safe-area-inset-top))] flex-col gap-1 overflow-y-auto border-t border-ink/10 px-5 py-4 xl:hidden`} aria-label="Mobile navigation">
          <a href="#projects" onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-sm hover:bg-white">Projects</a>
          <a href="#experience" onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-sm hover:bg-white">Experience</a>
          <button type="button" className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm hover:bg-white" aria-expanded={mobileExpertiseOpen} onClick={() => setMobileExpertiseOpen(!mobileExpertiseOpen)}>
            Expertise <ChevronDown size={16} className={`transition-transform ${mobileExpertiseOpen ? "rotate-180" : ""}`}/>
          </button>
          {mobileExpertiseOpen && <div className="ml-3 flex flex-col border-l border-[#172321]/10 pl-3">
            {[["Work demos", "#demos"], ["Capabilities", "#capabilities"], ["Tools & Platforms", "#tools"], ["Qualifications", "#qualifications"]].map(([label, href]) => <a key={href} href={href} onClick={closeMobileMenu} className="rounded-lg px-3 py-2 text-sm text-[#52615c] hover:bg-white">{label}</a>)}
          </div>}
          <a href="#about" onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-sm hover:bg-white">About</a>
          <a href="#contact" onClick={closeMobileMenu} className="rounded-lg px-3 py-3 text-sm hover:bg-white">Contact</a>
          <div className="mt-2 grid grid-cols-2 gap-3" aria-label="Résumé links">
            <a href="/cv.html" onClick={closeMobileMenu} className="flex min-h-12 min-w-0 items-center justify-center rounded-lg bg-[#172321] px-2 py-3 text-center text-sm font-semibold text-white">English CV</a>
            <a lang="he" dir="rtl" href="/cv-he.html" onClick={closeMobileMenu} className="flex min-h-12 min-w-0 items-center justify-center rounded-lg bg-[#172321] px-2 py-3 text-center text-sm font-semibold text-white">קורות חיים</a>
          </div>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="hero-title" className="portfolio-frame grid gap-10 pb-20 pt-14 md:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:items-center lg:gap-14">
          <div className="min-w-0">
            <p className="mb-7 max-w-2xl text-sm font-semibold leading-6 text-[#52615c]">SaaS Implementation · AI Automation · B2B SaaS Delivery</p>
            <h1 id="hero-title" className="hero-image-title">SaaS Implementation &amp; AI Workflow Automation Specialist</h1>
            <h2 className="mt-6 max-w-3xl text-xl font-semibold leading-8">Nearly 4 years configuring B2B SaaS onboarding, API/webhook integrations and automated CRM workflows (Make, Zapier, n8n, HubSpot) to reduce manual operations and accelerate client go-live.</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-[#52615c]">I translate operational requirements into configured SaaS workflows: intake forms, conditional logic, data mapping, document generation, eSignatures and tested handoffs. My focus is practical delivery—making systems easier for teams to use, validate and support.</p>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#52615c]">Based in Israel | Available for Remote, Hybrid, or B2B Contract Roles</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href="#projects" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#172321] px-6 py-4 text-sm font-semibold text-white hover:bg-[#30443e]">View Production Workflows <ArrowRight size={16} aria-hidden="true"/></a>
              <a href="mailto:contact@naveensharma.net" className="text-sm font-semibold underline underline-offset-4">Contact Me</a>
            </div>
            <section aria-labelledby="resume-title" className="mt-7 rounded-2xl border border-ink/10 bg-surface p-5">
              <h2 id="resume-title" className="text-sm font-semibold">View résumé</h2>
              <div className="mt-3 grid w-full grid-cols-2 gap-3">
                <a href="/cv.html" hrefLang="en" className="flex w-full min-h-12 min-w-0 items-center justify-center gap-1 rounded-full border border-ink/20 px-2 py-3 text-sm font-semibold hover:bg-soft">English CV <ArrowUpRight size={15}/></a>
                <a href="/cv-he.html" hrefLang="he" lang="he" dir="rtl" className="flex w-full min-h-12 min-w-0 items-center justify-center gap-1 rounded-full border border-ink/20 px-2 py-3 text-sm font-semibold hover:bg-soft">קורות חיים <ArrowUpRight size={15}/></a>
              </div>
            </section>

          </div>
          <figure className="mx-auto w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#172321]/10 bg-white">
            <img src="/images/naveen-ai-builder-480.webp" srcSet="/images/naveen-ai-builder-480.webp 480w, /images/naveen-ai-builder-768.webp 768w, /images/naveen-ai-builder-1254.webp 1254w" sizes="(min-width: 1850px) 768px, (min-width: 1024px) 40vw, (min-width: 840px) 768px, calc(100vw - 40px)" alt="Illustration of Naveen connecting an inquiry, AI processing, routing and a CRM, surrounded by workflow and SaaS tools." width="1254" height="1254" fetchPriority="high" className="aspect-square w-full object-contain"/>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <div className="flex items-center gap-3"><img src="/profile-canva.png" alt="Naveen Sharma" width="40" height="40" className="h-10 w-10 rounded-full object-cover"/><div><p className="text-sm font-semibold">SaaS delivery · Workflow automation · Operational QA</p></div></div>
              <a href="https://opility.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold">Opility <ArrowUpRight size={15}/></a>
            </figcaption>
          </figure>
        </section>

        <section id="experience" tabIndex={-1} className="border-y border-ink/10 bg-surface py-16 sm:py-20">
          <div className="portfolio-frame">
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#5c6d65]">Experience</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight">SaaS implementation experience</h2>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {[
                {"demoHref":"/intake-builder-demo","demoLabel":"Try intake & mapping demo","company":"Bolt Healthcare","role":"SaaS Implementation Specialist","context":"Aug 2022 – May 2026","points":["SaaS Implementation: Translated client onboarding requirements into configured healthcare SaaS intake workflows, reducing manual setup friction and supporting a consistent path to go-live.","Form Logic & Data Mapping: Configured end-to-end intake forms, custom fields, conditional visibility, dropdown constraints and field validation across intake and referral workflows.","Document Automation & eSignatures: Mapped form data into generated documents and configured multi-party eSignature routing and automated notifications.","QA, UAT & Defect Triage: Executed data mapping checks, UAT/QA and regression testing; troubleshot issues between non-technical client users and engineering teams through Basecamp.","SOPs & Governance: Created configuration guidance and validation documentation, supported user onboarding and training, and delivered structured handoffs to reduce friction after implementation."]},
{"demoHref":"/manufacturing-demo","demoLabel":"Explore manufacturing demo","company":"Vishay Intertechnology, Inc.","role":"Technical Operator (Process Operations & Quality Control)","context":"Nov 2021 – May 2022 · 7 mos · Be'er Sheva, South District, Israel","points":["Precision Machine Operations: Operated chip-resistor manufacturing equipment in a cleanroom environment and checked machine settings according to production procedures.","Quality Control & Component Inspection: Checked component quality at production stages and reported discrepancies for follow-up.","Traceability & Compliance Logging: Maintained operational and quality records to support production traceability.","Process Adherence & Defect Escalation: Followed standard operating procedures and escalated equipment or material issues to the relevant team.","Cleanroom Governance: Followed cleanroom and equipment-handling procedures and recorded relevant issues for shift handover."]},
{"demoHref":"/institute-demo","demoLabel":"View academy experience","company":"Shivam Institute for Vocational Trainings","role":"Franchise Owner & Technical Operations Lead","context":"Aug 2012 – Sep 2015 · 3 yrs 2 mos · India","points":["Center Operations & Business Governance: Managed a vocational computer-training franchise branch, including enrollment, fees, schedules and day-to-day operations.","IT Infrastructure & Lab Systems: Maintained computer-lab resources, organized software and equipment setup, and resolved technical problems.","Technical Curriculum & Training Delivery: Taught computer-course modules and coordinated classes and training activities.","Quality Standards & Regulatory Compliance: Organized administrative records and course-related documentation for the branch.","Student Lifecycle & Service Delivery: Handled student inquiries, enrollment and advising, parent meetings and local marketing."]},
              ].map(({ company, role, context, points, demoHref, demoLabel }) => <article key={company} className={`rounded-3xl border border-[#172321]/10 bg-[#f6f7f4] p-6 ${company === "Bolt Healthcare" ? "lg:col-span-2" : ""}`}><p className="text-sm font-semibold text-[#5c6d65]">{company}</p><h3 className="mt-2 text-xl font-semibold">{role}</h3><p className="mt-3 text-xs leading-6 text-[#52615c]">{context}</p><ul className="mt-5 space-y-3">{points.map(point => <li key={point} className="border-t border-[#172321]/10 pt-3 text-sm leading-6 text-[#52615c]">{point}</li>)}</ul>{company === "Bolt Healthcare" && <div className="mt-5 rounded-xl bg-white p-4 text-xs leading-6 text-[#52615c]"><p><strong>Implementation scope:</strong> 35+ client accounts supported through onboarding and configuration.</p><p className="mt-2"><strong>Operational impact:</strong> Standardized intake templates, field-mapping checks and UAT checklists to catch configuration issues earlier, reduce rework and streamline client go-live handoffs.</p></div>}<a href={demoHref} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#172321] px-5 py-3 text-sm font-semibold text-[#c5f16b]">{demoLabel} <ArrowUpRight size={16}/></a></article>)}
            </div>
          </div>
        </section>

        <section id="projects" tabIndex={-1} className="portfolio-frame py-16 md:py-32">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#5c6d65]">Selected work</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em]">Production case studies</h2></div><p className="max-w-md text-sm leading-6 text-[#52615c]">Business problem, system architecture, reliability considerations and available proof—without relying on a live paid automation account.</p><a href="#demos" className="inline-flex items-center gap-2 rounded-full bg-[#172321] px-5 py-3 text-sm font-semibold text-[#c5f16b]">Explore sample demos <ArrowDown size={16}/></a></div>
          <div className="grid gap-5">{projects.map(project => <article key={project.number} className="rounded-3xl border border-ink/10 bg-surface p-6 md:p-8"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[.14em] text-subtle">{project.type}</p><h3 className="mt-2 text-2xl font-semibold">{project.title}</h3></div><span className="text-sm font-semibold text-subtle">CASE {project.number}</span></div><div className="mt-6 grid gap-5 lg:grid-cols-2"><div><h4 className="text-sm font-semibold">Business problem</h4><p className="mt-2 text-sm leading-6 text-muted">{project.problem}</p><h4 className="mt-5 text-sm font-semibold">System architecture</h4><p className="mt-2 rounded-xl bg-soft p-4 text-sm leading-7 text-ink">{project.architecture}</p><div className="mt-4 flex flex-wrap gap-2">{project.stack.map(item => <span key={item} className="rounded-full bg-soft px-3 py-1 text-xs text-muted">{item}</span>)}</div></div><div><h4 className="text-sm font-semibold">Reliability &amp; edge cases</h4><p className="mt-2 text-sm leading-6 text-muted">{project.reliability}</p><h4 className="mt-5 text-sm font-semibold">Operational impact</h4><p className="mt-2 text-sm leading-6 text-muted">{project.impact}</p><div className="mt-5 rounded-2xl border border-dashed border-ink/20 bg-canvas p-4"><p className="text-xs font-semibold uppercase tracking-wide text-subtle">Visual proof</p><p className="mt-1 text-sm text-muted">{project.proof}</p><a href={project.proofHref} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">Inspect architecture / evidence <ArrowUpRight size={15}/></a></div></div></div><a href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#172321] px-5 py-3 text-sm font-semibold text-white">{project.linkLabel} <ArrowUpRight size={16}/></a></article>)}</div>
          <section id="make-lead-intake-qa" className="mt-8 scroll-mt-24 space-y-4 rounded-3xl border border-ink/10 bg-surface p-6 md:p-8" aria-labelledby="make-lead-intake-title">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-subtle">Make · Workflow QA · Tested 8 December 2026</p>
            <h3 id="make-lead-intake-title" className="text-2xl font-semibold">Lead intake that handles repeat submissions</h3>
            <p className="max-w-3xl text-sm leading-6 text-muted">I replaced a disabled intake webhook and disconnected Google Sheets steps with a Make Data Store workflow. It normalizes email case and spacing, stores a key only once, and routes rows without email separately instead of dropping the batch.</p>
            <ul className="grid gap-3 text-sm leading-6 text-muted md:grid-cols-3">
              <li className="rounded-xl bg-soft p-4"><strong className="block">Mixed batch</strong> One new key saved, one differently formatted duplicate skipped, and one missing-email row routed separately.</li>
              <li className="rounded-xl bg-soft p-4"><strong className="block">Replay test</strong> Resending the accepted address took the duplicate route and wrote no second key.</li>
              <li className="rounded-xl bg-soft p-4"><strong className="block">Separate routing test</strong> A second Make workflow routed 49 seats to SMB and 50 seats to Enterprise, once per request.</li>
            </ul>
            <p className="text-sm leading-6 text-muted">These are recorded Make runs with synthetic leads. The demo does not write to HubSpot, send email or stay open to public submissions.</p>
          </section>
          <section id="make-scenario-evidence" className="mt-8 space-y-5 rounded-3xl border border-ink/10 bg-surface p-6" aria-labelledby="make-scenario-evidence-title">
  <h3 id="make-scenario-evidence-title">Make Workflow Blueprint &amp; Verified Execution Results</h3>
  <p className="text-sm leading-6 text-muted">Original Make.com workflow configuration and independently verified execution data. The blueprint establishes the module design; the execution record verifies the JSON transformation.</p>
  <figure><img src="/visual-evidences/Make%20Workflow%20Blueprint.png" width={1494} height={992} alt="Original Make.com workflow blueprint for SaaS Onboarding Request Mapper" loading="lazy" style={{maxWidth:'100%',height:'auto'}}/><figcaption>Make Workflow Blueprint — original Make.com Tools configuration with field mappings and the Cedar Dental webhook input. Verified Execution Results are documented separately.</figcaption></figure>
  <div className="rounded-2xl border border-ink/10 bg-soft p-5 space-y-3">
   <h4 className="font-semibold">Verified Execution Results · 21 November 2026</h4>
   <p className="text-sm leading-6 text-muted">Execution b3a7c94f5b124e72a0fd274703b89bc4 · Success · 2 modules · 0 errors · 93 ms. Synthetic test values; not a real customer onboarding.</p>
   <pre className="overflow-x-auto rounded-xl bg-[#172321] p-4 text-xs text-[#e7f5ec]">{`INPUT
company.name: Cedar Dental
contact.email: admin@cedardental.com
subscription.plan: professional
subscription.seats: 25

OUTPUT
company_name: Cedar Dental
admin_email: admin@cedardental.com
plan: professional
seat_count: 25`}</pre>
   <a className="inline-flex font-semibold underline text-sm" href="https://us2.make.com/public/shared-scenario/I3VIsZ2Uq7F/saa-s-onboarding-request-mapper" target="_blank" rel="noreferrer">Inspect shared Make scenario</a>
  </div>
 </section>
          <section id="demos" aria-labelledby="demos-title" className="mt-14 scroll-mt-24"><h3 id="demos-title" className="text-2xl font-semibold tracking-tight">Explore the work firsthand.</h3><p className="mt-3 text-sm leading-6 text-[#52615c]">Try sample-data demonstrations or explore the academy experience. Project source, documents and Apify products have separate links.</p><div className="mt-6 grid gap-4 lg:grid-cols-3">{[{title:"Intake & Mapping Workbench",text:"Fill sample fields, test mappings and inspect a populated document.",href:"/intake-builder-demo",label:"Launch interactive demo"},{title:"Manufacturing Shift Handoff",text:"Load a sample shift and generate a validated handoff summary.",href:"/manufacturing-demo",label:"Launch interactive demo"},{title:"Academy Operations",text:"Explore my institute responsibilities and academy photo gallery.",href:"/institute-demo",label:"Explore experience gallery"}].map(item => <article key={item.href} className="flex flex-col rounded-3xl border border-[#172321]/10 bg-white p-6"><h4 className="text-xl font-semibold">{item.title}</h4><p className="mt-3 flex-1 text-sm leading-6 text-[#52615c]">{item.text}</p><a href={item.href} aria-label={`${item.label}: ${item.title}`} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#172321] px-5 py-3 text-sm font-semibold text-[#c5f16b]">{item.label} <ArrowUpRight size={16}/></a></article>)}</div></section>
        </section>



        <section id="tools" tabIndex={-1} className="portfolio-frame py-16 md:py-24">
          <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#5c6d65]">Core technical &amp; operational stack</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em]">Tools, integrations &amp; delivery.</h2></div>
          <div className="grid gap-5 md:grid-cols-3">{skillGroups.map(group => <article key={group.title} className="rounded-3xl border border-[#172321]/10 bg-white p-6"><h3 className="text-lg font-semibold">{group.title}</h3><ul className="mt-5 flex flex-wrap gap-2">{group.items.map(item => <li key={item} className="rounded-full bg-[#f0f3ef] px-3 py-2 text-sm text-ink">{item}</li>)}</ul></article>)}</div>
        </section>

        <section id="capabilities" tabIndex={-1} className="bg-[#172321] py-16 text-white md:py-28">
          <div className="portfolio-frame"><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#c5f16b]">Capabilities</p><div className="mt-5 grid gap-12 md:grid-cols-[.65fr_1.35fr]"><div><h2 className="text-4xl font-semibold tracking-[-.04em]">Practical systems.<br/>Clear outcomes.</h2><img src="/images/connected-systems-768.webp" srcSet="/images/connected-systems-768.webp 768w, /images/connected-systems-1536.webp 1536w" sizes="(min-width: 1024px) 36vw, 94vw" alt="" aria-hidden="true" width="1536" height="596" loading="lazy" className="mt-8 h-auto w-full rounded-2xl border border-white/10"/></div><div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">{capabilities.map(({icon: Icon,title,text,source,skills}) => <article key={title} className="border-t border-white/20 pt-5"><Icon className="text-[#c5f16b]" size={22}/><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-white/65">{text}</p><ul className="mt-4 flex flex-wrap gap-2" aria-label={`${title} skills`}>{skills.map(skill => <li key={skill} className="rounded-full border border-white/20 px-3 py-1.5 text-xs leading-5 text-white/90">{skill}</li>)}</ul><p className="mt-4 text-xs leading-5 text-[#c5f16b]">{source}</p></article>)}</div></div></div>
          <div className="portfolio-frame"><Approach /></div>
        </section>

        <section id="qualifications" tabIndex={-1} className="portfolio-frame py-16 md:py-28">
          <div className="mb-12"><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#5c6d65]">Qualifications</p><h2 className="mt-4 text-4xl font-semibold tracking-[-.04em]">Education &amp; Professional Development</h2></div>
          <div className="grid gap-5 md:grid-cols-3">
            {qualifications.map(({ category, items }) => <article key={category} className="rounded-3xl border border-[#172321]/10 bg-white p-6 md:p-7">
              <h3 className="mb-5 text-lg font-semibold">{category}</h3>
              <div className="space-y-5">{items.map(({ title, organization, status, certificateGroup, certificateLabel }) => <div key={title} className="border-t border-[#172321]/10 pt-5">
                <span className="inline-flex rounded-full bg-[#eaf3dc] px-3 py-1 text-xs font-semibold text-[#40572d]">{status}</span>
                <h4 className="mt-3 font-semibold">{title}</h4>
                <p className="mt-1 text-sm text-[#5c6d65]">{organization}</p>
                {title.startsWith("Zapier Academy") && <a href="/zapier-expertise.html" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">Zapier Expertise ↗</a>}
                {certificateGroup && <a href={`/certifications.html?group=${certificateGroup}`} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">{certificateLabel} ↗</a>}
              </div>)}</div>
            </article>)}
          </div>
        </section>

        <section id="about" tabIndex={-1} aria-labelledby="about-title" className="portfolio-frame py-16 md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#5c6d65]">The story behind the work</p>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
            <figure className="mx-auto w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#172321]/10 bg-white lg:sticky lg:top-28">
              <img src="/images/naveen-people-and-systems-480.webp" srcSet="/images/naveen-people-and-systems-480.webp 480w, /images/naveen-people-and-systems-768.webp 768w, /images/naveen-people-and-systems-1254.webp 1254w" sizes="(min-width: 1950px) 768px, (min-width: 1024px) 38vw, (min-width: 840px) 768px, calc(100vw - 40px)" alt="Illustration of Naveen planning a workflow that connects a form, data mapping, integration and a usable screen." width="1254" height="1254" loading="lazy" className="aspect-square w-full object-contain"/>
              <figcaption className="px-5 py-4"><p className="font-semibold">Make it work for people.</p></figcaption>
            </figure>
            <div className="min-w-0">
              <h2 id="about-title" className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-.04em] md:text-5xl">Technology has always made me curious. AI has given that curiosity a new way to build.</h2>
              <p className="mt-6 max-w-3xl text-base leading-8 text-[#52615c]">I bring nearly four years of hands-on healthcare SaaS implementation experience, translating client requirements into configured intake workflows, data mappings, document generation, eSignature routing and tested handoffs. I work across operational teams and technical stakeholders to make systems usable, consistent and easier to support.</p>
              <p className="mt-5 max-w-3xl text-base leading-8 text-[#52615c]">Alongside that experience, I build and document workflow automation and data-extraction projects using Make, Zapier, n8n, HubSpot and Apify. Opility is my independent consulting and project brand; my professional focus is hands-on contribution to a SaaS, operations or automation team, or a clearly scoped B2B engagement.</p>
              <div className="mt-8 w-full max-w-2xl space-y-4">
                <section className="rounded-3xl border border-ink/10 bg-surface p-6 text-center sm:p-8" aria-labelledby="ai-lounge-title">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#172321] text-[#c5f16b]">
                    <Code2 size={25} aria-hidden="true"/>
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[.2em] text-[#5c6d65]">AI builder community</p>
                  <h3 id="ai-lounge-title" className="mt-2 text-2xl font-semibold tracking-tight">AI Lounge</h3>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#52615c]">A community for AI builders, founders and curious minds to share projects, exchange ideas, discover what others are building and make meaningful connections.</p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2" aria-label="Community themes">
                    {["Connect","Build","Learn","Collaborate"].map(item => <span key={item} className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#52615c]">{item}</span>)}
                  </div>
                  <a href="https://lounge.ai/@naveensharmatech" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#172321] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#30443e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current" aria-label="Visit Naveen Sharma's AI Lounge community profile">
                    Explore my AI Lounge profile <ArrowUpRight size={16} aria-hidden="true"/>
                  </a>
                  <p className="mt-3 text-xs text-[#5c6d65]">@naveensharmatech · AI Lounge member</p>
                </section>
                <div className="rounded-2xl border border-ink/10 bg-surface p-4" role="group" aria-label="Social links">
                  <div className="grid grid-cols-2 gap-3">
                    <a href="https://www.linkedin.com/in/naveensharmatech" target="_blank" rel="noreferrer" className="flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-full border border-ink/20 px-2 py-3 text-sm font-semibold hover:bg-soft"><Linkedin size={16} className="shrink-0"/> LinkedIn</a>
                    <a href="https://github.com/naveensharmatech" target="_blank" rel="noreferrer" className="flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-full border border-ink/20 px-2 py-3 text-sm font-semibold hover:bg-soft"><Github size={16} className="shrink-0"/> GitHub</a>
                  </div>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-surface p-4" role="group" aria-label="Résumé links">
                  <div className="grid grid-cols-2 gap-3">
                    <a href="/cv.html" className="flex min-h-12 min-w-0 items-center justify-center gap-1 rounded-full border border-ink/20 px-2 py-3 text-sm font-semibold hover:bg-soft">English CV <ArrowUpRight size={15} className="shrink-0"/></a>
                    <a href="/cv-he.html" lang="he" dir="rtl" className="flex min-h-12 min-w-0 items-center justify-center gap-1 rounded-full border border-ink/20 px-2 py-3 text-sm font-semibold hover:bg-soft">קורות חיים <ArrowUpRight size={15} className="shrink-0"/></a>
                  </div>
                </div>
              </div>
              <AboutDetails />
            </div>
          </div>
        </section>

        <section id="contact" tabIndex={-1} className="bg-[#c5f16b] py-16 text-slate-900 md:py-20"><div className="portfolio-frame flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><p className="text-xs font-semibold uppercase tracking-[.22em]">Next step</p><h2 className="mt-4 max-w-2xl text-clamp-h2 font-semibold tracking-[-.04em] md:text-6xl">Have a role or workflow to discuss?</h2><p className="mt-5 max-w-xl text-sm leading-6">Based in Israel | Available for Remote, Hybrid, or B2B Contract Roles.</p><a href="mailto:contact@naveensharma.net" className="mt-3 inline-flex break-all font-semibold underline underline-offset-4">contact@naveensharma.net</a></div><div className="flex flex-col items-start gap-3"><a href="mailto:contact@naveensharma.net" className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#172321] px-6 py-4 text-sm font-semibold text-white hover:bg-[#30443e]">Get in touch <ArrowRight size={17}/></a><a href="https://opility.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#172321]/30 px-5 py-3 text-sm font-bold">Explore Opility — Business Services <ArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      </main>
      <EllaChat />
      <footer className="portfolio-footer bg-[#172321] pt-7 text-sm text-white/75"><div className="portfolio-frame flex flex-col items-start gap-4"><span>© {new Date().getFullYear()} Naveen Sharma</span><a href="https://opility.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 font-bold text-[#c5f16b] hover:bg-white/10">Opility — Business Services <ArrowUpRight size={18} aria-hidden="true"/></a></div></footer>
    </div>
  );
}
