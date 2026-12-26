/* Decimals Unit app. Content: lessons.js · storage: store.js · look: style.css */
function el(id){ return document.getElementById(id); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]);}); }
function toast(h){ each('.toast',function(x){x.remove();}); var t=document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); t.innerHTML=h; document.body.appendChild(t);
  setTimeout(function(){t.classList.add('show');},20); setTimeout(function(){t.remove();},4200); }
function les(n){ return LESSONS[n-1]; }
var TIERS={ready:'Ready',steady:'Steady',go:'Go'}, LV=UNIT.levels;
var STATE_LABEL={hidden:'Hidden',open:'Open',locked:'Read only'};
var ALL_STAGES={donow:'Do Now',hook:'Turn & Talk',outcome:'Outcomes',ido:'I Do',mist:'Spot the mistake',wedo:'We Do',cfu:'Check',youdo:'You Do',rally:'Rally Coach',task:'The task',exit:'Exit Ticket',done:'Finish'};
function stagesOf(L){ return Object.keys(ALL_STAGES).filter(function(k){
  if(k==='mist') return L.mistakes.length; if(k==='ido') return L.ido.length;
  if(k==='wedo'||k==='cfu'||k==='youdo'||k==='rally') return !!L[k]; if(k==='task') return !!L.task; return true; }); }

var S={ code:null, code2:null, cls:null, t:{}, home:false, docs:{}, allT:{}, D:null, L:null, ro:false, presenting:false, showAns:false, view:null };
var offs=[];
function clearSubs(){ offs.forEach(function(f){f();}); offs=[]; }
var store;

/* ================= routing ================= */
function go(v){ if(location.hash==='#'+v) render(); else location.hash=v; }
window.addEventListener('hashchange',function(){ render(true); });
var VIEWS={'':vLanding,join:vJoin,unit:vUnit,lesson:vLesson,reflect:vReflect,progress:vProgress,signin:vSignin,classes:vClasses,
  lessons:vTLessons,weekly:vTWeekly,live:vTLive,grid:vTGrid,pupil:vTPupil,plan:vTPlan,cards:vTCards,present:vPresent};
var TEACHER={classes:1,lessons:1,weekly:1,live:1,grid:1,pupil:1,plan:1,cards:1,present:1};
function render(top){
  var v=location.hash.replace('#',''); if(!VIEWS[v]) v='';
  if(TEACHER[v]&&!store.teacher()) v='signin';
  if(TEACHER[v]&&v!=='classes'&&(!S.cls||S.code2)) v='classes';
  if(({unit:1,lesson:1,reflect:1,progress:1})[v]&&!S.code2) v='join';
  if(v==='lesson'&&!S.L) v='unit';
  if(v==='reflect'&&!S.R) v='unit';
  document.body.classList.toggle('projector',v==='present');
  S.view=v; var m=el('screen'); m.innerHTML=''; VIEWS[v](m); if(top) window.scrollTo(0,0);
}
function on(id,fn,ev){ var e=el(id); if(e) e.addEventListener(ev||'click',fn); }
function each(sel,fn){ document.querySelectorAll(sel).forEach(fn); }
function slide(n,title,body,cls){ return '<div class="slide"><div class="slide-head '+(cls||'')+'"><span class="gem">'+n+'</span><h2>'+title+'</h2></div><div class="slide-body">'+body+'<img class="crest" src="'+LOGO+'" alt=""></div></div>'; }
function stChip(s){ return '<span class="st '+s+'">'+STATE_LABEL[s]+'</span>'; }
function lvChip(v,extra){ return v?'<span class="lv '+v+(extra||'')+'">'+v+'</span>':'<span class="lv none">–</span>'; }

/* ================= landing + join ================= */
function vLanding(m){
  m.innerHTML='<div class="hero"><div><p class="hero-sub">'+esc(UNIT.sub)+'</p><h1>'+esc(UNIT.title)+'</h1><p>'+esc(UNIT.intention)+'</p>'+
    '<div class="btn-row"><button class="btn gold" id="goPupil">I am a student</button><button class="btn outline" id="goTeach">I am a teacher</button></div></div>'+
    '<div class="heropv" aria-hidden="true">'+['T','O','t','h','th'].map(function(h,i){return '<div class="'+(i===1?'dot':'')+'"><span>'+h+'</span><b>'+['','4','5','6',''][i]+'</b><b>'+['','0','4','5','6'][i]+'</b></div>';}).join('')+'<p>4.56 ÷ 10 = 0.456</p></div></div>'+
    '<div class="weekstrip">'+UNIT.weeks.map(function(w){ return '<div><b>Week '+w.wk+'</b><span>'+esc(w.title)+'</span><small>'+esc(w.dates)+'</small></div>'; }).join('')+'</div>'+
    (DEMO?'<p class="notice">This is a preview with a sample class of invented students. Try both sides: what you do as FOX-42 shows up in the teacher view. Nothing is sent online.</p>':'');
  on('goPupil',function(){ go('join'); }); on('goTeach',function(){ go(store.teacher()?'classes':'signin'); });
}
function vJoin(m){
  m.innerHTML=slide('1','Join your class','<label class="fld" for="jC">Class code from your teacher</label><input class="in code-in" id="jC" maxlength="5" autocomplete="off" style="max-width:260px" value="'+(DEMO?'DEMO5':esc(lsGet('class')||''))+'">'+
    '<label class="fld" for="jM">Your code (from your card)</label><input class="in code-in" id="jM" maxlength="12" autocomplete="off" style="max-width:260px" value="'+(DEMO?'FOX-42':esc(lsGet('me')||''))+'">'+
    '<p class="muted">Type your code exactly as it is on your card. Don’t type your name.</p>'+
    '<fieldset class="where"><legend>Where are you working?</legend><label><input type="radio" name="wh" value="class" checked> In class</label><label><input type="radio" name="wh" value="home"> At home</label></fieldset>'+
    '<div class="fb" id="jF" role="alert"></div><div class="btn-row"><button class="btn" id="jB">Start</button><button class="btn ghost" id="jX">Back</button></div>');
  on('jX',function(){ go(''); });
  on('jB',function(){
    var c=el('jC').value.trim().toUpperCase(), me=el('jM').value.trim().toUpperCase().replace(/[^A-Z0-9-]/g,''), f=el('jF'), b=this;
    function bad(t){ f.className='fb show no'; f.textContent=t; b.disabled=false; }
    if(c.length!==5) return bad('Ask your teacher for the 5-letter class code.');
    if(!/^[A-Z]{3,6}-?\d{2}$/.test(me)) return bad('Type your code from your card, like FOX-42.');
    if(me.indexOf('-')<0) me=me.replace(/(\d{2})$/,'-$1');
    b.disabled=true;
    store.getClass(c).then(function(cls){
      if(!cls) return bad('That class code isn’t open. Check it with your teacher.');
      S.home=document.querySelector('[name=wh]:checked').value==='home';
      S.code=c; S.code2=me; S.cls=cls; if(!DEMO){ lsSet('class',c); lsSet('me',me); }
      return store.saveDoc(c,me+'__me',{code2:me,kind:'join',ref:'me',at:Date.now()}).then(function(){ pupilSubs(); go('unit'); });
    }).catch(function(e){ bad('Could not join: '+(e.code||e.message)+'. Try again.'); });
  });
}
function pupilSubs(){
  clearSubs();
  offs.push(store.watchClass(S.code,function(c){
    var was=S.L?lessonState(S.L.n):null, wk=S.R?S.R.wk:null, wasW=wk?weekState(wk):null; S.cls=c;
    if(S.view==='lesson'&&S.L){ var now=lessonState(S.L.n);
      if(now==='hidden'){ toast('Your teacher has closed this lesson.'); S.L=null; return go('unit'); }
      if(now!==was){ S.ro=now==='locked'; toast(now==='locked'?'This lesson is now read only.':'This lesson is open again.'); return openLesson(S.L.n); }
      if(S.waiting&&!gated(S.idx+1)){ S.waiting=false; S.idx++; saveL(); render(true); } }
    else if(S.view==='reflect'&&weekState(wk)!==wasW) openReflect(wk);
    else if(S.view==='unit') render();
  }));
  offs.push(store.watchTeacher(S.code,S.code2,function(t){ var old=S.t; S.t=t||{};
    if(S.view==='unit'||S.view==='progress') render();
    if(S.view==='lesson'&&S.L&&tierSet()&&tierSet()!==((old.tiers||{})[S.L.n])){ S.D.tier=tierSet(); toast('Your teacher has put you on the <b>'+TIERS[S.D.tier]+'</b> route.'); saveL(); render(); } }));
}
function lessonState(n){ var st=(S.cls.lessons||{})[n]||'hidden'; if(st!=='open'&&S.code2&&((S.cls.reopen||{})[S.code2]||{})[n]) return 'open'; return st; }
function weekState(w){ return (S.cls.weeks||{})[w]||'hidden'; }
function tierSet(){ return (S.t.tiers||{})[S.L.n]; }

/* ================= pupil: unit home ================= */
function myDocs(){ return Promise.all(LESSONS.map(function(L){return store.getDoc(S.code,S.code2+'__L'+L.n);}).concat(UNIT.weeks.map(function(w){return store.getDoc(S.code,S.code2+'__W'+w.wk);})))
  .then(function(r){ var o={}; r.forEach(function(d){ if(d) o[S.code2+(d.kind==='lesson'?'__L':'__W')+d.ref]=d; }); S.docs=o; return o; }); }
