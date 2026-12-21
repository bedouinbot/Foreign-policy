// Headless test: bot games and view rendering for the Hegemon page.
const fs=require('fs');
const code=fs.readFileSync(process.argv[2],'utf8');
const store={};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
global.location={hash:'',search:'?sim'};
global.history={replaceState(){}};
global.document={addEventListener(){},getElementById(){return null},querySelectorAll(){return[]}};
global.window={location:global.location,scrollTo(){},addEventListener(){}};
global.setInterval=()=>0;
new Function(code)();
const F=window.FPSIM;
const R=(n)=>Math.floor(Math.random()*n);
function randPol(i){const S=F.SEC.map(s=>s.id).sort(()=>Math.random()-.5);let p=[];for(const id of S){const q=[...p,id];if(!F.polWhy(q,{...F.st.setup,minSec:0}))p=q;if(p.length>=3+R(3))break}return F.polWhy(p)?F.autoPolicy(i):p}
const stats={games:0,wins:[0,0,0,0,0],early:0,turns:0,hp:[],acts:{},ok:{},topHP:[],secWin:{},secPick:{}};
const views=Object.entries(F.views);
function checkViews(label){for(const[k,f]of views){try{const h=f(F.st.g,0);if(typeof h!=='string')throw new Error('not a string')}catch(e){if(!/Cannot read properties of (null|undefined)/.test(e.message)||['play','logView','worldTab','policyTab','cardsTab','crisesTab','briefTab','setupTab','rulesTab','historyTab'].includes(k)){console.log('VIEW ERROR',label,k,e.stack.split('\n').slice(0,3).join(' | '));process.exitCode=1}}}}
for(let gi=0;gi<+(process.argv[3]||300);gi++){
 F.st={v:1,setup:{...F.st.setup},g:null};
 const g=F.newGame();checkViews('draft');
 g.teams.forEach((T,i)=>{g.cur.mv[i].pol=randPol(i);g.cur.mv[i].done=true});
 F.lockPolicies();
 while(!g.over){
  const left=F.CR.filter(c=>!g.used.includes(c.id));const want=F.tierFor(g.turn);const pool=left.filter(c=>c.t===want);const C=(pool.length?pool:left)[R((pool.length?pool:left).length)];
  checkViews('picker');
  F.announce(C.id,R(g.teams.length));F.startMoves();checkViews('moves');
  const n=g.teams.length;
  g.teams.forEach((T,i)=>{const m=g.cur.mv[i];m.resp=C.opts[R(C.opts.length)].id;
   const cats=Object.keys(F.CATS).sort(()=>Math.random()-.5).slice(0,F.st.setup.acts);
   for(const cat of cats){const opts=F.ACTS.filter(a=>a.cat===cat&&!F.availWhy(g,i,a.id));if(!opts.length)continue;const a=opts[R(opts.length)];const tg=F.targets(g,i,a.id);m.acts[cat]={a:a.id,tgt:a.tgt?tg[R(tg.length)]:null}}
   // pair some diplomacy
   m.text='bot';m.done=true});
  // force a mutual deal sometimes
  if(Math.random()<.4){const a=R(n),b=(a+1+R(n-1))%n;g.cur.mv[a].acts.dip={a:'negotiate',tgt:b};g.cur.mv[b].acts.dip={a:'negotiate',tgt:a}}
  if(Math.random()<.3){const a=R(n),b=(a+1+R(n-1))%n;if(!F.availWhy(g,a,'alliance')&&!F.availWhy(g,b,'alliance')&&!g.teams[a].allies.includes(b)){g.cur.mv[a].acts.dip={a:'alliance',tgt:b};g.cur.mv[b].acts.dip={a:'alliance',tgt:a}}}
  F.goRule&&0;g.step=2;g.cur.rule={ov:{},note:''};checkViews('rule');
  F.resolve();checkViews('debrief');
  for(const e of g.last.ev){if(e.t<0||e.na)continue;stats.acts[e.id]=(stats.acts[e.id]||0)+1;if(e.ok)stats.ok[e.id]=(stats.ok[e.id]||0)+1}
  for(const T of g.teams)for(const k in T.res)if(T.res[k]<0||T.res[k]>25)throw new Error('resource out of range');
  if(g.over)break;
  // admin: sometimes change policy
  g.teams.forEach((T,i)=>{if(Math.random()<.25)g.cur.mv[i].pol=randPol(i)});
  F.applyAdmin();
 }
 stats.games++;stats.wins[g.over.w]++;stats.turns+=g.over.turn;if(g.over.turn<F.st.setup.crises)stats.early++;
 const hs=g.teams.map(t=>t.hp).sort((a,b)=>b-a);stats.topHP.push(hs[0]);stats.hp.push(hs[1]);
 for(const T of g.teams)for(const id of T.pol){stats.secPick[id]=(stats.secPick[id]||0)+1}
 for(const id of g.teams[g.over.w].pol)stats.secWin[id]=(stats.secWin[id]||0)+1;
}
const avg=a=>(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1);
console.log('games',stats.games,'wins by team',stats.wins.join(' '),'ended early',stats.early,'avg crises',(stats.turns/stats.games).toFixed(2));
console.log('winner HP avg',avg(stats.topHP),'runner-up avg',avg(stats.hp));
console.log('success rates',Object.keys(stats.acts).map(k=>k+' '+Math.round(100*(stats.ok[k]||0)/stats.acts[k])+'%').join(', '));
console.log('section win rate',Object.keys(stats.secPick).map(k=>[k,(stats.secWin[k]||0)/stats.secPick[k]]).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+Math.round(v*100)+'%').join(', '));
