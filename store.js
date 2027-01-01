/* Two stores with the same methods. FireStore = the live app. DemoStore = sample class in this browser only. */
var DEMO = !!window.DEMO_MODE || /[?&]demo/.test(location.search);
var LS = 'mu-';
function lsGet(k){ try{ return localStorage.getItem(LS+k); }catch(e){ return null; } }
function lsSet(k,v){ try{ v==null?localStorage.removeItem(LS+k):localStorage.setItem(LS+k,v); }catch(e){} }

/* A lesson or a reflection week can be saved only while it is open, or reopened for that pupil. */
function canSave(cls, kind, id, code2){
  if(!cls) return false;
  var st = kind==='lesson' ? (cls.lessons||{})[id] : (cls.weeks||{})[id];
  if(st==='open') return true;
  return kind==='lesson' && !!(((cls.reopen||{})[code2]||{})[id]);
}

function DemoStore(){
  var db=null, subs=[];
  try{ db=JSON.parse(lsGet('demo')||'null'); }catch(e){}
  if(!db||!db.cards){ db=demoData(); }
  function demoOpen(n,k){ var r=k.split('-')[1],c=Object.keys(db.cards).filter(function(x){return x.split('-')[0]===r;})[0]; return canSave(db.cls,'lesson',n,c); }
  function save(){ lsSet('demo',JSON.stringify(db)); }
  function fire(){ subs.slice().forEach(function(f){ f(); }); }
  function sub(f){ subs.push(f); setTimeout(f,0); return function(){ subs=subs.filter(function(x){return x!==f;}); }; }
  function cp(o){ return o==null?null:JSON.parse(JSON.stringify(o)); }
  return {
    ready:function(){ return Promise.resolve(); },
    teacher:function(){ return {uid:'demo'}; },
    signIn:function(){ return Promise.resolve(); }, signUp:function(){ return Promise.resolve(); }, signOut:function(){ return Promise.resolve(); },
    myClasses:function(){ return Promise.resolve([cp(db.cls)]); },
    createClass:function(c){ return Promise.reject(new Error('The preview has one sample class.')); },
    getClass:function(code){ return Promise.resolve(code===db.cls.code?cp(db.cls):null); },
    saveClass:function(code,p){ Object.assign(db.cls,cp(p)); save(); fire(); return Promise.resolve(); },
    watchClass:function(code,cb){ return sub(function(){ cb(cp(db.cls)); }); },
    getDoc:function(code,id){ return Promise.resolve(cp(db.docs[id])); },
    saveDoc:function(code,id,d){
      if(d.kind!=='join' && !canSave(db.cls,d.kind,d.ref,d.code2)) return Promise.reject(new Error('locked'));
      db.docs[id]=cp(d); save(); fire(); return Promise.resolve(); },
    watchDocs:function(code,cb){ return sub(function(){ cb(cp(db.docs)); }); },
    watchTeacher:function(code,code2,cb){ return sub(function(){ cb(cp(db.teacher[code2]||{})); }); },
    watchAllTeacher:function(code,cb){ return sub(function(){ cb(cp(db.teacher)); }); },
    saveTeacher:function(code,code2,d){ db.teacher[code2]=cp(d); save(); fire(); return Promise.resolve(); },
    join:function(code,c){ return db.cards[c]?Promise.resolve():Promise.reject(new Error('nocard')); },
    getCards:function(){ return Promise.resolve(cp(db.cards)); }, saveCards:function(code,o){ Object.assign(db.cards,cp(o)); save(); return Promise.resolve(); },
    saveWork:function(code,k,d){ if(!canSave(db.cls,'lesson',d.ref,d.code2)) return Promise.reject(new Error('locked')); db.work[k]=cp(d); save(); return Promise.resolve(); },
    getWork:function(code,k){ return Promise.resolve(cp(db.work[k])); }, delWork:function(code,k){ delete db.work[k]; save(); return Promise.resolve(); },
    savePair:function(code,k,d){ if(!demoOpen(d.ref,k)) return Promise.reject(new Error('locked')); db.pairs[k]=cp(d); save(); fire(); return Promise.resolve(); },
    watchPair:function(code,k,cb){ return sub(function(){ cb(cp(db.pairs[k])); }); },
    saveRally:function(code,k,d){ db.rally[k]=cp(d); save(); fire(); return Promise.resolve(); },
    watchRally:function(code,k,cb){ return sub(function(){ cb(cp(db.rally[k])); }); },
    saveRWork:function(code,k,d){ db.rwork[k]=cp(d); save(); return Promise.resolve(); }, getRWork:function(code,k){ return Promise.resolve(cp(db.rwork[k])); }, delRWork:function(code,k){ delete db.rwork[k]; save(); return Promise.resolve(); },
    listRally:function(code,n){ function f(o){ var r={}; Object.keys(o).forEach(function(k){ if(k.split('-')[0]===String(n)) r[k]=cp(o[k]); }); return r; } return Promise.resolve({pairs:f(db.pairs),rally:f(db.rally)}); },
    reset:function(){ db=demoData(); save(); fire(); }
  };
}

