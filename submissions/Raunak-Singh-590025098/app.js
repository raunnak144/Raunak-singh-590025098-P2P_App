'use strict';
const $=id=>document.getElementById(id), key='peerstudy-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
const valid=m=>m&&typeof m.id==='string'&&m.id.length<=100&&typeof m.name==='string'&&m.name.length<=40&&typeof m.text==='string'&&m.text.length<=2000&&['Note','Doubt','Message'].includes(m.kind)&&Number.isSafeInteger(m.clock)&&m.clock>=0&&m.clock<1e12;
const entries=new Map((Array.isArray(saved.entries)?saved.entries:[]).filter(valid).map(m=>[m.id,m]));
let clock=Math.max(0,...Array.from(entries.values(),m=>m.clock));
$('name').value=typeof saved.name==='string'?saved.name:'';
const links=new Map();
function ordered(){return [...entries.values()].sort((a,b)=>a.clock-b.clock||(a.id<b.id?-1:a.id>b.id?1:0))}
function persist(){try{localStorage.setItem(key,JSON.stringify({name:$('name').value,entries:ordered()}))}catch{$('status').textContent='Local storage unavailable'}}
function render(){const board=$('board');board.replaceChildren();if(!entries.size)board.textContent='No notes yet. Start the conversation.';for(const m of ordered()){const el=document.createElement('article');el.className='entry';const title=document.createElement('strong');title.textContent=m.kind+' · '+m.name;const body=document.createElement('p');body.textContent=m.text;el.append(title,body);board.append(el)}board.scrollTop=board.scrollHeight;persist()}
function send(c,p){if(c.open)try{c.send(p)}catch{}}
function accept(m,source){if(!valid(m)||entries.has(m.id)||entries.size>=500)return;entries.set(m.id,m);clock=Math.max(clock,m.clock);for(const c of links.values())if(c!==source)send(c,{type:'entry',entry:m});render()}
function count(){$('peers').textContent=[...links.values()].filter(c=>c.open).length+' connected peers'}
function attach(c){if(links.has(c.peer)||links.size>=8){c.close();return}links.set(c.peer,c);c.on('open',()=>{count();for(const m of ordered())send(c,{type:'entry',entry:m})});c.on('data',p=>{if(p&&p.type==='entry')accept(p.entry,c)});const remove=()=>{if(links.get(c.peer)===c)links.delete(c.peer);count()};c.on('close',remove);c.on('error',remove)}
const peer=new Peer();peer.on('open',id=>{$('code').value=id;$('status').textContent='Ready to connect'});peer.on('connection',attach);peer.on('error',e=>{$('status').textContent='Connection error: '+e.type});peer.on('disconnected',()=>{$('status').textContent='Signalling disconnected';if(!peer.destroyed)peer.reconnect()});
$('connect').onclick=()=>{const id=$('remote').value.trim();if(!id||id===peer.id||links.has(id)||!peer.open)return;attach(peer.connect(id,{reliable:true}));$('status').textContent='Connection requested'};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('code').value);$('status').textContent='Code copied'}catch{$('code').select()}};
$('name').onchange=persist;
$('compose').onsubmit=e=>{e.preventDefault();const name=$('name').value.trim(),text=$('message').value.trim();if(!name||!text){alert('Enter your name and message.');return}if(entries.size>=500){alert('Board limit reached.');return}accept({id:crypto.randomUUID(),name,text,kind:$('kind').value,clock:++clock});$('message').value=''};render();
