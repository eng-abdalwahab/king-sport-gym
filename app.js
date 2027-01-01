/* Alforsan v1.9 — offline-first, no login, data on device only */
'use strict';
var MUSCLES = ['صدر','ظهر','أرجل','كتف','بايسبس','ترايسبس','بطن','سمانة'];
var EX = [
 ['بنش برس','Bench Press','صدر'],['بنش مائل','Incline Bench Press','صدر'],['بنش دمبل','Dumbbell Bench Press','صدر'],
 ['بنش دمبل مائل','Incline Dumbbell Press','صدر'],['تفتيح دمبل','Dumbbell Fly','صدر'],['كيبل كروس','Cable Fly','صدر'],
 ['متوازي صدر','Chest Dips','صدر'],['ضغط أرضي','Push-Up','صدر'],['بيك ديك','Pec Deck','صدر'],['بنش سفلي','Decline Bench Press','صدر'],
 ['ديدليفت','Deadlift','ظهر'],['سحب علوي','Lat Pulldown','ظهر'],['تجديف بار','Barbell Row','ظهر'],
 ['تجديف دمبل','Dumbbell Row','ظهر'],['سحب أرضي','Seated Cable Row','ظهر'],['عقلة','Pull-Up','ظهر'],
 ['تي بار','T-Bar Row','ظهر'],['سحب قبضة ضيقة','Close-Grip Pulldown','ظهر'],['رفعة رومانية','Romanian Deadlift','ظهر'],
 ['فيس بول','Face Pull','ظهر'],['هايبر إكستنشن','Hyperextension','ظهر'],
 ['سكوات','Squat','أرجل'],['ليج برس','Leg Press','أرجل'],['تمديد أرجل','Leg Extension','أرجل'],
 ['ثني أرجل','Leg Curl','أرجل'],['لانجز','Lunges','أرجل'],['هاك سكوات','Hack Squat','أرجل'],
 ['هيب ثرست','Hip Thrust','أرجل'],['سكوات أمامي','Front Squat','أرجل'],['بلغاريان سبليت','Bulgarian Split Squat','أرجل'],
 ['رفعة سومو','Sumo Deadlift','أرجل'],['أبدكتور','Hip Abductor','أرجل'],
 ['ضغط كتف بار','Overhead Press','كتف'],['ضغط كتف دمبل','Dumbbell Shoulder Press','كتف'],
 ['رفرفة جانبية','Lateral Raise','كتف'],['رفرفة أمامية','Front Raise','كتف'],['رفرفة خلفية','Rear Delt Fly','كتف'],
 ['أبرايت رو','Upright Row','كتف'],['شراجز','Shrugs','كتف'],['أرنولد برس','Arnold Press','كتف'],
 ['كيرل بار','Barbell Curl','بايسبس'],['كيرل دمبل','Dumbbell Curl','بايسبس'],['هامر كيرل','Hammer Curl','بايسبس'],
 ['كيرل كيبل','Cable Curl','بايسبس'],['بريتشر كيرل','Preacher Curl','بايسبس'],['كيرل مائل','Incline Curl','بايسبس'],
 ['كونسنتريشن كيرل','Concentration Curl','بايسبس'],
 ['دفع كيبل','Triceps Pushdown','ترايسبس'],['سكال كراشر','Skull Crusher','ترايسبس'],['متوازي ترايسبس','Triceps Dips','ترايسبس'],
 ['تمديد فوق الرأس','Overhead Extension','ترايسبس'],['كيك باك','Kickback','ترايسبس'],['بنش قبضة ضيقة','Close-Grip Bench','ترايسبس'],
 ['كرانش','Crunch','بطن'],['رفع أرجل معلق','Hanging Leg Raise','بطن'],['بلانك','Plank','بطن'],
 ['كيبل كرانش','Cable Crunch','بطن'],['روسيان تويست','Russian Twist','بطن'],['عجلة البطن','Ab Wheel','بطن'],
 ['سمانة واقف','Standing Calf Raise','سمانة'],['سمانة جالس','Seated Calf Raise','سمانة'],['سمانة ليج برس','Leg Press Calf Raise','سمانة']
].map(function(e,i){return {id:'ex'+i, ar:e[0], en:e[1], muscle:e[2]};});
function exByAr(name){ return EX.filter(function(e){return e.ar===name;})[0]; }
function day(name, names){ return {name:name, exercises:names.map(function(n){return exByAr(n).id;})}; }
var TEMPLATES = [
 {id:'ppl', name:'Push / Pull / Legs', desc:'دفع، سحب، أرجل — تُدرَّب كل عضلة مرتين في الأسبوع', days:[
   day('Push — دفع',['بنش برس','بنش دمبل مائل','كيبل كروس','ضغط كتف دمبل','رفرفة جانبية','دفع كيبل','تمديد فوق الرأس']),
   day('Pull — سحب',['ديدليفت','عقلة','تجديف بار','سحب أرضي','فيس بول','كيرل بار','هامر كيرل']),
   day('Legs — أرجل',['سكوات','ليج برس','رفعة رومانية','تمديد أرجل','ثني أرجل','سمانة واقف'])]},
 {id:'bro', name:'Bro Split', desc:'عضلة واحدة كل يوم بتركيز عالٍ', days:[
   day('صدر',['بنش برس','بنش مائل','تفتيح دمبل','كيبل كروس','متوازي صدر']),
   day('ظهر',['ديدليفت','سحب علوي','تجديف بار','سحب أرضي','تي بار']),
   day('أرجل',['سكوات','ليج برس','تمديد أرجل','ثني أرجل','سمانة واقف']),
   day('كتف',['ضغط كتف بار','رفرفة جانبية','رفرفة أمامية','رفرفة خلفية','شراجز']),
   day('ذراعين',['كيرل بار','هامر كيرل','بريتشر كيرل','دفع كيبل','سكال كراشر'])]},
 {id:'ul', name:'Upper / Lower', desc:'علوي وسفلي بالتناوب — 4 أيام', days:[
   day('Upper — علوي',['بنش برس','تجديف بار','ضغط كتف دمبل','سحب علوي','رفرفة جانبية','كيرل دمبل','دفع كيبل']),
   day('Lower — سفلي',['سكوات','رفعة رومانية','ليج برس','ثني أرجل','سمانة واقف'])]},
 {id:'fb', name:'Full Body', desc:'الجسم بالكامل — 3 أيام', days:[
   day('جسم كامل A',['سكوات','بنش برس','تجديف بار','ضغط كتف دمبل','كيرل بار']),
   day('جسم كامل B',['ديدليفت','بنش دمبل مائل','سحب علوي','لانجز','دفع كيبل']),
   day('جسم كامل C',['ليج برس','ضغط كتف بار','عقلة','هيب ثرست','هامر كيرل'])]},
 {id:'arnold', name:'Arnold Split', desc:'صدر وظهر، كتف وذراعين، أرجل', days:[
   day('صدر وظهر',['بنش برس','تجديف بار','بنش مائل','سحب علوي','كيبل كروس','سحب أرضي']),
   day('كتف وذراعين',['ضغط كتف بار','رفرفة جانبية','كيرل بار','سكال كراشر','هامر كيرل','دفع كيبل']),
   day('أرجل',['سكوات','ليج برس','ثني أرجل','تمديد أرجل','سمانة جالس'])]},
 {id:'ap', name:'Anterior / Posterior', desc:'يوم أمامي ويوم خلفي', days:[
   day('Anterior — أمامي',['بنش برس','ضغط كتف دمبل','سكوات','تمديد أرجل','كيرل بار','كرانش']),
   day('Posterior — خلفي',['ديدليفت','تجديف بار','ثني أرجل','هيب ثرست','رفرفة خلفية','سمانة واقف'])]}
];
var KEY='alfursan-v1';
var state={customExercises:[],programs:[],activeProgramId:null,sessions:[],bodyWeights:[],phases:[],activePhaseId:null};
try{ var raw=localStorage.getItem(KEY); if(raw) state=Object.assign(state,JSON.parse(raw)); }catch(e){}
function save(){ try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){toast('تخزين الجهاز ممتلئ');} }
function $(id){return document.getElementById(id);}
function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;}
function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},2600);}
function allExercises(){return EX.concat(state.customExercises);}
function exName(id){var e=allExercises().filter(function(x){return x.id===id;})[0];return e?e.ar+' • '+e.en:id;}
function today(){return new Date().toISOString().slice(0,10);}
function lastEntry(exId,beforeId){
  var best=null;
  state.sessions.forEach(function(s){ if(s.id===beforeId)return;
    s.entries.forEach(function(en){ if(en.exId===exId && en.sets.length) best={date:s.date,sets:en.sets}; }); });
  return best;
}
function prOf(exId){var pr=0;state.sessions.forEach(function(s){s.entries.forEach(function(en){
  if(en.exId===exId)en.sets.forEach(function(st){if(st.w>pr)pr=st.w;});});});return pr;}
