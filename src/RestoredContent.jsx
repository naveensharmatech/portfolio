import { useEffect, useRef, useState } from 'react';
import { X, Send } from 'lucide-react';

const earlierProjects = [
  { title: 'Iterative Array Data Transformer', type: 'Make · Personal project in development', text: 'A workflow design for normalizing records, validating inputs, checking duplicates and routing results into separate Google Sheets outputs.', href: 'https://github.com/naveensharmatech/Iterative-Array-Data-Transformer', link: 'View project repository' },
  { title: 'Professional Portfolio Website', type: 'AI-assisted website build', text: 'This React and Cloudflare portfolio brings together career experience, project documentation and an assistant that answers questions about my work.', href: 'https://github.com/naveensharmatech/portfolio', link: 'View website source' },
  { title: 'Django Blogging CMS', type: 'BCA academic project', text: 'Academic documentation covering a blogging application with authentication, content management and an admin interface.', href: '/docs/Django-Blogging-CMS-Project.pdf', link: 'View project document' },
  { title: 'Streaming Platform Test Plan', type: 'QA learning project', text: 'Test-planning documentation covering methodology, risks and planned validation scenarios.', href: '/docs/Netflix-Subscription-Test-Plan.docx', link: 'Download test plan' },
  { title: 'Warehouse Management System Test Plan', type: 'QA learning project', text: 'A structured test plan covering validation strategy, risks and regression scenarios.', href: '/docs/Warehouse-Management-System-Test-Plan.pdf', link: 'View test plan' },
];

