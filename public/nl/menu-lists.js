// Opens the lists behind "Lockers" and "Sports" in the menu. Works with a tap, a mouse and the keyboard.
(function(){
  var html=document.documentElement,nav=document.getElementById('mnav'),burger=document.querySelector('.mbtn');
  if(!nav||!burger)return;
  var from=null,subs=[].slice.call(nav.querySelectorAll('.msub'));
  function close(focus){subs.forEach(function(s){s.hidden=true});nav.querySelectorAll('[data-sub]').forEach(function(a){a.setAttribute('aria-expanded','false')});if(focus&&from)from.focus();from=null}
  function open(a){var s=document.getElementById(a.dataset.sub);if(!s)return;close();from=a;s.hidden=false;s.scrollTop=0;a.setAttribute('aria-expanded','true');s.querySelector('button').focus()}
  // Before the menu's own handlers, which close it on any link.
  nav.addEventListener('click',function(e){
    var a=e.target.closest('[data-sub]');
    if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();e.stopPropagation();open(a);return}
    if(e.target.closest('.msub button')){close(true);return}
    if(e.target.closest('.msub a'))close();
  },true);
  burger.addEventListener('click',function(){close()});
  window.addEventListener('keydown',function(e){
    var s=subs.filter(function(x){return !x.hidden})[0];
    if(!html.classList.contains('men'))return;
    if(e.key==='Escape'&&s){e.stopImmediatePropagation();close(true);return}
    if(e.key!=='Tab')return;
    var L=[burger].concat([].slice.call(s?s.querySelectorAll('button,a'):nav.querySelectorAll('.mhome,li a'))),k=L.indexOf(document.activeElement);
    e.preventDefault();e.stopImmediatePropagation();L[(k+(e.shiftKey?-1:1)+L.length)%L.length].focus();
  },true);
})();
