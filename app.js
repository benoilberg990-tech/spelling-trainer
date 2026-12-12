{
const P=[],PI={},W={};
{let c=null;for(const ln of RAW.trim().split('\n')){if(!ln.trim())continue;const a=ln.split('|');if(ln[0]==='#'){c={id:a[0].slice(1),n:a[1],rule:a[2],w:[]};P.push(c);PI[c.id]=c}else{W[a[0]]={k:a[0],s:a[1],tip:a[2]||'',p:c.id};c.w.push(a[0])}}}
const Y56=['cious','cial','ant','able','homo'];
const IV=[0,1,3,7,14,30];
const LV=[0,150,400,750,1200,1750,2400,3150,4000,5000,6200,7500];
const LN=['Word Starter','Letter Spotter','Sound Seeker','Pattern Finder','Rule Learner','Spelling Scout','Word Detective','Spelling Ace','Word Wizard','Spelling Champion','Spelling Legend','SATs Superstar'];
const $=s=>document.querySelector(s),app=$('#app'),topEl=$('#top'),ov=$('#ov');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pad=n=>String(n).padStart(2,'0');
const dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dk(new Date());
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return dk(d)};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const nice=s=>{const d=pd(s);return d.getDate()+' '+MON[d.getMonth()]};
const ICON={
 flame:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4c.8 3.8-3.2 5.5-3.2 9.2a3.2 3.2 0 0 0 6.4 0c0-1.3-.5-2.3-1.1-3.1 2.9 1.1 5 3.9 5 7.1A7.1 7.1 0 0 1 12 22.7a7.1 7.1 0 0 1-7.1-7.1c0-6 5.1-8.3 7.1-13.2z" fill="#ff8a3d"/><path d="M12 14.6c1.6 1.2 2.6 2.5 2.6 4a2.6 2.6 0 0 1-5.2 0c0-1.5 1-2.8 2.6-4z" fill="#ffd34d"/></svg>',
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.4.9-4.7 4.6 1.1 6.4L12 17.4l-5.7 3 1.1-6.4-4.7-4.6 6.4-.9z" fill="#ffd34d"/></svg>',
 spk:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.8l4.7 4V5.5l-4.7 4H4z"/><path d="M15.8 9a4.2 4.2 0 0 1 0 6M18.6 6.3a8 8 0 0 1 0 11.4"/></svg>'
};

/* ---------- saved progress (on this device only) ---------- */
const KEY='spelling-trainer-v1';
const fresh=()=>({v:1,name:'',updated:0,points:0,streak:0,best:0,last:'',days:{},wl:[],placed:false,tests:[],backup:0,set:{fx:true,per:12,pin:''}});
let S=fresh(),M={},stored=true;
const ser=()=>Object.entries(M).map(([k,o])=>[k,o.b,o.d,o.r,o.w,o.lw||'',o.f||'']);
function adopt(o){S=Object.assign(fresh(),JSON.parse(JSON.stringify(o)));S.set=Object.assign(fresh().set,S.set||{});delete S.set.voice;S.days=S.days||{};S.tests=S.tests||[];M={};for(const r of S.wl||[])if(W[r[0]])M[r[0]]={b:r[1],d:r[2],r:r[3],w:r[4],lw:r[5],f:r[6]}}
try{const l=localStorage.getItem(KEY);if(l)adopt(JSON.parse(l))}catch(e){stored=false}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
function trim(){const ks=Object.keys(S.days).sort();while(ks.length>150)delete S.days[ks.shift()];if(S.tests.length>40)S.tests=S.tests.slice(-40)}
function save(){S.updated=Date.now();trim();S.wl=ser();try{localStorage.setItem(KEY,JSON.stringify(S));stored=true}catch(e){stored=false}}
let scr='home',R=null,T=null,kbOn=matchMedia('(pointer:coarse)').matches;

/* ---------- voice and sounds ---------- */
const SS=window.speechSynthesis;let V=null;
function pickV(){if(!SS)return;try{const vs=SS.getVoices()||[];V=vs.find(v=>/en[-_]GB/i.test(v.lang)&&/daniel|serena|kate|arthur|martha|oliver|stephanie|google uk/i.test(v.name))||vs.find(v=>/en[-_]GB/i.test(v.lang))||null}catch(e){}}
if(SS){pickV();try{SS.addEventListener('voiceschanged',pickV)}catch(e){}}
function say(t,slow){if(!SS)return;try{SS.cancel();const u=new SpeechSynthesisUtterance(t);if(V){u.voice=V;u.lang=V.lang}else u.lang='en-GB';u.rate=slow?.68:.9;SS.speak(u)}catch(e){}}
function hush(){if(SS)try{SS.cancel()}catch(e){}}
const full=w=>W[w].s.replace('_',w);
const sayWord=(w,slow)=>say(`The word is ${w}. ${full(w)} The word is ${w}.`,slow);
let AC=null;
const TUNES={ok:[[784,0,.14],[1175,.08,.3]],no:[[247,0,.22,.1,'triangle'],[208,.12,.3,.09,'triangle']],up:[[523,0,.18],[659,.1,.18],[784,.2,.18],[1047,.3,.55]],done:[[659,0,.16],[880,.1,.3]],tap:[[880,0,.06,.05]]};
function fx(n){if(!S.set.fx)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();const t0=AC.currentTime+.01;for(const[f,dt,d,g,ty]of TUNES[n]){const o=AC.createOscillator(),v=AC.createGain();o.type=ty||'sine';o.frequency.value=f;v.gain.setValueAtTime(.0001,t0+dt);v.gain.exponentialRampToValueAtTime(g||.16,t0+dt+.01);v.gain.exponentialRampToValueAtTime(.0001,t0+dt+d);o.connect(v);v.connect(AC.destination);o.start(t0+dt);o.stop(t0+dt+d+.05)}}catch(e){}}

