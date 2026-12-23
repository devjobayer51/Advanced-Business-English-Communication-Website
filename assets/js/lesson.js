(function(){
  var root=document.getElementById('lessonRoot'); if(!root||!window.LESSONS) return;
  var day=parseInt(new URLSearchParams(location.search).get('day')||'1',10);
  if(!(day>=1&&day<=90)) day=1;
  var l=window.LESSONS[day-1];
  document.title='Day '+day+': '+l.title+' | Free Lesson — JOBAYER';
  try{localStorage.setItem('abeLastDay',String(day));}catch(e){}
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  function doneList(){try{return JSON.parse(localStorage.getItem('abeCompleted')||'[]');}catch(e){return[];}}
  var isDone=doneList().indexOf(day)>-1;
  var pad=('0'+day).slice(-2);
  var html='<p class="eyebrow">Phase '+l.phase+' — '+esc(window.PHASES[l.phase])+' · <span class="free-pill">FREE</span></p>'
    +'<h1>Day '+day+': '+esc(l.title)+'</h1>'
    +'<div class="goal-box"><p class="eyebrow">আজকের লক্ষ্য · Today\u2019s Goal</p><p>'+esc(l.goal)+'</p></div>'
    +'<section style="padding:2.6rem 0 0"><div class="player" role="region" aria-label="Day '+day+' British English audio">'
    +'<h3>🎧 Listen — Day '+day+' British English Audio</h3><p class="now">Key phrases + dialogue. Listen, shadow, then mirror aloud.</p>'
    +'<audio id="lessonAudio" preload="metadata" src="assets/audio/day-'+pad+'.mp3"></audio>'
    +'<div class="player-controls"><button class="play-btn" id="lPlay" aria-label="Play">▶</button>'
    +'<span class="time" id="lCur">0:00</span><input type="range" id="lSeek" min="0" max="100" value="0" step="0.1" aria-label="Seek">'
    +'<span class="time" id="lDur">0:00</span><label class="sr-only" for="lSpeed">Playback speed</label>'
    +'<select id="lSpeed"><option value="0.75">0.75× slow</option><option value="1" selected>1× natural</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></div>'
    +'<p class="small"><a class="gold" href="assets/audio/day-'+pad+'.mp3" download>⬇ Download Day '+day+' audio (MP3) — free</a></p></div></section>'
    +'<section style="padding:2.6rem 0 0"><h2>Advanced Key Phrases</h2><p class="lead">Read aloud. Bengali meaning is beside every phrase — understand it, don\u2019t just memorise it.</p>'
    +'<div style="overflow-x:auto"><table class="phrase-table"><thead><tr><th>English (British)</th><th>বাংলা অর্থ</th></tr></thead><tbody>'
    +l.phrases.map(function(p){return '<tr><td class="en">'+esc(p.en)+'</td><td class="bn">'+esc(p.bn)+'</td></tr>';}).join('')
    +'</tbody></table></div></section>'
    +'<section style="padding:2.6rem 0 0"><h2>Professional Vocabulary</h2><div class="vocab-grid">'
    +l.vocab.map(function(v){return '<div class="card"><b>'+esc(v.en)+'</b><span>'+esc(v.bn)+'</span></div>';}).join('')
    +'</div></section>'
    +'<section style="padding:2.6rem 0 0"><h2>Realistic Dialogue</h2><p class="lead">Act both roles aloud. Then mirror Jobayer\u2019s lines until they sound natural.</p><div class="dialogue">'
    +l.dialogue.map(function(d){return '<div class="bubble'+(d.speaker==='Jobayer'?' me':'')+'"><span class="who">'+esc(d.speaker)+'</span>'+esc(d.text)+'</div>';}).join('')
    +'</div></section>'
    +'<section style="padding:2.6rem 0 0"><h2>Mirroring Drill</h2><p class="lead">Say each line 5 times without looking — same rhythm, same stress. Record yourself and listen back.</p><ul class="drill-list">'
    +l.drill.map(function(d){return '<li>'+esc(d)+'</li>';}).join('')+'</ul></section>'
    +'<section style="padding:2.6rem 0 0"><h2>Exercise</h2><div class="card"><p style="white-space:pre-line;color:var(--ink)">'+esc(l.exercise)+'</p>'
    +(l.answer?'<details class="answer"><summary>Show answers — আগে নিজে চেষ্টা করো</summary><p style="white-space:pre-line">'+esc(l.answer)+'</p></details>':'')
    +'</div></section>'
    +'<div class="progress-wrap" style="margin-top:2.6rem"><h3>'+(isDone?'✓ Day '+day+' completed — well done!':'Finished Day '+day+'?')+'</h3>'
    +'<p>Mark this lesson complete. Your progress is saved on this device, so you can resume where you left off.</p>'
    +'<button class="btn '+(isDone?'btn-navy':'btn-gold')+'" id="completeBtn">'+(isDone?'✓ Completed — tap to undo':'✓ Mark Day '+day+' Complete')+'</button></div>'
    +'<nav class="lesson-nav" aria-label="Lesson navigation">'
    +(day>1?'<a class="btn btn-navy" href="lesson.html?day='+(day-1)+'">← Day '+(day-1)+'</a>':'<a class="btn btn-navy" href="lessons.html">← All Lessons</a>')
    +'<a class="btn btn-navy" href="lessons.html">All 90 Lessons</a>'
    +(day<90?'<a class="btn btn-gold" href="lesson.html?day='+(day+1)+'">Day '+(day+1)+' →</a>':'<a class="btn btn-gold" href="lessons.html">🎓 Finish — All Lessons</a>')
    +'</nav>';
  root.innerHTML=html;
  var audio=document.getElementById('lessonAudio'),btn=document.getElementById('lPlay'),
      seek=document.getElementById('lSeek'),cur=document.getElementById('lCur'),
      dur=document.getElementById('lDur'),speed=document.getElementById('lSpeed');
  function fmt(s){if(!isFinite(s))return'0:00';s=Math.floor(s);return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);}
  btn.addEventListener('click',function(){if(audio.paused)audio.play();else audio.pause();});
  audio.addEventListener('play',function(){btn.textContent='❚❚';btn.setAttribute('aria-label','Pause');});
  audio.addEventListener('pause',function(){btn.textContent='▶';btn.setAttribute('aria-label','Play');});
  audio.addEventListener('loadedmetadata',function(){dur.textContent=fmt(audio.duration);seek.max=audio.duration;});
  audio.addEventListener('timeupdate',function(){cur.textContent=fmt(audio.currentTime);seek.value=audio.currentTime;});
  seek.addEventListener('input',function(){audio.currentTime=parseFloat(seek.value);});
  speed.addEventListener('change',function(){audio.playbackRate=parseFloat(speed.value);});
  document.getElementById('completeBtn').addEventListener('click',function(){
    var d=doneList(),i=d.indexOf(day);
    if(i>-1)d.splice(i,1);else d.push(day);
    try{localStorage.setItem('abeCompleted',JSON.stringify(d));}catch(e){}
    location.reload();
  });
})();
