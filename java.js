(function(){
  var NUM='507 855 354', INTL='+48507855354';
  var ua=navigator.userAgent||'';
  var mobile=/Android|iPhone|iPad|iPod/i.test(ua)||(window.matchMedia&&matchMedia('(pointer:coarse)').matches&&innerWidth<1100);
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var H=document.documentElement;

  var toast=document.getElementById('toast'),tt;
  function say(t){
    toast.textContent=t;
    toast.classList.add('on');
    clearTimeout(tt);
    tt=setTimeout(function(){toast.classList.remove('on')},3800);
  }

  // płynne przejście wizualne przy kliknięciu każdego przycisku / linku akcji
  document.querySelectorAll('.btn, .hphone, .big').forEach(function(el){
    el.addEventListener('pointerdown',function(){
      if(reduce)return;
      el.classList.remove('is-pressed');
      void el.offsetWidth;
      el.classList.add('is-pressed');
    });
    ['pointerup','pointerleave','pointercancel','blur'].forEach(function(ev){
      el.addEventListener(ev,function(){
        el.classList.remove('is-pressed');
      });
    });
  });

  document.getElementById('y').textContent=new Date().getFullYear();

  var hint=document.getElementById('hint');
  if(hint){
    hint.textContent=mobile
      ?'Kliknij numer, żeby zadzwonić. Wysyłanie wiadomości z formularza otwiera aplikację SMS tylko na telefonie.'
      :'Otwieranie aplikacji wiadomości z formularza działa tylko na telefonie. Zadzwoń pod numer '+NUM+'.';
  }

  // na komputerze kliknięcie tel: nie otworzy rozmowy, więc pokazujemy jasny komunikat
  if(!mobile){
    document.querySelectorAll('[data-call]').forEach(function(a){
      a.addEventListener('click',function(e){
        e.preventDefault();
        say('Połączenia i szybkie wiadomości działają na telefonie — zadzwoń pod '+NUM+'.');
      });
    });
  }

  var fb=document.getElementById('fb');
  if(fb){
    fb.addEventListener('click',function(e){
      e.preventDefault();
      say('Link do Facebooka wkrótce');
    });
  }

  // obsługa formularza — otwiera wiadomości wyłącznie na telefonie
  var res=document.getElementById('res');
  var form=document.getElementById('f');
  if(form&&res){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var d=new FormData(this);
      var msg='Dzień dobry, proszę o darmową wycenę. Imię: '+d.get('n')+'. Miejscowość: '+d.get('m')+'. Zakres: '+d.get('z')+'.'+(d.get('o')?' '+d.get('o'):'');

      if(mobile){
        var sep=/iPhone|iPad|iPod/i.test(ua)?'&':'?';
        location.href='sms:'+INTL+sep+'body='+encodeURIComponent(msg);
        res.innerHTML='Otwieramy aplikację wiadomości z gotową treścią na numer <b>'+NUM+'</b>. Jeśli się nie otworzyła, zadzwoń: <a href="tel:'+INTL+'">'+NUM+'</a>.';
        say('Otwieramy aplikację wiadomości...');
      }else{
        res.innerHTML='<b>Uwaga:</b> wysyłanie wiadomości z formularza działa <b>tylko na telefonie</b>. Na komputerze zadzwoń pod numer <b>'+NUM+'</b> lub otwórz tę stronę w telefonie.';
        say('To działa tylko na telefonie — zadzwoń pod '+NUM);
      }
      res.classList.remove('on');
      void res.offsetWidth;
      res.classList.add('on');
    });
  }

  // płynne przewijanie do sekcji po kliknięciu dowolnego linku kotwicznego (#...)
  var navLinks=Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
  var scrollAnimId=null;

  function smoothScrollTo(targetEl){
    if(!targetEl)return;
    if(scrollAnimId){cancelAnimationFrame(scrollAnimId);scrollAnimId=null;}

    var header=document.querySelector('header');
    var headerH=(header&&header.offsetHeight)||70;
    var startY=window.scrollY;
    var targetTop=targetEl.id==='top'?0:Math.max(0,targetEl.getBoundingClientRect().top+startY-headerH-10);
    var dist=targetTop-startY;

    if(reduce||Math.abs(dist)<2){
      window.scrollTo(0,targetTop);
      return;
    }

    var duration=680;
    var startTime=null;

    function easeInOutCubic(t){
      return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    }

    function step(now){
      if(!startTime)startTime=now;
      var elapsed=now-startTime;
      var p=Math.min(1,elapsed/duration);
      window.scrollTo(0,startY+dist*easeInOutCubic(p));
      if(p<1){
        scrollAnimId=requestAnimationFrame(step);
      }else{
        scrollAnimId=null;
        if(targetEl.classList.contains('sec')){
          targetEl.classList.remove('focus-flash');
          void targetEl.offsetWidth;
          targetEl.classList.add('focus-flash');
          setTimeout(function(){targetEl.classList.remove('focus-flash');},980);
        }
      }
    }

    scrollAnimId=requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click',function(e){
      var href=this.getAttribute('href');
      if(!href||href==='#')return;
      var target=document.querySelector(href);
      if(!target)return;
      e.preventDefault();
      smoothScrollTo(target);
    });
  });

  // pasek postępu + stan nagłówka + podświetlenie aktywnej sekcji w menu
  var hd=document.querySelector('header');
  var bar=document.getElementById('bar');
  var sections=navLinks.map(function(a){return document.querySelector(a.getAttribute('href'));}).filter(Boolean);
  var busy=false;

  function onScroll(){
    var y=window.scrollY;
    var m=H.scrollHeight-innerHeight;
    if(hd)hd.classList.toggle('scrolled',y>30);
    if(bar)bar.style.transform='scaleX('+(m>0?Math.min(1,Math.max(0,y/m)):0)+')';

    var activeId='';
    var marker=y+160;
    for(var i=0;i<sections.length;i++){
      if(sections[i].offsetTop<=marker){
        activeId='#'+sections[i].id;
      }
    }
    navLinks.forEach(function(a){
      a.classList.toggle('active',a.getAttribute('href')===activeId);
    });

    busy=false;
  }

  addEventListener('scroll',function(){
    if(!busy){busy=true;requestAnimationFrame(onScroll);}
  },{passive:true});
  onScroll();

  // pulsujące przyciski główne
  document.querySelectorAll('.cta .btn:not(.ghost), .callbar .btn').forEach(function(b){
    b.classList.add('pulse');
  });

  if(reduce||!('IntersectionObserver' in window)){
    H.classList.remove('js');
    return;
  }

  // odsłanianie elementów przy scrollu
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  },{threshold:.05,rootMargin:'0px 0px -2% 0px'});

  document.querySelectorAll('.row,.promise li,.steps li,form,.areas,.intro p,.hint').forEach(function(el){
    var i=Array.prototype.indexOf.call(el.parentNode.children,el);
    el.style.setProperty('--d',(i%6)*0.07+'s');
    el.classList.add('rv');
    io.observe(el);
  });

  document.querySelectorAll('.sec h2').forEach(function(el){
    el.classList.add('clip');
    io.observe(el);
  });

  // lekkie przechylanie rysunku w hero (tylko na precyzyjnym wskaźniku)
  if(window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
    var hero=document.querySelector('.hero');
    var art=document.querySelector('.art');
    if(hero&&art){
      var rafTilt=null;
      hero.addEventListener('mousemove',function(e){
        if(rafTilt)return;
        rafTilt=requestAnimationFrame(function(){
          var r=hero.getBoundingClientRect();
          var x=(e.clientX-r.left)/r.width-.5;
          var y=(e.clientY-r.top)/r.height-.5;
          art.style.setProperty('--ry',(x*8).toFixed(2)+'deg');
          art.style.setProperty('--rx',(-y*6).toFixed(2)+'deg');
          rafTilt=null;
        });
      });
      hero.addEventListener('mouseleave',function(){
        if(rafTilt){cancelAnimationFrame(rafTilt);rafTilt=null;}
        art.style.setProperty('--ry','0deg');
        art.style.setProperty('--rx','0deg');
      });
    }
  }
})();