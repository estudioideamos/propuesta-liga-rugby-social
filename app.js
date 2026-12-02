const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduced.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion');
  const reveal = new IntersectionObserver((entries, observer)=>{
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('shown');
      observer.unobserve(entry.target);
    }
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(item=>reveal.observe(item));
}
const progress = document.querySelector('.progress');
let frame;
function updateProgress() {
  frame = undefined;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX('+(max > 0 ? Math.max(0,Math.min(1,window.scrollY/max)) : 0)+')';
}
function scheduleProgress() {
  if (frame === undefined) frame = requestAnimationFrame(updateProgress);
}
window.addEventListener('scroll',scheduleProgress,{passive:true});
window.addEventListener('resize',scheduleProgress);
scheduleProgress();