function FireStore(cfg){
  firebase.initializeApp(cfg);
  var au=firebase.auth(), fs=firebase.firestore();
  var C=function(code){ return fs.collection('unitClasses').doc(code); };
  function anon(){ return au.currentUser?Promise.resolve():au.signInAnonymously(); }
  function mapSnap(s){ var o={}; s.forEach(function(d){ o[d.id]=d.data(); }); return o; }
  function put(code,c,k,d){ return C(code).collection(c).doc(k).set(d); }
  function one(code,c,k){ return C(code).collection(c).doc(k).get().then(function(d){ return d.exists?d.data():null; }); }
  function look(code,c,k,cb){ return C(code).collection(c).doc(k).onSnapshot(function(d){ cb(d.exists?d.data():null); },function(){ cb(null); }); }
  var err=function(e){ toast('Could not load: '+esc(e.code||e.message)); };
  return {
    ready:function(){ return new Promise(function(r){ var off=au.onAuthStateChanged(function(){ off(); r(); }); }); },
    teacher:function(){ return au.currentUser&&!au.currentUser.isAnonymous?au.currentUser:null; },
    signIn:function(e,p){ return au.signInWithEmailAndPassword(e,p); },
    signUp:function(e,p){ return au.createUserWithEmailAndPassword(e,p); },
    signOut:function(){ return au.signOut(); },
    myClasses:function(){ return fs.collection('unitClasses').where('owner','==',au.currentUser.uid).get().then(function(s){ return s.docs.map(function(d){return d.data();}); }); },
    createClass:function(c){ c.owner=au.currentUser.uid; return C(c.code).set(c); },
    getClass:function(code){ return anon().then(function(){ return C(code).get(); }).then(function(d){ return d.exists?d.data():null; }); },
    saveClass:function(code,p){ return C(code).update(p); },
    watchClass:function(code,cb){ return C(code).onSnapshot(function(d){ if(d.exists) cb(d.data()); },err); },
    getDoc:function(code,id){ return C(code).collection('students').doc(id).get().then(function(d){ return d.exists?d.data():null; }); },
    saveDoc:function(code,id,d){ return C(code).collection('students').doc(id).set(d); },
    watchDocs:function(code,cb){ return C(code).collection('students').onSnapshot(function(s){ cb(mapSnap(s)); },err); },
    watchTeacher:function(code,code2,cb){ return C(code).collection('teacher').doc(code2).onSnapshot(function(d){ cb(d.exists?d.data():{}); },err); },
    watchAllTeacher:function(code,cb){ return C(code).collection('teacher').onSnapshot(function(s){ cb(mapSnap(s)); },err); },
    saveTeacher:function(code,code2,d){ return C(code).collection('teacher').doc(code2).set(d); },
    join:function(code,c){ return C(code).collection('members').doc(au.currentUser.uid).set({code2:c,at:Date.now()}); },
    getCards:function(code){ return C(code).collection('cards').get().then(mapSnap); },
    saveCards:function(code,o){ var b=fs.batch(); Object.keys(o).forEach(function(k){ b.set(C(code).collection('cards').doc(k),o[k]); }); return b.commit(); },
    saveWork:function(code,k,d){ return put(code,'work',k,d); }, getWork:function(code,k){ return one(code,'work',k); }, delWork:function(code,k){ return C(code).collection('work').doc(k).delete(); },
    savePair:function(code,k,d){ return put(code,'pairs',k,d); }, watchPair:function(code,k,cb){ return look(code,'pairs',k,cb); },
    saveRally:function(code,k,d){ return put(code,'rally',k,d); }, watchRally:function(code,k,cb){ return look(code,'rally',k,cb); },
    saveRWork:function(code,k,d){ return put(code,'rallywork',k,d); }, getRWork:function(code,k){ return one(code,'rallywork',k); }, delRWork:function(code,k){ return C(code).collection('rallywork').doc(k).delete(); },
    listRally:function(code,n){ function f(c){ return C(code).collection(c).where('ref','==',String(n)).get().then(mapSnap); } return Promise.all([f('pairs'),f('rally')]).then(function(r){ return {pairs:r[0],rally:r[1]}; }); }
  };
}