function activeProgram(){return state.programs.filter(function(p){return p.id===state.activeProgramId;})[0]||null;}

/* ---------- back-button navigation (navStack) ---------- */
/*nav-start*/
var navStack=[];
function pushNav(fn){navStack.push(fn);try{history.pushState({alf:navStack.length},'');}catch(e){}}
function popNav(after){
  if(navStack.length){
    var fn=navStack[navStack.length-1];
    navStack[navStack.length-1]=function(){fn();if(after)after();};
    history.back();
  }else if(after)after();
}
window.addEventListener('popstate',function(){var fn=navStack.pop();if(fn)fn();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&navStack.length)history.back();});
function openSheet(){var s=$('sheet');if(!s.classList.contains('open')){s.classList.add('open');
  pushNav(function(){s.classList.remove('open');});}return s;}
/*nav-end*/

/* ---------- tabs ---------- */
var currentTab='home';
document.querySelectorAll('.tabbtn').forEach(function(b){b.addEventListener('click',function(){showTab(b.dataset.tab);});});
function showTab(t,fromBack){
  if(!fromBack&&t!==currentTab){var prev=currentTab;pushNav(function(){showTab(prev,true);});}
  currentTab=t;
  document.querySelectorAll('.tabbtn').forEach(function(b){b.classList.toggle('on',b.dataset.tab===t);});
  ['home','programs','exercises','progress','settings'].forEach(function(x){$('tab-'+x).hidden=x!==t;});
  if(t==='home')renderHome(); if(t==='programs')renderPrograms();
  if(t==='exercises')renderExercises(); if(t==='progress')renderProgress(); if(t==='settings')renderSettings();
  window.scrollTo(0,0);
}

