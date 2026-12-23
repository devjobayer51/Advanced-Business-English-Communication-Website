/* Language system: English (default) + Bengali implemented.
   More languages are listed as "coming soon" until real translations
   are added in data/translations/. Preference is remembered. */
(function(){
  var dict={
    en:{nav_home:"Home",nav_about:"About the Book",nav_programme:"90-Day Programme",nav_methods:"Learning Methods",nav_preview:"Book Preview",nav_pricing:"Free for Everyone",nav_lessons:"Free Lessons",nav_faq:"FAQ",nav_contact:"Contact",get_book:"Start Free Lessons",hero_eyebrow:"90-Day Advanced Speaking Programme",hero_title:"Speak Business English with <em>Confidence</em>",hero_lead:"An advanced 90-day programme for freelancers, web developers and digital marketers — British pronunciation, shadowing and mirroring practice, and the professional language of meetings, proposals and negotiation.",hero_cta1:"Start Free Lessons",hero_cta2:"Listen: Day 1 Audio",audio_title:"Listen Free: British English Audio"},
    bn:{nav_home:"হোম",nav_about:"বই সম্পর্কে",nav_programme:"৯০ দিনের প্রোগ্রাম",nav_methods:"শেখার পদ্ধতি",nav_preview:"বইয়ের প্রিভিউ",nav_pricing:"সবার জন্য ফ্রি",nav_lessons:"ফ্রি ক্লাস",nav_faq:"জিজ্ঞাসা",nav_contact:"যোগাযোগ",get_book:"ফ্রি ক্লাস শুরু করুন",hero_eyebrow:"৯০ দিনের অ্যাডভান্স স্পিকিং প্রোগ্রাম",hero_title:"আত্মবিশ্বাসের সাথে <em>বিজনেস ইংরেজি</em> বলুন",hero_lead:"ফ্রিল্যান্সার, ওয়েব ডেভেলপার ও ডিজিটাল মার্কেটারদের জন্য অ্যাডভান্স ৯০ দিনের প্রোগ্রাম — ব্রিটিশ উচ্চারণ, শ্যাডোয়িং ও মিররিং অনুশীলন, আর মিটিং, প্রপোজাল ও নেগোসিয়েশনের পেশাদার ভাষা।",hero_cta1:"ফ্রি ক্লাস শুরু করুন",hero_cta2:"Day 1 অডিও শুনুন",audio_title:"ফ্রি শুনুন: ব্রিটিশ ইংরেজি অডিও"}
  };
  function apply(lang){
    if(!dict[lang]) lang='en';
    document.documentElement.lang=lang;
    document.documentElement.dir=(lang==='ar')?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k=el.getAttribute('data-i18n');
      el.innerHTML=dict[lang][k]||dict.en[k]||el.innerHTML;
    });
    try{localStorage.setItem('siteLang',lang);}catch(e){}
    var sel=document.getElementById('languageSelect'); if(sel) sel.value=lang;
  }
  var saved='en'; try{saved=localStorage.getItem('siteLang')||'en';}catch(e){}
  document.addEventListener('DOMContentLoaded',function(){
    apply(saved);
    var sel=document.getElementById('languageSelect');
    if(sel) sel.addEventListener('change',function(){apply(sel.value);});
  });
})();
