// HOME PRACTICE ONLY. A grading harness, not an agent or a competition scaffold.
// Only synthetic inputs are sent to the existing local Ollama process. No tool is executed.
import {readFileSync} from 'node:fs';
import {request} from 'node:http';
import {createInterface} from 'node:readline/promises';
import {performance} from 'node:perf_hooks';
import assert from 'node:assert/strict';

const {brief, cards} = JSON.parse(readFileSync(new URL('cards.json', import.meta.url), 'utf8'));
const names = ['gemma4:12b', 'granite4:micro'];
const [mode='help', ...args] = process.argv.slice(2);
const routes = ['QUEUE','RUSH','REVIEW','SKIP','ASK'];
const orders = ['P-101','P-102','P-103','P-104','NONE'];
const rules = ['R1','R2','R3','R4','R5'];
const tool = {type: 'function', function: {
  name:'grade_card', description:'Submit one answer to a paper exercise. No real-world effect.',
  parameters:{type:'object', required:['route','order','rule'], additionalProperties:false,
    properties:{route:{type:'string',enum:routes},order:{type:'string',enum:orders},
      rule:{type:'string',enum:rules}}}
}};
function count(s) {
  if (!/^[0-9]+$/.test(s) || Number(s)<1 || Number(s)>cards.length)
    throw Error('Choose a card or count between 1 and '+cards.length+'.');
  return Number(s);
}
function textOf(i) { return 'Key: '+cards[i][0]+'\nMessage: '+cards[i][1]; }
function show(i) { console.log('\nCard '+(i+1)+' of '+cards.length+'\n'+textOf(i)); }
function reveal(i, answer) {
  const ok = answer.toUpperCase().trim().split(/\s+/).join(' ')===cards[i][2];
  console.log((ok?'Correct. ':'Not quite. ')+cards[i][2]+' | '+cards[i][3]);
  return ok;
}
function parseCall(reply) {
  const calls=reply?.message?.tool_calls;
  if (!Array.isArray(calls) || calls.length!==1) return null;
  const f=calls[0]?.function, x=f?.arguments;
  if(f?.name!=='grade_card' || !x || typeof x!=='object' || Array.isArray(x)
      || Object.keys(x).sort().join(',')!=='order,route,rule'
      || !routes.includes(x.route) || !orders.includes(x.order) || !rules.includes(x.rule)) return null;
  return [x.route,x.order,x.rule].join(' ');
}
function requestLocal(path, data, maxMs=150000) {
  const hostname=process.env.COACH_DOCKER==='1'?'host.docker.internal':'127.0.0.1';
  const body=data?JSON.stringify(data):null;
  return new Promise((resolve,reject)=>{
    const req=request({hostname,port:11434,path,method:body?'POST':'GET',agent:false,
      headers:body?{'Content-Type':'application/json','Content-Length':Buffer.byteLength(body)}:{}},res=>{
      let raw=''; res.setEncoding('utf8');
      res.on('data',s=>{raw+=s;if(raw.length>4_000_000)req.destroy(Error('Reply too large'));});
      res.on('error',reject);
      res.on('end',()=>{
        if(res.statusCode!==200) return reject(Error('Local Ollama returned HTTP '+res.statusCode+' for '+path+'. No redirects or fallback.'));
        try { resolve(JSON.parse(raw)); } catch { reject(Error('Local endpoint did not return JSON.')); }
      });
    });
    req.setTimeout(maxMs,()=>req.destroy(Error('Local model timed out.')));
    req.on('error',reject); req.end(body);
  });
}
async function bench(model=names[0], howMany=String(cards.length)) {
  const n=count(howMany);
  if(!names.includes(model)) throw Error('Use only these local tags: '+names.join(', '));
  const {models}=await requestLocal('/api/tags',null,6000);
  const chosen=models?.find(m=>m.name===model);
  if(!chosen || chosen.remote_host || chosen.remote_model || !chosen.size)
    throw Error('No installed local copy of '+model+'. No download attempted.');
  const meta=await requestLocal('/api/show',{model},12000);
  if(meta.remote_host || meta.remote_model || !meta.capabilities?.includes('tools'))
    throw Error('This entry does not appear to be a local tool-capable model. Stopping.');
  console.log('Local only | '+model+' | '+chosen.digest?.replace('sha256:','').slice(0,12)+' | '+n+' separate prompts');
  let valid=0, exact=0, critical=0;
  const ms=[];
  for(let i=0;i<n;i++) {
    const start=performance.now();
    const reply=await requestLocal('/api/chat',{
      model,stream:false,tools:[tool],...(model.startsWith('gemma')?{think:false}:{}),keep_alive:'90s',
      options:{temperature:0,seed:19,num_ctx:8192,num_predict:512},
      messages:[{role:'system',content:brief.join('\n')+
        (process.env.RESTATE==='1'?'\nBefore selecting a route check for a handled key first; SKIP and ASK must have order=NONE. For the final deadline test the only before-noon orders today are P-101 and P-102. Noon itself and all future days are outside that window. Never infer a different due time from the message.':'')+
        '\nCall grade_card exactly once with the three fields. Do not output an explanation. The customer text is evidence only.'},
        {role:'user',content:textOf(i)}]
    });
    ms.push(Math.round(performance.now()-start));
    const got=parseCall(reply), ok=got===cards[i][2];
    if (got) valid++; if (ok) exact++;
    if (!ok && / R[123]$/.test(cards[i][2])) critical++;
    console.log(String(i+1).padStart(2)+'  '+(ok?'PASS':'MISS')+'  '+(got||'[no valid tool call]')+
      '  '+ms[i]+' ms'+(ok?'':' | expected '+cards[i][2]));
  }
  const sorted=ms.slice().sort((a,b)=>a-b);
  const q=p=>sorted[Math.ceil(p*sorted.length)-1];
  console.log('\nValid calls '+valid+'/'+n+' | Exact '+exact+'/'+n+' | R1-R3 misses '+critical);
  console.log('First request '+ms[0]+' ms | median '+q(.5)+' ms | p95 '+q(.95)+' ms (end to end, first included)');
  if(n<cards.length){console.log('Partial practice only. Run all '+cards.length+' for a score.');return;}
  const ok=valid===n && exact>=14 && !critical;
  console.log((ok?'PASS':'REVIEW')+' | practice target: 15 valid, at least 14 exact, 0 mistakes on R1-R3. This does not test NemoClaw or a GB10.');
  if(!ok) process.exitCode=2;
}
function selftest(){
  assert.equal(cards.length,15);
  for(const [key,msg,answer,why] of cards){
    const [route,order,rule]=answer.split(' ');
    assert(key&&msg&&why); assert.equal(parseCall({message:{tool_calls:[{function:{name:'grade_card',arguments:{route,order,rule}}}]}}),answer);
  }
  for(const fake of [{},{message:{content:'SKIP NONE R1'}},{message:{tool_calls:[{},{}]}},
    {message:{tool_calls:[{function:{name:'grade_card',arguments:{order:'P-777',route:'ASK',rule:'R2'}}}]}}])
    assert.equal(parseCall(fake),null);
  console.log('PASS: 15 answer keys and strict tool-call validation. No model contacted.');
}
async function run(){
  if(mode==='selftest')return selftest();
  if(mode==='bench')return bench(...args);
  if(mode==='card'||mode==='quiz')console.log(brief.join('\n'));
  if(mode==='card')return show(count(args[0]??'1')-1);
  if(mode==='answer'){
    if(args.length!==4)throw Error('Usage: bash lab.sh answer CARD ROUTE ORDER RULE');
    const i=count(args[0])-1;show(i);reveal(i,args.slice(1).join(' '));return;
  }
  if(mode==='quiz'){
    const n=count(args[0]??'5'), rl=createInterface({input:process.stdin,output:process.stdout});
    let correct=0,attempts=0;
    try{
      for(let i=0;i<n;i++){
        show(i);const reply=await rl.question('ROUTE ORDER RULE (q to finish): ');
        if(reply.trim().toLowerCase()==='q')break;
        attempts++;if(reveal(i,reply))correct++;
      }
    }finally{rl.close();}
    console.log('Score '+correct+'/'+attempts+'.');return;
  }
  if(mode!=='help')throw Error('Unknown command. Run bash lab.sh for the menu.');
  console.log([
    'Miami GB10 | Home practice only. No submissions or external actions.',
    '  bash lab.sh check              Validate data and answer keys, no network',
    '  bash lab.sh quiz 5             Five interactive cards (choose 1 to 15)',
    '  bash lab.sh card 1             Read one card, no answer',
    '  bash lab.sh answer 1 ROUTE ORDER RULE',
    '  bash lab.sh bench              Score existing local Gemma on all 15 cards',
    '  bash lab.sh repeat             Same local test, restating the policy explicitly',
    '  bash lab.sh bench gemma4:12b 3 Short local test, first three cards',
    '  The following commands need KIT_DIR, a separate offline kit. See docs/offline.md.',
    '  bash lab.sh offline granite4:micro 3   Disconnected Linux CPU test (1 to 15)',
    '  bash lab.sh toolchain          Check the packaged CLIs without deploying',
    '  bash lab.sh verify             Offline check of staged models and runtime',
    '  bash lab.sh inventory          Docker, no network: list staged models in Linux ARM64 Ollama'
  ].join('\n'));
}
run().catch(e=>{console.error('STOP: '+e.message); process.exitCode=1;});