/* ---------- home / workout ---------- */
var workout=null; // {dayName, entries:{exId:[{w,r}]}}
function renderHome(){
  var box=$('tab-home');box.innerHTML='';
  var phase=state.phases.filter(function(p){return p.id===state.activePhaseId;})[0];
  if(phase){var pc=el('div','card phase');
    pc.appendChild(el('div','cardtitle',(phase.type==='cut'?'فترة تنشيف':'فترة تضخيم')+' — من '+phase.start));
    pc.appendChild(el('div','muted','الهدف: '+phase.cal+' سعرة • '+phase.protein+'غ بروتين'));
    var bw=state.bodyWeights[state.bodyWeights.length-1];
    if(bw)pc.appendChild(el('div','muted','آخر وزن جسم: '+bw.w+' كغ ('+bw.date+')'));
    box.appendChild(pc);}
  if(workout){renderWorkout(box);return;}
  var prog=activeProgram();
  var hero=el('div','card hero');
  hero.appendChild(el('div','herotitle','هل أنت جاهز للتمرين؟'));
  if(prog){
    hero.appendChild(el('div','muted','جدولك الحالي: '+prog.name));
    prog.days.forEach(function(d){
      var b=el('button','bigbtn','ابدأ: '+d.name);
      b.addEventListener('click',function(){startWorkout(d);});
      hero.appendChild(b);});
  }else{
    hero.appendChild(el('div','muted','اختر جدولاً جاهزاً أو رتّب أيامك بنفسك'));
    var b2=el('button','bigbtn','اختر جدولك');b2.addEventListener('click',function(){showTab('programs');});
    hero.appendChild(b2);
  }
  var free=el('button','ghostbtn','تمرين حر من دون جدول');
  free.addEventListener('click',function(){startWorkout({name:'تمرين حر',exercises:[]});});
  hero.appendChild(free);
  box.appendChild(hero);
  if(state.sessions.length){
    box.appendChild(el('h3',null,'آخر جلساتك التدريبية'));
    state.sessions.slice(-5).reverse().forEach(function(s){
      var c=el('div','card row');
      c.appendChild(el('div',null,s.dayName+' — '+s.date));
      c.appendChild(el('div','muted',s.entries.length+' تمرين'));
      var delS=el('button','smallbtn danger','حذف');
      delS.addEventListener('click',function(){
        if(!confirm('حذف تمرين '+s.dayName+' بتاريخ '+s.date+' نهائياً؟'))return;
        state.sessions=state.sessions.filter(function(x){return x.id!==s.id;});
        save();renderHome();toast('تم حذف الجلسة');});
      c.appendChild(delS);
      box.appendChild(c);});
  }
}
function startWorkout(d){
  workout={dayName:d.name,entries:{}};
  d.exercises.forEach(function(id){workout.entries[id]=[];});
  pushNav(function(){
    if(!workout)return;
    var hasSets=Object.keys(workout.entries).some(function(id){return workout.entries[id].length;});
    if(hasSets&&!confirm('هل تريد الخروج من التمرين من دون حفظ؟')){pushNav(arguments.callee);return;}
    workout=null;renderHome();
  });
  renderHome();
}
function renderWorkout(box){
  box.appendChild(el('h3',null,'تمرين: '+workout.dayName));
  Object.keys(workout.entries).forEach(function(exId){
    var c=el('div','card');
    var head=el('div','row');
    head.appendChild(el('div','extitle',exName(exId)));
    var pr=prOf(exId); if(pr)head.appendChild(el('div','prbadge','PR '+pr+' كغ'));
    c.appendChild(head);
    var last=lastEntry(exId);
    if(last)c.appendChild(el('div','muted','الجلسة السابقة ('+last.date+'): '+
      last.sets.map(function(s){return s.w+'×'+s.r;}).join(' ، ')));
    workout.entries[exId].forEach(function(st,i){
      var r=el('div','setrow');
      r.appendChild(el('span',null,'جولة '+(i+1)));
      var w=el('input');w.type='number';w.inputMode='decimal';w.value=st.w;w.placeholder='كغ';
      var reps=el('input');reps.type='number';reps.inputMode='numeric';reps.value=st.r;reps.placeholder='تكرار';
      w.addEventListener('input',function(){st.w=parseFloat(w.value)||0;});
      reps.addEventListener('input',function(){st.r=parseInt(reps.value)||0;});
      var del=el('button','smallbtn','حذف');
      del.addEventListener('click',function(){if(!confirm('حذف الجولة '+(i+1)+'؟'))return;workout.entries[exId].splice(i,1);renderHome();});
      r.appendChild(w);r.appendChild(el('span',null,'×'));r.appendChild(reps);r.appendChild(del);
      c.appendChild(r);});
    var add=el('button','ghostbtn','+ جولة');
    add.addEventListener('click',function(){
      var sets=workout.entries[exId];
      var prev=sets[sets.length-1]||(last&&last.sets[last.sets.length-1])||{w:'',r:''};
      sets.push({w:prev.w,r:prev.r});renderHome();});
    c.appendChild(add);
    var rm=el('button','smallbtn danger','إزالة التمرين');
    rm.addEventListener('click',function(){if(!confirm('إزالة '+exName(exId)+' من هذا التمرين؟'))return;delete workout.entries[exId];renderHome();});
    c.appendChild(rm);
    box.appendChild(c);
  });
  var addEx=el('button','ghostbtn','+ أضف تمريناً');
  addEx.addEventListener('click',function(){pickExercise(function(id){
    if(!workout.entries[id])workout.entries[id]=[];renderHome();});});
  box.appendChild(addEx);
  var finish=el('button','bigbtn','✓ إنهاء وحفظ التمرين');
  finish.addEventListener('click',finishWorkout);
  box.appendChild(finish);
  var cancel=el('button','ghostbtn','إلغاء من دون حفظ');
  cancel.addEventListener('click',function(){workout=null;renderHome();popNav();});
  box.appendChild(cancel);
}
function finishWorkout(){
  var entries=Object.keys(workout.entries).map(function(id){
    return {exId:id,sets:workout.entries[id].filter(function(s){return s.w>0&&s.r>0;})};
  }).filter(function(e){return e.sets.length;});
  if(!entries.length){toast('سجّل جولة واحدة على الأقل');return;}
  var broken=[];
  entries.forEach(function(e){var pr=prOf(e.exId);
    var mx=Math.max.apply(null,e.sets.map(function(s){return s.w;}));
    if(pr&&mx>pr)broken.push(exName(e.exId).split(' •')[0]+' '+mx+' كغ');});
  state.sessions.push({id:'s'+Date.now(),date:today(),dayName:workout.dayName,entries:entries});
  workout=null;save();renderHome();popNav();
  var tt=$('toast');tt.classList.toggle('pr',!!broken.length);
  toast(broken.length?'رقم قياسي جديد: '+broken.join('، '):'تم حفظ التمرين ✓');
}
function pickExercise(cb){
  var sheet=openSheet();sheet.innerHTML='';
  sheet.appendChild(el('h3',null,'اختر تمريناً'));
  var search=el('input','search');search.placeholder='ابحث بالعربية أو الإنجليزية…';
  sheet.appendChild(search);
  var list=el('div','sheetlist');sheet.appendChild(list);
  function draw(){
    list.innerHTML='';var q=search.value.trim().toLowerCase();
    allExercises().filter(function(e){return !q||e.ar.indexOf(q)>-1||e.en.toLowerCase().indexOf(q)>-1;})
    .forEach(function(e){var b=el('button','listbtn',e.ar+' • '+e.en+' ('+e.muscle+')');
      b.addEventListener('click',function(){popNav(function(){cb(e.id);});});
      list.appendChild(b);});
  }
  search.addEventListener('input',draw);draw();
  var close=el('button','ghostbtn','إغلاق');
  close.addEventListener('click',function(){popNav();});
  sheet.appendChild(close);
}

