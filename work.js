/* Working photos, roll-number Rally Coach, one-at-a-time You Do with help, and the teacher's Working page. */
var W={};                                   // photos already loaded on this screen
function rollOf(c){ return carded()?String(c).split('-')[0]:c; }
function carded(){ return !!(S.cls&&S.cls.cards); }
function myLabel(){ return carded()&&/^\d/.test(S.code2)?'Roll '+(+rollOf(S.code2)):S.code2; }
function rollName(r){ return 'Roll '+(+r); }
function wKey(c,n,id){ return c+'__'+n+'__'+id; }
function netMsg(e){ return /locked|permission/.test((e.code||'')+e.message)?'This lesson is read only, so it was not saved.':'Not saved. Check the internet and try again.'; }

/* ---------- pop-up sheet ---------- */
function sheet(h,wide){ closeSheet(); var d=document.createElement('div'); d.className='sheet'; d.id='sheet'; d.innerHTML='<div class="sheet-in'+(wide?' wide':'')+'" role="dialog" aria-modal="true"><button class="sheet-x" id="shX" aria-label="Close">✕</button>'+h+'</div>'; document.body.appendChild(d);
  on('shX',closeSheet); d.addEventListener('click',function(e){ if(e.target===d&&!el('pad')) closeSheet(); }); }
function closeSheet(){ var d=el('sheet'); if(d) d.remove(); }
document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeSheet(); });

/* ---------- adding working ---------- */
function slotHTML(id){ return S.presenting?'':'<div class="wslot" data-w="'+id+'"></div>'; }
function fillSlots(){ if(S.presenting||!S.L||!S.D) return; each('.wslot',function(d){ var id=d.dataset.w,a=S.D.answers,has=a['w_'+id],t=((S.t.work||{})[S.L.n]||{})[id];
  d.innerHTML=(has?'<button type="button" class="wbtn has" data-ws="'+id+'">See my working</button>'+(S.ro?'':'<button type="button" class="wbtn" data-wa="'+id+'">Change it</button>'):(S.ro?'':'<button type="button" class="wbtn" data-wa="'+id+'">'+CAM+'Add my working</button>'))+(t?fbHTML('From your teacher',t,S.L):''); });
  each('[data-wa]',function(b){ b.onclick=function(){ addWork(b.dataset.wa); }; }); each('[data-ws]',function(b){ b.onclick=function(){ seeWork(b.dataset.ws); }; }); }
var CAM='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9 4 7.5 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L15 4zm3 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>';
function fbHTML(who,f,L){ var s=f.sym!=null&&L.symbols[f.sym]; return '<div class="fbk"><b>'+esc(who)+'</b>'+(s?'<p><b class="bigsym">'+esc(s[0])+'</b> '+esc(s[1])+'</p>':'')+(f.note?'<p>'+esc(f.note)+'</p>':'')+'</div>'; }
function addWork(id){
  sheet('<h2>Add my working</h2><p class="q-in">'+esc(Q[id].q.q)+'</p><p class="safe">Show only your page. No faces and no names in the photo.</p><div class="two"><label class="bigb">'+CAM+'<b>Use a photo</b><span>Take one now or choose one</span><input type="file" id="wkF" accept="image/*"></label><button class="bigb" id="wkD"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="m3 17.2V21h3.8L18 9.8 14.2 6zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8L19 8.9z"/></svg><b>Write on the screen</b><span>Use your finger or a pen</span></button></div><div class="fb" id="wkE" role="alert"></div>');
  on('wkF',function(){ var f=this.files[0]; if(!f) return; squash(f).then(function(u){ preview(id,u); }).catch(function(){ var e=el('wkE'); if(e){ e.className='fb show no'; e.textContent='That file did not open. Try a photo from your camera, or a JPG or PNG picture.'; } }); },'change');
  on('wkD',function(){ pad(id); });
}
/* shrink every photo on the device before it is sent; this also removes the location saved inside a photo */
function squash(src){ return new Promise(function(ok,no){ var i=new Image(),u=typeof src==='string'?src:URL.createObjectURL(src); i.onload=function(){ try{ var m=1100,q=.66,o,c=document.createElement('canvas'); do{ var k=Math.min(1,m/Math.max(i.naturalWidth,i.naturalHeight)); c.width=Math.max(1,Math.round(i.naturalWidth*k)); c.height=Math.max(1,Math.round(i.naturalHeight*k)); var x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(i,0,0,c.width,c.height); o=c.toDataURL('image/jpeg',q); m*=.85; q=Math.max(.45,q-.05); }while(o.length>150000&&m>380); if(u!==src) URL.revokeObjectURL(u); ok(o); }catch(e){ no(e); } }; i.onerror=no; i.src=u; }); }
function preview(id,u){ sheet('<h2>Is it clear?</h2><p>Can you read every line? If not, take it again.</p><img class="wimg" src="'+u+'" alt="My working"><div class="btn-row"><button class="btn" id="wkS">Save my working</button><button class="btn ghost" id="wkB">Try again</button></div><div class="fb" id="wkE" role="alert"></div>',true);
  on('wkB',function(){ addWork(id); }); on('wkS',function(){ saveWork(id,u,this); }); }