/* ---------- learning logic ---------- */
const lvl=p=>{let i=0;while(i+1<LV.length&&p>=LV[i+1])i++;return i};
function addPts(n){S.points+=n;if(R)R.pts+=n}
function grade(w,ok,place){const t=today();const o=M[w]||(M[w]={b:0,d:t,r:0,w:0,lw:'',f:t});
 if(ok){o.r++;o.b=place?2:Math.min(5,o.b+1)}else{o.w++;o.b=1;o.lw=t}o.d=add(t,IV[o.b])}
function alive(last,t){let d=add(last,1);while(d<t){const wd=pd(d).getDay();if(wd!==0&&wd!==6)return false;d=add(d,1)}return true}
function streakNow(){if(!S.last)return 0;const t=today();if(S.last===t)return S.streak;return alive(S.last,t)?S.streak:0}
function bump(){const t=today();if(S.last===t)return;S.streak=S.last&&alive(S.last,t)?S.streak+1:1;S.best=Math.max(S.best,S.streak);S.last=t}
function pstat(id){let r=0,w=0,seen=0,mast=0;for(const k of PI[id].w){const o=M[k];if(!o)continue;seen++;r+=o.r;w+=o.w;if(o.b>=4)mast++}const n=r+w;return{r,w,n,acc:n?r/n:null,seen,mast,tot:PI[id].w.length}}
const prog=id=>Math.round(PI[id].w.reduce((a,k)=>a+(M[k]?Math.min(M[k].b,4):0),0)/(PI[id].w.length*4)*100);
function status(s){if(!s.n)return[0,'Not tried yet'];if(s.n>=4&&s.acc>=.85)return[3,'Strong'];if(s.acc<.6)return[1,'Needs work'];return[2,'Getting there']}
const dueList=()=>{const t=today();return Object.keys(M).filter(k=>M[k].d<=t).sort((a,b)=>M[a].b-M[b].b||(M[a].d<M[b].d?-1:1))};
const weakOrder=()=>shuf(P.map(p=>{const s=pstat(p.id);return{id:p.id,sc:s.acc===null?.7:s.acc}})).sort((a,b)=>a.sc-b.sc);
const unseen=id=>PI[id].w.filter(k=>!M[k]);
function sessionWords(){const per=S.set.per||12,due=dueList(),q=due.slice(0,Math.ceil(per/2));
 for(const p of weakOrder()){if(q.length>=per)break;for(const k of shuf(unseen(p.id)).slice(0,2))if(q.length<per)q.push(k)}
 for(const k of due)if(q.length<per&&!q.includes(k))q.push(k);
 if(q.length<per)for(const k of Object.keys(M).filter(k=>!q.includes(k)).sort((a,b)=>M[a].b-M[b].b))if(q.length<per)q.push(k);
 return shuf(q)}
function placeWords(){const q=[];for(const p of P){if(p.id[0]==='c'&&p.id[1]==='h')continue;q.push(...shuf(p.w.slice()).slice(0,Y56.includes(p.id)?2:1))}
 const ch=[...PI.chA.w,...PI.chB.w];q.push(...shuf(ch.filter(k=>SCHOOL.includes(k))).slice(0,2),...shuf(ch.filter(k=>!SCHOOL.includes(k))).slice(0,2));return shuf(q)}
function testWords(){const q=shuf(Object.keys(M).filter(k=>M[k].w>0).sort((a,b)=>M[a].b-M[b].b).slice(0,10)).slice(0,6);const order=weakOrder();
 for(let i=0;q.length<20&&i<300;i++){const u=shuf(unseen(order[i%order.length].id).filter(k=>!q.includes(k)));if(u.length)q.push(u[0])}
 for(const k of shuf(Object.keys(W)))if(q.length<20&&!q.includes(k))q.push(k);return shuf(q)}