function vUnit(m){
  m.innerHTML='<p class="loading">Loading your unit…</p>';
  myDocs().then(function(){ if(S.view!=='unit') return;
    var live=S.cls.live||{};
    m.innerHTML='<div class="pagehead"><div><p class="hero-sub">'+esc(UNIT.sub)+'</p><h1>'+esc(UNIT.title)+'</h1></div><span class="me">'+esc(S.code2)+'</span></div>'+
    (live.on&&!S.home&&lessonState(live.lesson)==='open'?'<button class="livebar" data-l="'+live.lesson+'"><b>Your class is on Lesson '+live.lesson+' now</b><span>'+esc(les(live.lesson).title)+'</span></button>':'')+
    UNIT.weeks.map(function(w){
      var ws=weekState(w.wk), r=S.docs[S.code2+'__W'+w.wk], tw=((S.t.weeks||{})[w.wk]);
      return '<section class="wk"><h2>Week '+w.wk+' <small>'+esc(w.title)+'</small></h2><div class="lrow">'+LESSONS.filter(function(L){return L.wk===w.wk;}).map(function(L){
        var st=lessonState(L.n), d=S.docs[S.code2+'__L'+L.n];
        return '<button class="lcard '+st+'" data-l="'+L.n+'"'+(st==='hidden'?' disabled':'')+'><span class="ln">'+L.n+'</span><b>'+esc(L.title)+'</b><span class="lf">'+(st==='hidden'?'Coming soon':stChip(st)+(d?(d.finished?'<i class="tick">Finished</i>':'<i>Started</i>'):'<i>Not started</i>'))+'</span></button>';
      }).join('')+'</div>'+
      (ws!=='hidden'?'<button class="rcard" data-w="'+w.wk+'"><b>My Week '+w.wk+' reflection</b><span>'+(r?'Done. '+(tw?'Your teacher has replied.':'You can look back at it.'):(ws==='open'?'How is it going? Choose your level on the rubric.':'This week is closed.'))+'</span><span class="rlv">'+(r?r.levels.map(function(x){return lvChip(x);}).join(''):'')+'</span></button>':'')+'</section>';
    }).join('')+'<div class="btn-row"><button class="btn" id="uP">See my progress</button><span class="sp"></span><button class="btn ghost" id="uX">Leave</button></div>';
    each('[data-l]',function(b){ b.addEventListener('click',function(){ openLesson(+b.dataset.l); }); });
    each('[data-w]',function(b){ b.addEventListener('click',function(){ openReflect(+b.dataset.w); }); });
    on('uP',function(){ go('progress'); }); on('uX',function(){ clearSubs(); S.code2=null; S.cls=null; go(''); });
  }).catch(function(e){ m.innerHTML='<p class="fb show no">Could not load your unit: '+esc(e.code||e.message)+'. Check the internet and try again.</p>'; });
}

/* ================= lesson player ================= */
function blank(n){ return {code2:S.code2,kind:'lesson',ref:String(n),stage:'donow',far:0,answers:{},tier:'steady',at:Date.now()}; }
function openLesson(n){
  store.getDoc(S.code,S.code2+'__L'+n).then(function(d){
    S.L=les(n); S.D=d||blank(n); S.D.answers=S.D.answers||{}; S.ro=lessonState(n)!=='open'; S.presenting=false; S.waiting=false;
    if(tierSet()) S.D.tier=tierSet();
    var st=stagesOf(S.L); S.idx=Math.max(0,st.indexOf(S.D.stage)); if(S.ro) S.idx=0; go('lesson');
  });
}
var saveT=null;
function saveL(now){
  if(S.ro||S.presenting||!S.L||!S.D) return; var st=stagesOf(S.L); S.D.stage=st[S.idx]; S.D.far=Math.max(S.D.far||0,S.idx); S.D.at=Date.now();
  var code=S.code,id=S.code2+'__L'+S.L.n,d=S.D; clearTimeout(saveT);
  var run=function(){ store.saveDoc(code,id,d).catch(function(e){ toast(/locked|permission/.test((e.code||'')+e.message)?'This lesson is read only, so your last change was not saved.':'Not saved yet. Check the internet.'); }); };
  if(now===false) saveT=setTimeout(run,700); else run();
}
function gated(i){ var v=S.cls.live||{}; return !S.ro&&!S.home&&v.on&&+v.lesson===S.L.n&&i>(v.upto||0); }
function vLesson(m){
  var L=S.L, st=stagesOf(L), k=st[S.idx], maxI=S.ro?st.length-1:Math.max(S.D.far||0,S.idx);
  m.innerHTML='<div class="stu-top"><button class="btn ghost sm" id="lB">Back to unit</button><b>Lesson '+L.n+': '+esc(L.short)+'</b>'+
    (L.youdo&&(S.D.cfuDone||tierSet())?'<span class="chip '+S.D.tier+'">'+TIERS[S.D.tier]+' route</span>':'')+'<span class="me">'+esc(S.code2)+'</span></div>'+
    (S.ro?'<p class="robar"><b>Read only.</b> You can look back at this lesson and your answers. Nothing can be changed.</p>':'')+
    '<nav class="steps" aria-label="Lesson steps">'+st.map(function(s,i){ return '<button class="step-dot'+(i===S.idx?' now':i<=maxI?' done':'')+'" data-i="'+i+'"'+(i>maxI||gated(i)?' disabled':'')+'>'+ALL_STAGES[s]+'</button>'; }).join('')+'</nav>'+
    '<div id="stage"></div><div class="btn-row stage-nav">'+(S.idx>0?'<button class="btn ghost" id="lP">Back</button>':'')+'<span class="sp"></span>'+(k!=='done'?'<button class="btn" id="lN">Next</button>':'')+'</div>';
  on('lB',function(){ go('unit'); });
  each('.step-dot',function(b){ b.addEventListener('click',function(){ S.waiting=false; S.idx=+b.dataset.i; saveL(); render(true); }); });
  on('lP',function(){ S.waiting=false; S.idx--; render(true); });
  on('lN',function(){ if(gated(S.idx+1)){ S.waiting=true; render(true); return; } S.idx++; saveL(); render(true); });
  if(S.waiting&&gated(S.idx+1)){ el('stage').innerHTML=slide('…','Wait for your teacher','<p>You are ready. The next part opens when your teacher releases it.</p>','sky'); var nb=el('lN'); if(nb) nb.disabled=true; return; }
  drawStage(k,el('stage'));
}
function drawStage(k,box){ box.innerHTML=ST[k](); wire(k); }

/* ---- questions ---- */
var Q={};
function A(){ return S.presenting?{}:S.D.answers; }
function showKey(){ return S.presenting?S.showAns:(S.ro&&S.cls.showAnswers!==false); }
function shuf(q,salt){ var n=q.options.length,x=[],i,h=7; for(i=0;i<n;i++)x.push(i); if(/first step|, then/i.test(q.options.join())) return x;
  (q.q+salt).split('').forEach(function(c){h=(h*31+c.charCodeAt(0))>>>0;}); for(i=n-1;i>0;i--){h=(h*1103515245+12345)>>>0;var j=h%(i+1),t=x[i];x[i]=x[j];x[j]=t;} return x; }
function picks(id,q,opt){ opt=opt||{}; Q[id]={q:q,mode:opt.mode||'try'};
  return '<div class="mq" data-id="'+id+'">'+(q.tag?'<span class="qtag">'+esc(q.tag)+'</span>':'')+'<p class="mq-q">'+(opt.num?'<span class="mq-n">'+opt.num+'</span>':'')+esc(q.q)+'</p><div class="choices two">'+shuf(q,id).map(function(oi,p){
    return '<button type="button" class="choice" data-g="'+id+'" data-o="'+oi+'"><span class="k">'+'ABCD'[p]+'</span><span>'+esc(q.options[oi])+'</span></button>'; }).join('')+'</div>'+
    (opt.mode==='try'?'<button type="button" class="btn sm mq-check" data-id="'+id+'">Check</button>':'')+'<div class="mq-fb" id="'+id+'_fb" role="status"></div></div>'; }
function item(id,q,opt){ opt=opt||{mode:'try'}; if(q.options) return picks(id,q,opt);
  Q[id]={q:q,mode:opt.mode||'try'};
  return '<div class="mq '+(opt.cls||'')+'" data-id="'+id+'"><p class="mq-q">'+(opt.num?'<span class="mq-n">'+opt.num+'</span>':'')+'<label for="'+id+'">'+esc(q.q)+'</label></p>'+
    (S.presenting?'':(q.kind==='open'?'<textarea class="in" id="'+id+'" maxlength="400"></textarea>':'<input class="in mq-in" id="'+id+'" inputmode="decimal" autocomplete="off" maxlength="60" placeholder="Your answer">')+
    (opt.mode==='once'?'':'<button type="button" class="btn sm mq-check" data-id="'+id+'">'+(q.kind==='open'?'Compare':'Check')+'</button>'))+'<div class="mq-fb" id="'+id+'_fb" role="status"></div></div>'; }