/* ---------- programs ---------- */
function renderPrograms(){
  var box=$('tab-programs');box.innerHTML='';
  box.appendChild(el('h3',null,'جداولي التدريبية'));
  if(!state.programs.length)box.appendChild(el('div','muted','ليس لديك جدول بعد — اختر من الجداول الجاهزة أدناه أو أنشئ جدولك الخاص.'));
  state.programs.forEach(function(p){
    var c=el('div','card');
    var head=el('div','row');
    head.appendChild(el('div','extitle',p.name+(p.id===state.activeProgramId?' ✓ الحالي':'')));
    c.appendChild(head);
    p.days.forEach(function(d,di){
      var r=el('div','row');
      r.appendChild(el('div',null,d.name+' ('+d.exercises.length+' تمرين)'));
      var ed=el('button','smallbtn','تعديل');
      ed.addEventListener('click',function(){editDay(p,di);});
      var del=el('button','smallbtn danger','حذف اليوم');
      del.addEventListener('click',function(){if(!confirm('حذف يوم '+d.name+' من الجدول؟'))return;p.days.splice(di,1);save();renderPrograms();toast('تم حذف اليوم');});
      r.appendChild(ed);r.appendChild(del);c.appendChild(r);});
    var addDay=el('button','ghostbtn','+ يوم جديد');
    addDay.addEventListener('click',function(){
      var name=prompt('اسم اليوم:');if(!name)return;
      p.days.push({name:name,exercises:[]});save();renderPrograms();});
    c.appendChild(addDay);
    if(p.id!==state.activeProgramId){
      var act=el('button','bigbtn','اعتماد هذا الجدول');
      act.addEventListener('click',function(){state.activeProgramId=p.id;save();renderPrograms();toast('أصبح هذا جدولك الحالي ✓');});
      c.appendChild(act);}
    var delP=el('button','smallbtn danger','حذف الجدول');
    delP.addEventListener('click',function(){
      if(!confirm('حذف جدول '+p.name+'؟'))return;
      state.programs=state.programs.filter(function(x){return x.id!==p.id;});
      if(state.activeProgramId===p.id)state.activeProgramId=null;
      save();renderPrograms();});
    c.appendChild(delP);
    box.appendChild(c);});
  var mine=el('button','bigbtn','+ أنشئ جدولي الخاص');
  mine.addEventListener('click',function(){
    var name=prompt('اسم جدولك:');if(!name)return;
    var p={id:'p'+Date.now(),name:name,days:[{name:'يوم 1',exercises:[]}]};
    state.programs.push(p);state.activeProgramId=p.id;save();renderPrograms();});
  box.appendChild(mine);
  box.appendChild(el('h3',null,'جداول جاهزة'));
  TEMPLATES.forEach(function(t){
    var c=el('div','card');
    c.appendChild(el('div','extitle',t.name));
    c.appendChild(el('div','muted',t.desc+' — '+t.days.map(function(d){return d.name;}).join('، ')));
    var b=el('button','ghostbtn','استخدم هذا الجدول');
    b.addEventListener('click',function(){
      var copy=JSON.parse(JSON.stringify(t));copy.id='p'+Date.now();
      state.programs.push(copy);state.activeProgramId=copy.id;save();renderPrograms();
      toast('أصبح هذا جدولك، ويمكنك تعديله ✓');});
    c.appendChild(b);box.appendChild(c);});
}
function editDay(p,di){
  var d=p.days[di];var sheet=openSheet();sheet.innerHTML='';
  sheet.appendChild(el('h3',null,'تعديل: '+d.name));
  var list=el('div','sheetlist');sheet.appendChild(list);
  function draw(){list.innerHTML='';
    d.exercises.forEach(function(id,i){
      var r=el('div','row');r.appendChild(el('div',null,exName(id)));
      var del=el('button','smallbtn danger','حذف');
      del.addEventListener('click',function(){if(!confirm('حذف '+exName(id)+' من هذا اليوم؟'))return;d.exercises.splice(i,1);save();draw();});
      r.appendChild(del);list.appendChild(r);});}
  draw();
  var add=el('button','ghostbtn','+ أضف تمريناً');
  add.addEventListener('click',function(){pickExercise(function(id){
    d.exercises.push(id);save();editDay(p,di);});});
  sheet.appendChild(add);
  var close=el('button','bigbtn','تم');
  close.addEventListener('click',function(){popNav(function(){renderPrograms();});});
  sheet.appendChild(close);
}

