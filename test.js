const g=require('./api/game'),assert=require('assert'),m=new Map(),copy=v=>v===undefined?null:JSON.parse(JSON.stringify(v));
g.useDb({get:async k=>copy(m.get(k)),set:async(k,v,o)=>o.nx&&m.has(k)?null:(m.set(k,copy(v)),'OK'),del:async k=>m.delete(k)});
(async()=>{const c=[];let code='';for(let i=0;i<4;i++){const o=await g.run({e:'enter',d:{name:'P'+i,code}});code=o.token.code;c.push(o.token)}
 const call=(i,e,d)=>g.run({e,d,...c[i]});await call(0,'start');
 let S=await Promise.all(c.map((_,i)=>call(i,'poll').then(o=>o.state)));
 const u=S.findIndex(x=>x.role==='undercover');assert.equal(S[u].word,null);
 for(let k=0;k<4;k++){const t=(await call(0,'poll')).state.turn;await call(S.findIndex(x=>x.me===t),'clue',{text:'aneh'})}
 const r=m.get('uc:'+code);assert.equal(r.phase,'talk');r.ends=1;
 assert.equal((await call(0,'poll')).state.phase,'vote');
 for(let i=0;i<4;i++)await call(i,'vote',{id:S[i===u?(u+1)%4:u].me});
 assert.equal((await call(0,'poll')).state.phase,'guess');await call(u,'guess',{text:'salah'});
 assert.equal((await call(0,'poll')).state.winner,'civilian');console.log('OK: satu game penuh sampai menang')})().catch(e=>{console.error(e);process.exit(1)});