function nums(s){ return (String(s).replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/(\d) (?=\d{3}\b)/g,'$1').match(/\d*\.?\d+/g)||[]).map(parseFloat); }
function keyOk(k,s){ var ns=nums(s),has=function(x){return ns.some(function(y){return Math.abs(x-y)<1e-9;});}; return typeof k==='number'?(ns.length>0&&(has(k)&&(ns.length===1||/[=:]/.test(s)?Math.abs(ns[ns.length-1]-k)<1e-9:true))):k.all.every(has); }
function isOk(id){ var r=Q[id],q=r.q,a=A(); if(q.options){ var p=a['pick_'+id]; return p==null?null:+p===q.answer; } var v=String(a[id]||'').trim(); if(!v) return null; if(q.kind==='open') return a[id+'_self']?true:null; return keyOk(q.key,v); }
function why(q,p){ return q.why?(+p===q.answer?q.ok:q.why[p]):(q.ok||q.a); }
function mark(id,reveal){
  var r=Q[id],q=r.q,a=A(),ok=isOk(id),fb=el(id+'_fb'); if(!fb) return ok;
  if(q.options){ var p=a['pick_'+id]; each('.choice[data-g="'+id+'"]',function(b){ b.classList.remove('correct','wrong'); var o=+b.dataset.o; if(o===q.answer&&(ok||reveal)) b.classList.add('correct'); if(p!=null&&o===+p&&!ok) b.classList.add('wrong'); }); 
    if(p==null&&!reveal){ fb.className='mq-fb show no'; fb.textContent='Choose an answer first.'; return null; }
    fb.className='mq-fb show '+(ok?'ok':p==null?'info':'no'); fb.innerHTML=ok?'<b>Yes.</b> '+esc(q.ok||q.a):(p!=null&&q.why?esc(q.why[p])+' ':p!=null?'<b>Not yet.</b> ':'')+(reveal?'<b>Answer: '+esc(q.options[q.answer])+'.</b> '+esc(q.ok||q.a||''):(q.why?'':'Look again and choose another answer.')); return ok; }
  if(q.kind==='open'){ if(!String(a[id]||'').trim()&&!reveal){ fb.className='mq-fb show no'; fb.textContent='Write your answer first.'; return null; }
    fb.className='mq-fb show info'; fb.innerHTML='<b>Model answer:</b> '+esc(q.a)+(S.ro||S.presenting?'':'<label class="selfchk"><input type="checkbox" id="'+id+'_self"'+(a[id+'_self']?' checked':'')+'> Mine works too</label>'); on(id+'_self',function(){ a[id+'_self']=this.checked; saveL(); },'change'); return ok; }
  if(ok===null&&!reveal){ fb.className='mq-fb show no'; fb.textContent='Type your answer first.'; return null; }
  var tries=a[id+'_n']||0; fb.className='mq-fb show '+(ok?'ok':ok===null?'info':'no');
  fb.innerHTML=ok?'<b>Yes.</b> '+esc(q.a):(ok===null?'':'<b>Not yet.</b> ')+(reveal||tries>=2?'Worked answer: '+esc(q.a):'Check your place value and your estimate, then try again.'); return ok;
}
function wire(k){
  var a=A(), lock=S.ro||S.presenting;
  each('#stage .choice[data-g], .present-stage .choice[data-g]',function(b){ var g=b.dataset.g;
    if(String(a['pick_'+g])===b.dataset.o) b.classList.add('sel');
    var done=(k==='donow'&&a.dnDone)||(k==='cfu'&&S.D&&!S.presenting&&S.D.cfuDone)||(k==='exit'&&S.D&&!S.presenting&&S.D.exitDone);
    if(lock||done){ b.disabled=true; b.classList.add('locked'); return; }
    b.addEventListener('click',function(){ each('.choice[data-g="'+g+'"]',function(x){x.classList.remove('sel','correct','wrong');}); b.classList.add('sel'); a['pick_'+g]=b.dataset.o; saveL(false); }); });
  each('#stage .in',function(i){ if(a[i.id]!=null) i.value=a[i.id]; if(lock||(k==='cfu'&&S.D.cfuDone)){ i.readOnly=true; return; } i.addEventListener('input',function(){ a[i.id]=i.value; saveL(false); });
    if(i.tagName==='INPUT') i.addEventListener('keydown',function(e){ if(e.key==='Enter'){ var b=document.querySelector('.mq-check[data-id="'+i.id+'"]'); if(b) b.click(); } }); });
  each('#stage .mq-check',function(b){ if(lock){ b.remove(); return; } b.addEventListener('click',function(){ var id=b.dataset.id; a[id+'_n']=(a[id+'_n']||0)+1; a[id+'_c']=1; mark(id,a[id+'_n']>=2&&!!Q[id].q.options); tried(); saveL(); }); if(a[b.dataset.id+'_c']) mark(b.dataset.id,(a[b.dataset.id+'_n']||0)>=2&&!!Q[b.dataset.id].q.options); });
  if(S.presenting){ if(S.showAns) Object.keys(Q).forEach(function(id){ if(el(id+'_fb')) mark(id,true); }); return; }
  if(S.ro){ Object.keys(Q).forEach(function(id){ if(!el(id+'_fb')) return; if(showKey()) mark(id,true); }); }
  if(k==='donow'){ var f=function(){ S.L.donow.forEach(function(q,i){ mark('dn'+i,true); }); }; if(a.dnDone) f();
    on('dnGo',function(){ var miss=S.L.donow.some(function(q,i){return a['pick_dn'+i]==null;}); if(miss){ toast('Answer every question first.'); return; } a.dnDone=true; saveL(); render(); }); }
  if(k==='hook'){ on('hkGo',function(){ if(a.pick_hk==null){ toast('Choose an answer first.'); return; } a.hkDone=true; saveL(); render(); }); if(a.hkDone&&!S.ro) mark('hk',true); }
  if(k==='ido'&&!S.ro) on('idoStep',function(){ a.ido=(a.ido||0)+1; saveL(); render(); });
  if(k==='cfu'){ if(S.D.cfuDone) Object.keys(Q).forEach(function(id){ mark(id,true); });
    on('cfGo',function(){ var ids=Object.keys(Q); if(ids.some(function(id){return Q[id].q.options?a['pick_'+id]==null:!String(a[id]||'').trim();})){ toast('Answer every question first.'); return; }
      var ok=ids.filter(isOk).length, t=ok>=ids.length-1?'go':ok<=Math.floor(ids.length/3)?'ready':'steady'; S.D.cfuDone=true; S.D.check=t; if(!tierSet()) S.D.tier=t; saveL(); render(); }); }
  if(k==='youdo'){ tried(); each('[data-tier]',function(b){ b.addEventListener('click',function(){ S.D.tier=b.dataset.tier; saveL(); render(); }); }); }
  if(k==='rally') each('[data-p]',function(b){ b.addEventListener('click',function(){ a.partner=b.dataset.p; saveL(); render(); }); });
  if(k==='exit'){ if(S.D.exitDone) S.L.exit.forEach(function(q,i){ mark('ex'+i,true); });
    on('exGo',function(){ if(S.L.exit.some(function(q,i){return a['pick_ex'+i]==null;})){ toast('Answer every question first.'); return; } S.D.exitDone=true; saveL(); render(); }); }
  if(k==='task') each('[data-tk]',function(c){ c.checked=!!a['tk'+c.dataset.tk]; if(lock) c.disabled=true; else c.addEventListener('change',function(){ a['tk'+c.dataset.tk]=c.checked; saveL(); }); });
  if(k==='done'){ if(!S.ro&&!S.D.finished){ S.D.finished=true; saveL(); } on('dnR',function(){ openReflect(S.L.wk); }); on('dnU',function(){ go('unit'); }); }
}
function route(t){ var Y=S.L.youdo,o=[]; function add(l,p,lv,b){ l.forEach(function(q,i){ o.push({id:'yd_'+p+i,q:q,lv:lv,b:b}); }); }
  if(t==='ready'){ add(Y.ready,'r','ready'); add([Y.steady[0]],'s','steady','Stretch: one Steady question'); }
  else if(t==='go'){ add(Y.go,'g','go'); add([Y.ext],'x','ext','Extension'); } else { add(Y.steady,'s','steady'); add([Y.go[0]],'g','go','Stretch: one Go question'); } return o; }
function tried(){ var e=el('ydT'); if(!e) return; var r=route(S.D.tier),n=r.filter(function(x){return S.D.answers[x.id+'_c'];}).length; e.innerHTML=r.map(function(x){ return '<i class="'+(S.D.answers[x.id+'_c']?'on':'')+'"></i>'; }).join('')+'<span>'+(n===r.length?'All questions tried':n+' of '+r.length+' tried')+'</span>'; }
function pic(kind){ return S.L.ido.length||kind==='wedo'?'<figure class="model"><img src="'+IMG[S.L.key+'-'+kind]+'" alt="'+(kind==='ido'?'Picture model for the worked examples':'Picture model for the We Do questions')+'"></figure>':''; }
function symTable(L){ return '<table class="ctable sym">'+L.symbols.map(function(s){return '<tr><td class="sym-k">'+esc(s[0])+'</td><td>'+esc(s[1])+'</td></tr>';}).join('')+'</table>'; }