export function RestoredContent() {
  return <div className="mt-14"><h3 className="text-2xl font-semibold tracking-tight">More projects & learning work</h3><div className="mt-6 grid gap-4 md:grid-cols-2">{earlierProjects.map(p => <article key={p.title} className="rounded-3xl border border-[#172321]/10 bg-white p-6"><p className="text-xs font-semibold text-[#5c6d65]">{p.type}</p><h4 className="mt-2 text-xl font-semibold">{p.title}</h4><p className="mt-3 text-sm leading-6 text-[#52615c]">{p.text}</p><a href={p.href} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">{p.link} ↗</a></article>)}</div><section id="inquiry-workflow" aria-labelledby="inquiry-workflow-title" className="mt-8 scroll-mt-24 rounded-2xl border border-[#172321]/10 bg-white p-5 md:p-7"><h3 id="inquiry-workflow-title" className="text-2xl font-semibold">Customer Inquiry Router — workflow &amp; case study</h3><p className="mt-4 text-sm leading-7 text-[#52615c]">Gmail input → filtering → Claude classification and structured logic → priority routing → HubSpot CRM → email action. This is a personal project, separate from my BOLT employment.</p><ol aria-label="Customer Inquiry Router workflow" className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><li className="flex items-center gap-3 rounded-2xl border border-[#172321]/10 bg-[#f6f7f4] p-4"><span className="text-xs font-semibold text-[#5c6d65]">01</span><img src="/tool-logos/google-gmail.svg" alt="" aria-hidden="true" width="28" height="28" className="h-7 w-7 object-contain"/><div><p className="text-sm font-semibold">Gmail</p><p className="mt-1 text-xs text-[#52615c]">Inquiry received</p></div></li><li className="flex items-center gap-3 rounded-2xl border border-[#172321]/10 bg-[#f6f7f4] p-4"><span className="text-xs font-semibold text-[#5c6d65]">02</span><img src="/tool-logos/zapier.svg" alt="" aria-hidden="true" width="28" height="28" className="h-7 w-7 object-contain"/><div><p className="text-sm font-semibold">Filtering</p><p className="mt-1 text-xs text-[#52615c]">Check spam and loops</p></div></li><li className="flex items-center gap-3 rounded-2xl border border-[#172321]/10 bg-[#f6f7f4] p-4"><span className="text-xs font-semibold text-[#5c6d65]">03</span><img src="/tool-logos/claude.svg" alt="" aria-hidden="true" width="28" height="28" className="h-7 w-7 object-contain"/><div><p className="text-sm font-semibold">Claude</p><p className="mt-1 text-xs text-[#52615c]">Classify the inquiry</p></div></li><li className="flex items-center gap-3 rounded-2xl border border-[#172321]/10 bg-[#f6f7f4] p-4"><span className="text-xs font-semibold text-[#5c6d65]">04</span><img src="/tool-logos/zapier.svg" alt="" aria-hidden="true" width="28" height="28" className="h-7 w-7 object-contain"/><div><p className="text-sm font-semibold">Zapier Paths</p><p className="mt-1 text-xs text-[#52615c]">Route by priority</p></div></li><li className="flex items-center gap-3 rounded-2xl border border-[#172321]/10 bg-[#f6f7f4] p-4"><span className="text-xs font-semibold text-[#5c6d65]">05</span><img src="/tool-logos/hubspot.svg" alt="" aria-hidden="true" width="28" height="28" className="h-7 w-7 object-contain"/><div><p className="text-sm font-semibold">HubSpot</p><p className="mt-1 text-xs text-[#52615c]">Update the CRM</p></div></li><li className="flex items-center gap-3 rounded-2xl border border-[#172321]/10 bg-[#f6f7f4] p-4"><span className="text-xs font-semibold text-[#5c6d65]">06</span><img src="/tool-logos/google-gmail.svg" alt="" aria-hidden="true" width="28" height="28" className="h-7 w-7 object-contain"/><div><p className="text-sm font-semibold">Gmail</p><p className="mt-1 text-xs text-[#52615c]">Follow-up action</p></div></li></ol><a href="https://www.linkedin.com/pulse/from-zapier-certification-production-how-i-built-email-naveen-sharma-ziyrf/" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold underline">Read the LinkedIn case study ↗</a></section></div>;
}

export function Approach() {
  return <div className="mt-14 border-t border-white/20 pt-8"><h3 className="text-2xl font-semibold">How I build a workflow</h3><ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[['Understand','Map the process, inputs, users and desired outcome.'],['Design','Define triggers, actions, routing and exceptions.'],['Build','Configure suitable no-code tools and AI-assisted components.'],['Integrate','Connect applications, APIs, webhooks and data.'],['Validate','Check mappings, branches, invalid inputs and failure behavior.'],['Document','Explain the setup, handoff and ongoing checks.']].map(([title,text],i)=><li key={title}><p className="font-semibold text-[#c5f16b]">0{i+1} · {title}</p><p className="mt-2 text-sm leading-6 text-white/75">{text}</p></li>)}</ol></div>;
}

export function ZapierExperiments() {
  const experiments = [
    {
      title: 'Gmail Acknowledgment Draft Automation',
      status: 'Published demo · Successful run and draft shown',
      description: 'Built a two-step Gmail workflow that receives a new email and creates a fixed acknowledgment draft addressed to its sender. The reply stays in Drafts for human review.',
      skills: 'Gmail integration · Field mapping · Workflow testing · Human review',
      evidence: 'The published v1 configuration and run result show one Gmail input creating an acknowledgment draft. Scheduled execution without pressing Run has not yet been confirmed.',
      next: 'Confirm an unattended run and check duplicate processing and sender mapping with additional test messages.',
      href: '/docs/gmail-acknowledgment-demo.html',
      label: 'Explore the demo and routing design',
    },
    {
      title: 'Email Priority Routing — Advanced Prototype',
      status: 'Design prototype · Paid Zapier features',
      description: 'Designed Urgent, Follow-up and Standard branches using Zapier Paths, with text-formatting steps. A webhook trigger was later replaced with Gmail while exploring a free-plan version.',
      skills: 'Conditional branching · Trigger migration · Plan-aware workflow design',
      evidence: 'Editor screenshots show three branches and tested path conditions. Later mapping warnings and missing final actions remained; this advanced design was not established as a published working workflow.',
      next: 'Repair mappings, make branch conditions exclusive, add final actions, and validate every route on a suitable plan.',
      href: '/docs/gmail-acknowledgment-demo.html#routing',
      label: 'View the advanced routing design',
    },
    {
      title: 'AI Email Assistant — Inbox Organization',
      status: 'Experimental · Inactive · Requires repair',
      description: 'Designed an email workflow connecting Gmail, AI categorization and summarization, Zapier Tables, and four category-specific views: newsletters, app notifications, action required, and sales.',
      skills: 'Process mapping · Structured records · Categorization · User-facing views',
      evidence: 'The shared canvas documents the intended architecture. Editor screenshots show missing AI app steps, an unselected Gmail account, and mapping/test warnings. End-to-end execution and view filtering are not verified.',
      next: 'Reconnect Gmail, replace unavailable AI steps, map category and summary fields, and check sample messages against each view before activation.',
      href: 'https://zapier.com/app/canvas/public/326ca302-e95e-4827-8f7f-0ddca47a3c12',
      label: 'View workflow design',
    },
    {
      title: 'Social Media AI Chatbot',
      href: 'https://social-media-ai-chatbot-c5b290.zapier.app',
      label: 'Open chatbot demo',
      status: 'Experimental · Configuration documented',
      description: 'Configured a Zapier Chatbots assistant with a greeting and instructions for drafting, editing, summarizing, and adapting social content to a requested audience and tone.',
      skills: 'AI instruction design · Requirements gathering · Conversational experience',
      evidence: 'The editor screenshot establishes a configured greeting and directive, and a shared chatbot URL is available. Response quality, model setup, and successful conversations have not yet been verified.',
      next: 'Test realistic briefs, revision requests, and incomplete inputs; record sample conversations before presenting a runnable demo.',
    },
    {
      title: 'AI-Powered Gmail Assistant — Team Handoff',
      status: 'Experimental · Draft',
      description: 'Explored a Gmail-triggered workflow that generates a reply using Zapier Chatbots and passes information to Slack for team follow-up.',
      skills: 'App orchestration · AI-assisted reply drafting · Team notifications',
      evidence: 'The draft shows a Gmail trigger, chatbot reply generation, and two Slack actions. Their field mappings, destinations, and execution results have not been verified.',
      next: 'Confirm the purpose of both Slack messages, verify field mappings, and test one complete run without duplicate notifications.',
    },
  ];
  return <section id="zapier-experiments" aria-labelledby="zapier-experiments-title" className="mt-14 scroll-mt-24">
    <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#5c6d65]">Hands-on learning · Zapier</p>
    <h3 id="zapier-experiments-title" className="mt-3 text-3xl font-semibold tracking-tight">Zapier experiments &amp; workflow design</h3>
    <p className="mt-4 max-w-3xl text-sm leading-7 text-[#52615c]">A published Gmail acknowledgment demo alongside personal prototypes exploring routing, AI steps, connected apps, structured data, and interfaces. Each walkthrough documents the configuration, observed test results, and remaining validation.</p>
    <div className="mt-6 grid gap-5 lg:grid-cols-3">{experiments.map(item => <article key={item.title} className="rounded-3xl border border-[#172321]/10 bg-white p-6">
      <p className="text-xs font-semibold leading-5 text-[#5c6d65]">{item.status}</p>
      <h4 className="mt-3 text-xl font-semibold">{item.title}</h4>
      <p className="mt-3 text-sm leading-7 text-[#52615c]">{item.description}</p>
      <p className="mt-4 text-xs font-semibold leading-6 text-[#40572d]">{item.skills}</p>
      <details className="mt-5 border-t border-[#172321]/10 pt-4"><summary className="cursor-pointer text-sm font-semibold">Configuration &amp; test status</summary><p className="mt-3 text-sm leading-7 text-[#52615c]">{item.evidence}</p><p className="mt-3 text-sm leading-7 text-[#52615c]"><strong>Next test:</strong> {item.next}</p></details>
      {item.href && <a href={item.href} target="_blank" rel="noreferrer" className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">{item.label} ↗</a>}
    </article>)}</div>
    <p className="mt-5 text-sm leading-7 text-[#52615c]">The <a href="#inquiry-workflow" className="font-semibold underline underline-offset-4">Customer Inquiry Router</a> is documented separately: Gmail filtering and JavaScript processing feed three routing paths with email and HubSpot actions. It is currently inactive after the Zapier trial expired. Screenshots document its structure; current run results and classification behavior require verification.</p>
  </section>;
}


export function WorkflowGallery() {
  return <section id="workflow-references" aria-labelledby="workflow-gallery-title" className="mt-14 scroll-mt-24 rounded-3xl border border-[#172321]/10 bg-white p-5 md:p-8">
    <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#5c6d65]">Zapier · Make · n8n</p><h3 id="workflow-gallery-title" className="mt-3 text-3xl font-semibold tracking-tight">Automation workflows, at a glance.</h3>
    <p className="mt-4 max-w-3xl text-sm leading-7 text-[#52615c]">Examples I’m exploring alongside my automation learning. Open each image to inspect the workflow in detail.</p>
    <div className="mt-6 grid gap-6 md:grid-cols-2 min-[1600px]:grid-cols-3">
      <figure className="overflow-hidden rounded-2xl border border-[#172321]/10">
        <a href="/images/appointment-workflow-reference.jpeg" target="_blank" rel="noreferrer" aria-label="Open appointment workflow reference at full size"><img src="/images/appointment-workflow-reference-480.webp" srcSet="/images/appointment-workflow-reference-480.webp 480w, /images/appointment-workflow-reference-800.webp 800w, /images/appointment-workflow-reference-1200.webp 1200w" sizes="(min-width: 1600px) 30vw, (min-width: 768px) 45vw, calc(100vw - 82px)" alt="Practice workflow diagram showing inquiry routing, staff notifications, appointment availability, calendar actions and reminder branches." width="1280" height="800" loading="lazy" className="aspect-[16/10] w-full bg-[#202020] object-contain"/></a>
        <figcaption className="p-5"><h4 className="font-semibold">Appointment routing &amp; reminders</h4><p className="mt-2 text-sm leading-6 text-[#52615c]">Practice workflow reference connecting routing, calendars, notifications and follow-up actions.</p><a href="/images/appointment-workflow-reference.jpeg" target="_blank" rel="noreferrer" aria-label="View full-size Appointment routing and reminders workflow" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">View full-size workflow ↗</a></figcaption>
      </figure>
      <figure className="overflow-hidden rounded-2xl border border-[#172321]/10">
        <a href="/images/ai-lead-routing-reference.jpeg?v=cropped-0b26a44" target="_blank" rel="noreferrer" aria-label="Open AI lead-routing reference at full size"><img src="/images/ai-lead-routing-reference-480.webp" srcSet="/images/ai-lead-routing-reference-480.webp 480w, /images/ai-lead-routing-reference-800.webp 800w, /images/ai-lead-routing-reference-1200.webp 1200w" sizes="(min-width: 1600px) 30vw, (min-width: 768px) 45vw, calc(100vw - 82px)" alt="n8n AI lead-routing guide credited to Hisham Sarwar, showing webhook input, preparation, AI analysis, conditional routing, Slack, CRM, Gmail and Google Sheets." width="1920" height="953" loading="lazy" className="h-auto w-full bg-[#202020]"/></a>
        <figcaption className="p-5"><h4 className="font-semibold">AI lead routing — workflow reference</h4><p className="mt-2 text-sm leading-6 text-[#52615c]">A reference for exploring AI analysis, decision logic and connected business tools. Graphic credit: Hisham Sarwar.</p><a href="/images/ai-lead-routing-reference.jpeg?v=cropped-0b26a44" target="_blank" rel="noreferrer" aria-label="View full-size AI lead routing workflow" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">View full-size reference ↗</a></figcaption>
      </figure>

      <figure className="overflow-hidden rounded-2xl border border-[#172321]/10">
        <a href="/images/agent-onboarding-reference.png" target="_blank" rel="noreferrer" aria-label="Open ai agent onboarding reference at full size"><img src="/images/agent-onboarding-reference-480.webp" srcSet="/images/agent-onboarding-reference-480.webp 480w, /images/agent-onboarding-reference-800.webp 800w, /images/agent-onboarding-reference-1114.webp 1114w" sizes="(min-width: 1600px) 30vw, (min-width: 768px) 45vw, calc(100vw - 82px)" alt="Workflow reference showing a form feeding an AI agent with an Anthropic model, Postgres memory, Microsoft Entra ID and Jira tools, followed by conditional Slack actions." width="1114" height="627" loading="lazy" className="aspect-[16/10] w-full bg-[#f0f3ef] object-contain"/></a>
        <figcaption className="p-5"><h4 className="font-semibold">AI agent onboarding</h4><p className="mt-2 text-sm leading-6 text-[#52615c]">Workflow reference connecting a form, an agent, memory, business tools and conditional Slack actions.</p><a href="/images/agent-onboarding-reference.png" target="_blank" rel="noreferrer" aria-label="View full-size AI agent onboarding workflow" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">View full-size reference ↗</a></figcaption>
      </figure>

      <figure className="overflow-hidden rounded-2xl border border-[#172321]/10">
        <a href="/images/social-analytics-reference.png" target="_blank" rel="noreferrer" aria-label="Open social analytics reporting reference at full size"><img src="/images/social-analytics-reference-480.webp" srcSet="/images/social-analytics-reference-480.webp 480w, /images/social-analytics-reference-800.webp 800w, /images/social-analytics-reference-1024.webp 1024w" sizes="(min-width: 1600px) 30vw, (min-width: 768px) 45vw, calc(100vw - 82px)" alt="Weekly workflow reference gathering Facebook, X and LinkedIn analytics, formatting and merging metrics, then writing to Google Sheets and sending a Gmail report." width="1024" height="418" loading="lazy" className="aspect-[16/10] w-full bg-[#f0f3ef] object-contain"/></a>
        <figcaption className="p-5"><h4 className="font-semibold">Social analytics reporting</h4><p className="mt-2 text-sm leading-6 text-[#52615c]">Workflow reference bringing platform metrics together for a spreadsheet and email report.</p><a href="/images/social-analytics-reference.png" target="_blank" rel="noreferrer" aria-label="View full-size Social analytics reporting workflow" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">View full-size reference ↗</a></figcaption>
      </figure>

      <figure className="overflow-hidden rounded-2xl border border-[#172321]/10">
        <a href="/images/make-order-notifications-reference.png" target="_blank" rel="noreferrer" aria-label="Open order notifications in make reference at full size"><img src="/images/make-order-notifications-reference-480.webp" srcSet="/images/make-order-notifications-reference-480.webp 480w, /images/make-order-notifications-reference-800.webp 800w, /images/make-order-notifications-reference-1200.webp 1200w" sizes="(min-width: 1600px) 30vw, (min-width: 768px) 45vw, calc(100vw - 82px)" alt="Make scenario reference connecting Shopify orders to Google Sheets and a router with Telegram and SendPulse WhatsApp notification branches." width="1366" height="768" loading="lazy" className="aspect-[16/10] w-full bg-[#f0f3ef] object-contain"/></a>
        <figcaption className="p-5"><h4 className="font-semibold">Order notifications in Make</h4><p className="mt-2 text-sm leading-6 text-[#52615c]">Scenario reference connecting Shopify orders, Google Sheets and routed team and customer notifications.</p><a href="/images/make-order-notifications-reference.png" target="_blank" rel="noreferrer" aria-label="View full-size Make order notifications workflow" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">View full-size reference ↗</a></figcaption>
      </figure>

      <figure className="overflow-hidden rounded-2xl border border-[#172321]/10">
        <a href="/images/make-airtable-routing-reference.png" target="_blank" rel="noreferrer" aria-label="Open Make Airtable routing reference at full size"><img src="/images/make-airtable-routing-reference-480.webp" srcSet="/images/make-airtable-routing-reference-480.webp 480w, /images/make-airtable-routing-reference-800.webp 800w, /images/make-airtable-routing-reference-1200.webp 1200w" sizes="(min-width: 1600px) 30vw, (min-width: 768px) 45vw, calc(100vw - 82px)" alt="Make scenario reference routing Airtable records into meeting creation, email messages, record updates and an HTTP branch." width="1480" height="987" loading="lazy" className="aspect-[16/10] w-full bg-[#f0f3ef] object-contain"/></a>
        <figcaption className="p-5"><h4 className="font-semibold">Airtable routing in Make</h4><p className="mt-2 text-sm leading-6 text-[#52615c]">Scenario reference exploring record-based routing, meeting setup, email actions and Airtable updates.</p><a href="/images/make-airtable-routing-reference.png" target="_blank" rel="noreferrer" aria-label="View full-size Make Airtable routing workflow" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">View full-size reference ↗</a></figcaption>
      </figure>
    </div>
  </section>;
}

export function AboutDetails() {
  return <div className="mt-10"><p className="text-sm leading-7 text-[#52615c]">Based in Be’er Sheva, Israel. Hindi is my native language; I use English professionally and speak conversational Hebrew. I’m open to remote roles that can hire in Israel, suitable local hybrid roles, B2B contracts and freelance projects.</p><div className="mt-6 space-y-3">{[['What kind of work are you looking for?','AI and workflow automation, SaaS implementation, technical onboarding and integration support. I focus on practical no-code solutions and AI-assisted builds.'],['Do you build websites and assistants?','Yes. My work includes AI-assisted websites, chatbots, business assistants and bounded agents, alongside workflows and data integrations.'],['What is Opility?','Opility is my commercial venture: Build • Automate • Grow. Its scope covers Dev, AI, QA and Studio. Visit opility.com to discuss a business project.']].map(([q,a])=><details key={q} className="rounded-2xl border border-[#172321]/10 bg-white p-5"><summary className="cursor-pointer text-sm font-semibold">{q}</summary><p className="mt-3 text-sm leading-7 text-[#52615c]">{a}</p></details>)}</div></div>;
}

function ChatText({ text }) {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>]+|\*\*[^*]+\*\*)/g).map((part, index) => {
    const markdown = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (markdown) return <a key={index} href={markdown[2]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{markdown[1]}</a>;
    if (/^https?:\/\//.test(part)) {
      const url = part.replace(/[.,;]+$/, '');
      return <span key={index}><a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{url}</a>{part.slice(url.length)}</span>;
    }
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={index}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

export function EllaChat() {
  const [open,setOpen]=useState(false);
  const [messages,setMessages]=useState([{role:'assistant',content:'Hi, I’m Ella, Naveen Sharma’s Personal Assistant. Ask me about him—or explore AI, automation, careers and learning.'}]);
  const [input,setInput]=useState('');
  const [busy,setBusy]=useState(false);
  const [connectionMode,setConnectionMode]=useState('');
  const inputRef=useRef(null), endRef=useRef(null), toggleRef=useRef(null);
  const launcherRef=useRef(null), dragRef=useRef(null);
  const [position,setPosition]=useState(null), [dragging,setDragging]=useState(false);
  const positionRef=useRef(null);
  const storageKey='portfolio-ella-dock-v2';
  const bounds=()=>{
    const button=toggleRef.current, viewport=window.visualViewport;
    const width=button?.offsetWidth || 96, height=button?.offsetHeight || 112;
    const style=launcherRef.current?getComputedStyle(launcherRef.current):null;
    const safe=side=>parseFloat(style?.getPropertyValue('--ella-safe-'+side)) || 0;
    const left=(viewport?.offsetLeft || 0)+20+safe('left');
    const top=(viewport?.offsetTop || 0)+20+safe('top');
    return {left,top,width,height,
      right:Math.max(left,(viewport?.offsetLeft || 0)+(viewport?.width || innerWidth)-width-20-safe('right')),
      bottom:Math.max(top,(viewport?.offsetTop || 0)+(viewport?.height || innerHeight)-height-20-safe('bottom'))};
  };
  const clampPosition=point=>{
    const b=bounds();
    return {x:Math.min(b.right,Math.max(b.left,point.x)),y:Math.min(b.bottom,Math.max(b.top,point.y))};
  };
  const place=point=>{
    const next=clampPosition(point);positionRef.current=next;setPosition(next);return next;
  };
  const dock=(point,persist=true,side)=>{
    const b=bounds(), right=side?side==='right':point.x>(b.left+b.right)/2;
    const next=place({x:right?b.right:b.left,y:point.y});
    if(persist)try{localStorage.setItem(storageKey,JSON.stringify({side:right?'right':'left',y:next.y/innerHeight}));}catch{ /* Keep the position for this session if storage is unavailable. */ }
    return next;
  };
  useEffect(()=>{
    try{
      const saved=JSON.parse(localStorage.getItem(storageKey));
      if(['left','right'].includes(saved?.side)&&Number.isFinite(saved?.y))dock({x:0,y:saved.y*innerHeight},false,saved.side);
    }catch{ /* Use the default position if stored data is unavailable or invalid. */ }
    const resize=()=>{if(positionRef.current&&!dragRef.current)dock(positionRef.current);};
    const button=toggleRef.current;
    const stopTouch=event=>{if(dragRef.current&&event.cancelable)event.preventDefault();};
    // Safari needs a non-passive listener as well as touch-action: none.
    button?.addEventListener('touchstart',stopTouch,{passive:false});
    document.addEventListener('touchmove',stopTouch,{passive:false,capture:true});
    window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
    return ()=>{
      button?.removeEventListener('touchstart',stopTouch);
      document.removeEventListener('touchmove',stopTouch,{capture:true});
      window.removeEventListener('resize',resize);window.visualViewport?.removeEventListener('resize',resize);
    };
  },[]);
  function startDrag(event){
    if(event.pointerType==='mouse'&&event.button!==0)return;
    const rect=event.currentTarget.getBoundingClientRect();
    setDragging(true);place({x:rect.left,y:rect.top});
    dragRef.current={id:event.pointerId,startX:event.clientX,startY:event.clientY,x:rect.left,y:rect.top,moved:false};
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function moveDrag(event){
    const drag=dragRef.current;if(!drag||event.pointerId!==drag.id)return;
    const dx=event.clientX-drag.startX,dy=event.clientY-drag.startY;
    if(!drag.moved&&Math.hypot(dx,dy)<6)return;
    if(event.cancelable)event.preventDefault();
    drag.moved=true;
    // A little horizontal resistance makes a small tug return to the same dock.
    const distance=Math.abs(dx), resisted=Math.sign(dx)*(distance<=48?distance*.55:distance-21.6);
    place({x:drag.x+resisted,y:drag.y+dy});
  }
  function finishDrag(event){
    const drag=dragRef.current;if(!drag||event.pointerId!==drag.id)return;
    dragRef.current=null;setDragging(false);
    if(event.type==='pointercancel'||event.type==='lostpointercapture')dock({x:drag.x,y:drag.y});
    else if(drag.moved&&positionRef.current)dock(positionRef.current);
    if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);
    if(!drag.moved&&event.type==='pointerup')open?close():setOpen(true);
  }
  function moveWithKeyboard(event){
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[event.key];
    if(event.key==='Home'){
      event.preventDefault();positionRef.current=null;setPosition(null);
      try{localStorage.removeItem(storageKey);}catch{ /* The in-memory position is already reset. */ }return;
    }
    if(!delta)return;
    event.preventDefault();
    const rect=event.currentTarget.getBoundingClientRect();
    dock({x:rect.left,y:rect.top+delta[1]},true,delta[0]?(delta[0]<0?'left':'right'):undefined);
  }
  useEffect(()=>{if(open) inputRef.current?.focus({preventScroll:true});},[open]);
  useEffect(()=>{if(open&&endRef.current){const log=endRef.current.parentElement;log.scrollTop=log.scrollHeight;}},[messages,busy,open]);
  function close(){setOpen(false);requestAnimationFrame(()=>toggleRef.current?.focus({preventScroll:true}));}
  async function send(event){
    event.preventDefault(); const question=input.trim(); if(!question||busy)return;
    const next=[...messages,{role:'user',content:question}];setMessages(next);setInput('');setBusy(true);
    const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),55000);
    try {
      const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:next.slice(-10)}),signal:controller.signal});
      if(!response.ok)throw new Error('Chat unavailable');
      const data=await response.json();if(typeof data.reply!=='string'||!data.reply.trim())throw new Error('Empty reply');
      setConnectionMode(data.mode === 'saved-knowledge' ? 'Saved profile knowledge · live AI temporarily unavailable' : '');
      setMessages([...next,{role:'assistant',content:data.reply}]);
    }catch{setMessages([...next,{role:'assistant',content:'I couldn’t connect just now. Please try again, or use the Contact section to reach Naveen.'}]);}
    finally{clearTimeout(timer);setBusy(false);inputRef.current?.focus({preventScroll:true});}
  }
  return <div className="ella-widget">
    {open&&<section id="ella-panel" role="dialog" aria-labelledby="ella-title" onKeyDown={e=>{if(e.key==='Escape')close();}} className="ella-chat-panel flex flex-col overflow-hidden rounded-3xl border border-[#172321]/15 bg-white text-[#172321] shadow-2xl">
      <header className="flex items-center justify-between bg-[#172321] p-4 text-white"><div className="flex items-center gap-3"><img src="/ella-avatar.png" alt="Ella" width="48" height="48" className="h-12 w-12 shrink-0 rounded-full object-cover"/><div><h2 id="ella-title" className="font-semibold">Ella</h2><p className="text-xs text-white/75">Naveen Sharma’s Personal Assistant</p></div></div><button type="button" onClick={close} aria-label="Close Ella chat" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10"><X size={20}/></button></header>
      <div className="flex-1 overflow-y-auto p-4" aria-live="polite" aria-relevant="additions" aria-busy={busy}>{messages.map((m,i)=><p key={i} className={`mb-3 whitespace-pre-wrap break-words rounded-2xl p-3 text-sm leading-6 ${m.role==='user'?'ml-7 bg-[#eaf3dc]':'mr-7 bg-[#f0f3ef]'}`}><span className="sr-only">{m.role==='user'?'You':'Ella'}: </span><ChatText text={m.content}/></p>)}{busy&&<p className="text-sm text-[#52615c]">Ella is replying…</p>}<div ref={endRef}/></div>
      {connectionMode && <p role="status" className="border-t border-[#172321]/10 px-4 py-2 text-xs leading-5 text-[#52615c]">{connectionMode}</p>}
      <form onSubmit={send} className="flex gap-2 border-t border-[#172321]/10 p-3"><label htmlFor="ella-input" className="sr-only">Ask Ella a question</label><input ref={inputRef} id="ella-input" maxLength={1500} value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask me about Naveen…" className="min-w-0 flex-1 rounded-xl border border-[#172321]/20 px-3 py-3 text-sm"/><button type="submit" disabled={busy||!input.trim()} aria-label="Send message" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#172321] text-white disabled:opacity-40"><Send size={18}/></button></form>
    </section>}
    <div ref={launcherRef} className={`ella-launcher ${dragging?'ella-launcher-dragging':''} ${open?'ella-launcher-hidden':''}`} style={position?{left:position.x,top:position.y,right:'auto',bottom:'auto'}:undefined}>
      <button ref={toggleRef} type="button" aria-label="Ask Ella" aria-describedby="ella-move-help" aria-expanded={open} aria-controls="ella-panel"
        title="Tap to chat · drag and release to dock · arrow keys move · Home resets"
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}
        onKeyDown={moveWithKeyboard}
        onClick={event=>{if(event.detail===0)open?close():setOpen(true);}}
        className="ella-launcher-button">
        <span className="ella-launcher-label" aria-hidden="true">Ask Ella</span>
        <img src="/ella-avatar.png" alt="" aria-hidden="true" width="64" height="64" draggable="false" className="ella-launcher-avatar"/>
      </button>
      <span id="ella-move-help" className="sr-only">Tap to open chat. Drag Ella and release to snap to the nearest side. With keyboard focus, use left or right arrows to switch sides, up or down to change height, or Home to reset.</span>
    </div>
  </div>;
}
