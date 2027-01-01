/* Photo viewer for the Mint by EGBank case: click to open, swipe, arrows, Escape */
(function(){
var d,track,cap,num,list=[],cur=0,from=null,t;
function build(){
  d=document.createElement('dialog');d.className='mkv';d.setAttribute('aria-label','Workshop photos');
  d.innerHTML='<div class="mkv-top"><span class="mkv-num" aria-live="polite"></span><button type="button" data-x>Close</button></div><div class="mkv-track" tabindex="-1"></div><div class="mkv-bot"><span class="mkv-cap"></span><div class="mkv-nav"><button type="button" data-p aria-label="Previous photo">&larr;</button><button type="button" data-n aria-label="Next photo">&rarr;</button></div></div>';
  document.body.appendChild(d);
  track=d.querySelector('.mkv-track');cap=d.querySelector('.mkv-cap');num=d.querySelector('.mkv-num');
  d.querySelector('[data-x]').onclick=function(){d.close()};
  d.querySelector('[data-p]').onclick=function(){go(cur-1)};
  d.querySelector('[data-n]').onclick=function(){go(cur+1)};
  /* keep the keys inside the viewer so Escape does not also close the project behind it */
  d.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}if(e.key==='Escape'){e.preventDefault();d.close()}});
  d.addEventListener('close',function(){if(from)from.focus({preventScroll:true});track.textContent=''});
  track.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(function(){var i=Math.round(track.scrollLeft/track.clientWidth);if(i!==cur&&list[i])mark(i)},60)},{passive:true});
}
function load(i){var s=track.children[i];if(s&&!s.firstChild.getAttribute('src'))s.firstChild.src=list[i].dataset.full}
function mark(i){cur=i;num.textContent=(i+1)+' of '+list.length;cap.textContent=list[i].querySelector('img').alt;load(i);load(i+1);load(i-1)}
function go(i,jump){i=(i+list.length)%list.length;var far=Math.abs(i-cur)>1||matchMedia('(prefers-reduced-motion:reduce)').matches;mark(i);track.scrollTo({left:i*track.clientWidth,behavior:jump||far?'instant':'smooth'})}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.mk-g button');if(!b)return;
  if(!d)build();
  from=b;list=[].slice.call(b.closest('.mk').querySelectorAll('.mk-g button'));
  track.textContent='';list.forEach(function(x){var s=document.createElement('div'),im=document.createElement('img');im.alt=x.querySelector('img').alt;s.appendChild(im);track.appendChild(s)});
  d.showModal();go(list.indexOf(b),true);
});
addEventListener('resize',function(){if(d&&d.open)track.scrollTo({left:cur*track.clientWidth,behavior:'instant'})});
/* film plays only while it is on screen */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var p=e.target.play();p&&p.catch(function(){})}else e.target.pause()})},{threshold:.25});
window.mintFilm=function(root){root.querySelectorAll('.mk-film').forEach(function(v){v.muted=true;io.observe(v)})};
window.mintFilm(document);
})();
