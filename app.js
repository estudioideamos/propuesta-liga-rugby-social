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

async function loadExchangeRate() {
  const value = document.querySelector('#exchange-value');
  const updated = document.querySelector('#exchange-time');
  try {
    const response = await fetch('https://dolarapi.com/v1/dolares/oficial',{signal:AbortSignal.timeout(6500)});
    if (!response.ok) throw new Error('Cotización no disponible');
    const rate = await response.json();
    const date = new Date(rate.fechaActualizacion);
    if (rate.moneda !== 'USD' || !Number.isFinite(rate.venta) || rate.venta <= 0 || !Number.isFinite(+date)) {
      throw new Error('Cotización inválida');
    }
    const argentina = new Intl.DateTimeFormat('es-AR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Argentina/Buenos_Aires'});
    const amount = new Intl.NumberFormat('es-AR',{minimumFractionDigits:2,maximumFractionDigits:2});
    value.textContent = 'ARS ' + amount.format(rate.venta);
    updated.textContent = 'Última actualización: ' + argentina.format(date) + ' (Argentina)';
  } catch {
    value.textContent = 'Cotización no disponible';
    updated.textContent = 'Consultá el valor en la fuente.';
  }
}
loadExchangeRate();
