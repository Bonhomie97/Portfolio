
const header = document.getElementById('inicio');
const menuButton = header.querySelector('.menu-toggle');
const menu = document.getElementById('menu-principal');
const mobileNav = matchMedia('(max-width: 720px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.hidden = mobileNav.matches && !open;
}
function syncNav() {
  menuButton.hidden = !mobileNav.matches;
  setMenu(false);
}
syncNav();
mobileNav.addEventListener('change', syncNav);
menuButton.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('click', event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileNav.matches && !menu.hidden) {
    setMenu(false);
    menuButton.focus({ preventScroll: true });
  }
});

const motionSetting = matchMedia('(prefers-reduced-motion: reduce)');
const reducedMotion = motionSetting.matches;
const motionEase = 'cubic-bezier(.2,.75,.25,1)';

const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  const updateBackToTop = () => {
    const visible = window.scrollY > 400;
    backToTop.classList.toggle('is-visible', visible);
    backToTop.toggleAttribute('inert', !visible);
    backToTop.setAttribute('aria-hidden', String(!visible));
  };

  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
}

// Only animate visible content. Without JavaScript every section remains readable.
if (!reducedMotion && 'IntersectionObserver' in window && Element.prototype.animate) {
  const observer = new IntersectionObserver(entries => {
    let lastTop = -Infinity, column = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      observer.unobserve(el);
      if (motionSetting.matches || el.hidden) continue;
      const top = entry.boundingClientRect.top;
      column = Math.abs(top - lastTop) < 5 ? column + 1 : 0;
      lastTop = top;
      el.animate([{opacity:0, transform:'translateY(22px)'},{opacity:1, transform:'none'}],
        {duration:560, delay:Math.min(column,3)*65, easing:motionEase, fill:'backwards'});
    }
  }, {threshold:0.04});
  document.querySelectorAll('.am-projects__head,.pf-item,.am-service-head,.project-grid .project,.about-kicker,.about-title,.about-accordion,.am-contact__copy,.am-contact__art').forEach(el=>observer.observe(el));
}

document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});

// Las guías explican el proceso. Los casos se consultan en la galería.
function setupGuides() {
  const guides = {
    catalogos: {
      title: 'Catálogos interactivos',
      lead: 'Actualizá precios y ofertas en una planilla sin tener que rediseñar cada página.',
      steps: [
        ['layout', 'Diseñamos la plantilla', 'Definimos los productos, la cantidad de páginas y las variantes de oferta. Diseño la base en Figma y la conecto a Google Sheets.'],
        ['sheet', 'Completás la planilla', 'Cambiás precios, textos, imágenes y promociones en los espacios previstos. Cuando terminás, me avisás. No necesitás usar Figma.'],
        ['sync', 'Sincronizo y entrego', 'Sincronizo los cambios juntos, reviso cada página y te envío los archivos en PDF, PNG o JPG. La planilla no publica cambios por sí sola.']
      ],
      notes: [
        ['Plazos y mantenimiento', 'El diseño inicial se cotiza aparte. Las actualizaciones se entregan en hasta un día hábil desde que confirmás la carga. Podés pedir una tanda o acordar un abono mensual.'],
        ['¿Qué puedo modificar?', 'Además de los datos de cada producto, podés elegir cuotas o precios destacados y ocultar productos si lo previmos en la plantilla. Agregar espacios, páginas o nuevas variantes requiere un ajuste de diseño que se cotiza aparte.'],
        ['¿Puedo gestionar las actualizaciones?', 'Podemos evaluar la entrega de la plantilla y una capacitación. Antes revisamos los permisos y las herramientas necesarias. Si solo necesitás una edición, también podemos hacer un catálogo sin conexión a la planilla.']
      ],
      prompt: 'Mi catálogo tiene … productos y necesito actualizarlo cada …'
    },
    logos: {
      title: 'Diseño de logos',
      lead: 'Una marca que se reconozca incluso en el espacio de una foto de perfil.',
      steps: [
        ['talk', 'Conozco tu marca', 'Después del pago inicial coordinamos una charla, ese mismo día o en otra fecha. Me contás qué hacés, a quién querés llegar y qué colores o ideas te interesan.'],
        ['ideas', 'Elegís una propuesta', 'Te presento cinco propuestas iniciales. Sobre la que elijas trabajamos hasta tres rondas de correcciones sin costo adicional.'],
        ['files', 'Recibís tu logo', 'Preparo el logo principal, la versión para tu foto de perfil y las variantes positiva y negativa para fondos claros y oscuros.']
      ],
      notes: [
        ['Tiempo estimado', 'Tres semanas de trabajo. Después del pago inicial acordamos la fecha de inicio y el calendario de revisiones.'],
        ['Archivos y guía de uso', 'Recibís un PNG con fondo transparente, un archivo vectorial en SVG o PDF y una guía breve con la paleta de colores, las tipografías y ejemplos de uso.']
      ],
      prompt: 'Mi emprendimiento se llama … y quiero que el logo transmita …'
    },
    redes: {
      title: 'Redes sociales',
      lead: 'Un paquete mensual de diseño para que tu feed tenga una estética propia.',
      steps: [
        ['calendar', 'Planificamos el mes', 'Definimos los temas, los formatos y la cantidad de piezas. Si querés mostrar un producto o lugar en particular, me pasás las fotos.'],
        ['feed', 'Diseño el conjunto', 'Organizo la grilla y adapto colores, tipografías e imágenes a tu marca. El paquete puede combinar publicaciones, historias, carruseles, reels y animaciones.'],
        ['phone', 'Revisás y publicás', 'Revisamos las piezas y te entrego los archivos listos para publicar en los formatos que acordamos.']
      ],
      notes: [['¿Incluye la gestión de cuentas?', 'El paquete mensual incluye diseño. Si también necesitás que administre tus cuentas, definimos las tareas y las cotizo por separado.']],
      prompt: 'Mi marca es … Publico en … y necesito estas piezas por mes …'
    },
    pack: {
      title: 'Pack a medida',
      lead: 'Combiná los servicios que necesitás con un precio preferencial por contratarlos juntos.',
      steps: [
        ['choose', 'Elegís qué combinar', 'Revisamos qué tenés y qué te falta. Podés combinar diseño de logo, contenido para redes y catálogo sin tener que contratar los tres.'],
        ['layout', 'Acordamos el alcance', 'Te envío una propuesta con las piezas, el orden de trabajo, los plazos y el beneficio económico por contratar en conjunto.'],
        ['files', 'Recibís las piezas', 'Diseño todo con el mismo criterio visual. Revisamos cada entrega y te doy los archivos organizados por uso.']
      ],
      notes: [['¿Qué se cotiza aparte?', 'Si elegís un catálogo, su mantenimiento se presupuesta por separado. La gestión de redes también es opcional y tiene un costo adicional.']],
      prompt: 'Quiero combinar … Ya tengo … y me gustaría sumar …'
    }
  };

  // Ilustraciones de proceso, sin depender de imágenes de clientes.
  const illustrations = {
    layout: '<rect x="40" y="12" width="80" height="84" rx="5"/><path d="M50 25h42M50 32h29"/><path class="accent" d="M50 42h26v18H50zM84 42h26v18H84zM50 68h26v18H50zM84 68h26v18H84z"/>',
    sheet: '<rect x="22" y="20" width="116" height="68" rx="5"/><path class="accent" d="M23 21h114v16H23z"/><path d="M23 38h114M23 54h114M23 71h114M74 38v49M102 38v49"/><rect x="102" y="54" width="36" height="17" class="highlight"/><path d="M32 46h29M32 62h21M32 79h25"/>',
    sync: '<rect x="20" y="24" width="44" height="60" rx="4"/><path d="M20 39h44M20 54h44M20 69h44M47 39v45M71 54h18m-7-7 7 7-7 7"/><rect x="96" y="24" width="44" height="60" rx="4"/><path class="accent" d="M104 32h28v21h-28z"/><path d="M105 63h26m-26 8h17"/>',
    talk: '<path d="M38 22h67q7 0 7 7v28q0 7-7 7H59L41 78V64h-3q-7 0-7-7V29q0-7 7-7Z"/><path d="M45 38h47M45 48h27"/><circle class="accent" cx="111" cy="66" r="22"/><path d="m102 66 6 6 12-13"/>',
    ideas: '<circle cx="38" cy="34" r="14"/><path d="m80 19 16 28H64zM108 20h28v28h-28zM100 58l15 15-15 15-15-15z"/><rect class="accent" x="41" y="56" width="34" height="34" rx="9"/><path d="m50 73 6 6 12-13"/>',
    files: '<path d="M28 85V23h38l10 11h54v51z"/><rect x="61" y="14" width="45" height="61" rx="3"/><path d="M70 25h26m-26 9h14"/><path class="accent" d="M24 45h112l-6 43H30z"/><path d="m71 65 6 6 12-13"/>',
    calendar: '<rect x="31" y="19" width="98" height="72" rx="5"/><path d="M31 37h98M52 13v13m56-13v13M45 50h9m11 0h9m11 0h9m11 0h9M45 65h9m11 0h9m35 0h9M45 78h9m11 0h9m11 0h9m11 0h9"/><circle class="accent" cx="90" cy="65" r="7"/>',
    feed: '<path d="M34 18h26v32H34zM67 18h26v32H67zM100 18h26v32h-26zM34 58h26v32H34zM67 58h26v32H67zM100 58h26v32h-26z"/><path class="accent" d="M35 19h24v30H35zM68 59h24v30H68zM101 19h24v30h-24z"/><circle cx="80" cy="34" r="7"/><path d="m107 82 6-11 6 11z"/>',
    phone: '<rect x="55" y="10" width="50" height="88" rx="9"/><path d="M74 18h12M74 89h12"/><path class="accent" d="M62 29h36v48H62z"/><path d="m75 43 14 10-14 10z"/>',
    choose: '<rect x="24" y="30" width="48" height="48" rx="9"/><path class="accent" d="M93 30h43v48H93z"/><path d="M36 54h24M48 42v24m56-12 7 7 14-15"/>'
  };
  const guide = document.querySelector('.service-guide');
  const body = guide.querySelector('.guide-body');
  const tpl = (tag, value) => Object.assign(document.createElement(tag), {textContent:value});
  guide.querySelector('button').onclick = () => guide.close();
  guide.addEventListener('click', e => {
    if (e.target !== guide) return;
    const rect = guide.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) guide.close();
  });
  for (const button of document.querySelectorAll('[data-service]')) {
    button.onclick = () => {
      const data = guides[button.dataset.service];
      guide.querySelector('[data-guide-name]').textContent = button.querySelector('strong').textContent;
      body.querySelector('h2').textContent = data.title;
      body.querySelector('.guide-lead').textContent = data.lead;
      body.querySelector('.guide-steps').replaceChildren(...data.steps.map(([icon,title,copy], i) => {
        const li = document.createElement('li');
        li.innerHTML = '<svg aria-hidden="true" viewBox="0 0 160 108">' + illustrations[icon] + '</svg>';
        li.append(tpl('span','Paso 0'+(i+1)),tpl('h3',title),tpl('p',copy));
        return li;
      }));
      body.querySelector('.guide-scope').replaceChildren(...data.notes.map(([title,copy],i) => {
        const row = document.createElement('details');
        row.open = i === 0;
        row.append(tpl('summary',title),tpl('p',copy));
        return row;
      }));
      body.querySelector('.pf-email').href = 'mailto:Alejandromontoya134@gmail.com?subject=' +
        encodeURIComponent('Consulta por ' + data.title) + '&body=' + encodeURIComponent('¡Hola, Alejandro!\r\n\r\n' + data.prompt);
      guide.showModal();
      body.scrollTop = 0;
    };
  }
}
setupGuides();

