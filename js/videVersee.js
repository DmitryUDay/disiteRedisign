(function(){
var sc=[].slice.call(document.querySelectorAll('.scene')),
    cd=[].slice.call(document.querySelectorAll('.btnsas')),
    tag=document.getElementById('tag'),
    pp=document.getElementById('pp'),
    cur=-1,
    t=null,
    playing=true;

function go(i){
  cur=i;
  clearTimeout(t);
  sc.forEach(function(s,k){
    s.classList.remove('on');
    if(k===i){ void s.offsetWidth; s.classList.add('on'); }
  });
  cd.forEach(function(c,k){
    c.classList.remove('on');
    if(k===i){ void c.offsetWidth; c.classList.add('on'); }
  });
  // tag.textContent='Шаг '+(i+1)+' из 5';
  if(playing) t=setTimeout(function(){ go((cur+1)%5); },6000);
}

// клик по карточке — ручное переключение, цикл продолжается
cd.forEach(function(c,k){
  c.addEventListener('click',function(){ go(k); });
});

// === АВТОСТАРТ ПРИ ЗАГРУЗКЕ ===
// сразу запускаем шаг 1 и цикл, кнопка "Пауза" уже в активном состоянии
go(0);
})();