import { useEffect, useRef, useState } from 'react';
import { X, Send } from 'lucide-react';

const earlierProjects = [
  { title: 'Iterative Array Data Transformer', type: 'Make · Personal project in development', text: 'A workflow design for normalizing records, validating inputs, checking duplicates and routing results into separate Google Sheets outputs.', href: 'https://github.com/naveensharmatech/Iterative-Array-Data-Transformer', link: 'View project repository' },
  { title: 'Professional Portfolio Website', type: 'AI-assisted website build', text: 'This React and Cloudflare portfolio brings together career experience, project documentation and an assistant that answers questions about my work.', href: 'https://github.com/naveensharmatech/portfolio', link: 'View website source' },
  { title: 'Django Blogging CMS', type: 'BCA academic project', text: 'Academic documentation covering a blogging application with authentication, content management and an admin interface.', href: '/docs/Django-Blogging-CMS-Project.pdf', link: 'View project document' },
  { title: 'Streaming Platform Test Plan', type: 'QA learning project', text: 'Test-planning documentation covering methodology, risks and planned validation scenarios.', href: '/docs/Netflix-Subscription-Test-Plan.docx', link: 'Download test plan' },
  { title: 'Warehouse Management System Test Plan', type: 'QA learning project', text: 'A structured test plan covering validation strategy, risks and regression scenarios.', href: '/docs/Warehouse-Management-System-Test-Plan.pdf', link: 'View test plan' },
];

export function Approach() {
  return <div className="mt-14 border-t border-white/20 pt-8"><h3 className="text-2xl font-semibold">How I build a workflow</h3><ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[['Understand','Map the process, inputs, users and desired outcome.'],['Design','Define triggers, actions, routing and exceptions.'],['Build','Configure suitable no-code tools and AI-assisted components.'],['Integrate','Connect applications, APIs, webhooks and data.'],['Validate','Check mappings, branches, invalid inputs and failure behavior.'],['Document','Explain the setup, handoff and ongoing checks.']].map(([title,text],i)=><li key={title}><p className="font-semibold text-[#c5f16b]">0{i+1} · {title}</p><p className="mt-2 text-sm leading-6 text-white/75">{text}</p></li>)}</ol></div>;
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