function saveWork(id,u,btn){ var n=S.L.n,at=Date.now(); btn.disabled=true; btn.textContent='Saving…';
  store.saveWork(S.code,wKey(S.code2,n,id),{code2:S.code2,ref:String(n),q:id,img:u,at:at}).then(function(){ W[wKey(S.code2,n,id)]=u;
    var m=/^rc[AB](\d)$/.exec(id); if(m&&S.D.answers.rp&&carded()) return store.saveRWork(S.code,n+'-'+rollOf(S.code2)+'-'+m[1],{ref:String(n),img:u,at:at}); })
  .then(function(){ S.D.answers['w_'+id]=at; saveL(); closeSheet(); fillSlots(); if(S.rs) pushRally(); toast('Your working is saved.'); })
  .catch(function(e){ var f=el('wkE'); if(f){ f.className='fb show no'; f.textContent=netMsg(e); btn.disabled=false; btn.textContent='Save my working'; } }); }
function seeWork(id){ var k=wKey(S.code2,S.L.n,id); sheet('<h2>My working</h2><p class="q-in">'+esc(Q[id].q.q)+'</p><div id="wkI"><p class="loading">Loading…</p></div>'+(S.ro?'':'<div class="btn-row"><button class="btn ghost" id="wkR">Remove my working</button></div>'),true);
  showImg(k); on('wkR',function(){ var b=this; if(!b.dataset.sure){ b.dataset.sure=1; b.textContent='Tap again to remove it'; return; } var n=S.L.n,m=/^rc[AB](\d)$/.exec(id);
    store.delWork(S.code,k).then(function(){ return m&&S.D.answers.rp&&carded()?store.delRWork(S.code,n+'-'+rollOf(S.code2)+'-'+m[1]):null; }).then(function(){ delete W[k]; delete S.D.answers['w_'+id]; saveL(); closeSheet(); fillSlots(); if(S.rs) pushRally(); }).catch(function(e){ toast(netMsg(e)); }); }); }
function showImg(k,rally){ function put(u){ var b=el('wkI'); if(b) b.innerHTML=u?'<img class="wimg" src="'+esc(u)+'" alt="Written working">':'<p class="empty">This photo has been removed.</p>'; }
  if(W[k]) return put(W[k]); (rally?store.getRWork(S.code,k):store.getWork(S.code,k)).then(function(d){ if(d&&!rally) W[k]=d.img; put(d&&/^data:image\/jpeg;base64,/.test(d.img)?d.img:null); }).catch(function(){ var b=el('wkI'); if(b) b.innerHTML='<p class="empty">The photo did not load. Check the internet and try again.</p>'; }); }
/* writing pad */
function pad(id){ sheet('<h2>Write my working</h2><p class="q-in">'+esc(Q[id].q.q)+'</p><canvas id="pad" aria-label="Writing space"></canvas><div class="btn-row"><button class="btn" id="pdS">Use this</button><button class="btn ghost" id="pdU">Undo</button><button class="btn ghost" id="pdC">Clear</button></div>',true);
  var c=el('pad'),r=c.getBoundingClientRect(),x,L=[],cur=null; c.width=1000; c.height=Math.round(1000*r.height/r.width); x=c.getContext('2d');
  function draw(){ x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.strokeStyle='#d9e6f2'; x.lineWidth=1; for(var g=50;g<Math.max(c.width,c.height);g+=50){ x.beginPath(); x.moveTo(g,0); x.lineTo(g,c.height); x.moveTo(0,g); x.lineTo(c.width,g); x.stroke(); } x.strokeStyle='#1b2340'; x.fillStyle='#1b2340'; x.lineWidth=5; x.lineCap=x.lineJoin='round'; L.forEach(function(l){ x.beginPath(); if(l.length===1){ x.arc(l[0][0],l[0][1],3.5,0,7); x.fill(); } l.forEach(function(p,i){ i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]); }); x.stroke(); }); }
  function at(e){ var b=c.getBoundingClientRect(); return [(e.clientX-b.left)/b.width*c.width,(e.clientY-b.top)/b.height*c.height]; }
  c.onpointerdown=function(e){ c.setPointerCapture(e.pointerId); cur=[at(e)]; L.push(cur); draw(); e.preventDefault(); }; c.onpointermove=function(e){ if(cur){ cur.push(at(e)); draw(); } }; c.onpointerup=c.onpointercancel=function(){ cur=null; };
  on('pdU',function(){ L.pop(); draw(); }); on('pdC',function(){ L=[]; draw(); }); on('pdS',function(){ if(!L.length) return toast('Write your working first.'); squash(c.toDataURL('image/png')).then(function(u){ preview(id,u); }); }); draw(); }

