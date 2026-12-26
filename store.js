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
  if(!db){ db=demoData(); }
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
    reset:function(){ db=demoData(); save(); fire(); }
  };
}

function FireStore(cfg){
  firebase.initializeApp(cfg);
  var au=firebase.auth(), fs=firebase.firestore();
  var C=function(code){ return fs.collection('unitClasses').doc(code); };
  function anon(){ return au.currentUser?Promise.resolve():au.signInAnonymously(); }
  function mapSnap(s){ var o={}; s.forEach(function(d){ o[d.id]=d.data(); }); return o; }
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
    saveTeacher:function(code,code2,d){ return C(code).collection('teacher').doc(code2).set(d); }
  };
}

/* ---------- sample class for the preview (invented pupils, codes only) ---------- */
function demoData(){
  var cls={code:'DEMO5',unit:'decimals',label:'Sample class',lessons:{1:'locked',2:'open',3:'open',4:'open',5:'hidden',6:'hidden',7:'hidden'},
    weeks:{4:'open',5:'open',6:'hidden'},week:4,showAnswers:true,lockPaths:false,reopen:{},live:{on:false,lesson:3,upto:0}};
  var P=[['FOX-42','go','E1','M','E1',[4,4,4]],['OWL-17','steady','M','M','M',[4,3,4]],['BEE-63','ready','W2','W1','W2',[2,3,1]],['ELK-28','steady','E1','E1','E1',[1,2,1]],
    ['RAY-55','go','E2','E1','M',[4,4,4]],['KOI-31','steady','M','W2','W2',[4,4,4]],['JAY-90','ready','W2','M','W2',[3,2,null]],['ANT-74','steady',null,null,null,[3,null,null]]];
  var docs={},teacher={},t=Date.now()-86400000;
  P.forEach(function(p){
    docs[p[0]+'__me']={code2:p[0],kind:'join',ref:'me',at:t};
    p[5].forEach(function(k,i){ if(k==null) return; var L=LESSONS[i],a={};
      L.exit.forEach(function(q,qi){ a['pick_ex'+qi]=String(qi<k?q.answer:(q.answer+1)%4); });
      docs[p[0]+'__L'+(i+1)]={code2:p[0],kind:'lesson',ref:String(i+1),stage:'done',far:9,answers:a,tier:p[1],check:p[1],exitDone:true,cfuDone:true,finished:true,at:t};
    });
    if(p[2]) docs[p[0]+'__W4']={code2:p[0],kind:'reflect',ref:'4',levels:[p[2],p[3],p[4]],can:{3:p[2][0]==='W'?1:3,4:2,5:p[4]==='W2'?1:2},next:p[2][0]==='W'?0:4,proof:p[0]==='FOX-42'?'I checked 78.05 ÷ 14 by multiplying back.':p[0]==='BEE-63'?'I still move the point the wrong way.':'I estimated before every question.',help:p[0]==='BEE-63'||p[0]==='KOI-31',at:t};
  });
  teacher['FOX-42']={weeks:{4:{levels:['E1','E1','E1'],sym:2,note:'Next: explain why your check works.'}}};
  return {cls:cls,docs:docs,teacher:teacher};
}