/* ---------- exercises ---------- */
function renderExercises(){
  var box=$('tab-exercises');box.innerHTML='';
  var search=el('input','search');search.placeholder='ابحث بالعربية أو الإنجليزية…';
  box.appendChild(search);
  var list=el('div');box.appendChild(list);
  function draw(){
    list.innerHTML='';var q=search.value.trim().toLowerCase();
    MUSCLES.forEach(function(m){
      var items=allExercises().filter(function(e){return e.muscle===m&&
        (!q||e.ar.indexOf(q)>-1||e.en.toLowerCase().indexOf(q)>-1);});
      if(!items.length)return;
      list.appendChild(el('h3',null,m));
      items.forEach(function(e){
        var c=el('div','card row');
        c.appendChild(el('div',null,e.ar+' • '+e.en));
        var pr=prOf(e.id);if(pr)c.appendChild(el('div','prbadge','PR '+pr));
        if(state.customExercises.some(function(x){return x.id===e.id;})){
          var delE=el('button','smallbtn danger','حذف');
          delE.addEventListener('click',function(){
            if(!confirm('حذف تمرينك الخاص '+e.ar+'؟ سيُحذف من جداولك وسجلاته وأرقامه القياسية.'))return;
            state.customExercises=state.customExercises.filter(function(x){return x.id!==e.id;});
            state.programs.forEach(function(p){p.days.forEach(function(d){
              d.exercises=d.exercises.filter(function(id){return id!==e.id;});});});
            state.sessions.forEach(function(ss){ss.entries=ss.entries.filter(function(en){return en.exId!==e.id;});});
            state.sessions=state.sessions.filter(function(ss){return ss.entries.length;});
            save();renderExercises();toast('تم حذف الجلسة');});
          c.appendChild(delE);}
        list.appendChild(c);});});
  }
  search.addEventListener('input',draw);draw();
  var add=el('button','bigbtn','+ أضف تمريناً خاصاً بك');
  add.addEventListener('click',function(){
    var ar=prompt('اسم التمرين بالعربية:');if(!ar)return;
    var en=prompt('اسمه بالإنجليزية (اختياري):')||ar;
    var muscle=prompt('العضلة ('+MUSCLES.join('، ')+'):','صدر');
    if(MUSCLES.indexOf(muscle)<0)muscle='صدر';
    state.customExercises.push({id:'c'+Date.now(),ar:ar,en:en,muscle:muscle});
    save();renderExercises();toast('تمت إضافة التمرين ✓');});
  box.appendChild(add);
}

/* ---------- progress ---------- */
function drawChart(canvas,points,label){
  var ctx=canvas.getContext('2d');var W=canvas.width,H=canvas.height;
  ctx.clearRect(0,0,W,H);
  if(points.length<2){ctx.fillStyle='#55708a';ctx.font='14px sans-serif';
    ctx.fillText('سجّل مرتين على الأقل ليظهر الرسم البياني',10,H/2);return;}
  var vals=points.map(function(p){return p.v;});
  var min=Math.min.apply(null,vals),max=Math.max.apply(null,vals);
  if(max===min){max+=1;min-=1;}
  var pad=28;
  ctx.strokeStyle='#d5e1ee';ctx.beginPath();
  ctx.moveTo(pad,10);ctx.lineTo(pad,H-pad);ctx.lineTo(W-10,H-pad);ctx.stroke();
  ctx.strokeStyle='#2470b3';ctx.lineWidth=2.5;ctx.beginPath();
  points.forEach(function(p,i){
    var x=pad+(W-pad-16)*i/(points.length-1);
    var y=10+(H-pad-20)*(1-(p.v-min)/(max-min));
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});
  ctx.stroke();
  ctx.fillStyle='#2470b3';
  points.forEach(function(p,i){
    var x=pad+(W-pad-16)*i/(points.length-1);
    var y=10+(H-pad-20)*(1-(p.v-min)/(max-min));
    ctx.beginPath();ctx.arc(x,y,3.5,0,7);ctx.fill();});
  ctx.fillStyle='#16324a';ctx.font='13px sans-serif';
  ctx.fillText(label+' — أعلى '+max+' ، آخر '+vals[vals.length-1],pad,18);
}

