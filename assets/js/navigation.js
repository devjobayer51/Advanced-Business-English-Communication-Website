(function(){
  var toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.main-nav');
  if(toggle&&nav){toggle.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',open?'true':'false');
  });}
  var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
})();
