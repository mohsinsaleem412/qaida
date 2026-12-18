'use strict';
const $=s=>document.querySelector(s);
const KEY='qaida-progress-v2';
let state=JSON.parse(localStorage.getItem(KEY)||'{"done":[],"stars":0,"best":0}');
const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
let view='home',current=0,quiz=null,playingEl=null,playingTimer=null;
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function speak(text,el){
 document.querySelectorAll('.playing').forEach(x=>x.classList.remove('playing'));
 if(playingTimer)clearTimeout(playingTimer);
 playingEl=el||null;
 if(playingEl){playingEl.classList.add('playing');playingTimer=setTimeout(()=>playingEl&&playingEl.classList.remove('playing'),2600);}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/\([^)]*\)/g,'').replace(/[۝○]/g,''));u.lang='ar-SA';u.rate=.72;
 const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('ar'));if(v)u.voice=v;
 u.onend=u.onerror=()=>setTimeout(()=>playingEl&&playingEl.classList.remove('playing'),400);speechSynthesis.speak(u);
 }catch(e){toast('آواز اس آلے پر دستیاب نہیں');}
}
if('speechSynthesis' in window)speechSynthesis.getVoices();
function toast(m){const t=$('#toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2200);}
function progressHTML(){const pct=Math.round(state.done.length/17*100);
 return `<div class="progress-wrap"><div class="progress-head"><span>آپ کی پیش رفت</span><span>${state.done.length} از 17 تختیاں • ${pct}٪</span></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;}
function cards(){return `<div class="grid">${TAKHTIYAN.map((l,i)=>`<button class="card glass" data-lesson="${i}"><span class="num">${i<16?i+1:'خاتمہ'}</span><h3>${esc(l.title)}</h3><p>${l.rows.reduce((a,r)=>a+r.length,0)} خانے</p>${state.done.includes(i)?'<p class="done">✓ مکمل</p>':''}</button>`).join('')}</div>`;}
function render(){
 document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('active',b.dataset.nav===view||(view==='lesson'&&b.dataset.nav==='lessons')));
 const app=$('#app');
 if(view==='home'){app.innerHTML=`<section class="hero glass"><div class="big">اِقْرَأْ</div><h2>نورانی قاعدہ</h2><p>کل 17 تختیاں، PDF والی ترتیب اور الفاظ کے ساتھ۔<br>لفظ پر دبائیں، آواز وہیں چلے گی۔</p>${progressHTML()}<button class="primary" data-nav-go="lessons">تختی شروع کریں</button></section><h2 class="section-title">تمام تختیاں</h2><p class="sub">16 نمبر والی تختیاں اور آخر میں خاتمہ اجرائے قواعد۔</p>${cards()}`;}
 else if(view==='lessons'){app.innerHTML=`<h2 class="section-title">تختیاں</h2><p class="sub">کل 17 تختیاں، ترتیب سے پڑھیں۔</p>${progressHTML()}${cards()}`;}
 else if(view==='lesson'){renderLesson(app);}
 else if(view==='quiz'){renderQuiz(app);}
 else if(view==='about'){app.innerHTML=`<section class="panel glass about"><div class="ar">نورانی قاعدہ</div><p>یہ ایپ حافظ محسن سلفی کے فراہم کردہ نورانی قاعدہ PDF کی 17 تختیوں پر مبنی ہے: 16 نمبر والی تختیاں اور خاتمہ اجرائے قواعد۔</p><p>آواز آلے کی عربی آواز سے آتی ہے۔ اصل تلفظ استاد سے سن کر درست کریں۔</p>${progressHTML()}<p>مشق کے ستارے: ★ ${state.stars} &nbsp; بہترین اسکور: ${state.best} از 10</p><p><strong>Designed by Hafiz Mohsin Salfi</strong><br>حافظ محسن سلفی<br><a href="mailto:mohsinsaleem412@gmail.com">mohsinsaleem412@gmail.com</a></p><div class="actions" style="justify-content:center"><button class="ghost" id="resetBtn">پیش رفت صاف کریں</button></div></section>`;
  $('#resetBtn').onclick=()=>{if(confirm('پیش رفت صاف کر دیں؟')){state={done:[],stars:0,best:0};save();render();}};}
 bind();window.scrollTo({top:0});
}
function renderLesson(app){
 const l=TAKHTIYAN[current];
 let inner=`<button class="ghost" data-nav-go="lessons">→ تختیاں</button><h2 class="section-title">${esc(l.title)}</h2>`;
 if(l.instructions)inner+=`<div class="note">${esc(l.instructions).replace(/\n/g,'<br>')}</div>`;
 inner+=`<div class="takhti-rows">${l.rows.map((r,ri)=>`<div class="trow" style="grid-template-columns:repeat(${r.length},1fr)">${r.map((c,ci)=>`<button class="cell" data-cell="${ri}-${ci}"><span class="ar">${esc(c)}</span></button>`).join('')}</div>`).join('')}</div>`;
 const done=state.done.includes(current);
 inner+=`<div class="actions"><button class="primary" id="doneBtn">${done?'✓ تختی مکمل ہے':'تختی مکمل نشان لگائیں'}</button>
 ${current>0?`<button class="ghost" data-lesson="${current-1}">پچھلی تختی</button>`:''}
 ${current<16?`<button class="ghost" data-lesson="${current+1}">اگلی تختی</button>`:`<button class="ghost" data-nav-go="quiz">مشق کریں ★</button>`}</div>`;
 app.innerHTML=inner;
 document.querySelectorAll('[data-cell]').forEach(btn=>btn.onclick=()=>{const[ri,ci]=btn.dataset.cell.split('-').map(Number);speak(l.rows[ri][ci],btn);});
 $('#doneBtn').onclick=()=>{if(!state.done.includes(current)){state.done.push(current);save();toast('شاباش! تختی مکمل ✓');}
  if(current<16)current++;else{view='quiz';startQuiz();}render();};
}
// Quiz: only letters from takhti 1 main grid (PDF)
const QLETTERS=TAKHTIYAN[0].rows.slice(0,5).flat().map(c=>c.replace(/\s*\([^)]*\)/g,'').trim()).filter(Boolean);
function shuffle(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);}
function startQuiz(){quiz={q:0,score:0,answered:false,order:shuffle(QLETTERS.map((_,i)=>i)).slice(0,10),opts:null};nextOpts();}
function nextOpts(){const ans=quiz.order[quiz.q];quiz.opts=shuffle([ans,...shuffle(QLETTERS.map((_,i)=>i).filter(i=>i!==ans)).slice(0,3)]);quiz.answered=false;}
function renderQuiz(app){
 if(!quiz)startQuiz();
 if(quiz.q>=10){const stars=quiz.score>=9?3:quiz.score>=7?2:quiz.score>=5?1:0;
  app.innerHTML=`<section class="panel glass quiz-q"><h2 class="section-title">مشق مکمل!</h2><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div><p style="font-size:22px">آپ کا اسکور: ${quiz.score} از 10</p><div class="actions" style="justify-content:center"><button class="primary" id="againBtn">دوبارہ مشق</button><button class="ghost" data-nav-go="lessons">تختیاں</button></div></section>`;
  $('#againBtn').onclick=()=>{startQuiz();render();};bind();return;}
 const ans=QLETTERS[quiz.order[quiz.q]];
 app.innerHTML=`<h2 class="section-title">مشق / کوئز</h2><p class="sub">آواز سنیں اور صحیح حرف چنیں۔ حروف تختی نمبر ۱ سے ہیں۔</p>
 <section class="panel glass"><div class="score"><span>سوال ${quiz.q+1} از 10</span><span>اسکور: ${quiz.score}</span></div>
 <div class="quiz-q"><div class="ch">؟</div><button class="primary" id="hearBtn">🔊 حرف سنیں</button></div>
 <div class="options">${quiz.opts.map(i=>`<button class="opt glass" data-opt="${i}">${esc(QLETTERS[i])}</button>`).join('')}</div>
 <p id="quizMsg" style="text-align:center;font-size:19px;min-height:30px"></p></section>`;
 $('#hearBtn').onclick=()=>speak(ans);
 document.querySelectorAll('[data-opt]').forEach(btn=>btn.onclick=()=>{
  if(quiz.answered)return;quiz.answered=true;
  const correct=+btn.dataset.opt===quiz.order[quiz.q];
  btn.classList.add(correct?'correct':'wrong');
  document.querySelectorAll('[data-opt]').forEach(x=>{if(+x.dataset.opt===quiz.order[quiz.q])x.classList.add('correct');});
  if(correct){quiz.score++;$('#quizMsg').textContent='شاباش! صحیح جواب ✓';}else{$('#quizMsg').textContent=`صحیح حرف ${ans} ہے۔`;}
  setTimeout(()=>{quiz.q++;if(quiz.q>=10){const stars=quiz.score>=9?3:quiz.score>=7?2:quiz.score>=5?1:0;state.stars+=stars;if(quiz.score>state.best)state.best=quiz.score;save();}else nextOpts();render();},1300);
 });
}
function bind(){
 document.querySelectorAll('[data-nav-go]').forEach(b=>b.onclick=()=>{view=b.dataset.navGo;if(view==='quiz')startQuiz();render();});
 document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{current=+b.dataset.lesson;view='lesson';render();});
}
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{view=b.dataset.nav;if(view==='quiz')startQuiz();render();});
let deferred=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#installBtn').classList.remove('hidden');});
$('#installBtn').onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;$('#installBtn').classList.add('hidden');}};
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));}
render();