var ST={
donow:function(){ Q={}; var L=S.L,even=L.wk%2===0; return slide('1',even?'Do Now: Retrieval Grid':'Do Now: three hinge questions','<div class="dngrid'+(even?' four':'')+'">'+L.donow.map(function(q,i){return '<div class="dn c'+i+'">'+picks('dn'+i,q,{mode:'once'})+'</div>';}).join('')+'</div>'+(S.presenting||S.ro||A().dnDone?'':'<div class="btn-row"><button class="btn sky" id="dnGo">Check my answers</button></div>'),'sky'); },
hook:function(){ Q={}; var H=S.L.hook; return slide('2','Turn and Talk: '+esc(H.title),'<div class="story">'+H.text.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'</div><details class="qa"><summary>Need a hint?</summary><div class="qa-a">'+esc(H.hint)+'</div></details>'+picks('hk',{q:H.q,options:H.options,answer:H.answer,ok:H.explain},{mode:'once'})+(S.presenting||S.ro||A().hkDone?'':'<div class="btn-row"><button class="btn sky" id="hkGo">Check my thinking</button></div>'),'gold2'); },
outcome:function(){ var L=S.L; return slide('3','Learning outcomes','<p class="inquiry">'+esc(L.lo)+'</p><h3>To know</h3><ul class="pts">'+L.know.map(function(k){return '<li>'+esc(k)+'</li>';}).join('')+'</ul><h3>This helps you with</h3><ul class="pts">'+L.out.map(function(o){return '<li>'+esc(UNIT.outcomes[o-1].can)+'</li>';}).join('')+'</ul>'); },
ido:function(){ var n=0,sh=S.presenting||S.ro?99:(A().ido||0),tot=S.L.ido.reduce(function(s,b){return s+b.steps.length;},0);
  return slide('4','I Do: watch and think',S.L.ido.map(function(b){ return '<div class="ido-card"><h3>'+esc(b.title)+'</h3><p class="prob">'+esc(b.problem)+'</p><ol class="stp">'+b.steps.map(function(s){ var v=n++<sh; return '<li class="'+(v?'':'hid')+'"><b>'+esc(s[0])+'</b> '+(v?esc(s[1]):'<span>What comes next?</span>')+'</li>'; }).join('')+'</ol></div>'; }).join('')+
    (sh<tot?'<div class="btn-row"><button class="btn sky" id="idoStep">Show the next step</button></div>':'<h3>See it</h3>'+pic('ido')),'teal'); },
mist:function(){ return slide('5',S.L.aol?'Avoid these common errors':'Spot the mistake','<div class="mist-wrap">'+S.L.mistakes.map(function(x){ return '<div class="mist"><b>'+esc(x.q)+'</b><p class="mist-w">Student wrote <s>'+esc(x.wrong)+'</s></p><details class="qa"'+(S.presenting&&S.showAns||S.ro?' open':'')+'><summary>What went wrong?</summary><div class="qa-a">'+esc(x.why)+'<br><b>'+esc(x.fix)+'</b></div></details></div>'; }).join('')+'</div>','red'); },
wedo:function(){ Q={}; var W=S.L.wedo; return slide('6','We Do: solve together','<p>'+esc(W.intro)+'</p>'+pic('wedo')+W.items.map(function(q,i){return item('wd'+i,q,{mode:'try',num:'abcd'[i]});}).join('')+'<p class="frames">'+esc(W.note)+'</p>','teal'); },
cfu:function(){ Q={}; var L=S.L,n=0,d=S.D&&S.D.cfuDone&&!S.presenting; return slide('7','Check for understanding','<p>'+(d?'Your next step: the <b>'+TIERS[S.D.tier]+'</b> route.'+(tierSet()?' Your teacher chose it for you.':''):'One try. Your answers choose your route for You Do.')+'</p>'+L.cfu.map(function(q,i){n++;return picks('cf'+i,q,{mode:'once',num:n});}).join('')+L.cfuType.map(function(q,i){n++;return item('ct'+i,q,{mode:'once',num:n});}).join('')+(S.presenting||S.ro||d?'':'<div class="btn-row"><button class="btn" id="cfGo">Hand in</button></div>'),'gold2'); },
youdo:function(){ Q={}; var L=S.L; if(S.presenting) return slide('8','You Do: choose your level','<div class="pcols">'+['ready','steady','go'].map(function(t){ return '<div class="pcol '+t+'"><h3>'+TIERS[t]+'</h3><ol>'+L.youdo[t].map(function(q){return '<li>'+esc(q.q)+(S.showAns?'<b class="pans">'+esc(q.a)+'</b>':'')+'</li>';}).join('')+'</ol></div>'; }).join('')+'</div>');
  var t=S.D.tier, free=!S.ro&&!tierSet()&&!S.cls.lockPaths; return slide('8','You Do: '+TIERS[t]+' route',(free?'<div class="seg" role="group" aria-label="Choose your route">'+Object.keys(TIERS).map(function(x){return '<button data-tier="'+x+'" aria-pressed="'+(x===t)+'">'+TIERS[x]+(S.D.check===x?' (suggested)':'')+'</button>';}).join('')+'</div>':'')+
  '<details class="qa"'+(t==='ready'?' open':'')+'><summary>Help box</summary><div class="qa-a">'+esc(L.youdo.help).replace(/\n/g,'<br>')+'</div></details><div class="tried" id="ydT"></div>'+route(t).map(function(r,i){return (r.b?'<p class="bonus-lab">'+r.b+'</p>':'')+item(r.id,r.q,{mode:'try',num:'abcdef'[i],cls:'lvl-'+r.lv});}).join('')+'<details class="qa"><summary>My feedback symbols</summary><div class="qa-a">'+symTable(L)+'</div></details>'); },
rally:function(){ Q={}; var L=S.L,p=A().partner||(S.ro?'A':null); var rules='<p class="frames">Partner A solves out loud while Partner B coaches. Then swap. Ask: “Did you estimate?”</p>';
  if(S.presenting) return slide('9','Rally Coach',rules+'<table class="ctable"><tr><th>Partner A</th><th>Partner B</th></tr>'+L.rally.map(function(r){return '<tr>'+r.map(function(q){return '<td>'+esc(q.q)+(S.showAns?'<b class="pans">'+esc(q.a)+'</b>':'')+'</td>';}).join('')+'</tr>';}).join('')+'</table>','red');
  return slide('9','Rally Coach',rules+(S.ro?'':'<div class="seg" role="group" aria-label="Which partner are you?">'+['A','B'].map(function(x){return '<button data-p="'+x+'" aria-pressed="'+(x===p)+'">I am Partner '+x+'</button>';}).join('')+'</div>')+(S.home&&!p?'<p class="muted">At home? Ask someone in your family to be your coach, or do both sets.</p>':'')+(p?L.rally.map(function(r,i){return item('rc'+p+i,r[p==='A'?0:1],{mode:'try',num:i+1});}).join(''):''),'red'); },
task:function(){ return slide('6','The Road Trip task','<p>Your teacher gives you the task on paper. Tick each part when you have finished and checked it.</p><table class="ctable tk">'+S.L.task.map(function(t,i){return '<tr><td>'+(S.presenting?'':'<input type="checkbox" data-tk="'+i+'" id="tk'+i+'">')+'</td><td><label for="tk'+i+'"><b>'+esc(t[0])+'</b><br>'+esc(t[1])+'</label></td><td>'+t[2]+' min</td></tr>';}).join('')+'</table><h3>My checking symbols</h3>'+symTable(S.L),'magenta2'); },
exit:function(){ Q={}; var d=S.D&&S.D.exitDone&&!S.presenting; return slide('10','Exit Ticket','<p>'+(d?'Handed in. Read the notes under each question.':'On your own. One try.')+'</p>'+S.L.exit.map(function(q,i){return picks('ex'+i,q,{mode:'once',num:i+1});}).join('')+(S.presenting||S.ro||d?'':'<div class="btn-row"><button class="btn" id="exGo">Hand in my exit ticket</button></div>'),'sky'); },
done:function(){ var w=S.L.wk; return slide('✓','Lesson finished','<p class="inquiry">I can: '+esc(S.L.lo)+'</p>'+(S.presenting?'<p>Open your Week '+w+' reflection and choose your level on the rubric.</p>':weekState(w)==='open'?'<p>Now think about your learning this week.</p><div class="btn-row"><button class="btn" id="dnR">Go to my Week '+w+' reflection</button><button class="btn ghost" id="dnU">Back to unit</button></div>':'<div class="btn-row"><button class="btn" id="dnU">Back to unit</button></div>'),'teal'); }
};

/* exit ticket result as words, never a mark */
function exitWord(n,d){ if(!d||!d.exitDone) return null; var L=les(n),ok=L.exit.slice(0,3).filter(function(q,i){return +(d.answers||{})['pick_ex'+i]===q.answer;}).length; return ok===3?'Got it':ok===2?'Nearly':'Not yet'; }
function ew(w){ return w?'<span class="ew '+w.replace(' ','').toLowerCase()+'">'+w+'</span>':''; }

