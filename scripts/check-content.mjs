import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, relative } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root,path),'utf8');
const walk = dir => readdirSync(resolve(root,dir),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(`${dir}/${e.name}`):[`${dir}/${e.name}`]);
assert(!existsSync(resolve(root,'archive')), 'Superseded files must not remain in an archive folder.');
const app=read('src/App.jsx'), knowledge=read('data/ella-knowledge.js'), handler=read('functions/api/chat.js');
assert(app.includes('SaaS Implementation &amp; AI Workflow Automation Specialist'));
assert(app.includes('Production case studies'));
assert(!app.includes('Currently Learning'));
assert(!app.includes('Inactive prototype'));
assert(!app.includes('trial expiry'));
assert(app.indexOf('id="experience"') < app.indexOf('id="projects"'), 'Experience must precede personal projects.');
assert(!app.includes('[X'), 'Public portfolio UI must not expose unfilled metric placeholders.');
assert(!read('src/RestoredContent.jsx').includes('const earlierProjects'), 'Retired earlier-project list must not remain in the active component bundle.');
assert(read('src/RestoredContent.jsx').includes('Available for full-time, remote, hybrid or B2B contract roles'), 'About details must present a clear employment-ready work setup.');
assert(!read('src/RestoredContent.jsx').includes('commercial venture'), 'Opility must remain a subtle independent project brand in the public profile.');
assert(knowledge.includes('35+ client accounts supported'), 'Ella knowledge must match the updated Bolt implementation scope.');
assert(knowledge.includes('50+ records per run') && knowledge.includes('~30 minutes saved per batch'), 'Ella knowledge must match lead-generator impact.');
assert(knowledge.includes('50+ stores per run') && knowledge.includes('~40 minutes saved per batch'), 'Ella knowledge must match Shopify-extractor impact.');

assert(app.includes('35+ client accounts supported'), 'Bolt client-account scope must be stated.');
assert(app.includes('50+ records per run') && app.includes('~30 minutes saved per batch'), 'Lead generator impact must use supplied figures.');
assert(app.includes('50+ stores per run') && app.includes('~40 minutes saved per batch'), 'Shopify extractor impact must use supplied figures.');
assert(!app.includes('text-[#34443e]'), 'Technical skill chips must use theme-aware text colors for dark-mode contrast.');
const lock=JSON.parse(read('package-lock.json'));
assert(lock.packages['node_modules/minimatch']?.version === '11.0.10', 'minimatch must be on patched 11.0.10 or later before CI audit.');

assert(!knowledge.includes('Currently Learning') && !knowledge.includes('HP LIFE') && !knowledge.includes('trial expiry'), 'Retired learning and trial-status copy must not ship.');
assert(!knowledge.includes('do not describe him as a classroom teacher'), 'Avoid contradictory Shivam role directives.');
for(const path of ['src/App.jsx','data/ella-knowledge.js','docs/career/experience-source-of-truth.md','public/cv.html','public/intake-builder-demo.html']) {
 const text=read(path);
 assert(!/SaaS Implementation Specialist &(?:amp;)? Workflow QA/.test(text), `${path}: implementation is the primary title.`);
 assert(!text.includes('500+ dynamic forms'),`${path}: unverified metric returned.`);
}
assert(handler.includes("status: 'ok'") && !handler.includes('knowledge_updated') && !handler.includes('ai_configured'), 'Chat GET must not disclose knowledge or AI configuration.');
for(const path of walk('public').filter(p=>p.endsWith('.html'))) assert(read(path).includes('/portfolio-theme.css'),`${path}: shared theme missing.`);
for(const path of ['public/cv.html','public/cv-he.html']) assert(!/Franchise Owner &amp; Trainer|בעל סניף בזכיינות ומדריך/.test(read(path)),`${path}: old title.`);
assert(read('README.md').includes('docs/assets/banner.svg'));
assert(read('README.md').includes('docs/assets/workflow-motion.gif'));
for(const path of ['docs/assets/banner.svg','docs/assets/workflow-motion.gif']) assert(existsSync(resolve(root,path)));
// Resolve current literal public links, including Cloudflare's extensionless HTML routes.
for(const path of [...walk('src'),...walk('public')].filter(p=>/\.(jsx|js|html|css)$/.test(p))) {
 for(const match of read(path).matchAll(/(?:href|src|logo|demoHref)\s*[:=]\s*["'](\/[^"'<>\n]+)["']/g)) {
  const url=match[1].split(/[?#]/)[0]; if(url==='/'||url.startsWith('//')||url.startsWith('/api/'))continue;
  const target=resolve(root,'public',decodeURIComponent(url).slice(1));
  assert(existsSync(target)||existsSync(target+'.html'),`${relative(root,resolve(root,path))}: missing ${url}`);
 }
}
if(existsSync(resolve(root,'dist'))) {
 assert(!existsSync(resolve(root,'dist/archive')),'Archive must not ship.');
 assert(!existsSync(resolve(root,'dist/intake-demo.js')),'Retired engine must not ship.');
}
console.log('Content, active routes, README assets and archive boundaries passed.');