const heroSlider = document.querySelector('.hero-slider');

if (heroSlider) {
  const slides = [...heroSlider.querySelectorAll('[data-hero-slide]')];
  const dots = [...heroSlider.querySelectorAll('[data-hero-dot]')];
  let activeSlide = 0;
  let sliderTimer;

  const showSlide = (nextIndex) => {
    if (nextIndex === activeSlide || !slides[nextIndex]) return;

    const previousSlide = slides[activeSlide];
    const nextSlide = slides[nextIndex];

    previousSlide.classList.remove('is-active');
    previousSlide.classList.add('is-previous');
    previousSlide.setAttribute('aria-hidden', 'true');
    nextSlide.classList.remove('is-previous');
    nextSlide.classList.add('is-active');
    nextSlide.setAttribute('aria-hidden', 'false');

    dots.forEach((dot, index) => {
      const isCurrent = index === nextIndex;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-current', String(isCurrent));
    });

    window.setTimeout(() => previousSlide.classList.remove('is-previous'), 850);
    activeSlide = nextIndex;
  };

  const startSlider = () => {
    window.clearInterval(sliderTimer);
    if (document.hidden || heroSlider.querySelector(':focus-visible')) return;
    sliderTimer = window.setInterval(() => {
      showSlide((activeSlide + 1) % slides.length);
    }, 5500);
  };

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startSlider();
    });
  });

  heroSlider.querySelectorAll('[data-hero-step]').forEach((button) => {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.heroStep);
      showSlide((activeSlide + step + slides.length) % slides.length);
      startSlider();
    });
  });

  heroSlider.addEventListener('focusin', startSlider);
  heroSlider.addEventListener('focusout', () => window.setTimeout(startSlider, 0));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.clearInterval(sliderTimer);
    else startSlider();
  });

  if (slides.length > 1) startSlider();
}
// Native summaries retain keyboard activation; delay closing until motion finishes.
document.querySelectorAll('.about-accordion details').forEach(detail => {
  const summary = detail.querySelector('summary');
  const content = detail.querySelector('.about-detail');
  let animation, fade, targetOpen = detail.open;
  summary.addEventListener('click', event => {
    event.preventDefault();
    const startHeight = detail.getBoundingClientRect().height;
    const startOpacity = getComputedStyle(content).opacity;
    targetOpen = !targetOpen;
    if (animation) animation.cancel();
    if (fade) fade.cancel();
    if (motionSetting.matches||!detail.animate) {
      detail.open = targetOpen;
      return;
    }
    const wasClosed = !detail.open;
    detail.open = true;
    const endHeight = targetOpen ? detail.getBoundingClientRect().height : summary.offsetHeight;
    animation = detail.animate([{height:startHeight+'px'},{height:endHeight+'px'}],
      {duration:260,easing:motionEase});
    fade = content.animate([{opacity:wasClosed?0:startOpacity},{opacity:targetOpen?1:0}],
      {duration:260,easing:motionEase});
    animation.onfinish = () => { detail.open = targetOpen; animation = null; };
  });
});