/* ================= pupil: weekly reflection ================= */
function openReflect(w){ store.getDoc(S.code,S.code2+'__W'+w).then(function(d){ S.R={wk:w,d:d||{code2:S.code2,kind:'reflect',ref:String(w),levels:[null,null,null],can:{},next:null,proof:'',help:false},had:!!d}; go('reflect'); }); }
var CAN=['','I need help','With a reminder','I can teach it'];
function vReflect(m){
  var R=S.R,d=R.d,w=UNIT.weeks.filter(function(x){return x.wk===R.wk;})[0],ro=weekState(R.wk)!=='open',tw=(S.t.weeks||{})[R.wk],syms=(LESSONS.filter(function(L){return L.wk===R.wk;})[0]).symbols,dis=ro?' disabled':'';
  m.innerHTML='<div class="stu-top"><button class="btn ghost sm" id="rB">Back to unit</button><b>Week '+w.wk+' reflection</b><span class="me">'+esc(S.code2)+'</span></div>'+(ro?'<p class="robar"><b>Read only.</b> This week is closed.</p>':'')+
  (tw?teacherReply(tw,syms):'')+
  slide('1','Where am I on the rubric?','<p>Read each row. Tap the box that sounds most like you this week. Be honest: this helps your teacher plan.</p>'+UNIT.rubric.map(function(r,ci){
    return '<fieldset class="rub"><legend>'+esc(r.name)+'</legend><div class="rubrow">'+LV.map(function(l,li){return '<button type="button" class="rb '+l+'" data-c="'+ci+'" data-l="'+l+'" aria-pressed="'+(d.levels[ci]===l)+'"'+dis+'><b>'+l+'</b><span>'+esc(r.me[li])+'</span></button>';}).join('')+'</div></fieldset>'; }).join(''),'magenta2')+
  slide('2','This week I can…',w.out.map(function(o){ return '<div class="can"><p>'+esc(UNIT.outcomes[o-1].can)+'</p><div class="seg" role="group">'+[1,2,3].map(function(v){return '<button type="button" data-o="'+o+'" data-v="'+v+'" aria-pressed="'+(d.can[o]===v)+'"'+dis+'>'+CAN[v]+'</button>';}).join('')+'</div></div>'; }).join(''),'teal')+
  slide('3','My proof and my next step','<label class="fld" for="rP">What did you do this week that shows your level? Use one question as proof.</label><textarea class="in" id="rP" maxlength="300"'+(ro?' readonly':'')+' placeholder="For example: I checked 6.4 × 4 = 25.6 to prove my answer.">'+esc(d.proof)+'</textarea><p class="fld">My next step (choose one symbol)</p><div class="syms">'+syms.map(function(s,i){return '<button type="button" data-s="'+i+'" aria-pressed="'+(d.next===i)+'"'+dis+'><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></button>';}).join('')+'</div>'+
    '<label class="helpme"><input type="checkbox" id="rH"'+(d.help?' checked':'')+dis+'> I would like help from my teacher</label><p class="muted">Don’t write your name here.</p>'+(ro?'':'<div class="btn-row"><button class="btn" id="rS">'+(R.had?'Save my changes':'Send to my teacher')+'</button></div>'),'gold2');
  on('rB',function(){ go('unit'); }); if(ro) return;
  function press(sel,b){ each(sel,function(x){x.setAttribute('aria-pressed','false');}); b.setAttribute('aria-pressed','true'); }
  each('.rb',function(b){ b.addEventListener('click',function(){ d.levels[+b.dataset.c]=b.dataset.l; press('.rb[data-c="'+b.dataset.c+'"]',b); }); });
  each('[data-o][data-v]',function(b){ b.addEventListener('click',function(){ d.can[b.dataset.o]=+b.dataset.v; press('[data-o="'+b.dataset.o+'"][data-v]',b); }); });
  each('[data-s]',function(b){ b.addEventListener('click',function(){ d.next=+b.dataset.s; press('[data-s]',b); }); });
  on('rP',function(){ d.proof=this.value; },'input'); on('rH',function(){ d.help=this.checked; },'change');
  on('rS',function(){ var b=this;
    if(d.levels.some(function(x){return !x;})) return toast('Choose a level in all three rubric rows.');
    if(w.out.some(function(o){return !d.can[o];})) return toast('Answer every “I can” line.');
    if(d.next==null) return toast('Choose one symbol for your next step.');
    if(!d.proof.trim()) return toast('Write one example as proof.');
    b.disabled=true; d.at=Date.now(); store.saveDoc(S.code,S.code2+'__W'+R.wk,d).then(function(){ toast('Sent to your teacher.'); go('progress'); }).catch(function(e){ b.disabled=false; toast('Not saved: '+esc(/locked|permission/.test((e.code||'')+e.message)?'this week is closed.':'check the internet and try again.')); }); });
}
function teacherReply(tw,syms){ return '<div class="reply"><b>From your teacher</b><span>'+(tw.levels||[]).map(function(l,i){return l?UNIT.rubric[i].name+' '+lvChip(l):'';}).filter(Boolean).join(' ')+'</span>'+(tw.sym!=null?'<p><b class="bigsym">'+esc(syms[tw.sym][0])+'</b> '+esc(syms[tw.sym][1])+'</p>':'')+(tw.note?'<p>'+esc(tw.note)+'</p>':'')+'</div>'; }

/* ================= progress page (pupil and teacher share it) ================= */
function progressHTML(code2,docs,t,te){
  var g=function(k){ return docs[code2+k]; };
  return '<div class="cover"><p><b>Learning intention</b> '+esc(UNIT.intention)+'</p></div>'+
  '<h2 class="sec">'+(te?'Rubric':'My rubric')+', week by week</h2><div class="scroll"><table class="track"><thead><tr><th>What we are learning</th>'+UNIT.weeks.map(function(w){return '<th>Week '+w.wk+'</th>';}).join('')+'<th>Test (AOL)</th></tr></thead><tbody>'+
  UNIT.rubric.map(function(r,ci){ return '<tr><th scope="row">'+esc(r.name)+'</th>'+UNIT.weeks.map(function(w){ var d=g('__W'+w.wk),tl=(((t.weeks||{})[w.wk]||{}).levels||[])[ci]; return '<td><div class="pair"><span>'+(te?'Student':'Me')+' '+lvChip(d&&d.levels[ci])+'</span><span>Teacher '+lvChip(tl)+'</span></div></td>'; }).join('')+'<td>'+lvChip((t.test||[])[ci],' big')+'</td></tr>'; }).join('')+'</tbody></table></div>'+
  '<h2 class="sec">Students will</h2><div class="outs">'+UNIT.outcomes.map(function(o){ var last=null,wk=null; UNIT.weeks.forEach(function(w){ var d=g('__W'+w.wk); if(d&&d.can&&d.can[o.n]){ last=d.can[o.n]; wk=w.wk; } });
    return '<div class="out v'+(last||0)+'"><p>'+esc(o.can)+'</p><b>'+(last?CAN[last]+' <small>Week '+wk+'</small>':'Not reflected on yet')+'</b></div>'; }).join('')+'</div>'+
  '<h2 class="sec">Lessons</h2><div class="lprog">'+LESSONS.map(function(L){ var d=g('__L'+L.n),st=stagesOf(L),p=d?(d.finished?100:Math.round(((d.far||0))/(st.length-1)*100)):0; return '<div><span class="ln">'+L.n+'</span><b>'+esc(L.short)+'</b><div class="barx"><i style="width:'+p+'%"></i></div><span>'+(d?(d.finished?'Finished':'Started'):'Not started')+'</span>'+(d&&d.tier&&d.cfuDone?'<span class="chip '+d.tier+'">'+TIERS[d.tier]+'</span>':'<span></span>')+'<span>'+(ew(exitWord(L.n,d))||'')+'</span></div>'; }).join('')+'</div>';
}
function vProgress(m){ m.innerHTML='<p class="loading">Loading…</p>'; myDocs().then(function(){ if(S.view!=='progress') return; m.innerHTML='<div class="stu-top"><button class="btn ghost sm" id="gB">Back to unit</button><b>My progress: '+esc(UNIT.title)+'</b><span class="me">'+esc(S.code2)+'</span></div>'+progressHTML(S.code2,S.docs,S.t); on('gB',function(){ go('unit'); }); }); }