/* ---------- phase form + calorie calculation ---------- */
var ACTIVITIES=[
 {id:'light',label:'خفيف',factor:1.375,desc:'تمرين خفيف من يوم إلى 3 أيام أسبوعياً'},
 {id:'moderate',label:'متوسط',factor:1.55,desc:'تمرين متوسط من 3 إلى 5 أيام أسبوعياً'},
 {id:'high',label:'عالٍ',factor:1.725,desc:'تمرين قوي من 6 إلى 7 أيام أسبوعياً'},
 {id:'athlete',label:'رياضي جداً',factor:1.9,desc:'تمرين مرتين يومياً أو عمل بدني شاق'}
];
function calcPhaseTargets(o){
  var bmr=10*o.weight+6.25*o.height-5*o.age+(o.sex==='female'?-161:5);
  var act=ACTIVITIES.filter(function(a){return a.id===o.activity;})[0]||ACTIVITIES[1];
  var tdee=bmr*act.factor;
  var adj=o.type==='cut'?-500:300;
  var minCal=o.sex==='female'?1200:1500;
  var cal=Math.max(minCal,Math.round((tdee+adj)/10)*10);
  var protein=Math.round(o.weight*(o.type==='cut'?2:1.8));
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),cal:cal,protein:protein,adj:adj,minCal:minCal};
}
function openPhaseForm(existing){
  var sheet=openSheet();sheet.innerHTML='';
  var calc=(existing&&existing.calc)||{};
  var lastBw=state.bodyWeights[state.bodyWeights.length-1];
  var vals={
    type:existing?existing.type:'cut',
    sex:calc.sex||'male',
    age:calc.age||'',
    height:calc.height||'',
    weight:calc.weight||(lastBw?lastBw.w:''),
    activity:calc.activity||'moderate'
  };
  var manualCal=false,manualProtein=false;
  sheet.appendChild(el('h3',null,existing?'تعديل الفترة':'فترة جديدة'));
  sheet.appendChild(el('div','muted','اختر نوع الفترة وأدخل بياناتك، وسيُحسب هدف السعرات والبروتين تلقائياً. يمكنك تعديل الهدفين قبل الحفظ.'));

  function field(labelText,node){
    var f=el('div','field');f.appendChild(el('label',null,labelText));f.appendChild(node);sheet.appendChild(f);return f;
  }
  function seg(options,get,set){
    var wrap=el('div','seg');
    options.forEach(function(o){
      var b=el('button','segbtn'+(get()===o.id?' on':''),o.label);b.type='button';
      b.addEventListener('click',function(){set(o.id);
        wrap.querySelectorAll('.segbtn').forEach(function(x){x.classList.remove('on');});
        b.classList.add('on');recalc();});
      wrap.appendChild(b);});
    return wrap;
  }
  function numInput(value,placeholder){
    var i=el('input');i.type='number';i.inputMode='decimal';i.min='0';i.value=value;i.placeholder=placeholder;return i;
  }

  field('نوع الفترة',seg([{id:'cut',label:'تنشيف'},{id:'bulk',label:'تضخيم'}],
    function(){return vals.type;},function(v){vals.type=v;}));
  field('الجنس',seg([{id:'male',label:'ذكر'},{id:'female',label:'أنثى'}],
    function(){return vals.sex;},function(v){vals.sex=v;}));

  var ageIn=numInput(vals.age,'مثال: 25');
  var heightIn=numInput(vals.height,'مثال: 175');
  var weightIn=numInput(vals.weight,'مثال: 70');
  var g1=el('div','grid2');
  var fAge=el('div','field');fAge.appendChild(el('label',null,'العمر (سنة)'));fAge.appendChild(ageIn);
  var fHeight=el('div','field');fHeight.appendChild(el('label',null,'الطول (سم)'));fHeight.appendChild(heightIn);
  g1.appendChild(fAge);g1.appendChild(fHeight);sheet.appendChild(g1);
  field('وزن الجسم الحالي (كغ)',weightIn);

  var actWrap=el('div','actgrid');
  ACTIVITIES.forEach(function(a){
    var b=el('button','actbtn'+(vals.activity===a.id?' on':''));b.type='button';
    b.appendChild(el('b',null,a.label));b.appendChild(el('span',null,a.desc));
    b.addEventListener('click',function(){vals.activity=a.id;
      actWrap.querySelectorAll('.actbtn').forEach(function(x){x.classList.remove('on');});
      b.classList.add('on');recalc();});
    actWrap.appendChild(b);});
  field('مستوى النشاط',actWrap);

  var calcBox=el('div','calcbox');sheet.appendChild(calcBox);
  var calIn=numInput(existing?existing.cal:'','سعرة');
  var proteinIn=numInput(existing?existing.protein:'','غرام');
  var g2=el('div','grid2');
  var fCal=el('div','field');fCal.appendChild(el('label',null,'هدف السعرات اليومي'));fCal.appendChild(calIn);
  var fPro=el('div','field');fPro.appendChild(el('label',null,'هدف البروتين (غرام)'));fPro.appendChild(proteinIn);
  g2.appendChild(fCal);g2.appendChild(fPro);sheet.appendChild(g2);
  calIn.addEventListener('input',function(){manualCal=true;});
  proteinIn.addEventListener('input',function(){manualProtein=true;});

  function readVals(){
    vals.age=parseFloat(ageIn.value)||0;
    vals.height=parseFloat(heightIn.value)||0;
    vals.weight=parseFloat(weightIn.value)||0;
    return vals;
  }
  function validCalc(v){return v.age>=10&&v.age<=100&&v.height>=100&&v.height<=250&&v.weight>=30&&v.weight<=300;}
  function recalc(force){
    var v=readVals();
    if(!validCalc(v)){
      calcBox.textContent='أدخل العمر والطول والوزن ليظهر الحساب التلقائي هنا.';
      return null;
    }
    var r=calcPhaseTargets(v);
    if(force||!manualCal)calIn.value=r.cal;
    if(force||!manualProtein)proteinIn.value=r.protein;
    calcBox.innerHTML='';
    calcBox.appendChild(el('div',null,'كيف حُسب الهدف؟'));
    var lines=[
      'معدل الحرق الأساسي: نحو '+r.bmr+' سعرة يومياً.',
      'احتياجك اليومي مع النشاط: نحو '+r.tdee+' سعرة.',
      v.type==='cut'?'للتنشيف: الاحتياج ناقص نحو 500 سعرة.':'للتضخيم: الاحتياج زائد نحو 300 سعرة.',
      'الهدف المحسوب: '+r.cal+' سعرة و'+r.protein+' غرام بروتين يومياً.'
    ];
    lines.forEach(function(t){calcBox.appendChild(el('div',null,t));});
    return r;
  }
  [ageIn,heightIn,weightIn].forEach(function(i){i.addEventListener('input',function(){recalc();});});
  var recalcBtn=el('button','ghostbtn','إعادة حساب الهدفين تلقائياً');
  recalcBtn.addEventListener('click',function(){manualCal=false;manualProtein=false;
    if(recalc(true))toast('تمت إعادة الحساب');else toast('أدخل العمر والطول والوزن أولاً');});
  sheet.appendChild(recalcBtn);

  var saveBtn=el('button','bigbtn',existing?'حفظ تعديل الفترة':'بدء الفترة');
  saveBtn.addEventListener('click',function(){
    var v=readVals();
    if(!validCalc(v)){toast('تحقق من العمر والطول والوزن');return;}
    var r=calcPhaseTargets(v);
    var cal=parseInt(calIn.value)||0;
    var protein=parseInt(proteinIn.value)||0;
    if(cal<r.minCal||cal>10000){toast('هدف السعرات يجب ألا يقل عن '+r.minCal);return;}
    if(protein<30||protein>500){toast('تحقق من هدف البروتين');return;}
    var data={type:v.type,cal:cal,protein:protein,
      calc:{sex:v.sex,age:v.age,height:v.height,weight:v.weight,activity:v.activity,bmr:r.bmr,tdee:r.tdee}};
    if(existing){Object.assign(existing,data);}
    else{
      var p=Object.assign({id:'ph'+Date.now(),start:today()},data);
      state.phases.push(p);state.activePhaseId=p.id;
    }
    save();
    popNav(function(){renderProgress();toast(existing?'تم حفظ تعديل الفترة ✓':'بدأت الفترة ✓');});
  });
  sheet.appendChild(saveBtn);
  var close=el('button','ghostbtn','إلغاء');
  close.addEventListener('click',function(){popNav();});
  sheet.appendChild(close);
  recalc();
}