function lcs(a,b){const n=a.length,m=b.length,L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const ka=new Array(n).fill(false),kb=new Array(m).fill(false);let i=0,j=0;
 while(i<n&&j<m){if(a[i]===b[j]){ka[i]=kb[j]=true;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}return[ka,kb]}
const norm=s=>s.toLowerCase().replace(/[’‘`]/g,"'").trim();

/* ---------- screens ---------- */
function topHTML(){const p=S.points,i=lvl(p),nx=LV[i+1],pct=nx?Math.round((p-LV[i])/(nx-LV[i])*100):100,st=streakNow();
 return `<div class="in"><div class="hello"><h1>Hi ${esc(S.name||'there')}!</h1><p>SATs spelling trainer</p></div>
 <div class="stats2"><div class="stat">${ICON.flame}<div><b>${st}</b><small>day streak</small></div></div><div class="stat">${ICON.star}<div><b>${p.toLocaleString('en-GB')}</b><small>points</small></div></div></div>
 <div class="lvl"><span>Level ${i+1}: <strong>${LN[i]}</strong></span><div class="bar"><i style="width:${pct}%"></i></div><span>${nx?`${(nx-p).toLocaleString('en-GB')} points to ${LN[i+1]}`:'Top level reached!'}</span></div></div>`}
function homeHTML(){const t=today(),done=!!S.days[t],per=S.set.per||12,due=dueList().length,lt=S.tests[S.tests.length-1];
 let h='';
 if(!S.placed)h+=`<section class="card hero"><div><h2>Start with a quick check</h2><p>24 words, about 12 minutes. It finds which spelling patterns you know and which need work.</p><button class="lk" data-a="train">Skip it and start training</button></div><button class="go" data-a="place">Start the check</button></section>`;
 else if(done)h+=`<section class="card hero"><div><h2>Today's training: done!</h2><p>Your streak is safe. Fancy an extra round for more points?</p></div><button class="go" data-a="train">Extra round</button></section>`;
 else h+=`<section class="card hero"><div><h2>Today's training</h2><p>${per} words, about 10 minutes${due?` · ${Math.min(due,Math.ceil(per/2))} to review`:''}</p></div><button class="go" data-a="train">Start training</button></section>`;
 const mon=add(t,-((pd(t).getDay()+6)%7));
 h+=`<div class="row2"><section class="card"><h2>SATs-style test</h2><p>20 words written on paper, just like the real test in May.</p><p>${lt?`Last test: <b>${lt.s} out of ${lt.n}</b> (${nice(lt.d)})`:'Try one each week.'}</p><button class="btn blue" data-a="test">Start a test</button></section>
 <section class="card"><h2>This week</h2><p>Train every school day to grow your streak. Weekends don't break it.</p><div class="week">${['M','T','W','T','F','S','S'].map((d,i)=>{const day=add(mon,i);return `<span><i class="${S.days[day]?'on':''} ${day===t?'now':''}"></i>${d}</span>`}).join('')}</div></section></div>`;
 h+=`<section class="card"><h2>Your spelling patterns</h2><p>Bars fill up each time you spell a word right on a new day.</p>${P.map(p=>{const s=pstat(p.id),[c,l]=status(s);return `<div class="pat"><span>${p.n}</span><div class="pbar"><i style="width:${prog(p.id)}%"></i></div><span class="tag t${c}">${l}</span></div>`}).join('')}</section>`;
 h+=`<button class="gate" id="gate"><i></i><span>Grown-ups: press and hold</span></button>`;
 return h}
const KR=['qwertyuiop','asdfghjkl',"zxcvbnm'"];
const kbHTML=()=>`<div class="kb">${KR.map((r,i)=>`<div class="kr">${[...r].map(c=>`<button class="k" tabindex="-1" data-k="${c}" aria-label="${c==="'"?'apostrophe':c}">${c}</button>`).join('')}${i===2?'<button class="k w" tabindex="-1" data-k="back" aria-label="Delete">⌫</button>':''}</div>`).join('')}</div>`;
const ansHTML=()=>`${R.typed}<span class="car"></span>`;
function sentHTML(w,show){const s=W[w].s;if(!show)return s.replace('_','<span class="gap" aria-label="missing word"></span>');const shown=s[0]==='_'?w[0].toUpperCase()+w.slice(1):w;return s.replace('_',`<b>${shown}</b>`)}
function inputBits(btn){return `<div class="ans" id="ans" aria-live="polite">${ansHTML()}</div><p class="err" id="err">${R.err||''}</p>${kbOn?kbHTML():`<p class="hint">Type the word on your keyboard, then press Enter. <button class="lk" data-a="kbon">Show on-screen keys</button></p>`}${btn}`}
function runHTML(){const w=R.q[R.i],e=W[w],tot=R.q.length,pct=Math.round((R.i+(R.ph==='ask'?0:1))/tot*100),place=R.mode==='place';
 let h=`<div class="run"><div class="rt"><button class="x" data-a="quit" aria-label="Stop">×</button><div class="bar"><i style="width:${pct}%"></i></div><span class="pts">+${R.pts}</span></div>
 <p class="num">${place?'Starter check':R.re?'Second chance':'Training'} · word ${R.i+1} of ${tot}</p>`;
 if(R.re&&R.i===0&&R.ph==='ask')h+=`<p class="ban">Second chance round: these are the words you missed. Have another go!</p>`;
 h+=`<div class="say"><button class="play" data-a="hear" aria-label="Hear the word again">${ICON.spk}</button><div><div class="sent">${sentHTML(w,R.ph!=='ask')}</div><div class="sub"><button class="lk" data-a="slow">Say it slowly</button><button class="lk" data-a="word">Just the word</button></div></div></div>`;
 if(R.ph==='ask')h+=inputBits(`<div class="acts"><button class="go" data-a="check">Check</button></div>`);
 else if(R.ph==='ok'){const got=place||R.re?5:10;h+=`<div class="fb ok" role="status"><h3>Spot on! +${got}${R.fx?' · Fixed it! +15':''}</h3><div class="bigw">${w}</div>${R.fx?'<p>You got this word wrong before. Now you know it!</p>':''}</div><div class="acts"><button class="go" data-a="next">Next word</button></div>`}
 else if(R.ph==='no'){const[ka,kb]=lcs(norm(R.last),norm(w));const mine=[...R.last].map((c,i)=>ka[i]?c:`<span class="x1">${c}</span>`).join('');const right=[...w].map((c,i)=>kb[i]?c:`<span class="h1">${c}</span>`).join('');
  h+=`<div class="fb no" role="status"><h3>Not quite</h3><div class="cmp"><span>You wrote</span><span class="w">${mine}</span><span>Correct</span><span class="w">${right}</span></div>`;
  if(!place)h+=`<div class="rule"><b>${PI[e.p].n}</b>${PI[e.p].rule}${e.tip?`<p class="tip">${e.tip}</p>`:''}</div>`;
  h+=`</div><div class="acts"><button class="go" data-a="${place?'next':'copy'}">${place?'Next word':'Now copy it out'}</button></div>`}
 else{h+=`<p class="copyl">Copy the word carefully, letter by letter.</p><div class="copyw">${w}</div>`;
  if(R.ph==='copy')h+=inputBits('');
  else h+=`<div class="fb ok" role="status"><h3>Nicely copied</h3><p>This word will come back${R.re?' in a few days':' at the end of this session'} so you can show you've got it.</p></div><div class="acts"><button class="go" data-a="next">Next word</button></div>`}
 return h+'</div>'}
function endHTML(){const place=R.mode==='place',st=S.streak;let h=`<div class="endv"><h2>${place?'Starter check done!':R.n&&R.ok===R.n?'Perfect session!':'Session complete!'}</h2><div class="score">${R.ok}/${R.n}</div><p>words right first time${R.ok2?` · ${R.ok2} more in the second chance round`:''}</p>`;
 if(R.lv1>R.lv0)h+=`<div class="lvup">Level up! You're now a ${LN[R.lv1]}</div>`;
 h+=`<div class="gain"><span><b>+${R.pts}</b>points this session</span><span><b>${st}</b>day streak${R.sb?` (+${R.sb} bonus)`:''}</span>${R.fixed?`<span><b>${R.fixed}</b>words fixed</span>`:''}</div>`;
 if(place){const weak=P.filter(p=>{const s=pstat(p.id);return s.n&&s.acc<.6});h+=weak.length?`<p>Training will start with these patterns:</p><div class="chipz">${weak.slice(0,6).map(p=>`<span>${p.n}</span>`).join('')}</div>`:'<p>Great start - training will mix all the patterns.</p>'}
 else if(R.miss.length)h+=`<p>Words to practise - they'll come back soon:</p><div class="chipz">${R.miss.map(w=>`<span>${w}</span>`).join('')}</div>`;
 return h+`<button class="go" style="margin-top:26px" data-a="home">Back to home</button></div>`}
function testHTML(){if(T.i<0)return `<div class="endv"><h2>SATs-style spelling test</h2><ol class="steps"><li>Get a pencil and a piece of paper.</li><li>Write the numbers 1 to 20 down the side.</li><li>Listen to each word and write it next to its number.</li><li>You can hear each word again if you need to.</li><li>At the end, check your answers and mark your own test. Be honest - it helps the trainer help you!</li></ol><button class="go" data-a="ready">I'm ready</button><p><button class="lk" data-a="home">Not now</button></p></div>`;
 const w=T.q[T.i],last=T.i===T.q.length-1;
 return `<div class="run"><div class="rt"><button class="x" data-a="tquit" aria-label="Stop">×</button><div class="bar"><i style="width:${Math.round(T.i/T.q.length*100)}%"></i></div></div><p class="num">Spelling ${T.i+1} of ${T.q.length} · write it on your paper</p>
 <div class="say"><button class="play" data-a="hear" aria-label="Hear the word again">${ICON.spk}</button><div><div class="sent"><b>${T.i+1}.</b> ${sentHTML(w,false)}</div><div class="sub"><button class="lk" data-a="slow">Say it slowly</button><button class="lk" data-a="word">Just the word</button></div></div></div>
 <div class="acts" style="margin-top:22px"><button class="go" data-a="tnext">${last?'Finished - mark my test':'Next word'}</button></div></div>`}
function markHTML(){const n=T.m.filter(v=>v!==null).length;return `<div><h2 style="font-size:30px">Mark your test</h2><p style="color:var(--mut)">Compare each word with what you wrote. Tap ✓ if every letter is right, or ✗ if not.</p>${T.q.map((w,i)=>`<div class="mk"><span class="n">${i+1}.</span><span class="w">${w}</span><span class="yn"><button class="y" data-a="mk" data-i="${i}" data-v="1" aria-label="Right" aria-pressed="${T.m[i]===true}">✓</button><button class="n" data-a="mk" data-i="${i}" data-v="0" aria-label="Wrong" aria-pressed="${T.m[i]===false}">✗</button></span></div>`).join('')}
 <div class="acts" style="margin-top:18px"><button class="go" id="tfin" data-a="tfinish" ${n<T.q.length?'disabled':''}>${n<T.q.length?`Marked ${n} of ${T.q.length}`:'Finish marking'}</button></div></div>`}
function tendHTML(){const t=S.tests[S.tests.length-1],pv=S.tests[S.tests.length-2];let h=`<div class="endv"><h2>Test complete!</h2><div class="score">${t.s}/${t.n}</div>`;
 if(pv)h+=`<p>${t.s>pv.s?`That's ${t.s-pv.s} more than last time!`:t.s===pv.s?'The same as last time - keep going!':'A bit lower than last time. The missed words will come back in training.'}</p>`;
 h+=`<div class="gain"><span><b>+${T.pts}</b>points</span><span><b>${S.streak}</b>day streak</span></div>`;
 if(t.miss.length)h+=`<p>Words to practise:</p><div class="chipz">${t.miss.map(w=>`<span>${w}</span>`).join('')}</div>`;
 return h+`<button class="go" style="margin-top:26px" data-a="home">Back to home</button></div>`}
const backupDue=()=>S.points>0&&(!S.backup||Date.now()-S.backup>7*864e5);
function parentHTML(){const t=today(),last7=[...Array(7)].map((_,i)=>S.days[add(t,-i)]).filter(Boolean),sess=last7.reduce((a,d)=>a+d.s,0),n7=last7.reduce((a,d)=>a+d.n,0),ok7=last7.reduce((a,d)=>a+d.ok,0),words=Object.keys(M),mast=words.filter(k=>M[k].b>=4).length;
 const missed=words.filter(k=>M[k].w>0).sort((a,b)=>M[b].w-M[a].w||M[a].r-M[b].r).slice(0,12);
 let h=`<button class="lk" data-a="home">← Back to the trainer</button><h2 style="font-size:30px;margin-top:6px">Grown-ups' view</h2>`;
 if(!stored)h+=`<p class="ban">Progress can't be saved on this device, so it will be lost when the app closes. Open the app from its Dock or Home Screen icon rather than a browser tab.</p>`;
 else if(backupDue())h+=`<p class="ban">${S.backup?"It's been over a week since the last backup.":'No backup saved yet.'} <button class="lk" data-a="bk">Save one now</button></p>`;
 h+=`<div class="tiles"><div class="tile"><b>${streakNow()}</b><span>day streak (best ${S.best})</span></div><div class="tile"><b>${sess}</b><span>sessions in the last 7 days</span></div><div class="tile"><b>${n7?Math.round(ok7/n7*100)+'%':'-'}</b><span>right first time, last 7 days</span></div><div class="tile"><b>${words.length}</b><span>of ${Object.keys(W).length} words practised</span></div><div class="tile"><b>${mast}</b><span>words mastered (right 4+ times in a row, spaced out)</span></div></div>`;
 h+=`<section class="card" style="margin-top:16px"><h2>Patterns</h2><table class="stack"><thead><tr><th>Pattern</th><th>Words tried</th><th>Right first time</th><th>Status</th></tr></thead><tbody>${P.map(p=>{const s=pstat(p.id),[c,l]=status(s);return `<tr><td data-l="Pattern">${p.n}</td><td data-l="Words tried">${s.seen} of ${s.tot}</td><td data-l="Right first time">${s.n?Math.round(s.acc*100)+'%':'-'}</td><td data-l="Status"><span class="tag t${c}">${l}</span></td></tr>`}).join('')}</tbody></table></section>`;
 h+=`<section class="card"><h2>Most-missed words</h2>${missed.length?`<table class="stack"><thead><tr><th>Word</th><th>Right</th><th>Wrong</th><th>Next review</th></tr></thead><tbody>${missed.map(k=>`<tr><td data-l="Word"><b>${k}</b></td><td data-l="Right">${M[k].r}</td><td data-l="Wrong">${M[k].w}</td><td data-l="Next review">${M[k].d<=t?'Due now':nice(M[k].d)}</td></tr>`).join('')}</tbody></table>`:'<p>None yet.</p>'}</section>`;
 h+=`<section class="card"><h2>Weekly tests</h2>${S.tests.length?S.tests.slice(-8).map(x=>`<div class="tb"><span>${nice(x.d)}</span><div class="pbar"><i style="width:${Math.round(x.s/x.n*100)}%"></i></div><b>${x.s}/${x.n}</b></div>`).join(''):'<p>No tests yet.</p>'}</section>`;
 h+=`<section class="card"><h2>Backup</h2><p>Progress is saved on this device only. Save a backup every week or so: if the app is deleted or the device is reset, a backup brings everything back.</p><p>${S.backup?`Last backup: <b>${nice(dk(new Date(S.backup)))}</b>`:'No backup saved yet.'}</p>
 <div class="acts" style="flex-wrap:wrap"><button class="btn blue" data-a="bk">Save a backup file</button><button class="btn" data-a="bkcopy">Copy backup as text</button><button class="btn" data-a="rest">Restore a backup</button></div></section>`;
 h+=`<section class="card"><h2>Settings</h2><div class="set">
 <label>Name on the home screen<input id="nm" value="${esc(S.name)}" maxlength="20" autocomplete="off"></label>
 <label>Grown-ups' PIN (4 numbers, or leave blank for none)<input id="pin" value="${esc(S.set.pin||'')}" inputmode="numeric" maxlength="4" autocomplete="off"></label>
 <p class="note" id="pinmsg">${S.set.pin?'The PIN is asked for after the press and hold.':'With no PIN, anyone who presses and holds can open this page.'}</p>
 <p class="note">${V?`Voice: ${esc(V.name)} (British).`:SS?"No British voice found. Add an English (UK) voice in this device's Spoken Content settings, then reopen the app.":"This device can't read words aloud."} <button class="lk" data-a="tvoice">Test the voice</button></p>
 <label>Words per training session<select id="per">${[8,12,16].map(n=>`<option ${S.set.per===n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label>Sound effects<select id="sfx"><option value="1" ${S.set.fx?'selected':''}>On</option><option value="0" ${S.set.fx?'':'selected'}>Off</option></select></label>
 </div><button class="btn" data-a="reset">Reset all progress</button></section>`;
 return h}
function render(){topEl.hidden=!(scr==='home');if(!topEl.hidden)topEl.innerHTML=topHTML();
 app.innerHTML=scr==='home'?homeHTML():scr==='run'?runHTML():scr==='end'?endHTML():scr==='test'?testHTML():scr==='mark'?markHTML():scr==='tend'?tendHTML():parentHTML();
 if(scr==='home')bindGate()}
function paintAns(){const a=$('#ans');if(a)a.innerHTML=ansHTML();const e=$('#err');if(e)e.textContent=R.err||''}

/* ---------- backup ---------- */
function backupText(){S.wl=ser();return JSON.stringify({app:'spelling-trainer',v:1,saved:new Date().toISOString(),data:S})}
function markBackedUp(){S.backup=Date.now();save();if(scr==='parent')render()}
function saveBackup(){try{const b=new Blob([backupText()],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='spelling-backup-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);markBackedUp();dialog(`<h2>Backup saved</h2><p>Look in your Downloads folder for <b>spelling-backup-${today()}.json</b>. Keep it somewhere safe, such as iCloud Drive.</p><div class="acts"><button class="go" data-a="keep">OK</button></div>`)}catch(e){copyBackup()}}
function copyBackup(){const txt=backupText();const ok=()=>{markBackedUp();dialog(`<h2>Backup copied</h2><p>Paste it into a note or an email to yourself, and keep it safe.</p><div class="acts"><button class="go" data-a="keep">OK</button></div>`)};
 try{navigator.clipboard.writeText(txt).then(ok,()=>dialog(`<h2>Couldn't copy</h2><p>Try "Save a backup file" instead.</p><div class="acts"><button class="go" data-a="keep">OK</button></div>`))}catch(e){dialog(`<h2>Couldn't copy</h2><p>Try "Save a backup file" instead.</p><div class="acts"><button class="go" data-a="keep">OK</button></div>`)}}
function restoreDlg(){dialog(`<h2>Restore a backup</h2><p>This replaces all progress on this device with the backup.</p><form id="restf"><label class="note" for="rfile">Choose a backup file:</label><input type="file" id="rfile" accept=".json,application/json"><label class="note" for="rtext">Or paste a copied backup:</label><textarea id="rtext"></textarea><p class="err" id="rerr"></p><div class="acts"><button class="go" type="submit">Restore</button><button class="btn" type="button" data-a="keep">Cancel</button></div></form>`)}
async function doRestore(){let txt=($('#rtext').value||'').trim();const f=$('#rfile').files[0];
 try{if(f)txt=await f.text();const o=JSON.parse(txt),d=o&&o.app==='spelling-trainer'?o.data:null;if(!d||typeof d.points!=='number'||!Array.isArray(d.wl))throw new Error('bad');
  adopt(d);save();scr='parent';render();dialog(`<h2>Backup restored</h2><p>${S.points.toLocaleString('en-GB')} points and ${Object.keys(M).length} words are back.</p><div class="acts"><button class="go" data-a="keep">OK</button></div>`)}
 catch(e){const r=$('#rerr');if(r)r.textContent="That doesn't look like a spelling trainer backup."}}

/* ---------- grown-ups' gate and first run ---------- */
function showParent(){ov.hidden=true;scr='parent';render();window.scrollTo(0,0)}
function openParent(){hush();if(!S.set.pin)return showParent();dialog(`<h2>Grown-ups only</h2><p>Enter the PIN.</p><form id="pinf"><input id="pinin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="PIN"><p class="err" id="pinerr"></p><div class="acts"><button class="go" type="submit">Open</button><button class="btn" type="button" data-a="keep">Cancel</button></div></form>`);const i=$('#pinin');if(i)i.focus()}
function askName(){dialog(`<h2>Welcome!</h2><p>What's your first name?</p><form id="namef"><input id="namein" maxlength="20" autocomplete="off" autocapitalize="words" aria-label="First name"><div class="acts"><button class="go" type="submit">Let's go</button></div></form>`);const i=$('#namein');if(i)i.focus()}

/* ---------- actions ---------- */
function startRun(mode){hush();const q=mode==='place'?placeWords():sessionWords();R={mode,q,i:0,ph:'ask',typed:'',last:'',err:'',pts:0,ok:0,ok2:0,n:0,miss:[],retry:[],re:false,fixed:0,fx:false,lv0:lvl(S.points)};scr='run';render();window.scrollTo(0,0);sayWord(q[0])}
function check(){const w=R.q[R.i];if(!R.typed){R.err='Type the word first.';paintAns();const a=$('#ans');if(a){a.classList.remove('shake');void a.offsetWidth;a.classList.add('shake')}return}
 const ok=norm(R.typed)===norm(w);R.last=R.typed;R.fx=false;
 if(R.mode==='place'){grade(w,ok,true);R.n++;if(ok){R.ok++;addPts(5)}else R.miss.push(w)}
 else if(R.re){if(ok){R.ok2++;addPts(5)}}
 else{const was=M[w]&&M[w].lw;const fixed=ok&&was&&was<today();grade(w,ok);R.n++;if(ok){R.ok++;addPts(10);if(fixed){addPts(15);R.fixed++;R.fx=true}}else{R.miss.push(w);R.retry.push(w)}}
 R.ph=ok?'ok':'no';fx(ok?'ok':'no');save();render();$('#live').textContent=ok?'Correct':'Not quite. The correct spelling is '+w}
function next(){hush();R.i++;R.typed='';R.err='';R.ph='ask';
 if(R.i>=R.q.length){if(R.mode==='train'&&!R.re&&R.retry.length){R.q=shuf(R.retry.slice());R.i=0;R.re=true}else return finish()}
 render();sayWord(R.q[R.i])}
function finish(){hush();const t=today();
 if(R.mode==='place'){S.placed=true;addPts(30)}else{addPts(20);if(!R.miss.length&&R.n)addPts(30)}
 const first=!S.days[t];bump();R.sb=first?5*Math.min(S.streak,10):0;addPts(R.sb);const d=S.days[t]||{s:0,n:0,ok:0};d.s++;d.n+=R.n;d.ok+=R.ok;S.days[t]=d;
 R.lv1=lvl(S.points);save();scr='end';render();window.scrollTo(0,0);fx(R.lv1>R.lv0?'up':'done')}
function key(k){if(scr!=='run'||!R)return;
 if(R.ph==='ask'||R.ph==='copy'){
  if(k==='enter'){if(R.ph==='ask')check();return}
  if(k==='back')R.typed=R.typed.slice(0,-1);else if(/^[a-z']$/.test(k)){if(R.typed.length<24)R.typed+=k}else return;
  R.err='';
  if(R.ph==='copy'&&norm(R.typed)===norm(R.q[R.i])){R.ph='copied';fx('ok');render();return}
  paintAns()}
 else if(k==='enter'){if(R.ph==='no'&&R.mode!=='place'){R.ph='copy';R.typed='';render()}else next()}}
function startTest(){hush();T={q:testWords(),i:-1,m:[],pts:0};scr='test';render();window.scrollTo(0,0)}
function tnext(){hush();T.i++;if(T.i>=T.q.length){T.m=T.q.map(()=>null);scr='mark';render();window.scrollTo(0,0);return}render();sayWord(T.q[T.i])}
function finishTest(){const t=today();let s=0;T.q.forEach((w,i)=>{const ok=T.m[i]===true;if(ok)s++;grade(w,ok)});const p0=S.points;addPts(3*s+20);bump();
 const d=S.days[t]||{s:0,n:0,ok:0};d.s++;d.n+=T.q.length;d.ok+=s;S.days[t]=d;S.tests.push({d:t,s,n:T.q.length,miss:T.q.filter((w,i)=>T.m[i]!==true)});T.pts=S.points-p0;save();scr='tend';render();window.scrollTo(0,0);fx('done')}
function dialog(html){ov.innerHTML=`<div class="box">${html}</div>`;ov.hidden=false;const b=ov.querySelector('button');if(b)b.focus()}
function home(){hush();R=null;T=null;ov.hidden=true;scr='home';render();window.scrollTo(0,0)}
document.addEventListener('click',e=>{const kb=e.target.closest('[data-k]');if(kb){key(kb.dataset.k);return}
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='place'||a==='train')startRun(a);
 else if(a==='test')startTest();
 else if(a==='hear')sayWord(scr==='run'?R.q[R.i]:T.q[T.i]);
 else if(a==='slow')sayWord(scr==='run'?R.q[R.i]:T.q[T.i],true);
 else if(a==='word')say(scr==='run'?R.q[R.i]:T.q[T.i],true);
 else if(a==='check')check();
 else if(a==='next')next();
 else if(a==='copy'){R.ph='copy';R.typed='';render()}
 else if(a==='kbon'){kbOn=true;render()}
 else if(a==='quit')dialog(`<h2>Stop training?</h2><p>Your points so far are kept, but only finished sessions count towards your streak.</p><div class="acts"><button class="go" data-a="keep">Keep going</button><button class="btn" data-a="home">Stop</button></div>`);
 else if(a==='tquit')dialog(`<h2>Stop the test?</h2><p>This test won't be saved.</p><div class="acts"><button class="go" data-a="keep">Keep going</button><button class="btn" data-a="home">Stop</button></div>`);
 else if(a==='keep')ov.hidden=true;
 else if(a==='home')home();
 else if(a==='ready'){T.i=0;render();sayWord(T.q[0])}
 else if(a==='tnext')tnext();
 else if(a==='mk'){const i=+b.dataset.i;T.m[i]=b.dataset.v==='1';b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));fx('tap');const n=T.m.filter(v=>v!==null).length,f=$('#tfin');f.disabled=n<T.q.length;f.textContent=n<T.q.length?`Marked ${n} of ${T.q.length}`:'Finish marking'}
 else if(a==='tfinish')finishTest();
 else if(a==='tvoice')say('Here is how your spelling words will sound. The word is necessary.');
 else if(a==='bk')saveBackup();
 else if(a==='bkcopy')copyBackup();
 else if(a==='rest')restoreDlg();
 else if(a==='reset')dialog(`<h2>Reset all progress?</h2><p>This clears every word, point, streak and test. It can't be undone.</p><div class="acts"><button class="go" data-a="keep">Cancel</button><button class="btn" data-a="doreset">Reset</button></div>`);
 else if(a==='doreset'){const nm=S.name,st=S.set;S=fresh();S.name=nm;S.set=st;M={};save();ov.hidden=true;render()}
});
document.addEventListener('submit',e=>{e.preventDefault();const id=e.target.id;
 if(id==='pinf'){const i=$('#pinin');if(i.value===S.set.pin)showParent();else{$('#pinerr').textContent="That PIN isn't right.";i.value='';i.focus()}}
 else if(id==='namef'){const v=$('#namein').value.trim().slice(0,20);if(!v)return;S.name=v;save();ov.hidden=true;render()}
 else if(id==='restf')doRestore()});
document.addEventListener('change',e=>{const id=e.target.id;
 if(id==='nm')S.name=e.target.value.trim().slice(0,20);
 else if(id==='pin'){const v=e.target.value.trim(),m=$('#pinmsg');if(v&&!/^\d{4}$/.test(v)){e.target.value=S.set.pin||'';if(m)m.textContent='The PIN must be exactly 4 numbers.';return}S.set.pin=v;if(m)m.textContent=v?'PIN saved. It is asked for after the press and hold.':'PIN removed.'}
 else if(id==='per')S.set.per=+e.target.value;
 else if(id==='sfx')S.set.fx=e.target.value==='1';
 else return;save()});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(!ov.hidden){if(e.key==='Escape')ov.hidden=true;return}
 const tg=e.target;if(tg.matches&&tg.matches('input,select,textarea'))return;if((e.key==='Enter'||e.key===' ')&&tg.closest&&tg.closest('button'))return;
 if(scr==='run'){let k=null;if(e.key==='Backspace')k='back';else if(e.key==='Enter')k='enter';else if(e.key.length===1){const c=e.key.toLowerCase().replace(/[’‘]/,"'");if(/^[a-z']$/.test(c))k=c}if(k){e.preventDefault();key(k)}}
 else if(scr==='test'&&e.key==='Enter'&&T.i>=0){e.preventDefault();tnext()}});
function bindGate(){const g=$('#gate');if(!g)return;let tm=null;const stop=()=>{clearTimeout(tm);g.classList.remove('hold')};
 g.addEventListener('pointerdown',ev=>{ev.preventDefault();g.classList.add('hold');tm=setTimeout(()=>{stop();openParent()},1200)});
 ['pointerup','pointerleave','pointercancel'].forEach(t=>g.addEventListener(t,stop));g.addEventListener('contextmenu',ev=>ev.preventDefault())}
document.addEventListener('mousedown',e=>{if(e.target.closest('[data-k]'))e.preventDefault()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
render();
if(!S.name)askName();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