/* ================= teacher ================= */
function vSignin(m){
  m.innerHTML=slide('T','Teacher sign in',DEMO?'<p>In the preview you go straight to a sample class. In the live app you sign in with an email and password, so students cannot change lessons.</p><div class="btn-row"><button class="btn" id="sD">Open the sample class</button></div>':
    '<form id="sF"><label class="fld" for="sE">Email</label><input class="in" id="sE" type="email" autocomplete="username" required><label class="fld" for="sP">Password</label><input class="in" id="sP" type="password" autocomplete="current-password" minlength="8" required><div class="fb" id="sM" role="alert"></div><div class="btn-row"><button class="btn" type="submit">Sign in</button><button class="btn ghost" type="button" id="sN">Create a teacher account</button></div></form>');
  on('sD',function(){ go('classes'); });
  function run(p){ p.then(function(){ go('classes'); }).catch(function(e){ var f=el('sM'); f.className='fb show no'; f.textContent=({'auth/email-already-in-use':'That email already has an account. Sign in instead.','auth/weak-password':'Use at least 8 characters.'})[e.code]||'That did not work. Check your email and password.'; }); }
  on('sF',function(e){ e.preventDefault(); run(store.signIn(el('sE').value,el('sP').value)); },'submit');
  on('sN',function(){ if(el('sF').reportValidity()) run(store.signUp(el('sE').value,el('sP').value)); });
}
function vClasses(m){
  m.innerHTML='<p class="loading">Loading your classes…</p>';
  store.myClasses().then(function(list){ if(DEMO&&list[0]&&(!S.cls||S.code2)) return openClass(list[0]); if(S.view!=='classes') return;
    m.innerHTML='<div class="pagehead"><h1>My classes</h1></div><div class="lrow">'+list.map(function(c){return '<button class="lcard open" data-c="'+esc(c.code)+'"><b>'+esc(c.label)+'</b><span class="lf">Class code '+esc(c.code)+'</span></button>';}).join('')+'</div>'+
    (DEMO?'':slide('+','Start a new class','<label class="fld" for="cL">Class label, for example 5A</label><input class="in" id="cL" maxlength="20" style="max-width:260px"><div class="btn-row"><button class="btn" id="cN">Create class</button></div>')+'<button class="btn ghost" id="cO">Sign out</button>');
    each('[data-c]',function(b){ b.addEventListener('click',function(){ openClass(list.filter(function(c){return c.code===b.dataset.c;})[0]); }); });
    on('cO',function(){ clearSubs(); S.cls=null; store.signOut().then(function(){ go(''); }); });
    on('cN',function(){ var l=el('cL').value.trim(); if(!l) return toast('Type a class label.'); var code='',a='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; for(var i=0;i<5;i++) code+=a[Math.floor(Math.random()*a.length)];
      var c={code:code,unit:'decimals',label:l,lessons:{},weeks:{},week:4,showAnswers:true,lockPaths:false,reopen:{},live:{on:false,lesson:1,upto:0}}; LESSONS.forEach(function(L){c.lessons[L.n]='hidden';}); UNIT.weeks.forEach(function(w){c.weeks[w.wk]='hidden';});
      store.createClass(c).then(function(){ openClass(c); }).catch(function(e){ toast('Could not create the class: '+esc(e.code||e.message)); }); });
  }).catch(function(e){ m.innerHTML='<p class="fb show no">Could not load your classes: '+esc(e.code||e.message)+'</p>'; });
}
function openClass(c){ clearSubs(); S.cls=c; S.code=c.code; S.code2=null; S.wk=c.week||4; S.docs={}; S.allT={};
  var re=function(){ if(({lessons:1,weekly:1,live:1,grid:1,pupil:1,cards:1})[S.view]&&!document.querySelector('#screen textarea:focus,#screen input[type=text]:focus,#screen details[open] select:focus')) keepOpen(render); };
  offs.push(store.watchClass(c.code,function(x){ S.cls=x; re(); })); offs.push(store.watchDocs(c.code,function(d){ S.docs=d; re(); })); offs.push(store.watchAllTeacher(c.code,function(t){ S.allT=t; re(); })); go('lessons'); }
function keepOpen(fn){ var o=[].map.call(document.querySelectorAll('details[data-k][open]'),function(d){return d.dataset.k;}),y=scrollY; fn(); o.forEach(function(k){ var d=document.querySelector('details[data-k="'+k+'"]'); if(d) d.open=true; }); window.scrollTo(0,y); }
function tabs(cur){ return '<div class="pagehead"><div><p class="hero-sub">'+esc(UNIT.title)+' · '+esc(S.cls.label)+'</p><h1>'+({lessons:'Lessons',weekly:'Weekly reflections',live:'Live lesson',grid:'Student progress',cards:'Code cards'})[cur]+'</h1></div><div class="cc"><small>Class code</small><b>'+esc(S.cls.code)+'</b></div></div><nav class="tabs" aria-label="Teacher pages">'+[['lessons','Lessons'],['weekly','Weekly reflections'],['live','Live lesson'],['grid','Student progress'],['cards','Code cards']].map(function(t){return '<button data-go="'+t[0]+'"'+(t[0]===cur?' aria-current="page"':'')+'>'+t[1]+'</button>';}).join('')+'<button data-go="classes" class="lite">'+(DEMO?'':'My classes')+'</button></nav>'; }
function wireTabs(){ each('[data-go]',function(b){ b.addEventListener('click',function(){ if(DEMO&&b.dataset.go==='classes') return; go(b.dataset.go); }); }); }
function patch(p){ Object.assign(S.cls,p); return store.saveClass(S.code,p).catch(function(e){ toast('Not saved: '+esc(e.code||e.message)); }); }
function pupils(){ var s={}; Object.keys(S.docs).forEach(function(k){ s[S.docs[k].code2]=1; }); roster().forEach(function(r){ s[r.code]=1; }); return Object.keys(s).sort(); }
function roster(){ try{ return JSON.parse(lsGet('roster-'+S.code)||'[]'); }catch(e){ return []; } }
function nm(c){ var r=roster().filter(function(x){return x.code===c;})[0]; return '<b>'+esc(r?r.name:c)+'</b>'+(r?' <small>'+esc(c)+'</small>':''); }
function saveTe(c,fn){ var t=JSON.parse(JSON.stringify(S.allT[c]||{})); fn(t); S.allT[c]=t; return store.saveTeacher(S.code,c,t).catch(function(e){ toast('Not saved: '+esc(e.code||e.message)); }); }
function segState(kind,id,cur){ return '<div class="seg s3" role="group" aria-label="Who can see this">'+['hidden','open','locked'].map(function(s){return '<button data-k="'+kind+'" data-id="'+id+'" data-s="'+s+'" class="'+s+'" aria-pressed="'+(s===cur)+'">'+STATE_LABEL[s]+'</button>';}).join('')+'</div>'; }

function vTLessons(m){
  var P=pupils();
  m.innerHTML=tabs('lessons')+UNIT.weeks.map(function(w){ return '<section class="wk"><h2>Week '+w.wk+' <small>'+esc(w.title)+'</small></h2><div class="tl">'+LESSONS.filter(function(L){return L.wk===w.wk;}).map(function(L){ var st=(S.cls.lessons||{})[L.n]||'hidden',ro=Object.keys(S.cls.reopen||{}).filter(function(c){return S.cls.reopen[c][L.n];}),fin=P.filter(function(c){var d=S.docs[c+'__L'+L.n];return d&&d.finished;}).length;
    return '<div class="tlr '+st+'"><span class="ln">'+L.n+'</span><div class="tlt"><b>'+esc(L.title)+'</b><small>'+(L.aol?'Keep hidden until the day of the test.':fin?fin+' of '+P.length+' students finished':'No one has finished yet')+(ro.length?' · Reopened for '+ro.map(esc).join(', '):'')+'</small></div>'+segState('lessons',L.n,st)+'<div class="acts"><button class="btn sm" data-pr="'+L.n+'">Display</button><button class="btn ghost sm" data-pl="'+L.n+'">Lesson plan</button>'+(st==='locked'||st==='hidden'?'<select class="in sm" data-re="'+L.n+'" aria-label="Reopen Lesson '+L.n+' for one student"><option value="">Reopen for…</option>'+P.map(function(c){return '<option value="'+esc(c)+'">'+esc(c)+(ro.indexOf(c)>=0?' (close again)':'')+'</option>';}).join('')+'</select>':'')+'</div></div>'; }).join('')+
    '<div class="tlr refl"><span class="ln r">R</span><div class="tlt"><b>Week '+w.wk+' reflection</b><small>Students choose their rubric level</small></div>'+segState('weeks',w.wk,(S.cls.weeks||{})[w.wk]||'hidden')+'<div class="acts"><button class="btn ghost sm" data-wk="'+w.wk+'">See replies</button></div></div></div></section>'; }).join('')+
    '<section class="wk"><h2>Settings</h2><label class="setl"><input type="checkbox" id="sA"'+(S.cls.showAnswers!==false?' checked':'')+'> Show correct answers in read-only lessons</label><label class="setl"><input type="checkbox" id="sL"'+(S.cls.lockPaths?' checked':'')+'> Stop students from changing their Ready, Steady or Go route</label></section>';
  wireTabs();
  each('[data-k][data-s]',function(b){ b.addEventListener('click',function(){ var o=Object.assign({},S.cls[b.dataset.k]); o[b.dataset.id]=b.dataset.s; var p={}; p[b.dataset.k]=o; patch(p); render(); }); });
  each('[data-pr]',function(b){ b.addEventListener('click',function(){ S.L=les(+b.dataset.pr); S.pi=0; S.showAns=false; go('present'); }); });
  each('[data-pl]',function(b){ b.addEventListener('click',function(){ S.L=les(+b.dataset.pl); go('plan'); }); });
  each('[data-wk]',function(b){ b.addEventListener('click',function(){ S.wk=+b.dataset.wk; go('weekly'); }); });
  each('[data-re]',function(b){ b.addEventListener('change',function(){ var c=b.value,n=b.dataset.re; if(!c) return; var r=JSON.parse(JSON.stringify(S.cls.reopen||{})); r[c]=r[c]||{}; if(r[c][n]) delete r[c][n]; else r[c][n]=true; toast(r[c][n]?'Lesson '+n+' is open for '+esc(c)+' only.':'Lesson '+n+' is closed again for '+esc(c)+'.'); patch({reopen:r}); render(); }); });
  on('sA',function(){ patch({showAnswers:this.checked}); },'change'); on('sL',function(){ patch({lockPaths:this.checked}); },'change');
}

