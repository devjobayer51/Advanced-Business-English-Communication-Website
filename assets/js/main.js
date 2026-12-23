(function(){
  /* Scroll reveal */
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('visible');});

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q=item.querySelector('.faq-q');
    if(q) q.addEventListener('click',function(){
      var open=item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(i){i.classList.remove('open');});
      if(!open) item.classList.add('open');
    });
  });

  /* Audio player (free clips; every lesson page has its own day clip) */
  var audio=document.getElementById('bookAudio');
  if(audio){
    var playBtn=document.getElementById('playBtn'),seek=document.getElementById('seek'),
        cur=document.getElementById('curTime'),dur=document.getElementById('durTime'),
        now=document.getElementById('nowPlaying'),speed=document.getElementById('speed'),
        items=Array.prototype.slice.call(document.querySelectorAll('.playlist button'));
    function fmt(s){if(!isFinite(s))return'0:00';s=Math.floor(s);return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);}
    function load(btn,autoplay){
      items.forEach(function(b){b.classList.remove('playing');});
      btn.classList.add('playing');
      audio.src=btn.getAttribute('data-src');
      now.textContent=btn.getAttribute('data-title');
      audio.playbackRate=parseFloat(speed.value);
      if(autoplay) audio.play();
    }
    items.forEach(function(btn){btn.addEventListener('click',function(){load(btn,true);});});
    playBtn.addEventListener('click',function(){
      if(!audio.src&&items.length){load(items[0],true);return;}
      if(audio.paused) audio.play(); else audio.pause();
    });
    audio.addEventListener('play',function(){playBtn.textContent='❚❚';playBtn.setAttribute('aria-label','Pause');});
    audio.addEventListener('pause',function(){playBtn.textContent='▶';playBtn.setAttribute('aria-label','Play');});
    audio.addEventListener('loadedmetadata',function(){dur.textContent=fmt(audio.duration);seek.max=audio.duration;});
    audio.addEventListener('timeupdate',function(){cur.textContent=fmt(audio.currentTime);seek.value=audio.currentTime;});
    seek.addEventListener('input',function(){audio.currentTime=parseFloat(seek.value);});
    speed.addEventListener('change',function(){audio.playbackRate=parseFloat(speed.value);});
    audio.addEventListener('ended',function(){
      var i=items.findIndex(function(b){return b.classList.contains('playing');});
      if(i>=0&&i<items.length-1) load(items[i+1],true);
    });
    if(items.length){now.textContent=items[0].getAttribute('data-title');items[0].classList.add('playing');audio.src=items[0].getAttribute('data-src');}
  }

  /* Free book PDF download (config-controlled; lessons are always free) */
  var freeBtn=document.getElementById('freeDownloadBtn'),freeNote=document.getElementById('freeNote');
  if(freeBtn){
    if(cfg.freeDownloadEnabled&&cfg.freeDownloadUrl){freeBtn.href=cfg.freeDownloadUrl;freeBtn.removeAttribute('disabled');}
    else{freeBtn.setAttribute('disabled','');freeBtn.addEventListener('click',function(e){e.preventDefault();});
      if(freeNote)freeNote.textContent='PDF download link coming soon — meanwhile all 90 lessons and audio are free on this website.';}
  }
})();