/* ---------- You Do: one question at a time, with help ---------- */
function exampleOf(L){ var m=/Example:\s*([\s\S]*)$/.exec(L.youdo.help); return m?m[1]:L.youdo.help; }
function helpFor(id){ return ((typeof HELP!=='undefined'&&HELP[S.L.key])||{})[id.replace('yd_','')]; }
function youDo(){ var L=S.L,t=S.D.tier,R=route(t),n=R.length,a=A(); if(S.yt!==L.n+t){ S.yt=L.n+t; S.yi=S.ro?0:Math.max(0,R.findIndex(function(r){return isOkA(L,r.id,a)!==true;})); }
  var i=Math.min(S.yi||0,n-1),r=R[i],free=!S.ro&&!tierSet()&&!S.cls.lockPaths,h=helpFor(r.id),hn=Math.min(3,a[r.id+'_h']||0);
  return slide('8','You Do: '+TIERS[t],'<div class="ydots" role="group" aria-label="Questions">'+R.map(function(x,j){ var ok=isOkA(L,x.id,a),tr=a[x.id+'_c']; return '<button data-y="'+j+'" class="'+(j===i?'now ':'')+(tr?(ok?'ok':'no'):'')+'" aria-label="Question '+(j+1)+(tr?(ok?', right':', try again'):'')+'"'+(j===i?' aria-current="step"':'')+'>'+(j+1)+'</button>'; }).join('')+'</div>'+
    (r.b?'<p class="bonus-lab">'+r.b+'</p>':'')+item(r.id,r.q,{mode:'try',num:i+1,cls:'one'})+
    (S.ro||!h?'':'<div class="helpb"><button type="button" class="btn sky sm" id="ydH">'+['Help','Another hint','Show me one like it','Hide help'][hn===0?0:S.yh===false?0:hn]+'</button><div id="ydHp" role="status">'+(hn&&S.yh!==false?helpHTML(h,hn):'')+'</div></div>')+
    '<div class="btn-row ynav">'+(i?'<button class="btn ghost sm" id="yP">Question '+i+'</button>':'')+'<span class="sp"></span>'+(i<n-1?'<button class="btn sm" id="yN">Question '+(i+2)+'</button>':'<span class="muted" id="ydE">'+(R.every(function(x){return a[x.id+'_c'];})?'You have tried every question.':'Last question')+'</span>')+'</div>'+
    (free?'<details class="chroute"><summary>Change my route</summary><div class="seg" role="group" aria-label="Choose your route">'+Object.keys(TIERS).map(function(x){return '<button data-tier="'+x+'" aria-pressed="'+(x===t)+'">'+TIERS[x]+(S.D.check===x?' (suggested)':'')+'</button>';}).join('')+'</div></details>':''));
}
function helpHTML(h,n){ return '<ol class="hints">'+h.slice(0,Math.min(n,2)).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ol>'+(n>2?'<div class="likeit"><b>One like it</b><p>'+esc(exampleOf(S.L)).replace(/\n/g,'<br>')+'</p></div>':''); }
function wireYouDo(){ var R=route(S.D.tier); function to(j){ S.yi=j; S.yh=true; render(); }
  each('[data-y]',function(b){ b.addEventListener('click',function(){ to(+b.dataset.y); }); }); on('yP',function(){ to(S.yi-1); }); on('yN',function(){ to(Math.min(S.yi||0,R.length-1)+1); });
  on('ydH',function(){ var id=R[Math.min(S.yi||0,R.length-1)].id,a=S.D.answers,k=a[id+'_h']||0; if(k>=3) S.yh=S.yh===false; else if(S.yh===false) S.yh=true; else { a[id+'_h']=k+1; saveL(); } render(); }); }

/* check any saved answer, for the dots and for the teacher */
function qOf(L,id){ var m=/^(dn|cf|ct|wd|ex)(\d+)$/.exec(id),y; if(m) return ({dn:L.donow,cf:L.cfu,ct:L.cfuType,wd:(L.wedo||{}).items,ex:L.exit}[m[1]]||[])[+m[2]];
  if(y=/^yd_([rsgx])(\d+)$/.exec(id)) return y[1]==='x'?L.youdo.ext:L.youdo[{r:'ready',s:'steady',g:'go'}[y[1]]][+y[2]]; if(y=/^rc([AB])(\d+)$/.exec(id)) return (L.rally[+y[2]]||[])[y[1]==='A'?0:1]; }
function isOkA(L,id,a){ var q=qOf(L,id); if(!q) return null; if(q.options){ var p=a['pick_'+id]; return p==null?null:+p===q.answer; } var v=String(a[id]||'').trim(); if(!v) return null; return q.kind==='open'?(a[id+'_self']?true:null):keyOk(q.key,v); }
function saidA(L,id,a){ var q=qOf(L,id); if(!q) return ''; if(q.options){ var p=a['pick_'+id]; return p==null?'':q.options[+p]; } return String(a[id]||'').trim(); }
function qName(id){ var m=/^(dn|cf|ct|wd|ex|yd_r|yd_s|yd_g|yd_x|rcA|rcB)(\d+)$/.exec(id)||[]; return ({dn:'Do Now ',cf:'Check ',ct:'Check typed ',wd:'We Do ',ex:'Exit Ticket ',yd_r:'Ready ',yd_s:'Steady ',yd_g:'Go ',yd_x:'Extension ',rcA:'Rally ',rcB:'Rally '}[m[1]]||'')+(m[1]==='yd_x'?'':+m[2]+1); }

/* ---------- Rally Coach by roll number ---------- */
function rallyStop(){ (S.rsubs||[]).forEach(function(f){f();}); S.rsubs=[]; if(S.roff){ S.roff(); S.roff=null; } S.rs=null; }
function side(){ return rollOf(S.code2)<S.D.answers.rp?'A':'B'; }
function rallyHTML(){ var L=S.L,a=A(),p=a.rp; Q={};
  if(a.solo||(!p&&S.ro)){ var s=a.partner||'A'; return slide('9','Rally Coach','<p>Say each step out loud. Ask someone to coach you, or coach yourself: “Did I estimate?”</p>'+(S.ro?'':'<button class="btn ghost sm" id="rcW">Work with a partner</button>')+L.rally.map(function(r,i){return item('rc'+s+i,r[s==='A'?0:1],{mode:'try',num:i+1});}).join(''),'red'); }
  if(!p) return slide('9','Rally Coach: choose your partner','<p>Tap your partner’s roll number. Your partner must tap yours too.</p><div class="rolls">'+(S.cls.rolls||[]).map(function(r){ return '<button data-r="'+r+'"'+(r===rollOf(S.code2)?' disabled aria-label="You"':'')+'>'+(+r)+'</button>'; }).join('')+'</div><button class="btn ghost sm" id="rcS">I have no partner today</button>','red');
  var me=side(); return slide('9','Rally Coach with '+rollName(p),'<p class="rstat" id="rcT"></p><div class="rgrid"><section><h3>My questions</h3><p class="muted">Solve out loud and add your working, so your coach can see it.</p>'+L.rally.map(function(r,i){ return item('rc'+me+i,r[me==='A'?0:1],{mode:'try',num:i+1})+'<div class="pfb" data-pf="'+i+'"></div>'; }).join('')+'</section><section class="coach"><h3>I coach '+rollName(p)+'</h3><div id="rcC"></div></section></div>'+(S.ro?'':'<button class="btn ghost sm" id="rcX">Change partner</button>'),'red');
}
function wireRally(){ var a=S.D.answers;
  on('rcS',function(){ a.solo=1; saveL(); render(); }); on('rcW',function(){ delete a.solo; saveL(); render(); });
  on('rcX',function(){ rallyStop(); delete a.rp; saveL(); render(); });
  each('.rolls [data-r]',function(b){ b.addEventListener('click',function(){ b.disabled=true; store.savePair(S.code,S.L.n+'-'+rollOf(S.code2),{ref:String(S.L.n),partner:b.dataset.r,at:Date.now()}).then(function(){ a.rp=b.dataset.r; a.partner=side(); a.given={}; saveL(); render(); }).catch(function(e){ b.disabled=false; toast(netMsg(e)); }); }); });
  if(a.rp&&!a.solo) rallyStart();
}
function rallyStart(){ var a=S.D.answers,n=S.L.n,pk=n+'-'+a.rp,mine=rollOf(S.code2); if(S.rs&&S.rs.key===pk){ paintRally(); return; } rallyStop();
  var R=S.rs={key:pk,both:false,d:null}; pushRally();
  S.rsubs.push(store.watchPair(S.code,pk,function(d){ if(S.rs!==R) return; var both=!!d&&d.partner===mine; if(both&&!S.roff) S.roff=store.watchRally(S.code,pk,function(x){ if(S.rs===R){ R.d=x; paintRally(); } }); if(!both&&S.roff){ S.roff(); S.roff=null; R.d=null; } R.both=both; R.other=d&&!both; paintRally(); })); paintRally(); }
/* what my partner can see: my rally answers, which ones have working, and the feedback I give */
function pushRally(){ if(S.ro||!S.rs) return; var a=S.D.answers,L=S.L,me=side(),ans={}; L.rally.forEach(function(r,i){ var id='rc'+me+i,v=saidA(L,id,a); if((v&&a[id+'_c'])||a['w_'+id]) ans[i]={v:a[id+'_c']?v.slice(0,60):'',w:a['w_'+id]||0}; });
  store.saveRally(S.code,L.n+'-'+rollOf(S.code2),{ref:String(L.n),ans:ans,given:a.given||{},at:Date.now()}).catch(function(e){ toast(netMsg(e)); }); }
var START=['I like how you ','Check your ','Next time, try '];
function paintRally(){ var R=S.rs,c=el('rcC'); if(!R||!c||S.view!=='lesson') return; var a=S.D.answers,L=S.L,p=a.rp,d=R.d||{},his=side()==='A'?'B':'A',ans=d.ans||{};
  var t=el('rcT'); t.className='rstat'+(R.both?' ok':''); t.textContent=R.both?'You are connected. Your coach can see your answers and working.':R.other?rollName(p)+' has chosen someone else. Ask them to tap '+(+rollOf(S.code2))+', or change partner.':'Waiting for '+rollName(p)+' to tap your number, '+(+rollOf(S.code2))+'.';
  each('[data-pf]',function(x){ var f=(d.given||{})[x.dataset.pf]; x.innerHTML=f?fbHTML('From '+rollName(p)+', my coach',f,L):''; });
  if(c.contains(document.activeElement)&&document.activeElement.tagName==='INPUT'){ R.dirty=true; return; } R.dirty=false;
  var open={}; c.querySelectorAll('details[open]').forEach(function(x){open[x.dataset.i]=1;});
  c.innerHTML=!R.both?'<p class="empty">Your partner’s work will show here.</p>':L.rally.map(function(r,i){ var q=r[his==='A'?0:1],x=ans[i],g=(a.given||{})[i],dr=(R.dr=R.dr||{})[i]=(R.dr[i]||{sym:g&&g.sym,note:g?g.note:''});
    return '<div class="cq"><p class="mq-q"><span class="mq-n">'+(i+1)+'</span>'+esc(q.q)+'</p><p class="pans2">'+(x?(x.v?'Answer: <b>'+esc(x.v)+'</b>':'No answer checked yet')+(x.w?' <button class="wbtn has" data-pw="'+i+'">See the working</button>':''):'Not started yet')+'</p>'+
    '<details class="qa" data-i="'+i+'"'+(open[i]?' open':'')+'><summary>Coach card</summary><div class="qa-a"><b>'+esc(q.a)+'</b><br>Don’t tell the answer. Ask: “What did you estimate?” “What is your first step?” “How can you check?”</div></details>'+
    (S.ro?(g?fbHTML('My feedback',g,L):''):x?'<div class="give"><p class="fld">'+(g?'You sent feedback. You can change it.':'Give feedback')+'</p><div class="seg">'+L.symbols.map(function(s,k){return '<button data-gs="'+i+'" data-k="'+k+'" title="'+esc(s[1])+'" aria-pressed="'+(dr.sym===k)+'">'+esc(s[0])+'</button>';}).join('')+'</div><p class="symx" id="gx'+i+'">'+(dr.sym!=null?esc(L.symbols[dr.sym][1]):'')+'</p><div class="starts">'+START.map(function(s,k){return '<button data-st="'+i+'" data-k="'+k+'">'+s.trim()+'…</button>';}).join('')+'</div><input class="in" id="gn'+i+'" maxlength="120" autocomplete="off" aria-label="Feedback for question '+(i+1)+'" placeholder="Be kind, clear and helpful" value="'+esc(dr.note||'')+'"><button class="btn sm" data-gv="'+i+'">'+(g?'Send again':'Send feedback')+'</button></div>':'')+'</div>'; }).join('');
  each('[data-pw]',function(b){ b.onclick=function(){ sheet('<h2>'+rollName(p)+'’s working</h2><p class="q-in">'+esc(L.rally[b.dataset.pw][his==='A'?0:1].q)+'</p><div id="wkI"><p class="loading">Loading…</p></div>',true); showImg(L.n+'-'+p+'-'+b.dataset.pw,true); }; });
  each('[data-gs]',function(b){ b.onclick=function(){ var i=b.dataset.gs; R.dr[i].sym=+b.dataset.k; each('[data-gs="'+i+'"]',function(x){x.setAttribute('aria-pressed',x===b);}); el('gx'+i).textContent=L.symbols[+b.dataset.k][1]; }; });
  each('[data-st]',function(b){ b.onclick=function(){ var f=el('gn'+b.dataset.st); f.value=START[+b.dataset.k]; R.dr[b.dataset.st].note=f.value; f.focus(); f.setSelectionRange(f.value.length,f.value.length); }; });
  L.rally.forEach(function(r,i){ var f=el('gn'+i); if(f){ f.oninput=function(){ R.dr[i].note=f.value; }; f.onblur=function(){ setTimeout(function(){ if(R.dirty) paintRally(); },200); }; } });
  each('[data-gv]',function(b){ b.onclick=function(){ var i=b.dataset.gv,x=R.dr[i],nt=(x.note||'').trim(); if(START.some(function(s){return s.trim()===nt;})){ var f=el('gn'+i); f.focus(); f.setSelectionRange(f.value.length,f.value.length); return toast('Finish your sentence first.'); } if(x.sym==null&&!nt) return toast('Choose a symbol or write a sentence.'); a.given=a.given||{}; a.given[i]={sym:x.sym==null?null:x.sym,note:nt,at:Date.now()}; saveL(); pushRally(); toast('Feedback sent to '+rollName(p)+'.'); paintRally(); }; });
}

/* ---------- teacher: Working page ---------- */
function vTWork(m){ var P=pupils(),n=S.wn=S.wn||S.wkL||1,L=les(n);
  function ids(a){ var s={}; Object.keys(a).forEach(function(k){ var x=/^w_(.+)$/.exec(k)||/^(yd_[rsgx]\d+|rc[AB]\d+)_c$/.exec(k); if(x&&qOf(L,x[1])) s[x[1]]=1; }); var o=['dn','wd','cf','ct','yd','rc','ex']; return Object.keys(s).sort(function(x,y){ return o.indexOf(x.slice(0,2))-o.indexOf(y.slice(0,2))||(x<y?-1:1); }); }
  var wait=0,rows=P.map(function(c){ var d=S.docs[c+'__L'+n],a=d&&d.answers||{},t=((S.allT[c]||{}).work||{})[n]||{},I=d?ids(a):[]; var h=I.map(function(id){ var w=a['w_'+id],ok=isOkA(L,id,a),f=t[id],nw=w&&(!f||f.at<w); if(nw) wait++; return '<button class="wq '+(ok===true?'ok':ok===false?'no':'')+(nw?' new':'')+'" data-wc="'+esc(c)+'" data-wi="'+id+'">'+qName(id)+(w?CAM:'')+(a[id+'_h']?'<i title="Used help">?</i>':'')+(f?'<i title="You replied">✓</i>':'')+'</button>'; }).join('');
    return '<div class="wrow"><span class="who">'+nm(c)+'</span><div>'+(h||'<small class="muted">'+(d?'No answers checked yet':'Not started')+'</small>')+'</div></div>'; }).join('');
  m.innerHTML=tabs('work')+'<div class="livep"><label>Lesson <select class="in sm" id="wL">'+LESSONS.map(function(x){return '<option value="'+x.n+'"'+(x.n===n?' selected':'')+'>'+x.n+'. '+esc(x.short)+'</option>';}).join('')+'</select></label></div><p class="lead">'+(wait?'<b>'+wait+'</b> '+(wait===1?'piece':'pieces')+' of working to look at. They have a gold edge.':'No new working to look at.')+' Tap a question to see it and reply.</p>'+
    '<p class="key"><span class="wq ok">right</span> <span class="wq no">not yet</span> <span class="wq">'+CAM+'has working</span> <span class="wq"><i>?</i> used help</span> <span class="wq"><i>✓</i> you replied</span></p><div class="wrows">'+rows+(P.length?'':'<p class="empty">No students yet. Make the code cards first.</p>')+'</div>'+
    (L.rally&&carded()?'<section class="wk"><h2>Rally Coach feedback</h2><div id="wR"><p class="muted">Loading…</p></div></section>':'')+
    '<section class="wk"><h2>Delete photos</h2><p class="muted">Delete the photos when you have finished with this lesson. Answers and feedback stay.</p><button class="btn ghost" id="wX">Delete all photos for Lesson '+n+'</button></section>';
  wireTabs(); on('wL',function(){ S.wn=+this.value; render(); },'change');
  each('[data-wi]',function(b){ b.addEventListener('click',function(){ workSheet(b.dataset.wc,n,b.dataset.wi); }); });
  on('wX',function(){ var b=this; if(!b.dataset.sure){ b.dataset.sure=1; b.textContent='Tap again to delete them. This cannot be undone.'; return; } b.disabled=true; b.textContent='Deleting…'; var K=[],RK=[]; P.forEach(function(c){ var d=S.docs[c+'__L'+n]; Object.keys(d&&d.answers||{}).forEach(function(k){ if(k.indexOf('w_')===0){ var id=k.slice(2),r=/^rc[AB](\d)$/.exec(id); K.push(wKey(c,n,id)); if(r&&carded()) RK.push(n+'-'+rollOf(c)+'-'+r[1]); } }); });
    Promise.all(K.map(function(k){return store.delWork(S.code,k);}).concat(RK.map(function(k){return store.delRWork(S.code,k);}))).then(function(){ K.forEach(function(k){delete W[k];}); toast('Deleted '+K.length+(K.length===1?' photo.':' photos.')); render(); }).catch(function(e){ toast('Some photos were not deleted: '+esc(e.code||e.message)); render(); }); });
  if(el('wR')) store.listRally(S.code,n).then(function(X){ var b=el('wR'); if(!b) return; var h=[]; Object.keys(X.pairs).sort().forEach(function(k){ var r=k.split('-')[1],p=X.pairs[k].partner,g=(X.rally[k]||{}).given||{},both=(X.pairs[n+'-'+p]||{}).partner===r; h.push('<div class="wrow"><span class="who"><b>'+rollName(r)+'</b> coaches <b>'+rollName(p)+'</b></span><div>'+(both?'':'<small class="muted">Not connected yet. </small>')+(Object.keys(g).map(function(i){ var s=g[i].sym!=null&&L.symbols[g[i].sym]; return '<p class="rf"><span>Question '+(+i+1)+': '+(s?'<b class="bigsym">'+esc(s[0])+'</b> ':'')+esc(g[i].note||'')+'</span><button class="linkb" data-rd="'+k+'" data-i="'+i+'">Remove</button></p>'; }).join('')||'<small class="muted">No feedback yet</small>')+'</div></div>'); });
    b.innerHTML=h.join('')||'<p class="muted">No partners have been chosen yet.</p>'; each('[data-rd]',function(x){ x.onclick=function(){ var d=X.rally[x.dataset.rd]; delete d.given[x.dataset.i]; store.saveRally(S.code,x.dataset.rd,d).then(function(){ x.parentNode.remove(); toast('Removed.'); }).catch(function(e){ toast('Not removed: '+esc(e.code||e.message)); }); }; }); }).catch(function(e){ var b=el('wR'); if(b) b.textContent='Could not load: '+(e.code||e.message); });
}
function workSheet(c,n,id){ var L=les(n),q=qOf(L,id),a=(S.docs[c+'__L'+n]||{}).answers||{},t=((((S.allT[c]||{}).work||{})[n]||{})[id])||{},sym=t.sym,ok=isOkA(L,id,a),said=saidA(L,id,a),hn=a[id+'_h'];
  sheet('<h2>'+nm(c)+' · '+qName(id)+'</h2><p class="q-in">'+esc(q.q)+'</p><p>'+(said?'Answer: <b>'+esc(said)+'</b> '+(ok===true?'<span class="ew gotit">Right</span>':ok===false?'<span class="ew notyet">Not yet</span>':''):'No answer typed.')+'<br><small>Worked answer: '+esc(q.options?q.options[q.answer]:q.a)+(hn?' · Used help '+(hn>2?'and saw an example':hn+(hn===1?' time':' times')):'')+(a[id+'_n']>1?' · Checked '+a[id+'_n']+' times':'')+'</small></p>'+(a['w_'+id]?'<div id="wkI"><p class="loading">Loading…</p></div>':'<p class="empty">No working added.</p>')+
    '<div class="rep"><p class="fld">Your symbol</p><div class="seg">'+L.symbols.map(function(s,k){return '<button data-tk2="'+k+'" aria-pressed="'+(sym===k)+'" title="'+esc(s[1])+'">'+esc(s[0])+'</button>';}).join('')+'</div><p class="symx" id="tkx">'+(sym!=null?esc(L.symbols[sym][1]):'')+'</p><label class="fld" for="tkN">Short note (no names)</label><textarea class="in" id="tkN" maxlength="200">'+esc(t.note||'')+'</textarea><div class="btn-row"><button class="btn" id="tkS">Send feedback</button></div></div>',true);
  if(a['w_'+id]) showImg(wKey(c,n,id));
  each('[data-tk2]',function(b){ b.onclick=function(){ sym=+b.dataset.tk2; each('[data-tk2]',function(x){x.setAttribute('aria-pressed',x===b);}); el('tkx').textContent=L.symbols[sym][1]; }; });
  on('tkS',function(){ var note=el('tkN').value.trim(); if(sym==null&&!note) return toast('Choose a symbol or write a note.'); this.disabled=true; saveTe(c,function(T){ T.work=T.work||{}; T.work[n]=T.work[n]||{}; T.work[n][id]={sym:sym==null?null:sym,note:note,at:Date.now()}; }).then(function(){ closeSheet(); toast('Feedback sent.'); keepOpen(render); }); }); }

/* ---------- teacher: roll-number code cards ---------- */
function namesOf(){ try{ return JSON.parse(lsGet('names-'+S.code)||'{}'); }catch(e){ return {}; } }
function vTCards(m){ var C=Object.keys(S.cards||{}).sort(),N=namesOf(),list='';
  for(var i=1;i<=C.length;i++) list+=(N[('0'+i).slice(-2)]||'')+'\n';
  m.innerHTML=tabs('cards')+(DEMO?'<p class="notice">This is the sample class of eight invented students. In the live app you type how many students you have.</p>':
    '<div class="noprint"><label class="fld" for="kC">How many students are in the class?</label><div class="livep"><input class="in" id="kC" type="number" inputmode="numeric" min="1" max="40" value="'+(C.length||'')+'" style="max-width:120px"><button class="btn" id="kG">'+(C.length?'Update codes':'Make codes')+'</button>'+(C.length?'<button class="btn sky" id="kP">Print cards</button>':'')+'</div><p class="muted">Codes follow the roll numbers in your register. Roll 1 starts with 01, Roll 2 with 02. Codes you have already printed do not change.</p>'+
    (C.length?'<details class="chroute"'+(Object.keys(N).length?' open':'')+'><summary>Add names for the printout (optional)</summary><p class="muted">One name on each line, in roll order. Names stay on this device. They are never sent online.</p><textarea class="in" id="kN" style="min-height:160px">'+esc(list.replace(/\n+$/,''))+'</textarea><button class="btn sm" id="kS">Save names on this device</button></details>':'')+'</div>')+
  '<div class="cards">'+C.map(function(c){ var r=rollOf(c); return '<div class="pcard"><small>'+esc(UNIT.title)+' · '+rollName(r)+'</small>'+(N[r]?'<span>'+esc(N[r])+'</span>':'')+'<small>Class code</small><b>'+esc(S.code)+'</b><small>My code</small><b class="big">'+esc(c)+'</b></div>'; }).join('')+'</div>';
  wireTabs(); on('kP',function(){ window.print(); });
  on('kS',function(){ var o={}; el('kN').value.split('\n').forEach(function(s,i){ s=s.trim(); if(s) o[('0'+(i+1)).slice(-2)]=s; }); lsSet('names-'+S.code,JSON.stringify(o)); toast('Names saved on this device.'); render(); });
  on('kG',function(){ var k=Math.round(+el('kC').value),b=this; if(!(k>=1&&k<=40)) return toast('Type a number from 1 to 40.'); if(k<C.length) return toast('There are already '+C.length+' codes. Codes cannot be taken away, because students may have used them.'); b.disabled=true;
    var add={},z='BCDFGHJKLMNPQRSTVWXZ',rolls=[]; for(var i=1;i<=k;i++){ var r=('0'+i).slice(-2); rolls.push(r); if(!C.some(function(c){return rollOf(c)===r||c.split('-')[0]===r;})){ var s=''; var u=new Uint32Array(3); crypto.getRandomValues(u); for(var j=0;j<3;j++) s+=z[u[j]%z.length]; add[r+'-'+s]={roll:r}; } }
    store.saveCards(S.code,add).then(function(){ Object.assign(S.cards=S.cards||{},add); return patch({cards:true,rolls:rolls}); }).then(function(){ toast(k+' codes are ready. Print the cards.'); render(); }).catch(function(e){ b.disabled=false; toast('Not saved: '+esc(e.code||e.message)); }); });
}
