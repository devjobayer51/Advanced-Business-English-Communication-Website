(function(){
  var grid=document.getElementById('lessonGrid'); if(!grid||!window.LESSONS) return;
  var search=document.getElementById('lessonSearch'), phaseSel=document.getElementById('phaseFilter');
  function done(){ try{return JSON.parse(localStorage.getItem('abeCompleted')||'[]');}catch(e){return[];} }
  function renderProgress(){
    var d=done(), pct=Math.round(d.length/90*100);
    document.getElementById('progressText').textContent=d.length+' of 90 lessons completed ('+pct+'%)';
    document.getElementById('progressFill').style.width=pct+'%';
    var next=1; while(d.indexOf(next)>-1&&next<90) next++;
    var last=parseInt(localStorage.getItem('abeLastDay')||'0',10);
    var resume=document.getElementById('resumeBtn');
    if(last>0&&d.indexOf(last)===-1){resume.href='lesson.html?day='+last;resume.textContent='▶ Continue Day '+last;}
    else if(d.length<90){resume.href='lesson.html?day='+next;resume.textContent='▶ '+(d.length?'Continue with Day '+next:'Start Day 1 — Free');}
    else{resume.href='lesson.html?day=90';resume.textContent='🎓 Programme complete — revisit Day 90';}
  }
  function render(){
    var q=(search.value||'').toLowerCase(), ph=phaseSel.value, d=done(), html='', curPhase=0, shown=0;
    window.LESSONS.forEach(function(l){
      if(ph!=='all'&&String(l.phase)!==ph) return;
      if(q&&('day '+l.day+' '+l.title).toLowerCase().indexOf(q)===-1) return;
      shown++;
      if(l.phase!==curPhase){ if(curPhase) html+='</div></div>';
        curPhase=l.phase;
        html+='<div class="phase-block"><p class="eyebrow">Phase '+l.phase+' · Day '+((l.phase-1)*10+1)+'–'+(l.phase*10)+'</p><h2>'+window.PHASES[l.phase]+'</h2><div class="lesson-grid">'; }
      var isDone=d.indexOf(l.day)>-1;
      html+='<a class="lesson-card'+(isDone?' completed':'')+'" href="lesson.html?day='+l.day+'">'
        +(isDone?'<span class="done-badge">✓ Done</span>':'')
        +'<span class="day-num">DAY '+l.day+' · FREE 🎧</span><h3>'+l.title+'</h3><p>'+l.goal+'</p></a>';
    });
    if(curPhase) html+='</div></div>';
    grid.innerHTML=shown?html:'<p class="lead">No lesson matches your search. Try another word, or clear the search to see all 90 free lessons.</p>';
    renderProgress();
  }
  search.addEventListener('input',render); phaseSel.addEventListener('change',render); render();
})();