/* ---------- sample class for the preview (invented pupils, codes only) ---------- */
function demoData(){
  var cls={code:'DEMO5',unit:'decimals',label:'Sample class',lessons:{1:'locked',2:'open',3:'open',4:'open',5:'hidden',6:'hidden',7:'hidden'},
    weeks:{4:'open',5:'open',6:'hidden'},week:4,showAnswers:true,lockPaths:false,reopen:{},live:{on:false,lesson:3,upto:0},cards:true,rolls:['01','02','03','04','05','06','07','08']};
  var P=[['01-FXK','go','E1','M','E1',[4,4,4]],['02-WLB','steady','M','M','M',[4,3,4]],['03-BMZ','ready','W2','W1','W2',[2,3,1]],['04-LKT','steady','E1','E1','E1',[1,2,1]],
    ['05-RYD','go','E2','E1','M',[4,4,4]],['06-KVN','steady','M','W2','W2',[4,4,4]],['07-JYP','ready','W2','M','W2',[3,2,null]],['08-NTG','steady',null,null,null,[3,null,null]]];
  var docs={},teacher={},t=Date.now()-86400000;
  P.forEach(function(p){
    docs[p[0]+'__me']={code2:p[0],kind:'join',ref:'me',at:t};
    p[5].forEach(function(k,i){ if(k==null) return; var L=LESSONS[i],a={};
      L.exit.forEach(function(q,qi){ a['pick_ex'+qi]=String(qi<k?q.answer:(q.answer+1)%4); });
      docs[p[0]+'__L'+(i+1)]={code2:p[0],kind:'lesson',ref:String(i+1),stage:'done',far:9,answers:a,tier:p[1],check:p[1],exitDone:true,cfuDone:true,finished:true,at:t};
    });
    if(p[2]) docs[p[0]+'__W4']={code2:p[0],kind:'reflect',ref:'4',levels:[p[2],p[3],p[4]],can:{3:p[2][0]==='W'?1:3,4:2,5:p[4]==='W2'?1:2},next:p[2][0]==='W'?0:4,proof:p[0]==='01-FXK'?'I checked 78.05 ÷ 14 by multiplying back.':p[0]==='03-BMZ'?'I still move the point the wrong way.':'I estimated before every question.',help:p[0]==='03-BMZ'||p[0]==='06-KVN',at:t};
  });
  teacher['01-FXK']={weeks:{4:{levels:['E1','E1','E1'],sym:2,note:'Next: explain why your check works.'}}};
  /* sample working, drawn here so no real student's page is used */
  function pg(lines){ var c=document.createElement('canvas'); c.width=700; c.height=90+lines.length*74; var x=c.getContext('2d'); x.fillStyle='#fdfdf8'; x.fillRect(0,0,c.width,c.height); x.strokeStyle='#cfe0ee'; for(var g=0;g<c.width;g+=37){ x.beginPath(); x.moveTo(g,0); x.lineTo(g,c.height); x.stroke(); } for(g=0;g<c.height;g+=37){ x.beginPath(); x.moveTo(0,g); x.lineTo(c.width,g); x.stroke(); } x.fillStyle='#26336b'; x.font='46px "Segoe Print","Bradley Hand","Comic Sans MS",cursive'; lines.forEach(function(l,i){ x.save(); x.translate(50,84+i*74); x.rotate((i%2?1:-1)*.008); x.fillText(l,0,0); x.restore(); }); return c.toDataURL('image/jpeg',.6); }
  var cards={},work={},rw={}; P.forEach(function(p){ cards[p[0]]={roll:p[0].slice(0,2)}; });
  function wk(c,n,id,v,img,more){ var a=docs[c+'__L'+n].answers; a[id]=v; a[id+'_c']=1; a[id+'_n']=1; if(img){ a['w_'+id]=t; work[c+'__'+n+'__'+id]={code2:c,ref:String(n),q:id,img:img,at:t}; } Object.assign(a,more||{}); }
  wk('03-BMZ',2,'yd_r0','6.8',pg(['68 ÷ 10','EST: about 7','6 tens → ones','8 ones → tenths','= 6.8'])); wk('03-BMZ',2,'yd_r1','34.5',pg(['345 ÷ 100','3 4 5 → 34.5','moved 1 place']),{yd_r1_h:1}); wk('03-BMZ',2,'yd_r2','0.24');
  wk('02-WLB',2,'yd_s0','0.562',pg(['56.2 ÷ 100','EST: less than 1','= 0.562'])); wk('05-RYD',2,'yd_g0','100');
  wk('02-WLB',3,'rcB0','1.4',null); wk('02-WLB',3,'rcB1','3.24',null);
  var i0=pg(['8.4 ÷ 6','EST: 8 ÷ 6 is about 1','8 ÷ 6 = 1 r 2','24 tenths ÷ 6 = 4','= 1.4']); docs['02-WLB__L3'].answers.w_rcB0=t; work['02-WLB__3__rcB0']={code2:'02-WLB',ref:'3',q:'rcB0',img:i0,at:t}; rw['3-02-0']={ref:'3',img:i0,at:t}; docs['02-WLB__L3'].answers.rp='01';
  var pairs={'3-02':{ref:'3',partner:'01',at:t}},rally={'3-02':{ref:'3',ans:{0:{v:'1.4',w:t},1:{v:'3.24',w:0}},given:{0:{sym:2,note:'I like how you wrote your estimate first.',at:t}},at:t}};
  teacher['01-FXK'].work={2:{yd_g0:{sym:0,note:'Tell me how many places each digit moved.',at:t}}};
  return {cls:cls,docs:docs,teacher:teacher,cards:cards,work:work,pairs:pairs,rally:rally,rwork:rw};
}