/* compare what a student says with their exit tickets that week */
function weekLook(c,w){
  var ls=LESSONS.filter(function(L){return L.wk===w;}),ws=ls.map(function(L){return exitWord(L.n,S.docs[c+'__L'+L.n]);}),r=S.docs[c+'__W'+w],f=[],rank=9;
  var got=ws.filter(function(x){return x==='Got it';}).length,not=ws.filter(function(x){return x==='Not yet';}).length,done=ws.filter(Boolean).length;
  if(!r){ f.push('No reflection yet'); rank=3; }
  else { var op=r.levels[2]; if(r.help){ f.push('Asked for help'); rank=0; }
    if(/^E/.test(op||'')&&not){ f.push('Says '+op+', but an exit ticket says Not yet'); rank=Math.min(rank,1); }
    if(/^W/.test(op||'')&&done&&got===done){ f.push('Can do more than they think'); rank=Math.min(rank,2); }
    if(!r.help&&/^W1/.test(r.levels.join(''))){ rank=Math.min(rank,1); } }
  return {ls:ls,ws:ws,r:r,f:f,rank:rank};
}
function vTWeekly(m){
  var w=S.wk,P=pupils(),X=P.map(function(c){var o=weekLook(c,w);o.c=c;return o;}).sort(function(a,b){return a.rank-b.rank||(a.c<b.c?-1:1);}),R=X.filter(function(x){return x.r;}),W=UNIT.weeks.filter(function(x){return x.wk===w;})[0],syms=LESSONS.filter(function(L){return L.wk===w;})[0].symbols;
  m.innerHTML=tabs('weekly')+'<div class="seg wks" role="group" aria-label="Week">'+UNIT.weeks.map(function(x){return '<button data-w="'+x.wk+'" aria-pressed="'+(x.wk===w)+'">Week '+x.wk+'</button>';}).join('')+'</div>'+
  (R.length?'<p class="lead"><b>'+R.length+' of '+P.length+'</b> students have reflected. <b>'+R.filter(function(x){return x.r.help;}).length+'</b> asked for help.</p><div class="dist">'+UNIT.rubric.map(function(r,ci){ return '<div><b>'+esc(r.name)+'</b><div class="db">'+LV.map(function(l){ var n=R.filter(function(x){return x.r.levels[ci]===l;}).length; return n?'<span class="lvb '+l+'" style="flex:'+n+'" title="'+n+' chose '+l+'">'+l+' <em>'+n+'</em></span>':''; }).join('')+'</div></div>'; }).join('')+'</div>':'<p class="lead">No reflections for Week '+w+' yet.'+((S.cls.weeks||{})[w]!=='open'?' This week is '+STATE_LABEL[(S.cls.weeks||{})[w]||'hidden'].toLowerCase()+' for students. Open it on the Lessons page.':'')+'</p>')+
  '<div class="rows">'+X.map(function(x){ var t=((S.allT[x.c]||{}).weeks||{})[w]||{},r=x.r;
    return '<details class="prow" data-k="w-'+esc(x.c)+'"><summary><span class="who">'+nm(x.c)+'</span><span class="lvs">'+(r?r.levels.map(function(l){return lvChip(l);}).join(''):'')+'</span><span class="flags">'+x.f.map(function(f){return '<em class="'+(/help|but/.test(f)?'hot':/more/.test(f)?'up':'')+'">'+esc(f)+'</em>';}).join('')+(t.at?'<em class="ok">Replied</em>':'')+'</span></summary><div class="pbody">'+
    '<table class="ctable cmp"><thead><tr><th>Rubric</th><th>Student says</th><th>You say</th></tr></thead><tbody>'+UNIT.rubric.map(function(rr,ci){ var li=r?LV.indexOf(r.levels[ci]):-1; return '<tr><td><b>'+esc(rr.name)+'</b></td><td>'+(r?lvChip(r.levels[ci])+' <small>'+esc(rr.me[li])+'</small>':'–')+'</td><td><select class="in sm" data-tl="'+esc(x.c)+'" data-ci="'+ci+'" aria-label="Your level for '+esc(rr.name)+'"><option value="">–</option>'+LV.map(function(l,i){return '<option'+((t.levels||[])[ci]===l?' selected':'')+' title="'+esc(rr.t[i])+'">'+l+'</option>';}).join('')+'</select></td></tr>'; }).join('')+'</tbody></table>'+
    (r?'<div class="cans">'+W.out.map(function(o){return '<p class="v'+(r.can[o]||0)+'"><b>'+(CAN[r.can[o]]||'–')+'</b> '+esc(UNIT.outcomes[o-1].can)+'</p>';}).join('')+'</div><p><b>Proof:</b> '+esc(r.proof)+'</p><p><b>Chosen next step:</b> <b class="bigsym">'+esc(syms[r.next][0])+'</b> '+esc(syms[r.next][1])+'</p>':'')+
    '<p class="exl"><b>Exit tickets:</b> '+x.ls.map(function(L,i){return 'Lesson '+L.n+' '+(ew(x.ws[i])||'<small>not done</small>');}).join(' ')+'</p>'+
    '<div class="rep"><p class="fld">Your symbol</p><div class="seg">'+syms.map(function(s,i){return '<button data-sy="'+esc(x.c)+'" data-i="'+i+'" title="'+esc(s[1])+'" aria-pressed="'+(t.sym===i)+'">'+esc(s[0])+'</button>';}).join('')+'</div><label class="fld" for="n-'+esc(x.c)+'">Short note (no names)</label><textarea class="in" id="n-'+esc(x.c)+'" maxlength="240">'+esc(t.note||'')+'</textarea><div class="btn-row"><button class="btn sm" data-sv="'+esc(x.c)+'">Send reply</button><button class="btn ghost sm" data-pu="'+esc(x.c)+'">Whole unit</button></div></div></div></details>'; }).join('')+(P.length?'':'<p class="empty">No students have joined yet.</p>')+'</div>';
  wireTabs(); each('[data-w]',function(b){ b.addEventListener('click',function(){ S.wk=+b.dataset.w; render(); }); });
  var dr={}; function D(c){ return dr[c]=dr[c]||JSON.parse(JSON.stringify(((S.allT[c]||{}).weeks||{})[w]||{})); }
  each('[data-tl]',function(s){ s.addEventListener('change',function(){ var d=D(s.dataset.tl); d.levels=d.levels||[null,null,null]; d.levels[+s.dataset.ci]=s.value||null; }); });
  each('[data-sy]',function(b){ b.addEventListener('click',function(){ var d=D(b.dataset.sy); d.sym=+b.dataset.i; each('[data-sy="'+b.dataset.sy+'"]',function(x){x.setAttribute('aria-pressed',x===b);}); }); });
  each('[data-sv]',function(b){ b.addEventListener('click',function(){ var c=b.dataset.sv,d=D(c); d.note=el('n-'+c).value.trim(); d.at=Date.now(); el('n-'+c).blur(); saveTe(c,function(t){ t.weeks=t.weeks||{}; t.weeks[w]=d; }).then(function(){ toast('Reply sent to '+esc(c)+'.'); keepOpen(render); }); }); });
  each('[data-pu]',function(b){ b.addEventListener('click',function(){ S.pu=b.dataset.pu; go('pupil'); }); });
}
function vTGrid(m){ var P=pupils();
  m.innerHTML=tabs('grid')+'<p class="lead">Each box shows the student’s own level, then yours. Tap a code to open the whole unit.</p><div class="scroll"><table class="track grid"><thead><tr><th rowspan="2">Student</th>'+UNIT.weeks.map(function(w){return '<th colspan="3">Week '+w.wk+'</th>';}).join('')+'<th colspan="3">Test (AOL)</th></tr><tr>'+[0,1,2,3].map(function(){return '<th>Part of a whole</th><th>Read and compare</th><th>Four operations</th>';}).join('')+'</tr></thead><tbody>'+P.map(function(c){ var t=S.allT[c]||{}; return '<tr><th scope="row"><button class="linkb" data-pu="'+esc(c)+'">'+nm(c)+'</button></th>'+UNIT.weeks.map(function(w){ var d=S.docs[c+'__W'+w.wk],tl=((t.weeks||{})[w.wk]||{}).levels||[]; return [0,1,2].map(function(ci){return '<td>'+lvChip(d&&d.levels[ci])+lvChip(tl[ci],' t')+'</td>';}).join(''); }).join('')+[0,1,2].map(function(ci){return '<td>'+lvChip((t.test||[])[ci],' t')+'</td>';}).join('')+'</tr>'; }).join('')+'</tbody></table></div><p class="key">'+lvChip('M')+' student’s own level '+lvChip('M',' t')+' your level</p>';
  wireTabs(); each('[data-pu]',function(b){ b.addEventListener('click',function(){ S.pu=b.dataset.pu; go('pupil'); }); }); }
