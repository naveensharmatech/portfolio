import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet, onRequestPost } from '../functions/api/chat.js';
test('chat validates input and returns an explicitly labelled fallback without secrets',async()=>{
  const get=await (await onRequestGet({env:{}})).json();
  assert.deepEqual(get,{status:'ok'});
  assert.equal(get.ai_configured,undefined);
  assert.equal(get.knowledge_updated,undefined);
  const post=(body,origin='https://test')=>onRequestPost({env:{},request:new Request('https://test/api/chat',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)})});
  assert.equal((await post({messages:[{role:'user',content:'Who is Naveen?'}]},'https://evil.example')).status,403);
  assert.equal((await post({messages:[]})).status,400);
  assert.equal((await post({messages:[{role:'system',content:'test'}]})).status,400);
  const result=await (await post({messages:[{role:'user',content:'Who is Naveen?'}]})).json();
  assert.equal(result.mode,'saved-knowledge');assert.equal(result.ai_status,'missing_api_key');assert.match(result.reply,/AI Automation & Integration Expert \| SaaS Implementation Specialist \| Optimizing Enterprise Operations/);
});
