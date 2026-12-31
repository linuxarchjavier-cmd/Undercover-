const crypto=require('crypto');
let db;const redis=()=>db||(db=new(require('@upstash/redis').Redis)({url:process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,token:process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN}));
const WORDS={Hewan:['Kucing','Gajah','Ayam','Kelinci','Ikan'],Makanan:['Pisang','Bakso','Sate','Kopi','Martabak'],Benda:['Payung','Kursi','Sepatu','Lampu','Cermin'],Profesi:['Dokter','Guru','Pilot','Koki','Petani'],Transportasi:['Kereta','Sepeda','Kapal','Pesawat','Becak']};
const pick=a=>a[crypto.randomInt(a.length)],norm=s=>String(s||'').trim().toLowerCase();
const living=r=>r.players.filter(p=>p.alive&&p.role);
function view(r,p){const end=r.phase==='end';return{code:r.code,phase:r.phase,host:r.host,me:p.id,cfg:r.cfg,turn:r.turn,ends:r.ends,now:Date.now(),round:r.round,log:r.log,chat:r.chat,result:r.result,winner:r.winner,
 role:p.role,word:p.role==='civilian'||end?r.word:null,category:end||p.role==='civilian'||r.cfg.hint?r.category:null,canGuess:p.role==='undercover'&&!p.guessed&&r.cfg.guess,
 tied:r.tied,players:r.players.map(q=>({id:q.id,name:q.name,alive:q.alive,online:Date.now()-q.seen<8000,score:q.score,voted:q.vote!=null,role:end||!q.alive?q.role:null}))}}
function phase(r,name,sec){r.phase=name;r.ends=sec?Date.now()+sec*1000:0}
function start(r){const ids=r.players.map(p=>p.id);for(let i=ids.length-1;i>0;i--){const j=crypto.randomInt(i+1);[ids[i],ids[j]]=[ids[j],ids[i]]}
 const n=Math.max(1,Math.floor(ids.length/5)),bad=ids.slice(0,n);
 r.players.forEach(p=>Object.assign(p,{role:bad.includes(p.id)?'undercover':'civilian',alive:true,guessed:false,vote:null}));
 r.category=pick(Object.keys(WORDS));r.word=pick(WORDS[r.category]);Object.assign(r,{round:0,log:[],chat:[],winner:null,result:null});clueRound(r)}
function clueRound(r){r.round++;r.result=null;r.tied=null;r.queue=living(r).map(p=>p.id);nextTurn(r)}
function nextTurn(r){r.turn=r.queue.shift();if(!r.turn)return phase(r,'talk',r.cfg.talk,()=>voting(r));phase(r,'clue',r.cfg.clue,()=>clue(r,'(terlewat)'))}
function clue(r,text){r.log.push({round:r.round,id:r.turn,text});nextTurn(r)}
function voting(r,tied){r.turn=null;r.tied=tied||null;r.players.forEach(p=>p.vote=null);phase(r,'vote',r.cfg.vote,()=>tally(r))}
function tally(r){const c={};living(r).forEach(p=>p.vote&&(c[p.vote]=(c[p.vote]||0)+1));
 const max=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(k=>c[k]===max);
 if(top.length>1&&!r.tied)return voting(r,top);
 const out=top.length===1?r.players.find(p=>p.id===top[0]):null;const by={};living(r).forEach(q=>q.vote&&(by[q.vote]=by[q.vote]||[]).push(q.id));r.result={out:out&&out.id,counts:c,by};
 if(out){out.alive=false;if(out.role==='undercover')living(r).forEach(p=>p.vote===out.id&&p.role==='civilian'&&(p.score+=2));
  if(out.role==='undercover'&&r.cfg.guess&&!out.guessed)return phase(r,'guess',20,()=>check(r))}
 check(r)}
function check(r){const a=living(r),u=a.filter(p=>p.role==='undercover').length;
 if(!u)return finish(r,'civilian');if(u>=a.length-u)return finish(r,'undercover');phase(r,'out',7,()=>clueRound(r))}