function vTPupil(m){ var c=S.pu; if(!c) return go('grid'); var t=S.allT[c]||{};
  m.innerHTML='<div class="stu-top noprint"><button class="btn ghost sm" id="pB">Back</button><b>'+nm(c)+'</b><span class="sp"></span>'+(DEMO?'':'<button class="btn sm" id="pP">Print</button>')+'</div><div class="pagehead"><div><p class="hero-sub">'+esc(UNIT.sub)+' · '+esc(S.cls.label)+'</p><h1>'+esc(UNIT.title)+': '+esc(c)+'</h1></div></div>'+progressHTML(c,S.docs,t,true)+
  '<section class="wk noprint"><h2>Your decisions for '+esc(c)+'</h2><div class="dec"><div><h3>Test (AOL) level</h3>'+UNIT.rubric.map(function(r,ci){return '<label class="lrowx"><span>'+esc(r.name)+'</span><select class="in sm" data-te="'+ci+'"><option value="">–</option>'+LV.map(function(l){return '<option'+((t.test||[])[ci]===l?' selected':'')+'>'+l+'</option>';}).join('')+'</select></label>';}).join('')+'</div><div><h3>You Do route</h3>'+LESSONS.filter(function(L){return L.youdo;}).map(function(L){return '<label class="lrowx"><span>'+L.n+'. '+esc(L.short)+'</span><select class="in sm" data-ti="'+L.n+'"><option value="">Student’s own</option>'+Object.keys(TIERS).map(function(x){return '<option value="'+x+'"'+((t.tiers||{})[L.n]===x?' selected':'')+'>'+TIERS[x]+'</option>';}).join('')+'</select></label>';}).join('')+'</div></div></section>';
  on('pB',function(){ go('grid'); }); on('pP',function(){ window.print(); });
  each('[data-te]',function(s){ s.addEventListener('change',function(){ saveTe(c,function(t){ t.test=t.test||[null,null,null]; t.test[+s.dataset.te]=s.value||null; }).then(render); }); });
  each('[data-ti]',function(s){ s.addEventListener('change',function(){ saveTe(c,function(t){ t.tiers=t.tiers||{}; if(s.value) t.tiers[s.dataset.ti]=s.value; else delete t.tiers[s.dataset.ti]; }).then(function(){ toast('Saved.'); }); }); });
}
function vTLive(m){ var v=S.cls.live||{on:false,lesson:1,upto:0},L=les(v.lesson||1),st=stagesOf(L),P=pupils();
  m.innerHTML=tabs('live')+'<div class="livep"><label>Lesson <select class="in sm" id="vL">'+LESSONS.map(function(x){return '<option value="'+x.n+'"'+(x.n===L.n?' selected':'')+'>'+x.n+'. '+esc(x.short)+'</option>';}).join('')+'</select></label><button class="btn'+(v.on?' ghost':'')+'" id="vO">'+(v.on?'Stop leading the class':'Lead this lesson')+'</button><button class="btn sky" id="vD">Display</button></div>'+
  (v.on?'<p class="lead">Students in class can go as far as <b>'+ALL_STAGES[st[v.upto]]+'</b>. Students at home work at their own pace.</p><div class="steps">'+st.map(function(s,i){return '<button class="step-dot'+(i<=v.upto?' done':'')+'" data-u="'+i+'">'+ALL_STAGES[s]+'</button>';}).join('')+'</div>'+(v.upto<st.length-1?'<button class="btn" id="vN">Release '+ALL_STAGES[st[v.upto+1]]+'</button>':''):'<p class="lead">Everyone works at their own pace. Lead the lesson to release one part at a time.</p>')+
  '<div class="lprog live">'+P.map(function(c){ var d=S.docs[c+'__L'+L.n]; return '<div><span class="who">'+nm(c)+'</span><b>'+(d?(d.finished?'Finished':ALL_STAGES[d.stage]):'Not started')+'</b><div class="barx"><i style="width:'+(d?Math.round((d.finished?1:(d.far||0)/(st.length-1))*100):0)+'%"></i></div>'+(d&&d.cfuDone?'<span class="chip '+d.tier+'">'+TIERS[d.tier]+'</span>':'<span></span>')+'<span>'+(ew(exitWord(L.n,d))||'')+'</span></div>'; }).join('')+'</div>';
  wireTabs(); function set(p){ patch({live:Object.assign({},v,p)}); render(); }
  on('vL',function(){ set({lesson:+this.value,on:false,upto:0}); },'change');
  on('vO',function(){ if(!v.on&&(S.cls.lessons||{})[L.n]!=='open'){ var o=Object.assign({},S.cls.lessons); o[L.n]='open'; patch({lessons:o}); toast('Lesson '+L.n+' is now open.'); } set({on:!v.on,upto:0,lesson:L.n}); }); on('vN',function(){ set({upto:v.upto+1}); });
  each('[data-u]',function(b){ b.addEventListener('click',function(){ set({upto:+b.dataset.u}); }); }); on('vD',function(){ S.L=L; S.pi=v.on?v.upto:0; S.showAns=false; go('present'); });
}
function vPresent(m){ var L=S.L; if(!L) return go('lessons'); var st=stagesOf(L); S.presenting=true;
  m.innerHTML='<div class="cv-top"><button class="btn ghost sm lt" id="xX">Close</button><b>Lesson '+L.n+': '+esc(L.title)+'</b><span class="sp"></span><span>Class code <b class="gold">'+esc(S.code)+'</b></span></div><div class="present-ctrl"><button class="btn sm" id="xP"'+(S.pi?'':' disabled')+'>Back</button><span class="present-now">'+ALL_STAGES[st[S.pi]]+'</span><button class="btn sky sm" id="xA">'+(S.showAns?'Hide answers':'Show answers')+'</button><button class="btn sm" id="xN"'+(S.pi<st.length-1?'':' disabled')+'>Next</button></div><div class="present-stage" id="pst"></div>';
  Q={}; el('pst').innerHTML=ST[st[S.pi]](); wire(st[S.pi]);
  function mv(d){ S.pi+=d; S.showAns=false; render(true); } on('xP',function(){ mv(-1); }); on('xN',function(){ mv(1); }); on('xA',function(){ S.showAns=!S.showAns; render(); }); on('xX',function(){ S.presenting=false; go('lessons'); }); }
function vTPlan(m){ var L=S.L; if(!L) return go('lessons'); S.presenting=false;
  m.innerHTML='<div class="stu-top noprint"><button class="btn ghost sm" id="lpB">Back to lessons</button><span class="sp"></span>'+(DEMO?'':'<button class="btn sm" id="lpP">Print</button>')+'</div><div class="pagehead"><div><p class="hero-sub">Week '+L.wk+', Lesson '+L.no+'</p><h1>'+esc(L.title)+'</h1></div></div>'+
  '<p class="inquiry">'+esc(L.lo)+'</p><div class="kud"><div class="k know"><b>Unit outcomes</b>'+L.out.map(function(o){return '<p>'+esc(UNIT.outcomes[o-1].full)+'</p>';}).join('')+'</div><div class="k und"><b>Rubric focus</b>'+L.crit.map(function(c){return '<p>'+esc(UNIT.rubric[c].name)+'</p>';}).join('')+'</div><div class="k do"><b>Watch for</b>'+L.mistakes.slice(0,2).map(function(x){return '<p>'+esc(x.q)+': '+esc(x.why)+'</p>';}).join('')+(L.mistakes.length?'':'<p>'+esc(L.know[4])+'</p>')+'</div></div>'+
  '<table class="ctable planx"><thead><tr><th>Time</th><th>Stage</th><th>Teacher</th><th>Students</th></tr></thead><tbody>'+L.plan.map(function(r){return '<tr><td>'+r[0]+' min</td><td><b>'+esc(r[1])+'</b></td><td>'+esc(r[2])+'</td><td>'+esc(r[3])+'</td></tr>';}).join('')+'</tbody></table>';
  on('lpB',function(){ go('lessons'); }); on('lpP',function(){ window.print(); }); }
function vTCards(m){ var r=roster();
  m.innerHTML=tabs('cards')+'<p class="lead">Names stay on this device and on your printout. Only the codes go online.</p>'+(DEMO?'<p class="notice">In the live app you paste your class list here and print one card per student.</p>':'<label class="fld" for="kN">Class list, one student per line</label><textarea class="in" id="kN" style="min-height:140px">'+esc(r.map(function(x){return x.name;}).join('\n'))+'</textarea><div class="btn-row noprint"><button class="btn" id="kG">Make codes</button>'+(r.length?'<button class="btn sky" id="kP">Print cards</button>':'')+'</div>')+
  '<div class="cards">'+r.map(function(x){return '<div class="pcard"><small>'+esc(UNIT.title)+' · class code</small><b>'+esc(S.code)+'</b><small>Your code</small><b class="big">'+esc(x.code)+'</b><span>'+esc(x.name)+'</span></div>';}).join('')+'</div>';
  wireTabs(); on('kP',function(){ window.print(); });
  on('kG',function(){ var W='FOX OWL BEE ELK CUB RAY JAY YAK KOI ANT BAT CAT DOE EEL GNU HEN IBIS KIT LARK MOLE NEWT ORCA QUAIL ROBIN SEAL TERN VOLE WREN'.split(' '),tk={},by={}; r.forEach(function(x){tk[x.code]=1;by[x.name.toLowerCase()]=x.code;}); pupils().forEach(function(c){tk[c]=1;});
    var l=el('kN').value.split('\n').map(function(s){return s.trim();}).filter(Boolean).map(function(n){ var c=by[n.toLowerCase()]; while(!c||(!by[n.toLowerCase()]&&tk[c])) c=W[Math.floor(Math.random()*W.length)]+'-'+(10+Math.floor(Math.random()*90)); tk[c]=1; return {name:n,code:c}; }); lsSet('roster-'+S.code,JSON.stringify(l)); render(); }); }

/* ================= start ================= */
function boot(){ store=DEMO?DemoStore():FireStore(firebaseConfig); 
  store.ready().then(function(){ if(location.hash&&location.hash!=='#join') history.replaceState(null,'',location.pathname+location.search); render(); });
  if(DEMO){ var b=document.createElement('button'); b.className='theme-toggle'; b.textContent='Reset sample class'; b.onclick=function(){ store.reset(); clearSubs(); S.cls=null; S.code2=null; S.L=null; go(''); toast('The sample class is back to the start.'); }; document.querySelector('.brand').appendChild(b); } }
boot();