(() => {
 const dialog=document.querySelector('.am-reader');if(!dialog)return;
 const pages=[
  "recursos-v02/italcosmetica/junio-2026-01.avif",
  "recursos-v02/italcosmetica/junio-2026-02.avif",
  "recursos-v02/italcosmetica/junio-2026-03.avif",
  "recursos-v02/italcosmetica/junio-2026-04.avif",
  "recursos-v02/italcosmetica/junio-2026-05.avif"
];
 const december=[
  "recursos-v02/italcosmetica/diciembre-2026-01.webp",
  "recursos-v02/italcosmetica/diciembre-2026-02.webp",
  "recursos-v02/italcosmetica/diciembre-2026-03.webp",
  "recursos-v02/italcosmetica/diciembre-2026-04.webp",
  "recursos-v02/italcosmetica/diciembre-2026-05.webp"
];
 const titles=['Acciones comerciales generales','Skincare Dorothy Gray','Maquillaje y cuidado personal','Cuidado capilar Inecto','Productos Claridge y Reef'];
 const viewport=dialog.querySelector('.am-ital-viewport');
 const stage=dialog.querySelector('.am-ital-sheet'), trigger=stage.querySelector('button'),image=trigger.querySelector('img');
 const prev=dialog.querySelector('[data-step="-1"]'), next=dialog.querySelector('[data-step="1"]');
 const mobile=matchMedia("(max-width:740px)"), story=dialog.querySelector(".am-reader__details");
 const edition=dialog.querySelector('[data-ital-edition]');
 function placeClose() {
  if(!dialog.open||innerWidth<1200)return;
  dialog.style.setProperty('--ital-close-min-left', Math.ceil(image.getBoundingClientRect().right+14)+'px');
 }
 if(typeof ResizeObserver==='function')new ResizeObserver(placeClose).observe(image);
 addEventListener('resize',placeClose,{passive:true});

 const full=document.querySelector('#ital-pantalla-completa'),fullImg=full.querySelector('img');
 const fullPrev=full.querySelector('[data-full-prev]'),fullNext=full.querySelector('[data-full-next]');
 let at=0, origin=null, touch=null, ignoreClickUntil=0, title='';
 function syncFull(){
  fullImg.src=image.src;fullImg.alt=image.alt;
  full.querySelector('[data-full-caption]').textContent=edition.selectedOptions[0].textContent+' · '+title;
  full.querySelector('[data-full-count]').textContent=(at+1)+' / '+pages.length;
  fullPrev.setAttribute('aria-disabled',String(at===0));fullNext.setAttribute('aria-disabled',String(at===pages.length-1));
 }
 function go(i,animate=true){
  if(i<0||i>=pages.length)return;
  at=i;
  const isDecember=edition.value==='diciembre';
  title=isDecember&&i===0?'Acciones comerciales de diciembre':titles[i];
  image.src=(isDecember?december:pages)[i];image.alt='Página '+(i+1)+' del catálogo: '+title;
  image.classList.remove('am-turn');if(animate&&!motionSetting.matches){void image.offsetWidth;image.classList.add('am-turn');}
  dialog.querySelector('[data-page-caption]').textContent=title;
  dialog.querySelector('[data-page-number]').textContent='Página '+(i+1)+' de '+pages.length;
  prev.setAttribute('aria-disabled',String(i===0));next.setAttribute('aria-disabled',String(i===pages.length-1));
  if(full.open)syncFull();
 }
 edition.addEventListener('change',()=>go(0));
 document.querySelectorAll('[data-open-ital]').forEach(b=>b.addEventListener('click',()=>{
  origin=b;story.open=!mobile.matches;edition.value='junio';go(0,false);dialog.showModal();viewport.scrollTop=0;placeClose();
 }));
 dialog.querySelector('.am-reader__close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{if(full.open)full.close();origin?.focus({preventScroll:true});});
 dialog.addEventListener('click',e=>{if(e.target===dialog||e.target===viewport||e.target.classList.contains('am-ital-layout'))dialog.close();});
 function arrows(e){
  if(e.target===edition||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(at+(e.key==='ArrowLeft'?-1:1));}
 }
 dialog.addEventListener('keydown',arrows);full.addEventListener('keydown',arrows);
 prev.onclick=fullPrev.onclick=()=>go(at-1); next.onclick=fullNext.onclick=()=>go(at+1);
 trigger.onclick=e=>{
  if(e.detail&&performance.now()<ignoreClickUntil)return;
  syncFull();full.showModal();
 };
 full.querySelector('.am-ital-full-close').onclick=()=>full.close();
 full.addEventListener('close',()=>{if(dialog.open)trigger.focus({preventScroll:true});});
 for(const area of [stage,full.querySelector('.am-ital-full-sheet')]){
  area.addEventListener('touchstart',e=>{touch=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
  area.addEventListener('touchcancel',()=>{touch=null;});
  area.addEventListener('touchend',e=>{
   if(!touch)return;const t=e.changedTouches[0],x=t.clientX-touch.x,y=t.clientY-touch.y;touch=null;
   if(Math.abs(x)>48&&Math.abs(x)>Math.abs(y)*1.5){ignoreClickUntil=performance.now()+350;go(at+(x<0?1:-1));}
  },{passive:true});
 }
})();




(() => {
 const landings={
  "landing-01": {
    "title": "Fechas Dobles",
    "intro": "Main Sliders para escritorio y celular, y la landing completa de Mercado Libre.",
    "problem": "Adaptar la promoción de celulares a dos tamaños de pantalla y organizar las ofertas de la campaña en una landing.",
    "solution": "Reorganicé los productos para que los precios se lean en celular. En la landing, los accesos por categoría guían el recorrido hasta los cupones y las ofertas.",
    "banners": [
      {
        "label": "Escritorio",
        "alt": "Fechas Dobles: celulares: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/fechas-dobles-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Fechas Dobles: celulares: Main Slider para celular.",
        "src": "recursos-v02/campanas/fechas-dobles-mobile.webp",
        "width": 984,
        "height": 449
      }
    ],
    "slides": [
      {
        "label": "Campaña y categorías",
        "alt": "Fechas Dobles: campaña y categorías.",
        "width": 1200,
        "height": 629,
        "src": "recursos-v02/landings/fechas-dobles-01.webp"
      },
      {
        "label": "Entrega por ciudad y selección de productos",
        "alt": "Fechas Dobles: entrega por ciudad y selección de productos.",
        "width": 1200,
        "height": 345,
        "src": "recursos-v02/landings/fechas-dobles-02.webp"
      },
      {
        "label": "Marcas, cupones y ofertas",
        "alt": "Fechas Dobles: marcas, cupones y ofertas.",
        "width": 1200,
        "height": 1055,
        "src": "recursos-v02/landings/fechas-dobles-03.webp"
      }
    ],
    "highlights": [
      {
        "label": "Campaña y categorías",
        "index": 0
      },
      {
        "label": "Entrega por ciudad y selección de productos",
        "index": 1
      },
      {
        "label": "Marcas, cupones y ofertas",
        "index": 2
      }
    ],
    "tools": "Figma y Adobe Photoshop",
    "category": "CAMPAÑA DIGITAL / MERCADO LIBRE"
  },
  "landing-02": {
    "title": "Celulares",
    "intro": "Landing de celulares y smartwatches de Mercado Libre.",
    "problem": "Ordenar productos con especificaciones y necesidades de compra distintas.",
    "solution": "El recorrido separa marcas, atributos de compra y accesorios en bloques que se distinguen por su composición.",
    "slides": [
      {
        "label": "Celulares y smartwatches",
        "alt": "Celulares: celulares y smartwatches.",
        "width": 1200,
        "height": 550,
        "src": "recursos-v02/landings/celulares-01.webp"
      },
      {
        "label": "Accesos por atributo",
        "alt": "Celulares: accesos por atributo.",
        "width": 1200,
        "height": 732,
        "src": "recursos-v02/landings/celulares-02.webp"
      },
      {
        "label": "Beneficios y accesorios",
        "alt": "Celulares: beneficios y accesorios.",
        "width": 1200,
        "height": 550,
        "src": "recursos-v02/landings/celulares-03.webp"
      }
    ],
    "highlights": [
      {
        "label": "Celulares y smartwatches",
        "index": 0
      },
      {
        "label": "Accesos por atributo",
        "index": 1
      },
      {
        "label": "Beneficios y accesorios",
        "index": 2
      }
    ],
    "category": "LANDINGS / MERCADO LIBRE"
  },
  "landing-03": {
    "title": "Cyber Lunes",
    "intro": "Landing promocional de Mercado Libre.",
    "problem": "Dar un lugar claro a los beneficios y a las ofertas de múltiples rubros.",
    "solution": "Los beneficios se leen primero; más abajo, los bloques gráficos separan familias de productos sin perder la identidad de la campaña.",
    "slides": [
      {
        "label": "Campaña y beneficios",
        "alt": "Cyber Lunes: campaña y beneficios.",
        "width": 1200,
        "height": 755,
        "src": "recursos-v02/landings/cyber-lunes-01.webp"
      },
      {
        "label": "Accesos y destacados por rubro",
        "alt": "Cyber Lunes: accesos y destacados por rubro.",
        "width": 1200,
        "height": 735,
        "src": "recursos-v02/landings/cyber-lunes-02.webp"
      },
      {
        "label": "Más ofertas y categorías",
        "alt": "Cyber Lunes: más ofertas y categorías.",
        "width": 1200,
        "height": 496,
        "src": "recursos-v02/landings/cyber-lunes-03.webp"
      }
    ],
    "highlights": [
      {
        "label": "Campaña y beneficios",
        "index": 0
      },
      {
        "label": "Accesos y destacados por rubro",
        "index": 1
      },
      {
        "label": "Más ofertas y categorías",
        "index": 2
      }
    ],
    "category": "LANDINGS / MERCADO LIBRE"
  },
  "landing-04": {
    "title": "Deporte",
    "intro": "Landing de equipamiento deportivo de Mercado Libre.",
    "problem": "Facilitar el acceso a deportes y tipos de equipamiento en una selección amplia.",
    "solution": "Una cabecera temática da contexto y la grilla de imágenes guía la elección por actividad.",
    "slides": [
      {
        "label": "Cabecera y accesos rápidos",
        "alt": "Deporte: cabecera y accesos rápidos.",
        "width": 1200,
        "height": 559,
        "src": "recursos-v02/landings/deporte-01.webp"
      },
      {
        "label": "Grilla de actividades",
        "alt": "Deporte: grilla de actividades.",
        "width": 1200,
        "height": 531,
        "src": "recursos-v02/landings/deporte-02.webp"
      },
      {
        "label": "Productos destacados",
        "alt": "Deporte: productos destacados.",
        "width": 1200,
        "height": 307,
        "src": "recursos-v02/landings/deporte-03.webp"
      }
    ],
    "highlights": [
      {
        "label": "Cabecera y accesos rápidos",
        "index": 0
      },
      {
        "label": "Grilla de actividades",
        "index": 1
      },
      {
        "label": "Productos destacados",
        "index": 2
      }
    ],
    "category": "LANDINGS / MERCADO LIBRE"
  },
  "landing-05": {
    "title": "Electrodomésticos",
    "intro": "Landing de electrodomésticos de Mercado Libre.",
    "problem": "Separar familias de electrodomésticos sin convertir la página en un listado uniforme.",
    "solution": "La página alterna cabeceras por categoría, imágenes de producto y accesos por marca.",
    "slides": [
      {
        "label": "Climatización",
        "alt": "Electrodomésticos: climatización.",
        "width": 1200,
        "height": 444,
        "src": "recursos-v02/landings/electrodomesticos-01.webp"
      },
      {
        "label": "Categorías y productos",
        "alt": "Electrodomésticos: categorías y productos.",
        "width": 1200,
        "height": 326,
        "src": "recursos-v02/landings/electrodomesticos-02.webp"
      },
      {
        "label": "Limpieza y accesos por marca",
        "alt": "Electrodomésticos: limpieza y accesos por marca.",
        "width": 1200,
        "height": 314,
        "src": "recursos-v02/landings/electrodomesticos-03.webp"
      }
    ],
    "highlights": [
      {
        "label": "Climatización",
        "index": 0
      },
      {
        "label": "Categorías y productos",
        "index": 1
      },
      {
        "label": "Limpieza y accesos por marca",
        "index": 2
      }
    ],
    "category": "LANDINGS / MERCADO LIBRE"
  },
  "landing-06": {
    "title": "Gaming",
    "intro": "Landing de productos gamer de Mercado Libre.",
    "problem": "Orientar a públicos que buscan accesorios, equipamiento o consolas distintas.",
    "solution": "La página presenta accesos rápidos, luego separa equipamiento y plataformas en módulos visuales.",
    "slides": [
      {
        "label": "Cabecera y accesos por categoría",
        "alt": "Gaming: cabecera y accesos por categoría.",
        "width": 1200,
        "height": 470,
        "src": "recursos-v02/landings/gaming-01.webp"
      },
      {
        "label": "Equipamiento gamer",
        "alt": "Gaming: equipamiento gamer.",
        "width": 1200,
        "height": 414,
        "src": "recursos-v02/landings/gaming-02.webp"
      },
      {
        "label": "Plataformas y periféricos",
        "alt": "Gaming: plataformas y periféricos.",
        "width": 1200,
        "height": 541,
        "src": "recursos-v02/landings/gaming-03.webp"
      }
    ],
    "highlights": [
      {
        "label": "Cabecera y accesos por categoría",
        "index": 0
      },
      {
        "label": "Equipamiento gamer",
        "index": 1
      },
      {
        "label": "Plataformas y periféricos",
        "index": 2
      }
    ],
    "category": "LANDINGS / MERCADO LIBRE"
  }
};
 const entries={
  "display": {
    "title": "Display",
    "intro": "Cinco piezas que cambian de jerarquía según el mensaje de la campaña.",
    "problem": "El espacio es limitado: si el producto, el contexto y la promoción compiten, se pierde el foco.",
    "solution": "Reservé el primer plano para el producto cuando ese era el objetivo; en la liquidación, el porcentaje ocupa el primer nivel. En Hair Week, el concepto y las personas guían la mirada.",
    "tools": "Adobe Photoshop, Adobe Firefly y ChatGPT",
    "toolsLabel": "Herramientas de la serie",
    "previews": [
      0,
      4
    ],
    "slides": [
      {
        "label": "Calzado",
        "alt": "Dos zapatillas en primer plano con un fondo neutro.",
        "note": "El encuadre muestra el perfil y la silueta del calzado.",
        "src": "recursos-v02/display/pieza-01.webp",
        "width": 1008,
        "height": 528
      },
      {
        "label": "Suplementos · Colección",
        "alt": "Envases de creatina con ambientación de gimnasio.",
        "note": "El gimnasio da contexto, con los envases en primer plano.",
        "src": "recursos-v02/display/pieza-02.webp",
        "width": 1532,
        "height": 1124
      },
      {
        "label": "Suplementos · Creatina",
        "alt": "Dos productos de creatina en un escenario deportivo oscuro.",
        "note": "El contraste destaca los envases y los separa del fondo.",
        "src": "recursos-v02/display/pieza-03.webp",
        "width": 1008,
        "height": 528
      },
      {
        "label": "Hair Week",
        "alt": "Gráfica Hair Week con cuatro personas sobre fondo claro.",
        "note": "Un fondo limpio deja que el título y los retratos organicen la pieza.",
        "src": "recursos-v02/display/pieza-04.webp",
        "width": 1008,
        "height": 528
      },
      {
        "label": "Liquidación Full",
        "alt": "Gráfica roja con el descuento destacado en amarillo y blanco.",
        "note": "El porcentaje es lo primero que se lee; los demás elementos acompañan el mensaje.",
        "src": "recursos-v02/display/pieza-05.webp",
        "width": 1008,
        "height": 528
      }
    ],
    "category": "BANNERS / MERCADO LIBRE"
  },
  "folletos": {
    "title": "Folletos",
    "intro": "Piezas para Chango Más y Vital.",
    "problem": "Mostrar muchos productos, precios y promociones sin que el lector tenga que adivinar qué beneficio corresponde a cada uno.",
    "solution": "La grilla distribuye la información en módulos: producto, precio y beneficio conservan su orden aun cuando cambia la cantidad de ofertas.",
    "tools": "Figma, Google Sheets y Adobe Photoshop",
    "toolsLabel": "Herramientas de la serie editorial",
    "previews": [
      0,
      2
    ],
    "slides": [
      {
        "label": "Chango Más · Portada",
        "alt": "Portada del folleto Más Ofertas de Chango Más con grilla de promociones.",
        "note": "",
        "src": "recursos-v02/editorial/folleto-01.webp",
        "width": 1168,
        "height": 1650
      },
      {
        "label": "Chango Más · Página interior",
        "alt": "Página interior de Chango Más con productos y precios en una grilla.",
        "note": "",
        "src": "recursos-v02/editorial/folleto-02.webp",
        "width": 1168,
        "height": 1650
      },
      {
        "label": "Vital · Salta",
        "alt": "Folleto de Vital Salta con productos y precios sobre una grilla blanca.",
        "note": "",
        "src": "recursos-v02/editorial/folleto-03.webp",
        "width": 595,
        "height": 842
      }
    ],
    "category": "DISEÑO EDITORIAL"
  },
  "redes-01": {
    "title": "Desiderum",
    "intro": "Piezas para comunicar actividades, talleres y fechas institucionales.",
    "problem": "Dar una identidad reconocible a publicaciones con temas distintos, desde un taller hasta una efeméride.",
    "solution": "La serie combina una retícula común, marcos de color y títulos que separan las actividades de la información institucional.",
    "slides": [
      {
        "label": "Actividad al aire libre",
        "alt": "Desiderum: Actividad al aire libre",
        "src": "recursos-v02/redes/desiderum-01.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Taller de huerta",
        "alt": "Desiderum: Taller de huerta",
        "src": "recursos-v02/redes/desiderum-02.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día del Psiquiatra",
        "alt": "Desiderum: Día del Psiquiatra",
        "src": "recursos-v02/redes/desiderum-03.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día de la Soberanía Nacional",
        "alt": "Desiderum: Día de la Soberanía Nacional",
        "src": "recursos-v02/redes/desiderum-04.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Celebración de cumpleaños",
        "alt": "Desiderum: Celebración de cumpleaños",
        "src": "recursos-v02/redes/desiderum-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Materiales del Día de la Tradición",
        "alt": "Desiderum: Materiales del Día de la Tradición",
        "src": "recursos-v02/redes/desiderum-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Concientización sobre el cáncer de mama",
        "alt": "Desiderum: Concientización sobre el cáncer de mama",
        "src": "recursos-v02/redes/desiderum-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día del Psicólogo",
        "alt": "Desiderum: Día del Psicólogo",
        "src": "recursos-v02/redes/desiderum-08.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día Mundial de la Salud Mental",
        "alt": "Desiderum: Día Mundial de la Salud Mental",
        "src": "recursos-v02/redes/desiderum-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día Internacional de la Dislexia",
        "alt": "Desiderum: Día Internacional de la Dislexia",
        "src": "recursos-v02/redes/desiderum-10.webp",
        "width": 1080,
        "height": 1350
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Figma y ChatGPT",
    "toolsLabel": "Herramientas de la serie",
    "category": "REDES SOCIALES"
  },
  "redes-02": {
    "title": "Herrajes Patricios",
    "intro": "Publicaciones e historias para una marca de herrajes.",
    "problem": "Hacer reconocibles productos técnicos y sus aplicaciones en piezas de lectura rápida.",
    "solution": "La serie alterna fotos del herraje instalado y vistas de producto, con recortes geométricos y una paleta azul y blanca que ordena la información.",
    "slides": [
      {
        "label": "Herraje para puerta",
        "alt": "Herrajes Patricios: Herraje para puerta",
        "src": "recursos-v02/redes/herrajes-patricios-01.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Seguridad y elegancia con Yale",
        "alt": "Herrajes Patricios: Seguridad y elegancia con Yale",
        "src": "recursos-v02/redes/herrajes-patricios-02.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Soportes para bicicletas",
        "alt": "Herrajes Patricios: Soportes para bicicletas",
        "src": "recursos-v02/redes/herrajes-patricios-03.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Componentes para puertas",
        "alt": "Herrajes Patricios: Componentes para puertas",
        "src": "recursos-v02/redes/herrajes-patricios-04.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Herrajes para mobiliario",
        "alt": "Herrajes Patricios: Herrajes para mobiliario",
        "src": "recursos-v02/redes/herrajes-patricios-05.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Herrajes para instalación",
        "alt": "Herrajes Patricios: Herrajes para instalación",
        "src": "recursos-v02/redes/herrajes-patricios-06.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Cerradura de superficie",
        "alt": "Herrajes Patricios: Cerradura de superficie",
        "src": "recursos-v02/redes/herrajes-patricios-07.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Barra antipánico",
        "alt": "Herrajes Patricios: Barra antipánico",
        "src": "recursos-v02/redes/herrajes-patricios-08.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Cerradura digital",
        "alt": "Herrajes Patricios: Cerradura digital",
        "src": "recursos-v02/redes/herrajes-patricios-09.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "Soluciones integrales para obras",
        "alt": "Herrajes Patricios: Soluciones integrales para obras",
        "src": "recursos-v02/redes/herrajes-patricios-10.webp",
        "width": 1080,
        "height": 1080
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Figma y ChatGPT",
    "toolsLabel": "Herramientas de la serie",
    "category": "REDES SOCIALES"
  },
  "redes-03": {
    "title": "Dulces Huellas",
    "intro": "Publicaciones de productos y cuidado de mascotas.",
    "problem": "Diferenciar el contenido de producto de los consejos y las fechas especiales en un mismo feed.",
    "solution": "En los posteos comerciales, el producto domina la composición; en los consejos y saludos, las mascotas y el titular abren la lectura. El naranja mantiene la identidad de la serie.",
    "slides": [
      {
        "label": "Sofá cama para mascotas",
        "alt": "Dulces Huellas: Sofá cama para mascotas",
        "src": "recursos-v02/redes/dulces-huellas-01.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Juegos y juguetes",
        "alt": "Dulces Huellas: Juegos y juguetes",
        "src": "recursos-v02/redes/dulces-huellas-02.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Alimentación balanceada",
        "alt": "Dulces Huellas: Alimentación balanceada",
        "src": "recursos-v02/redes/dulces-huellas-03.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Bolsos transportadores",
        "alt": "Dulces Huellas: Bolsos transportadores",
        "src": "recursos-v02/redes/dulces-huellas-04.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Comederos",
        "alt": "Dulces Huellas: Comederos",
        "src": "recursos-v02/redes/dulces-huellas-05.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Piedritas sanitarias",
        "alt": "Dulces Huellas: Piedritas sanitarias",
        "src": "recursos-v02/redes/dulces-huellas-06.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "Rascadores para gato",
        "alt": "Dulces Huellas: Rascadores para gato",
        "src": "recursos-v02/redes/dulces-huellas-07.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "Día de la Bandera",
        "alt": "Dulces Huellas: Día de la Bandera",
        "src": "recursos-v02/redes/dulces-huellas-08.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "Envíos a domicilio",
        "alt": "Dulces Huellas: Envíos a domicilio",
        "src": "recursos-v02/redes/dulces-huellas-09.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "El amor por las mascotas",
        "alt": "Dulces Huellas: El amor por las mascotas",
        "src": "recursos-v02/redes/dulces-huellas-10.webp",
        "width": 787,
        "height": 1400
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Figma y ChatGPT",
    "toolsLabel": "Herramientas de la serie",
    "category": "REDES SOCIALES"
  },
  "redes-04": {
    "title": "Aiyra",
    "intro": "Comunicación de obras, servicios y eventos industriales.",
    "problem": "Presentar procesos técnicos y novedades de la empresa con una lectura rápida en redes.",
    "solution": "Las fotos muestran instalaciones y equipos en contexto; las placas de texto reservan el azul y amarillo de la marca para mensajes de servicios y eventos.",
    "slides": [
      {
        "label": "Planificación industrial",
        "alt": "Aiyra: Planificación industrial",
        "src": "recursos-v02/redes/aiyra-01.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Expo Industrias",
        "alt": "Aiyra: Expo Industrias",
        "src": "recursos-v02/redes/aiyra-02.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Transformación de planta",
        "alt": "Aiyra: Transformación de planta",
        "src": "recursos-v02/redes/aiyra-03.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Proyecto La Anónima",
        "alt": "Aiyra: Proyecto La Anónima",
        "src": "recursos-v02/redes/aiyra-04.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Producción inteligente",
        "alt": "Aiyra: Producción inteligente",
        "src": "recursos-v02/redes/aiyra-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Ronda de negocios",
        "alt": "Aiyra: Ronda de negocios",
        "src": "recursos-v02/redes/aiyra-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Plantas productivas",
        "alt": "Aiyra: Plantas productivas",
        "src": "recursos-v02/redes/aiyra-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Operación y mantenimiento",
        "alt": "Aiyra: Operación y mantenimiento",
        "src": "recursos-v02/redes/aiyra-08.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Equipos en planta",
        "alt": "Aiyra: Equipos en planta",
        "src": "recursos-v02/redes/aiyra-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Obra, montaje y mantenimiento",
        "alt": "Aiyra: Obra, montaje y mantenimiento",
        "src": "recursos-v02/redes/aiyra-10.webp",
        "width": 1080,
        "height": 1350
      }
    ],
    "category": "REDES SOCIALES"
  },
  "redes-05": {
    "title": "Pretty Nails Claudina",
    "intro": "Diseños de uñas para distintos estilos y ocasiones.",
    "problem": "Mostrar acabados muy diferentes sin que la serie pierda unidad.",
    "solution": "Las fotos en primer plano dejan ver el detalle del esmaltado, y los rótulos cortos distinguen cada estilo.",
    "slides": [
      {
        "label": "Estilo elegante",
        "alt": "Pretty Nails Claudina: Estilo elegante",
        "src": "recursos-v02/redes/pretty-nails-01.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Diseño geométrico",
        "alt": "Pretty Nails Claudina: Diseño geométrico",
        "src": "recursos-v02/redes/pretty-nails-02.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Estilo novia",
        "alt": "Pretty Nails Claudina: Estilo novia",
        "src": "recursos-v02/redes/pretty-nails-03.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Micro French",
        "alt": "Pretty Nails Claudina: Micro French",
        "src": "recursos-v02/redes/pretty-nails-04.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Acabado metálico",
        "alt": "Pretty Nails Claudina: Acabado metálico",
        "src": "recursos-v02/redes/pretty-nails-05.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Colores terrosos",
        "alt": "Pretty Nails Claudina: Colores terrosos",
        "src": "recursos-v02/redes/pretty-nails-06.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Diseño glazed",
        "alt": "Pretty Nails Claudina: Diseño glazed",
        "src": "recursos-v02/redes/pretty-nails-07.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Texturas 3D",
        "alt": "Pretty Nails Claudina: Texturas 3D",
        "src": "recursos-v02/redes/pretty-nails-08.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Diseños abstractos",
        "alt": "Pretty Nails Claudina: Diseños abstractos",
        "src": "recursos-v02/redes/pretty-nails-09.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Estilo de noche",
        "alt": "Pretty Nails Claudina: Estilo de noche",
        "src": "recursos-v02/redes/pretty-nails-10.webp",
        "width": 1080,
        "height": 1080
      }
    ],
    "category": "REDES SOCIALES"
  }
};
 const campaigns=[
  {
    "title": "Climatización",
    "intro": "Ventiladores y aires acondicionados.",
    "problem": "Comunicar una categoría de hogar junto con beneficios de financiación y entrega.",
    "solution": "La escena de dormitorio pone el equipo en contexto; el mensaje y los beneficios se leen juntos.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Climatización: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/climatizacion-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Climatización: Main Slider para celular.",
        "src": "recursos-v02/campanas/climatizacion-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Celulares y smartwatches",
    "intro": "Dispositivos y beneficios de compra.",
    "problem": "Mostrar dos tipos de producto sin sacrificar la lectura de la oferta.",
    "solution": "Los dispositivos se agrupan en un foco y el título y los beneficios tienen un espacio propio.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Celulares y smartwatches: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/smartphones-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Celulares y smartwatches: Main Slider para celular.",
        "src": "recursos-v02/campanas/smartphones-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Celulares: todas las marcas",
    "intro": "Selección multimarca con precios destacados.",
    "problem": "Mostrar distintos celulares y sus ofertas de un vistazo.",
    "solution": "Agrupé los equipos y sus precios sobre un fondo sobrio que separa el producto del mensaje general.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Celulares: todas las marcas: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/celulares-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Celulares: todas las marcas: Main Slider para celular.",
        "src": "recursos-v02/campanas/celulares-mobile.webp",
        "width": 984,
        "height": 449
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Accesorios de tecnología",
    "intro": "Periféricos y accesorios.",
    "problem": "Dar protagonismo a los accesorios de tecnología en un banner horizontal.",
    "solution": "El encuadre y los acentos de luz ubican los productos de un lado y dejan el mensaje de compra del otro.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Accesorios de tecnología: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/accesorios-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Accesorios de tecnología: Main Slider para celular.",
        "src": "recursos-v02/campanas/accesorios-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Zona Gamer",
    "intro": "Equipamiento para armar un espacio gamer.",
    "problem": "Integrar productos de distintos tamaños con un mensaje fácil de encontrar.",
    "solution": "La silla organiza el grupo de productos; el contraste con el fondo separa la escena del título y los beneficios.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Zona Gamer: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/zona-gamer-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Zona Gamer: Main Slider para celular.",
        "src": "recursos-v02/campanas/zona-gamer-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Medipiel",
    "intro": "Cuidado de la piel y el cabello.",
    "problem": "Presentar productos y descuento sin que los envases compitan con la promoción.",
    "solution": "La escena de tocador agrupa los productos y deja un área clara para la oferta.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Medipiel: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/medipiel-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Medipiel: Main Slider para celular.",
        "src": "recursos-v02/campanas/medipiel-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Suplementos",
    "intro": "Selección de suplementos de verano.",
    "problem": "Mostrar una oferta de productos y precios en una escena de temporada.",
    "solution": "La ambientación de playa enmarca la categoría y las etiquetas amarillas crean un punto de lectura para cada precio.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Suplementos: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/suplementos-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Suplementos: Main Slider para celular.",
        "src": "recursos-v02/campanas/suplementos-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Vuelta a clases a la moda",
    "intro": "Calzado y accesorios para vuelta a clases.",
    "problem": "Dar unidad a productos y marcas distintas dentro de una sola campaña.",
    "solution": "Agrupé calzado y mochilas en una composición simple, con las marcas, el título y los beneficios juntos.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Vuelta a clases a la moda: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/vuelta-a-clases-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Vuelta a clases a la moda: Main Slider para celular.",
        "src": "recursos-v02/campanas/vuelta-a-clases-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Mundo Gamer",
    "intro": "Consola y accesorios.",
    "problem": "Hacer reconocible la categoría gamer sin perder la lectura del mensaje comercial.",
    "solution": "La consola concentra la atención y el fondo azul permite distinguir el título, la financiación y el envío.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Mundo Gamer: Main Slider de escritorio.",
        "src": "recursos-v02/campanas/mundo-gamer-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Mundo Gamer: Main Slider para celular.",
        "src": "recursos-v02/campanas/mundo-gamer-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator, Adobe Firefly y ChatGPT; Figma para componentes y variantes",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  }
];
  initViewer(landings, entries, campaigns);
})();



(() => {
  const filters = document.querySelector('.pf-filters');
  const gallery = document.getElementById('work-list');
  const buttons = filters.querySelectorAll('[data-filter]');
  const cards = [...gallery.querySelectorAll('[data-category]')];

  function selectCategory(button) {
    const category = button.dataset.filter;
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    for (const card of cards) card.hidden = category !== 'todos' && card.dataset.category !== category;
    const visible = cards.filter(card => !card.hidden);
    gallery.classList.toggle('pf-single',visible.length === 1);
    const startingY = gallery.getBoundingClientRect().top - filters.offsetHeight + window.scrollY;
    if (window.scrollY > startingY || visible[0].getBoundingClientRect().bottom > window.innerHeight) {
      window.scrollTo({top: startingY, behavior: 'instant'});
    }
    filters.scrollTo({
      left: button.offsetLeft + (button.offsetWidth - filters.clientWidth) / 2,
      behavior: motionSetting.matches ? 'instant' : 'smooth'
    });
    if (!motionSetting.matches && gallery.animate) {
      gallery.getAnimations().forEach(animation => animation.cancel());
      gallery.animate([{opacity:.5,transform:'translateY(6px)'},{opacity:1,transform:'none'}],
        {duration:260,easing:motionEase});
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') !== 'true') selectCategory(button);
    });
  }
})();



(() => {
 const labels=['Campañas digitales', 'Diseño web', 'Diseño editorial', 'Redes sociales'];
 const slot=document.querySelector('[data-am-caption]');
 const proof=document.querySelector('.am-cover__proof');
 const sets=proof.querySelectorAll('.proof-set');
 let i=0, group=0, captionTimer, proofTimer;
 let reading=false;
 const line=label=>Object.assign(document.createElement('span'),{textContent:label});
 function rotate() {
  const old=slot.lastElementChild;
  i=(i+1)%labels.length;
  const next=line(labels[i]);
  slot.replaceChildren(old,next);
  const options={duration:180,easing:motionEase};
  old.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-42%)',opacity:0}],options).onfinish=()=>old.remove();
  next.animate([{transform:'translateY(42%)',opacity:0},{transform:'translateY(0)',opacity:1}],options);
 }
 function nextGroup() {
  sets[group].classList.remove('is-current');
  group=(group+1)%sets.length;
  sets[group].classList.add('is-current');
 }
 function sync(){
  clearInterval(captionTimer);
  clearInterval(proofTimer);
  if(document.hidden || motionSetting.matches) return;
  if(slot.animate) captionTimer=setInterval(rotate,1000);
  if(!reading) proofTimer=setInterval(nextGroup,5000);
 }
 proof.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse'){reading=true;clearInterval(proofTimer);}
 });
 proof.addEventListener('pointerleave',()=>{
  if(reading){reading=false;sync();}
 });
 document.addEventListener('visibilitychange',sync);
 motionSetting.addEventListener('change',sync);
 sync();
})();



function initViewer(landings, entries, campaigns) {
  const dialog = document.querySelector('#pf-reader');
  const full = document.querySelector('#pf-full');
  const viewport = dialog.querySelector('.am-ital-viewport');
  const stage = dialog.querySelector('.pf-stage');
  const story = dialog.querySelector('[data-story]');
  const field = (selector, value) => { dialog.querySelector(selector).textContent = value; };
  const element = (tag, value, className) => {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    if (className) el.className = className;
    return el;
  };
  let origin, type, project, page, slides, index, touch, ignoreUntil = 0;
  const count = () => type === 'campaign' ? campaigns.length : slides.length;
  function showInfo() {
    field('[data-category-label]',project.category);
    field('#pf-title',project.title);
    field('.am-reader__lead',project.intro);
    story.replaceChildren();
    const details = element('details','','am-reader__details');
    details.open = !matchMedia('(max-width:740px)').matches;
    const list = element('dl');
    for(const [label, text] of [['Problemática',project.problem],['Solución',project.solution],['Herramientas',project.tools]]) {
      if (text) list.append(element('dt',label),element('dd',text));
    }
    details.append(element('summary','Leer cómo se resolvió'),list);
    story.append(details);
    if (type === 'campaign') {
      const label = element('label','Campaña','pf-select');
      const select = element('select');
      campaigns.forEach((item,i) => select.add(new Option(item.title,i)));
      select.onchange = () => move(Number(select.value));
      label.append(select);
      story.append(label);
    }
    if (type === 'landing') {
      const expand = element('button','Ampliar landing ↗','pf-process');
      expand.type = 'button';
      expand.onclick = showLanding;
      story.append(expand);
    }
  }

  function imageFor(piece) {
    const img = new Image(piece.width, piece.height);
    img.src = piece.src;
    img.alt = piece.alt || piece.label;
    return img;
  }
  function landingImages() {
    if (!project.banners || page === 1) return slides.map(imageFor);
    const intro = element('div','','pf-campaign-intro');
    for (const piece of project.banners) {
      const figure = element('figure');
      figure.append(element('figcaption','Main Slider · ' + piece.label),imageFor(piece));
      intro.append(figure);
    }
    return [intro];
  }
  function updateArrows(view, at, total) {
    view.querySelector('[data-prev]').setAttribute('aria-disabled', String(at === 0));
    view.querySelector('[data-next]').setAttribute('aria-disabled', String(at === total-1));
    view.querySelector('.pf-page').textContent = (at+1) + ' / ' + total;
  }
  const fullSheet = full.querySelector('.am-ital-full-sheet');
  const fullImage = fullSheet.querySelector('img');
  const zoom = full.querySelector('.flow-zoom');
  zoom.onclick = () => {
    const center = (fullSheet.scrollTop + fullSheet.clientHeight / 2) / fullSheet.scrollHeight;
    const enlarged = full.classList.toggle('is-magnified');
    zoom.setAttribute('aria-pressed', String(enlarged));
    zoom.textContent = enlarged ? '1×' : '2×';
    fullSheet.scrollTop = center * fullSheet.scrollHeight - fullSheet.clientHeight / 2;
    fullSheet.scrollLeft = (fullSheet.scrollWidth - fullSheet.clientWidth) / 2;
  };
  function resetZoom() {
    full.classList.remove('is-magnified');
    zoom.setAttribute('aria-pressed','false');
    zoom.textContent = '2×';
  }
  function renderLanding(view, direction = 0) {
    const expanded = view === full;
    const container = expanded ? fullSheet : stage;
    const label = project.banners && page === 0 ? 'Main Sliders' : 'Landing';
    if (expanded) {
      resetZoom();
      full.querySelector('.am-ital-full-caption').textContent = project.title + ' · ' + label;
    } else {
      story.querySelector('.pf-process').textContent = page === 0 && project.banners ? 'Ampliar banners ↗' : 'Ampliar landing ↗';
    }
    container.replaceChildren(...landingImages());
    if (project.banners) {
      updateArrows(view,page,2);
      view.querySelector('.pf-page').textContent = label + ' · ' + (page + 1) + ' / 2';
    }
    (expanded ? fullSheet : viewport).scrollTop = 0;
    if (direction && !motionSetting.matches && container.animate) {
      container.animate([{opacity:.45,transform:'translateX(' + direction * 24 + 'px)'},{opacity:1,transform:'none'}],
        {duration:260,easing:motionEase});
    }
  }
  function showLanding() {
    full.classList.add('pf-flow');
    full.classList.toggle('pf-sequence',Boolean(project.banners));
    renderLanding(full);
    full.showModal();
    fullSheet.scrollTop = 0;
  }
  function enlarge(i) {
    if (i < 0 || i >= slides.length) return;
    index = i;
    const piece = slides[i], image = full.querySelector('img');
    image.src = piece.src;
    image.alt = piece.alt || piece.label;
    full.querySelector('.am-ital-full-caption').textContent = project.title + ' · ' + piece.label;
    updateArrows(full, index, slides.length);
    if (!full.open) full.showModal();
  }
  function artwork(piece, i) {
    const trigger = element('button','','pf-enlarge');
    trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Ampliar ' + piece.label);
    trigger.setAttribute('aria-haspopup','dialog');
    const img = new Image();
    img.src = piece.src;
    img.alt = piece.alt || piece.label;
    img.draggable = false;
    trigger.append(img);

    trigger.onclick = e => {
      if (e.detail && performance.now() < ignoreUntil) return;
      enlarge(i);
    };
    return trigger;
  }

  function move(i) {
    if (i < 0 || i >= count()) return;
    page = i;
    stage.replaceChildren();
    if (type === 'campaign') {
      project = campaigns[i];
      slides = project.slides;
      field('#pf-title',project.title);
      field('.am-reader__lead',project.intro);
      const dd = story.querySelectorAll('dd');
      [project.problem,project.solution,project.tools].forEach((v,k) => dd[k].textContent = v);
      slides.forEach((piece,k) => stage.append(element('small',piece.label),artwork(piece,k)));
    } else {
      const piece = slides[i];
      stage.append(artwork(piece,i));
      stage.append(element('span',piece.label,'pf-legend'));
      if(piece.note) stage.append(element('small',piece.note));
    }
    const select = story.querySelector('select');
    if (select) select.value = i;
    updateArrows(dialog,page,count());
    if (!motionSetting.matches) stage.animate([{opacity:.5},{opacity:1}],{duration:200});
  }

  function open(button, kind, item) {
    origin = button;
    type = kind;
    project = item;
    slides = project.slides;
    dialog.dataset.kind = type;
    dialog.classList.toggle('pf-sequence',Boolean(project.banners));
    showInfo();
    if (type === 'landing') {
      page = 0;
      renderLanding(dialog);
    } else {
      move(0);
    }
    dialog.showModal();
    viewport.scrollTop = 0;
  }
  document.querySelectorAll('[data-landing]').forEach(b => b.onclick = () => open(b,'landing',landings[b.dataset.landing]));
  document.querySelectorAll('[data-v2-gallery]').forEach(b => b.onclick = () => open(b,'gallery',entries[b.dataset.v2Gallery]));
  document.querySelectorAll('[data-main-slider]').forEach(b => b.onclick = () => open(b,'campaign',campaigns[0]));
  dialog.querySelector('.am-reader__close').onclick = () => dialog.close();
  dialog.onclick = e => {
    if (e.target === viewport || e.target.classList.contains('am-ital-layout')) dialog.close();
  };
  full.querySelector('.am-ital-full-close').onclick = () => full.close();
  full.addEventListener('close',() => {
    if (!dialog.open) return;
    if (full.classList.contains('pf-flow')) {
      fullSheet.replaceChildren(fullImage);
      full.classList.remove('pf-flow','pf-sequence');
      resetZoom();
      if (project.banners && Boolean(stage.querySelector('.pf-campaign-intro')) !== (page === 0)) renderLanding(dialog);
      story.querySelector('.pf-process').focus({preventScroll:true});
      return;
    }
    if (type !== 'campaign' && page !== index) move(index);
    stage.querySelectorAll('button')[type === 'campaign' ? index : 0].focus({preventScroll:true});
  });
  dialog.addEventListener('close',() => origin?.focus({preventScroll:true}));
  for (const view of [dialog,full]) {
    const canNavigate = () => type !== 'landing' || Boolean(project.banners);
    const step = dir => {
      if (!canNavigate()) return;
      if (project.banners) {
        if (page + dir < 0 || page + dir > 1) return;
        page += dir;
        renderLanding(view,dir);
      } else if (view === full) enlarge(index + dir);
      else move(page + dir);
    };
    view.querySelector('[data-prev]').onclick = () => step(-1);
    view.querySelector('[data-next]').onclick = () => step(1);
    view.addEventListener('keydown', e => {
      if (!canNavigate() || e.target.tagName === 'SELECT' || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        step(e.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    const area = view === full ? full.querySelector('.am-ital-full-sheet') : stage;
    area.addEventListener('touchstart',e => {
      touch = canNavigate() && !view.classList.contains('is-magnified') && e.touches.length === 1 ? e.touches[0] : null;
    },{passive:true});
    area.addEventListener('touchcancel',()=>{touch=null;});
    area.addEventListener('touchend', e => {
      if (!touch) return;
      const dx = e.changedTouches[0].clientX-touch.clientX, dy = e.changedTouches[0].clientY-touch.clientY;
      touch = null;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy)*1.5)) {
        ignoreUntil = performance.now()+350;
        step(dx<0 ? 1 : -1);
      }
    },{passive:true});
  }
}