function finish(r,team){r.winner=team;r.turn=null;r.players.forEach(p=>p.role===team&&(p.score+=team==='civilian'?3:5));phase(r,'end')}
const NEXT={clue:r=>clue(r,'(terlewat)'),talk:r=>voting(r),vote:r=>tally(r),guess:r=>check(r),out:r=>clueRound(r)};
const due=r=>r.ends&&Date.now()>=r.ends;
function act(r,p,e,d,s){const h={},on=(k,f)=>h[k]=f,ok=()=>r.players.includes(p),host=()=>ok()&&r.host===p.id;
 on('cfg',d=>{if(!host()||r.phase!=='lobby')return;for(const k of['clue','talk','vote'])if(d[k])r.cfg[k]=Math.min(180,Math.max(10,+d[k]||30));for(const k of['hint','guess'])if(k in d)r.cfg[k]=!!d[k]});
 on('start',()=>{if(host()&&['lobby','end'].includes(r.phase)&&r.players.length>=3)start(r)});
 on('lobby',()=>{if(host()&&r.phase==='end'){r.phase='lobby';r.players.forEach(q=>{q.role=null;q.alive=true;q.vote=null})}});
 on('clue',({text})=>{text=String(text||'').trim();if(!ok()||r.phase!=='clue'||r.turn!==p.id)return;
  if(!/^[\p{L}-]{1,24}$/u.test(text)||norm(text).includes(norm(r.word)))return s.emit('err','Harus satu kata dan bukan kata rahasia.');clue(r,text)});
 on('chat',({text})=>{if(ok()&&r.phase==='talk'&&p.alive&&text){r.chat.push({name:p.name,text:String(text).slice(0,200)});r.chat=r.chat.slice(-40)}});
 on('vote',({id})=>{if(!ok()||r.phase!=='vote'||!p.alive||!p.role||p.vote||id===p.id)return;
  if(!living(r).some(q=>q.id===id)||(r.tied&&!r.tied.includes(id)))return;p.vote=id;if(living(r).every(q=>q.vote))tally(r)});
 on('guess',({text})=>{if(!ok()||p.role!=='undercover'||p.guessed||!r.cfg.guess||['lobby','end'].includes(r.phase)||(!p.alive&&r.phase!=='guess'))return;
  p.guessed=true;if(norm(text)===norm(r.word)){p.score+=3;finish(r,'undercover')}else if(r.phase==='guess')check(r)});
 function remove(q){r.players=r.players.filter(x=>x!==q);if(r.host===q.id)r.host=r.players[0]?.id}
 on('kick',({id})=>{const q=host()&&r.phase==='lobby'&&r.players.find(x=>x.id===id&&id!==p.id);if(q){remove(q)}});
 on('leave',()=>{if(ok()&&['lobby','end'].includes(r.phase)){remove(p);s.emit('kicked')}});
 if(Object.hasOwn(h,e))h[e](d)}
async function run({e,d={},code,token}){const R=redis(),out={};const s={emit:(k,v)=>out[k]=v??true};
 code=String((e==='enter'?d.code:code)||'').toUpperCase();token=e==='enter'?d.token||token:token;
 const name=String(d.name||'').trim().slice(0,16);if(e==='enter'&&!name)return{err:'Isi nama dulu.'};
 const make=e==='enter'&&!code;if(make)code=crypto.randomBytes(3).toString('hex').toUpperCase();
 if(!/^[0-9A-F]{6}$/.test(code))return{err:'Room tidak ditemukan.'};
 const key='uc:'+code;
 if(e==='poll'){const r=await R.get(key),p=r&&r.players.find(q=>q.token===token);if(!p)return{kicked:true};
  if(!due(r)&&Date.now()-p.seen<4000)return{state:view(r,p)}}
 const lock=key+':lock',id=crypto.randomUUID();let got;
 for(let i=0;i<40&&!(got=await R.set(lock,id,{nx:true,px:5000}));i++)await new Promise(z=>setTimeout(z,100));
 if(!got)return{err:'Server sibuk, coba lagi.'};
 try{let r=await R.get(key);
  if(make)r={code,phase:'lobby',players:[],cfg:{clue:30,talk:60,vote:30,hint:false,guess:true},log:[],chat:[],round:0};
  if(!r)return{err:'Room tidak ditemukan.'};
  let p=r.players.find(q=>q.token===token);
  if(!p){if(e!=='enter')return{kicked:true};if(r.phase!=='lobby'||r.players.length>=20)return{err:'Game sudah mulai atau room penuh.'};
   p={id:crypto.randomUUID(),token:crypto.randomUUID(),name,score:0,alive:true};r.players.push(p);r.host=r.host||p.id}
  p.seen=Date.now();if(due(r))NEXT[r.phase](r);
  const h=r.players.find(q=>q.id===r.host);if(!h||Date.now()-h.seen>20000)r.host=p.id;
  if(e==='enter')s.emit('token',{code,token:p.token});else if(e!=='poll')act(r,p,e,d,s);
  await R.set(key,r,{ex:21600});
  if(!out.kicked)out.state=view(r,p);return out
 }finally{if(await R.get(lock)===id)await R.del(lock)}}
module.exports=async(req,res)=>{if(req.method!=='POST')return res.status(405).end();
 try{res.status(200).json(await run(req.body||{}))}catch(x){console.error(x);res.status(500).json({err:'Server error. Cek Redis.'})}};
module.exports.run=run;module.exports.useDb=x=>db=x;