function renderProgress(){
  var box=$('tab-progress');box.innerHTML='';
  box.appendChild(el('h3',null,'وزن الجسم'));
  var bwCard=el('div','card');
  var bwCanvas=el('canvas','chart');bwCanvas.width=640;bwCanvas.height=220;
  bwCard.appendChild(bwCanvas);
  var r=el('div','setrow bwrow');
  var wIn=el('input');wIn.type='number';wIn.inputMode='decimal';wIn.placeholder='وزن جسمك اليوم (كغ)';
  var wBtn=el('button','smallbtn','سجّل');
  wBtn.addEventListener('click',function(){
    var w=parseFloat(wIn.value);if(!w)return;
    state.bodyWeights=state.bodyWeights.filter(function(x){return x.date!==today();});
    state.bodyWeights.push({date:today(),w:w});
    state.bodyWeights.sort(function(a,b){return a.date<b.date?-1:1;});
    save();renderProgress();toast('تم حفظ وزن جسمك ✓');});
  r.appendChild(wIn);r.appendChild(wBtn);bwCard.appendChild(r);
  box.appendChild(bwCard);
  drawChart(bwCanvas,state.bodyWeights.map(function(x){return {v:x.w};}),'وزن الجسم كغ');
  state.bodyWeights.slice().reverse().slice(0,10).forEach(function(bw){
    var br=el('div','card row');
    br.appendChild(el('div',null,bw.w+' كغ — '+bw.date));
    var delB=el('button','smallbtn danger','حذف');
    delB.addEventListener('click',function(){
      if(!confirm('حذف تسجيل وزن '+bw.w+' كغ بتاريخ '+bw.date+'؟'))return;
      state.bodyWeights=state.bodyWeights.filter(function(x){return x.date!==bw.date;});
      save();renderProgress();toast('تم حذف التسجيل');});
    br.appendChild(delB);box.appendChild(br);});

  box.appendChild(el('h3',null,'فترات التنشيف والتضخيم'));
  state.phases.forEach(function(p){
    var c=el('div','card row');
    c.appendChild(el('div',null,(p.type==='cut'?'تنشيف':'تضخيم')+' — من '+p.start+
      ' • '+p.cal+' سعرة • '+p.protein+'غ بروتين'+(p.id===state.activePhaseId?' ✓ الحالية':'')));
    if(p.id!==state.activePhaseId){
      var act=el('button','smallbtn','تفعيل');
      act.addEventListener('click',function(){state.activePhaseId=p.id;save();renderProgress();});
      c.appendChild(act);}
    var editPh=el('button','smallbtn','تعديل الفترة');
    editPh.addEventListener('click',function(){openPhaseForm(p);});
    c.appendChild(editPh);
    var delPh=el('button','smallbtn danger','حذف الفترة');
    delPh.addEventListener('click',function(){
      if(!confirm('حذف فترة '+(p.type==='cut'?'التنشيف':'التضخيم')+' من '+p.start+'؟'))return;
      state.phases=state.phases.filter(function(x){return x.id!==p.id;});
      if(state.activePhaseId===p.id)state.activePhaseId=state.phases.length?state.phases[state.phases.length-1].id:null;
      save();renderProgress();toast('تم حذف الفترة');});
    c.appendChild(delPh);
    box.appendChild(c);});
  var newPhase=el('button','bigbtn','+ فترة جديدة');
  newPhase.addEventListener('click',function(){openPhaseForm(null);});
  box.appendChild(newPhase);

  box.appendChild(el('h3',null,'تقدم التمارين وأرقامك القياسية'));
  var trained={};
  state.sessions.forEach(function(s){s.entries.forEach(function(e){trained[e.exId]=true;});});
  var ids=Object.keys(trained);
  if(!ids.length)box.appendChild(el('div','muted','لم تسجّل أي جلسة تدريبية بعد. ابدأ جلستك الأولى من الصفحة الرئيسية.'));
  ids.forEach(function(id){
    var c=el('div','card');
    var head=el('div','row');
    head.appendChild(el('div','extitle',exName(id)));
    head.appendChild(el('div','prbadge','PR '+prOf(id)+' كغ'));
    c.appendChild(head);
    var canvas=el('canvas','chart');canvas.width=640;canvas.height=200;
    c.appendChild(canvas);box.appendChild(c);
    var pts=[];
    state.sessions.forEach(function(s){s.entries.forEach(function(e){
      if(e.exId===id)pts.push({v:Math.max.apply(null,e.sets.map(function(x){return x.w;}))});});});
    drawChart(canvas,pts,'أعلى وزن كغ');});
}

