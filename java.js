(function(){
  'use strict';

  var NUM = '507 855 354';
  var INTL = '+48507855354';
  var ua = navigator.userAgent || '';
  var mobile = /Android|iPhone|iPad|iPod/i.test(ua) || (window.matchMedia && matchMedia('(pointer:coarse)').matches && innerWidth < 1100);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var H = document.documentElement;

  var toast = document.getElementById('toast');
  var tt = null;
  function say(t){
    if(!toast) return;
    toast.textContent = t;
    toast.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(function(){ toast.classList.remove('on'); }, 3400);
  }

  var yearEl = document.getElementById('y');
  if(yearEl) yearEl.textContent = String(new Date().getFullYear());

  // fallback rozszerzeń dla zdjęć 1..26 w głównym folderze
  document.querySelectorAll('#galleryGrid img').forEach(function(img){
    img.addEventListener('error', function(){
      var src = img.getAttribute('src') || '';
      var tried = img.getAttribute('data-fb') || '';
      if(/\.jpeg$/i.test(src) && tried !== 'jpg'){
        img.setAttribute('data-fb', 'jpg');
        img.src = src.replace(/\.jpeg$/i, '.jpg');
      } else if(tried === 'jpg' && !/\.png$/i.test(img.src)){
        img.setAttribute('data-fb', 'png');
        img.src = img.src.replace(/\.jpg$/i, '.png');
      }
    });
  });

  // kopiowanie numeru telefonu
  var copyBtn = document.getElementById('copyPhoneBtn');
  if(copyBtn){
    copyBtn.addEventListener('click', function(){
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(NUM).then(
          function(){ say('Skopiowano numer: ' + NUM); },
          function(){ say('Numer telefonu GATS: ' + NUM); }
        );
      } else {
        say('Numer telefonu GATS: ' + NUM);
      }
    });
  }

  // magnetyczne przyciski
  if(finePointer && !reduce){
    document.querySelectorAll('.mag').forEach(function(btn){
      btn.addEventListener('mousemove', function(e){
        var r = btn.getBoundingClientRect();
        var mx = ((e.clientX - (r.left + r.width / 2)) * 0.18).toFixed(1);
        var my = ((e.clientY - (r.top + r.height / 2)) * 0.22).toFixed(1);
        btn.style.setProperty('--mx', mx + 'px');
        btn.style.setProperty('--my', my + 'px');
      });
      btn.addEventListener('mouseleave', function(){
        btn.style.setProperty('--mx', '0px');
        btn.style.setProperty('--my', '0px');
      });
    });
  }

  // spotlight na kartach
  if(finePointer){
    document.querySelectorAll('.spotlight-group').forEach(function(group){
      group.addEventListener('mousemove', function(e){
        var card = e.target.closest('.spotlight-card');
        if(!card) return;
        var r = card.getBoundingClientRect();
        card.style.setProperty('--sx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--sy', (e.clientY - r.top) + 'px');
      });
    });
  }

  // liczniki w sekcji hero
  document.querySelectorAll('.count-num').forEach(function(el){
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    if(reduce || target === 0){
      el.textContent = String(target);
      return;
    }
    var start = null;
    var dur = 1100;
    function tick(now){
      if(!start) start = now;
      var prog = Math.min(1, (now - start) / dur);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - prog, 3))));
      if(prog < 1) requestAnimationFrame(tick);
    }
    setTimeout(function(){ requestAnimationFrame(tick); }, 400);
  });

  // cennik GATS (działy 1-12, robocizna, bez materiałów)
  var PRICE_DATA = [
    {
      sec: '1. Szpachlowanie i gładzie',
      scope: 'Szpachlowanie i malowanie',
      items: [
        {name: 'Szpachlowanie ścian', min: 25, max: 35, unit: 'm²'},
        {name: 'Gładź – 1 warstwa', min: 25, max: 35, unit: 'm²'},
        {name: 'Gładź – 2 warstwy', min: 40, max: 55, unit: 'm²'},
        {name: 'Gładź z szlifowaniem', min: 45, max: 65, unit: 'm²'},
        {name: 'Gładź na sufitach', min: 50, max: 70, unit: 'm²'},
        {name: 'Szlifowanie gładzi', min: 15, max: 22, unit: 'm²'},
        {name: 'Poszerzanie łączeń płyt GK', min: 15, max: 25, unit: 'mb'},
        {name: 'Szpachlowanie łączeń GK z taśmą', min: 20, max: 35, unit: 'mb'},
        {name: 'Szpachlowanie narożników', min: 15, max: 25, unit: 'mb'},
        {name: 'Naprawa pęknięć', min: 20, max: 40, unit: 'mb'}
      ]
    },
    {
      sec: '2. Gruntowanie i malowanie',
      scope: 'Malowanie agregatem',
      items: [
        {name: 'Gruntowanie ścian', min: 6, max: 10, unit: 'm²'},
        {name: 'Gruntowanie sufitów', min: 8, max: 12, unit: 'm²'},
        {name: 'Malowanie ścian – 2 razy', min: 22, max: 30, unit: 'm²'},
        {name: 'Malowanie sufitów – 2 razy', min: 25, max: 35, unit: 'm²'},
        {name: 'Malowanie agregatem', min: 18, max: 25, unit: 'm²'},
        {name: 'Gruntowanie + malowanie agregatem', min: 25, max: 35, unit: 'm²'},
        {name: 'Malowanie na kolor', min: 28, max: 40, unit: 'm²'},
        {name: 'Zabezpieczenie pomieszczenia', min: 8, max: 15, unit: 'm²'}
      ]
    },
    {
      sec: '3. Płyty kartonowo-gipsowe i zabudowy',
      scope: 'Ścianka z płyt GK',
      items: [
        {name: 'Przyklejenie płyty GK do ściany', min: 45, max: 65, unit: 'm²'},
        {name: 'Montaż stelaża ściennego', min: 40, max: 55, unit: 'm²'},
        {name: 'Stelaż + płyta GK na ścianie', min: 75, max: 100, unit: 'm²'},
        {name: 'Montaż sufitu GK na stelażu', min: 90, max: 120, unit: 'm²'},
        {name: 'Sufit podwieszany – kompletny', min: 120, max: 160, unit: 'm²'},
        {name: 'Sufit wielopoziomowy', min: 160, max: 220, unit: 'm²'},
        {name: 'Zabudowa poddasza / skosów GK', min: 100, max: 140, unit: 'm²'},
        {name: 'Ścianka działowa GK', min: 90, max: 130, unit: 'm²'},
        {name: 'Zabudowa rur i pionów', min: 120, max: 200, unit: 'm²'},
        {name: 'Zabudowa stelaża WC', min: 400, max: 700, unit: 'szt.'},
        {name: 'Zabudowa karnisza / wnęki', min: 100, max: 180, unit: 'mb'},
        {name: 'Obudowa belki GK', min: 80, max: 140, unit: 'mb'}
      ]
    },
    {
      sec: '4. Wełna, ocieplenie i stelaże',
      scope: 'Zabudowa poddasza lub sufit podwieszany',
      items: [
        {name: 'Ułożenie wełny – 1 warstwa', min: 20, max: 30, unit: 'm²'},
        {name: 'Ułożenie wełny – 2 warstwy', min: 35, max: 50, unit: 'm²'},
        {name: 'Montaż folii paroizolacyjnej', min: 12, max: 18, unit: 'm²'},
        {name: 'Montaż stelaża pod GK', min: 35, max: 50, unit: 'm²'},
        {name: 'Stelaż krzyżowy', min: 45, max: 60, unit: 'm²'},
        {name: 'Stelaż pod skosy', min: 40, max: 55, unit: 'm²'},
        {name: 'Montaż łat drewnianych', min: 25, max: 40, unit: 'm²'},
        {name: 'Montaż płyt OSB', min: 35, max: 55, unit: 'm²'},
        {name: 'OSB na podłodze poddasza', min: 40, max: 60, unit: 'm²'}
      ]
    },
    {
      sec: '5. Zbrojenie i łączenia',
      scope: 'Zabudowa poddasza lub sufit podwieszany',
      items: [
        {name: 'Zbrojenie łączeń GK taśmą papierową', min: 20, max: 30, unit: 'mb'},
        {name: 'Zbrojenie taśmą Tuff Tape', min: 25, max: 40, unit: 'mb'},
        {name: 'Zbrojenie flizeliną', min: 20, max: 30, unit: 'mb'},
        {name: 'Połączenie GK z murem', min: 30, max: 50, unit: 'mb'},
        {name: 'Połączenie GK z OSB', min: 35, max: 55, unit: 'mb'},
        {name: 'Zbrojenie narożników', min: 20, max: 35, unit: 'mb'},
        {name: 'Zbrojenie całej powierzchni siatką', min: 25, max: 40, unit: 'm²'}
      ]
    },
    {
      sec: '6. Układanie płytek',
      scope: 'Łazienka',
      items: [
        {name: 'Płytki podłogowe – standard', min: 120, max: 150, unit: 'm²'},
        {name: 'Płytki ścienne', min: 130, max: 160, unit: 'm²'},
        {name: 'Gres 60 × 60 cm', min: 130, max: 160, unit: 'm²'},
        {name: 'Gres 60 × 120 cm', min: 160, max: 210, unit: 'm²'},
        {name: 'Wielki format', min: 200, max: 300, unit: 'm²'},
        {name: 'Mozaika', min: 180, max: 280, unit: 'm²'},
        {name: 'Układanie w karo', min: 160, max: 210, unit: 'm²'},
        {name: 'Hydroizolacja', min: 40, max: 60, unit: 'm²'},
        {name: 'Wykonanie spadku pod prysznic', min: 250, max: 500, unit: 'szt.'},
        {name: 'Obróbka odpływu liniowego', min: 450, max: 700, unit: 'szt.'},
        {name: 'Fugowanie – gdy osobno', min: 20, max: 30, unit: 'm²'},
        {name: 'Silikonowanie', min: 20, max: 30, unit: 'mb'},
        {name: 'Otwór w płytce', min: 35, max: 60, unit: 'szt.'},
        {name: 'Cokół z płytek', min: 30, max: 45, unit: 'mb'}
      ]
    },
    {
      sec: '7. Szlifowanie płytek pod kątem 45°',
      scope: 'Łazienka',
      items: [
        {name: 'Szlifowanie 45° – standard', min: 60, max: 80, unit: 'mb'},
        {name: 'Gres twardy', min: 80, max: 100, unit: 'mb'},
        {name: 'Duży format', min: 90, max: 120, unit: 'mb'},
        {name: 'Narożniki wnęk', min: 100, max: 140, unit: 'mb'},
        {name: 'Szlifowanie i polerowanie krawędzi', min: 100, max: 150, unit: 'mb'}
      ]
    },
    {
      sec: '8. Łazienki – przykładowa robocizna za całość',
      scope: 'Łazienka',
      items: [
        {name: 'Mała łazienka 3–4 m² (orientacyjnie)', min: 7000, max: 10000, unit: 'kpl.'},
        {name: 'Łazienka 4–5 m² (orientacyjnie)', min: 9000, max: 13000, unit: 'kpl.'},
        {name: 'Łazienka 5–7 m² (orientacyjnie)', min: 11000, max: 16000, unit: 'kpl.'},
        {name: 'Łazienka 7–9 m² (orientacyjnie)', min: 14000, max: 20000, unit: 'kpl.'},
        {name: 'Łazienka premium / nietypowa (od 18 000 zł)', min: 18000, max: 25000, unit: 'kpl.'}
      ]
    },
    {
      sec: '9. Balkony i tarasy',
      scope: 'Inne',
      items: [
        {name: 'Hydroizolacja', min: 45, max: 65, unit: 'm²'},
        {name: 'Układanie płytek balkonowych', min: 150, max: 190, unit: 'm²'},
        {name: 'Płytki wielkoformatowe na balkonie', min: 190, max: 240, unit: 'm²'},
        {name: 'Cokoliki i obróbki', min: 35, max: 70, unit: 'mb'},
        {name: 'Wykonanie spadku', min: 40, max: 70, unit: 'm²'},
        {name: 'Uszczelnienie narożników i taśmy', min: 15, max: 25, unit: 'mb'}
      ]
    },
    {
      sec: '10. Schody – płytki i wykończenia',
      scope: 'Inne',
      items: [
        {name: 'Schody proste – stopień i podstopnica', min: 150, max: 190, unit: 'szt.'},
        {name: 'Schody zewnętrzne', min: 170, max: 220, unit: 'szt.'},
        {name: 'Schody zabiegowe', min: 200, max: 280, unit: 'szt.'},
        {name: 'Szlifowanie 45°', min: 70, max: 110, unit: 'mb'},
        {name: 'Cokoły schodowe', min: 40, max: 60, unit: 'mb'},
        {name: 'Obróbka boków', min: 50, max: 80, unit: 'mb'},
        {name: 'Kamień naturalny na schodach (wycena ind.)', min: 200, max: 320, unit: 'szt.'}
      ]
    },
    {
      sec: '11. Cegła dekoracyjna i kamień',
      scope: 'Inne',
      items: [
        {name: 'Cegła dekoracyjna', min: 90, max: 120, unit: 'm²'},
        {name: 'Cegła dekoracyjna z fugowaniem', min: 110, max: 140, unit: 'm²'},
        {name: 'Kamień dekoracyjny gipsowy', min: 100, max: 130, unit: 'm²'},
        {name: 'Kamień naturalny', min: 140, max: 190, unit: 'm²'},
        {name: 'Kamień nieregularny', min: 160, max: 220, unit: 'm²'},
        {name: 'Impregnacja kamienia', min: 15, max: 25, unit: 'm²'},
        {name: 'Docinanie narożników', min: 30, max: 50, unit: 'mb'}
      ]
    },
    {
      sec: '12. Pozostałe prace wykończeniowe',
      scope: 'Panele i listwy',
      items: [
        {name: 'Układanie paneli laminowanych', min: 35, max: 50, unit: 'm²'},
        {name: 'Montaż listew przypodłogowych', min: 15, max: 25, unit: 'mb'},
        {name: 'Montaż lameli', min: 50, max: 80, unit: 'm²'},
        {name: 'Beton architektoniczny', min: 100, max: 160, unit: 'm²'},
        {name: 'Tynk dekoracyjny', min: 100, max: 180, unit: 'm²'},
        {name: 'Kamienny dywan', min: 120, max: 180, unit: 'm²'},
        {name: 'Żywica epoksydowa – wałkiem', min: 60, max: 100, unit: 'm²'},
        {name: 'Montaż parapetów', min: 80, max: 150, unit: 'szt.'},
        {name: 'Montaż narożników aluminiowych', min: 15, max: 25, unit: 'mb'},
        {name: 'Drobne naprawy i poprawki', min: 60, max: 100, unit: 'h'}
      ]
    }
  ];

  var modeUnitBtn = document.getElementById('modeUnitBtn');
  var modeBathBtn = document.getElementById('modeBathBtn');
  var unitControls = document.getElementById('unitControls');
  var bathControls = document.getElementById('bathControls');
  var calcSection = document.getElementById('calcSection');
  var calcService = document.getElementById('calcService');
  var calcQty = document.getElementById('calcQty');
  var calcQtyVal = document.getElementById('calcQtyVal');
  var calcBathSize = document.getElementById('calcBathSize');
  var extraGrunt = document.getElementById('extraGrunt');
  var extra45 = document.getElementById('extra45');
  var extraPrep = document.getElementById('extraPrep');
  var calcPrice = document.getElementById('calcPrice');
  var calcNote = document.getElementById('calcNote');
  var applyCalcBtn = document.getElementById('applyCalcBtn');

  var form = document.getElementById('f');
  var scopeSelect = form ? form.querySelector('select[name="z"]') : null;
  var descArea = form ? form.querySelector('textarea[name="o"]') : null;
  var calcMode = 'unit';

  if(calcSection){
    PRICE_DATA.forEach(function(group, idx){
      var opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = group.sec;
      calcSection.appendChild(opt);
    });
  }

  function populateServices(){
    if(!calcSection || !calcService) return;
    var g = PRICE_DATA[parseInt(calcSection.value, 10) || 0] || PRICE_DATA[0];
    calcService.innerHTML = '';
    g.items.forEach(function(item, idx){
      var opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = item.name + ' (' + item.min + '–' + item.max + ' zł/' + item.unit + ')';
      calcService.appendChild(opt);
    });
    syncQtyLimits();
  }

  function syncQtyLimits(){
    if(!calcSection || !calcService || !calcQty) return;
    var g = PRICE_DATA[parseInt(calcSection.value, 10) || 0] || PRICE_DATA[0];
    var item = g.items[parseInt(calcService.value, 10) || 0] || g.items[0];
    if(item.unit === 'kpl.'){
      calcQty.min = '1';
      calcQty.max = '5';
      calcQty.value = '1';
    } else if(item.unit === 'szt.' || item.unit === 'h'){
      calcQty.min = '1';
      calcQty.max = '80';
      var curSmall = parseInt(calcQty.value, 10) || 8;
      calcQty.value = String(Math.min(Math.max(curSmall, 1), 80));
    } else {
      calcQty.min = '1';
      calcQty.max = '200';
      var curBig = parseInt(calcQty.value, 10) || 20;
      calcQty.value = String(Math.min(Math.max(curBig, 1), 200));
    }
    updateCalc();
  }

  function fmt(n){
    return Math.round(n).toLocaleString('pl-PL');
  }

  function updateCalc(){
    if(!calcPrice) return;
    var minTotal = 0;
    var maxTotal = 0;
    var summary = '';

    if(calcMode === 'unit'){
      var g = PRICE_DATA[parseInt(calcSection && calcSection.value, 10) || 0] || PRICE_DATA[0];
      var item = g.items[parseInt(calcService && calcService.value, 10) || 0] || g.items[0];
      var qty = parseInt(calcQty && calcQty.value, 10) || 1;
      if(calcQtyVal) calcQtyVal.textContent = qty + ' ' + item.unit;
      minTotal = item.min * qty;
      maxTotal = item.max * qty;
      summary = item.name + ' (' + qty + ' ' + item.unit + ')';
    } else {
      var raw = (calcBathSize && calcBathSize.value) || '7000|10000';
      var parts = raw.split('|');
      minTotal = parseFloat(parts[0]) || 7000;
      maxTotal = parseFloat(parts[1]) || 10000;
      var bOpt = calcBathSize && calcBathSize.options[calcBathSize.selectedIndex];
      summary = (bOpt && bOpt.getAttribute('data-label')) || 'Łazienka';
    }

    var extras = [];
    if(extraGrunt && extraGrunt.checked){ minTotal += 6 * 15; maxTotal += 12 * 15; extras.push('gruntowanie 15 m²'); }
    if(extra45 && extra45.checked){ minTotal += 60 * 5; maxTotal += 120 * 5; extras.push('szlif 45° 5 mb'); }
    if(extraPrep && extraPrep.checked){ minTotal += 8 * 15; maxTotal += 15 * 15; extras.push('zabezpieczenie 15 m²'); }

    calcPrice.textContent = fmt(minTotal) + ' – ' + fmt(maxTotal) + ' zł';
    if(calcNote){
      var exTxt = extras.length ? ' + dodatki (' + extras.join(', ') + ')' : '';
      calcNote.textContent = summary + exTxt + '. Orientacyjna robocizna bez materiałów — dokładną kwotę ustalamy po oględzinach.';
    }
  }

  if(modeUnitBtn && modeBathBtn){
    modeUnitBtn.addEventListener('click', function(){
      calcMode = 'unit';
      modeUnitBtn.classList.add('active');
      modeBathBtn.classList.remove('active');
      if(unitControls) unitControls.hidden = false;
      if(bathControls) bathControls.hidden = true;
      updateCalc();
    });
    modeBathBtn.addEventListener('click', function(){
      calcMode = 'bath';
      modeBathBtn.classList.add('active');
      modeUnitBtn.classList.remove('active');
      if(unitControls) unitControls.hidden = true;
      if(bathControls) bathControls.hidden = false;
      updateCalc();
    });
  }

  if(calcSection) calcSection.addEventListener('change', populateServices);
  if(calcService) calcService.addEventListener('change', syncQtyLimits);
  if(calcQty) calcQty.addEventListener('input', updateCalc);
  if(calcBathSize) calcBathSize.addEventListener('change', updateCalc);
  [extraGrunt, extra45, extraPrep].forEach(function(cb){
    if(cb) cb.addEventListener('change', updateCalc);
  });

  populateServices();

  if(applyCalcBtn){
    applyCalcBtn.addEventListener('click', function(){
      var g = PRICE_DATA[parseInt(calcSection && calcSection.value, 10) || 0] || PRICE_DATA[0];
      var targetScope = calcMode === 'bath' ? 'Łazienka' : g.scope;
      if(scopeSelect){
        for(var i = 0; i < scopeSelect.options.length; i++){
          if(scopeSelect.options[i].value === targetScope){
            scopeSelect.selectedIndex = i;
            break;
          }
        }
      }
      if(descArea){
        var line = 'Wycena orientacyjna: ' + (calcPrice ? calcPrice.textContent : '') + (calcNote ? ' (' + calcNote.textContent + ')' : '') + '.';
        descArea.value = descArea.value ? (descArea.value + ' ' + line) : line;
      }
      say('Przeniesiono orientacyjną wycenę do formularza');
      smoothScrollTo(document.getElementById('wycena'));
    });
  }

  // ulubione zdjęcia do zapytania
  var savedNums = [];
  var savedCountHeader = document.getElementById('savedCountHeader');
  var savedListText = document.getElementById('savedListText');
  var savedJumpBtn = document.getElementById('savedJumpBtn');
  var lbFav = document.getElementById('lbFav');

  function syncSavedUI(){
    if(savedCountHeader) savedCountHeader.textContent = String(savedNums.length);
    if(savedListText) savedListText.textContent = savedNums.length ? savedNums.join(', ') : 'brak';
    document.querySelectorAll('.shot').forEach(function(shot){
      var num = shot.getAttribute('data-num');
      var btn = shot.querySelector('.fav-btn');
      if(btn) btn.classList.toggle('is-fav', savedNums.indexOf(num) >= 0);
    });
  }

  function toggleFav(num){
    if(!num) return;
    var idx = savedNums.indexOf(num);
    if(idx >= 0){
      savedNums.splice(idx, 1);
      say('Usunięto zdjęcie ' + num + ' z zapytania');
    } else {
      savedNums.push(num);
      say('Dodano zdjęcie ' + num + ' do zapytania');
    }
    syncSavedUI();
  }

  document.querySelectorAll('.fav-btn').forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.stopPropagation();
      var shot = btn.closest('.shot');
      if(shot) toggleFav(shot.getAttribute('data-num'));
    });
  });

  if(savedJumpBtn){
    savedJumpBtn.addEventListener('click', function(){
      smoothScrollTo(document.getElementById('wycena'));
    });
  }

  var hint = document.getElementById('hint');
  if(hint){
    hint.textContent = mobile
      ? 'Kliknij numer, żeby zadzwonić. Wysyłanie wiadomości z formularza otwiera aplikację SMS tylko na telefonie.'
      : 'Otwieranie aplikacji wiadomości z formularza działa tylko na telefonie. Zadzwoń pod numer ' + NUM + '.';
  }
  if(!mobile){
    document.querySelectorAll('[data-call]').forEach(function(a){
      a.addEventListener('click', function(e){
        e.preventDefault();
        say('Połączenia i szybkie wiadomości działają na telefonie — zadzwoń pod ' + NUM + '.');
      });
    });
  }

  var res = document.getElementById('res');
  if(form && res){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var d = new FormData(this);
      var favPart = savedNums.length ? ' Wybrane zdjęcia: ' + savedNums.join(', ') + '.' : '';
      var msg = 'Dzień dobry, proszę o darmową wycenę. Imię: ' + (d.get('n') || '') + '. Miejscowość: ' + (d.get('m') || '') + '. Zakres: ' + (d.get('z') || '') + '.' + favPart + (d.get('o') ? ' ' + d.get('o') : '');

      if(mobile){
        var sep = /iPhone|iPad|iPod/i.test(ua) ? '&' : '?';
        location.href = 'sms:' + INTL + sep + 'body=' + encodeURIComponent(msg);
        res.innerHTML = 'Otwieramy aplikację wiadomości z gotową treścią na numer <b>' + NUM + '</b>.';
        say('Otwieramy aplikację wiadomości...');
      } else {
        res.innerHTML = '<b>Uwaga:</b> wysyłanie wiadomości z formularza działa <b>tylko na telefonie</b>. Zadzwoń pod numer <b>' + NUM + '</b> lub napisz bezpośrednio z telefonu.';
        say('To działa tylko na telefonie — zadzwoń pod ' + NUM);
      }
      res.classList.remove('on');
      void res.offsetWidth;
      res.classList.add('on');
    });
  }

  // płynne przewijanie sekcji
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
  var scrollAnimId = null;

  function smoothScrollTo(targetEl){
    if(!targetEl) return;
    if(scrollAnimId){
      cancelAnimationFrame(scrollAnimId);
      scrollAnimId = null;
    }
    var header = document.querySelector('header');
    var headerH = (header && header.offsetHeight) || 74;
    var startY = window.scrollY;
    var targetTop = targetEl.id === 'top' ? 0 : Math.max(0, targetEl.getBoundingClientRect().top + startY - headerH - 10);
    var dist = targetTop - startY;
    if(reduce || Math.abs(dist) < 2){
      window.scrollTo(0, targetTop);
      return;
    }
    var duration = 650;
    var startTime = null;
    function ease(t){ return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function step(now){
      if(!startTime) startTime = now;
      var p = Math.min(1, (now - startTime) / duration);
      window.scrollTo(0, startY + dist * ease(p));
      if(p < 1){
        scrollAnimId = requestAnimationFrame(step);
      } else {
        scrollAnimId = null;
        if(targetEl.classList.contains('sec')){
          targetEl.classList.remove('focus-flash');
          void targetEl.offsetWidth;
          targetEl.classList.add('focus-flash');
          setTimeout(function(){ targetEl.classList.remove('focus-flash'); }, 980);
        }
      }
    }
    scrollAnimId = requestAnimationFrame(step);
  }

  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click', function(e){
      var href = this.getAttribute('href');
      if(!href || href === '#') return;
      var target = document.querySelector(href);
      if(!target) return;
      e.preventDefault();
      if(link.id === 'lbQuote' && lightbox && !lightbox.hidden) closeLightbox();
      smoothScrollTo(target);
    });
  });

  // 1 rząd zdjęć (26 sztuk) + skip strzałkami po bokach jak w Netflix
  var scroller = document.getElementById('galleryScroller');
  var scrollFill = document.getElementById('galleryScrollFill');
  var slideLeftBtn = document.getElementById('slideLeftBtn');
  var slideRightBtn = document.getElementById('slideRightBtn');
  var shots = Array.prototype.slice.call(document.querySelectorAll('#galleryGrid .shot'));
  var currentIndex = 0;

  function updateScrollBar(){
    if(!scroller || !scrollFill) return;
    var max = scroller.scrollWidth - scroller.clientWidth;
    if(max <= 0){
      scrollFill.style.width = '100%';
      return;
    }
    var pct = Math.max(12, Math.min(100, ((scroller.scrollLeft + scroller.clientWidth) / scroller.scrollWidth) * 100));
    scrollFill.style.width = pct.toFixed(1) + '%';
  }

  function skipRow(dir){
    if(!scroller) return;
    var step = Math.max(320, Math.round(scroller.clientWidth * 0.82)) * dir;
    scroller.scrollBy({left: step, behavior: reduce ? 'auto' : 'smooth'});
    setTimeout(updateScrollBar, 260);
  }

  if(scroller){
    scroller.addEventListener('scroll', updateScrollBar, {passive: true});
    addEventListener('resize', updateScrollBar, {passive: true});
    setTimeout(updateScrollBar, 150);

    var isDown = false;
    var startX = 0;
    var startScroll = 0;
    scroller.addEventListener('mousedown', function(e){
      if(e.target.closest('button')) return;
      isDown = true;
      scroller.classList.add('dragging');
      startX = e.pageX - scroller.offsetLeft;
      startScroll = scroller.scrollLeft;
    });
    window.addEventListener('mouseup', function(){
      isDown = false;
      scroller.classList.remove('dragging');
    });
    scroller.addEventListener('mousemove', function(e){
      if(!isDown) return;
      e.preventDefault();
      var x = e.pageX - scroller.offsetLeft;
      scroller.scrollLeft = startScroll - (x - startX) * 1.4;
    });
  }

  if(slideLeftBtn){
    slideLeftBtn.addEventListener('click', function(e){
      e.stopPropagation();
      skipRow(-1);
    });
  }
  if(slideRightBtn){
    slideRightBtn.addEventListener('click', function(e){
      e.stopPropagation();
      skipRow(1);
    });
  }

  // lightbox
  var lightbox = document.getElementById('lightbox');
  var lbMedia = document.getElementById('lbMedia');
  var lbImg = document.getElementById('lbImg');
  var lbZoomHint = document.getElementById('lbZoomHint');
  var lbCounter = document.getElementById('lbCounter');
  var lbNumHeading = document.getElementById('lbNumHeading');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var lbQuote = document.getElementById('lbQuote');
  var lastFocusedShot = null;

  function resetZoom(){
    if(lbMedia) lbMedia.classList.remove('zoomed');
    if(lbZoomHint) lbZoomHint.textContent = 'Kliknij zdjęcie, aby przybliżyć';
  }
  if(lbMedia){
    lbMedia.addEventListener('click', function(){
      var z = lbMedia.classList.toggle('zoomed');
      if(lbZoomHint) lbZoomHint.textContent = z ? 'Kliknij ponownie, aby oddalić' : 'Kliknij zdjęcie, aby przybliżyć';
    });
  }

  function renderLightbox(idx){
    if(!shots.length) return;
    resetZoom();
    currentIndex = (idx + shots.length) % shots.length;
    var shot = shots[currentIndex];
    var img = shot.querySelector('img');
    var scope = shot.getAttribute('data-scope') || 'Inne';
    var num = shot.getAttribute('data-num') || '';

    if(img && lbImg){
      lbImg.src = img.getAttribute('src') || '';
      lbImg.alt = img.getAttribute('alt') || '';
    }
    if(lbCounter) lbCounter.textContent = (currentIndex + 1) + ' / ' + shots.length;
    if(lbNumHeading) lbNumHeading.textContent = 'Realizacja ' + num;
    if(lbFav){
      var isF = savedNums.indexOf(num) >= 0;
      lbFav.textContent = (isF ? '★ Zaznaczone ' : '☆ Zaznacz ') + num;
      lbFav.onclick = function(){
        toggleFav(num);
        renderLightbox(currentIndex);
      };
    }
    if(lbQuote){
      lbQuote.onclick = function(){
        if(scopeSelect){
          for(var i = 0; i < scopeSelect.options.length; i++){
            if(scopeSelect.options[i].value === scope){
              scopeSelect.selectedIndex = i;
              break;
            }
          }
        }
      };
    }
  }

  function openLightbox(shot, triggerEl){
    if(!lightbox) return;
    lastFocusedShot = triggerEl || null;
    var idx = shots.indexOf(shot);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.hidden = false;
    document.body.classList.add('lb-open');
    if(lbNext) lbNext.focus();
  }

  function closeLightbox(){
    if(!lightbox || lightbox.hidden) return;
    resetZoom();
    lightbox.hidden = true;
    document.body.classList.remove('lb-open');
    if(lastFocusedShot && typeof lastFocusedShot.focus === 'function') lastFocusedShot.focus();
  }

  shots.forEach(function(shot){
    var btn = shot.querySelector('.shot-btn');
    if(btn){
      btn.addEventListener('click', function(){
        openLightbox(shot, btn);
      });
    }
  });

  if(lbPrev) lbPrev.addEventListener('click', function(){ renderLightbox(currentIndex - 1); });
  if(lbNext) lbNext.addEventListener('click', function(){ renderLightbox(currentIndex + 1); });

  if(lightbox){
    lightbox.querySelectorAll('[data-close]').forEach(function(el){
      el.addEventListener('click', closeLightbox);
    });
    var touchStartX = 0;
    lightbox.addEventListener('touchstart', function(e){
      if(e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, {passive: true});
    lightbox.addEventListener('touchend', function(e){
      if(!e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if(Math.abs(dx) > 45) renderLightbox(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }, {passive: true});
  }

  document.addEventListener('keydown', function(e){
    if(!lightbox || lightbox.hidden) return;
    if(e.key === 'Escape') closeLightbox();
    else if(e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
    else if(e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
  });

  // pasek postępu scrolla i aktywne linki w menu
  var hd = document.querySelector('header');
  var bar = document.getElementById('bar');
  var sections = navLinks.map(function(a){ return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  var busy = false;

  function onScroll(){
    var y = window.scrollY;
    var m = H.scrollHeight - innerHeight;
    H.style.setProperty('--sy', y + 'px');
    if(hd) hd.classList.toggle('scrolled', y > 30);
    if(bar) bar.style.transform = 'scaleX(' + (m > 0 ? Math.min(1, Math.max(0, y / m)) : 0) + ')';
    var activeId = '';
    var marker = y + 160;
    for(var i = 0; i < sections.length; i++){
      if(sections[i].offsetTop <= marker) activeId = '#' + sections[i].id;
    }
    navLinks.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href') === activeId); });
    busy = false;
  }

  addEventListener('scroll', function(){
    if(!busy){
      busy = true;
      requestAnimationFrame(onScroll);
    }
  }, {passive: true});
  onScroll();

  document.querySelectorAll('.cta .btn:not(.ghost), .callbar .btn').forEach(function(b){
    b.classList.add('pulse');
  });

  if(reduce || !('IntersectionObserver' in window)){
    H.classList.remove('js');
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold: 0.05});

  document.querySelectorAll('.row, .promise li, .steps li, form, .areas').forEach(function(el){
    el.classList.add('rv');
    io.observe(el);
  });
})();