/* ---------- settings ---------- */
function renderSettings(){
  var box=$('tab-settings');box.innerHTML='';
  box.appendChild(el('h3',null,'الإعدادات'));
  var info=el('div','card');
  info.appendChild(el('div',null,'Alforsan v1.9'));
  info.appendChild(el('div','muted','بياناتك محفوظة على جهازك فقط، من دون حساب. احتفظ بنسخة احتياطية دورياً حتى لا تضيع بياناتك إذا غيّرت هاتفك.'));
  info.appendChild(el('div','muted','جلسات مسجلة: '+state.sessions.length+' • جداول: '+state.programs.length));
  box.appendChild(info);
  var exp=el('button','bigbtn','تصدير نسخة احتياطية');
  exp.addEventListener('click',function(){
    var blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    var a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='alfursan-gym-backup.json';a.click();});
  box.appendChild(exp);
  var imp=el('button','ghostbtn','استيراد نسخة احتياطية');
  var file=el('input');file.type='file';file.accept='application/json';file.hidden=true;
  imp.addEventListener('click',function(){file.click();});
  file.addEventListener('change',function(){
    var f=file.files[0];if(!f)return;
    f.text().then(function(t){
      try{var data=JSON.parse(t);
        if(!data.sessions)throw new Error('bad');
        state=Object.assign({customExercises:[],programs:[],activeProgramId:null,
          sessions:[],bodyWeights:[],phases:[],activePhaseId:null},data);
        save();toast('تم الاستيراد ✓');showTab('home');
      }catch(e){toast('الملف غير صالح');}});});
  box.appendChild(imp);box.appendChild(file);
  var install=el('button','ghostbtn','ثبّت التطبيق على الشاشة الرئيسية');
  install.addEventListener('click',function(){
    if(window.deferredInstall){window.deferredInstall.prompt();}
    else toast('من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»');});
  box.appendChild(install);
}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.deferredInstall=e;});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
showTab('home');
