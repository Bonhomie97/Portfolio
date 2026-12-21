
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
    talk: '<path d="M38 22h67q7 0 7 7v28q0 7-7 7H59L41 78V64h-3q-7 0-7-7V29q0-7 7-7Z"/><path d="M45 38h47M45 48h27"/><circle class="accent" cx="111" cy="66" r="22"/><path fill="none" d="m102 66 6 6 12-13"/>',
    ideas: '<circle cx="38" cy="34" r="14"/><path d="m80 19 16 28H64zM108 20h28v28h-28zM100 58l15 15-15 15-15-15z"/><rect class="accent" x="41" y="56" width="34" height="34" rx="9"/><path fill="none" d="m50 73 6 6 12-13"/>',
    files: '<path d="M28 85V23h38l10 11h54v51z"/><rect x="61" y="14" width="45" height="61" rx="3"/><path d="M70 25h26m-26 9h14"/><path class="accent" d="M24 45h112l-6 43H30z"/><path fill="none" d="m71 65 6 6 12-13"/>',
    calendar: '<rect x="31" y="19" width="98" height="72" rx="5"/><path d="M31 37h98M52 13v13m56-13v13M45 50h9m11 0h9m11 0h9m11 0h9M45 65h9m11 0h9m35 0h9M45 78h9m11 0h9m11 0h9m11 0h9"/><circle class="accent" cx="90" cy="65" r="7"/>',
    feed: '<path d="M34 18h26v32H34zM67 18h26v32H67zM100 18h26v32h-26zM34 58h26v32H34zM67 58h26v32H67zM100 58h26v32h-26z"/><path class="accent" d="M35 19h24v30H35zM68 59h24v30H68zM101 19h24v30h-24z"/><circle cx="80" cy="34" r="7"/><path d="m107 82 6-11 6 11z"/>',
    phone: '<rect x="55" y="10" width="50" height="88" rx="9"/><path d="M74 18h12M74 89h12"/><path class="accent" d="M62 29h36v48H62z"/><path d="m75 43 14 10-14 10z"/>',
    choose: '<rect x="24" y="30" width="48" height="48" rx="9"/><path class="accent" d="M93 30h43v48H93z"/><path fill="none" d="M36 54h24M48 42v24m56-12 7 7 14-15"/>'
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


function revealImage(image, direction) {
  if (motionSetting.matches || !image.animate) return;
  image.getAnimations().forEach(animation => animation.cancel());
  image.animate([{opacity:.55,transform:'translateX(' + direction*8 + 'px)'},{opacity:1,transform:'none'}],
    {duration:220,easing:motionEase});
}

// El contador textual sigue disponible para lectores de pantalla.
function markSlide(view, current, total) {
  const nav = view.querySelector('.am-ital-float-arrows, .am-ital-full-nav');
  let dots = nav.querySelector('.slide-dots');
  if (!dots) {
    dots = document.createElement('span');
    dots.className = 'slide-dots';
    dots.setAttribute('aria-hidden','true');
    nav.append(dots);
  }
  if (dots.childElementCount !== total) {
    dots.replaceChildren(...Array.from({length:total}, () => document.createElement('i')));
  }
  Array.from(dots.children).forEach((dot, n) => {
    const distance = Math.abs(n - current);
    dot.classList.toggle('current', !distance);
    dot.classList.toggle('small', distance > 2);
  });
  nav.classList.toggle('single-piece', total < 2);
}

(() => {
 const dialog=document.querySelector('.am-reader');if(!dialog)return;
 const pages=[
  "recursos-v22/italcosmetica/junio-2026-01.avif",
  "recursos-v22/italcosmetica/junio-2026-02.avif",
  "recursos-v22/italcosmetica/junio-2026-03.avif",
  "recursos-v22/italcosmetica/junio-2026-04.avif",
  "recursos-v22/italcosmetica/junio-2026-05.avif"
];
 const december=[
  "recursos-v22/italcosmetica/diciembre-2026-01.webp",
  "recursos-v22/italcosmetica/diciembre-2026-02.webp",
  "recursos-v22/italcosmetica/diciembre-2026-03.webp",
  "recursos-v22/italcosmetica/diciembre-2026-04.webp",
  "recursos-v22/italcosmetica/diciembre-2026-05.webp"
];
 const titles=['Acciones comerciales generales','Skincare Dorothy Gray','Maquillaje y cuidado personal','Cuidado capilar Inecto','Productos Claridge y Reef'];
 const viewport=dialog.querySelector('.am-ital-viewport');
 const stage=dialog.querySelector('.am-ital-sheet'), trigger=stage.querySelector('button'),image=trigger.querySelector('img');
 const prev=dialog.querySelector('[data-step="-1"]'), next=dialog.querySelector('[data-step="1"]');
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
  markSlide(full,at,pages.length);
  fullPrev.setAttribute('aria-disabled',String(at===0));fullNext.setAttribute('aria-disabled',String(at===pages.length-1));
 }
 function go(i,animate=true){
  if(i<0||i>=pages.length)return;
  const direction = Math.sign(i-at);
  at=i;
  const isDecember=edition.value==='diciembre';
  title=isDecember&&i===0?'Acciones comerciales de diciembre':titles[i];
  image.src=(isDecember?december:pages)[i];image.alt='Página '+(i+1)+' del catálogo: '+title;
  dialog.querySelector('[data-page-caption]').textContent=title;
  dialog.querySelector('[data-page-number]').textContent=(i+1)+' / '+pages.length;
  markSlide(dialog,i,pages.length);
  prev.setAttribute('aria-disabled',String(i===0));next.setAttribute('aria-disabled',String(i===pages.length-1));
  if(full.open)syncFull();
  if(animate)revealImage(full.open ? fullImg : image,direction);
 }
 edition.addEventListener('change',()=>go(0));
 document.querySelectorAll('[data-open-ital]').forEach(b=>b.addEventListener('click',()=>{
  origin=b;edition.value='junio';go(0,false);dialog.showModal();viewport.scrollTop=0;placeClose();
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
    "intro": "Diseñé los banners de celulares y la landing de Fechas Dobles para Mercado Libre. Primero podés comparar las versiones de escritorio y celular; después, recorrer las ofertas y los cupones de la campaña.",
    "banners": [
      {
        "label": "Escritorio",
        "alt": "Fechas Dobles: celulares: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/fechas-dobles-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Fechas Dobles: celulares: Main Slider para celular.",
        "src": "recursos-v22/campanas/fechas-dobles-mobile.webp",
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
        "src": "recursos-v22/landings/fechas-dobles-01.webp"
      },
      {
        "label": "Entrega por ciudad y selección de productos",
        "alt": "Fechas Dobles: entrega por ciudad y selección de productos.",
        "width": 1200,
        "height": 345,
        "src": "recursos-v22/landings/fechas-dobles-02.webp"
      },
      {
        "label": "Marcas, cupones y ofertas",
        "alt": "Fechas Dobles: marcas, cupones y ofertas.",
        "width": 1200,
        "height": 1055,
        "src": "recursos-v22/landings/fechas-dobles-03.webp"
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
    "intro": "Organicé la landing de celulares y smartwatches de Mercado Libre por marcas y características. El recorrido incluye beneficios de compra y una selección de accesorios.",
    "slides": [
      {
        "label": "Celulares y smartwatches",
        "alt": "Celulares: celulares y smartwatches.",
        "width": 1200,
        "height": 550,
        "src": "recursos-v22/landings/celulares-01.webp"
      },
      {
        "label": "Accesos por atributo",
        "alt": "Celulares: accesos por atributo.",
        "width": 1200,
        "height": 732,
        "src": "recursos-v22/landings/celulares-02.webp"
      },
      {
        "label": "Beneficios y accesorios",
        "alt": "Celulares: beneficios y accesorios.",
        "width": 1200,
        "height": 550,
        "src": "recursos-v22/landings/celulares-03.webp"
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
    "intro": "Diseñé la landing de Cyber Lunes para Mercado Libre. Destaqué los beneficios de la campaña en la cabecera y agrupé las ofertas por rubro para facilitar la búsqueda.",
    "slides": [
      {
        "label": "Campaña y beneficios",
        "alt": "Cyber Lunes: campaña y beneficios.",
        "width": 1200,
        "height": 755,
        "src": "recursos-v22/landings/cyber-lunes-01.webp"
      },
      {
        "label": "Accesos y destacados por rubro",
        "alt": "Cyber Lunes: accesos y destacados por rubro.",
        "width": 1200,
        "height": 735,
        "src": "recursos-v22/landings/cyber-lunes-02.webp"
      },
      {
        "label": "Más ofertas y categorías",
        "alt": "Cyber Lunes: más ofertas y categorías.",
        "width": 1200,
        "height": 496,
        "src": "recursos-v22/landings/cyber-lunes-03.webp"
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
    "intro": "Diseñé una landing para explorar el equipamiento deportivo de Mercado Libre. Una grilla de fotos permite elegir la actividad y encontrar los productos destacados de cada deporte.",
    "slides": [
      {
        "label": "Cabecera y accesos rápidos",
        "alt": "Deporte: cabecera y accesos rápidos.",
        "width": 1200,
        "height": 559,
        "src": "recursos-v22/landings/deporte-01.webp"
      },
      {
        "label": "Grilla de actividades",
        "alt": "Deporte: grilla de actividades.",
        "width": 1200,
        "height": 531,
        "src": "recursos-v22/landings/deporte-02.webp"
      },
      {
        "label": "Productos destacados",
        "alt": "Deporte: productos destacados.",
        "width": 1200,
        "height": 307,
        "src": "recursos-v22/landings/deporte-03.webp"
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
    "intro": "Armé la landing de electrodomésticos de Mercado Libre con secciones de climatización y limpieza. Combiné fotos de producto con accesos por categoría y marca.",
    "slides": [
      {
        "label": "Climatización",
        "alt": "Electrodomésticos: climatización.",
        "width": 1200,
        "height": 444,
        "src": "recursos-v22/landings/electrodomesticos-01.webp"
      },
      {
        "label": "Categorías y productos",
        "alt": "Electrodomésticos: categorías y productos.",
        "width": 1200,
        "height": 326,
        "src": "recursos-v22/landings/electrodomesticos-02.webp"
      },
      {
        "label": "Limpieza y accesos por marca",
        "alt": "Electrodomésticos: limpieza y accesos por marca.",
        "width": 1200,
        "height": 314,
        "src": "recursos-v22/landings/electrodomesticos-03.webp"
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
    "intro": "Diseñé la landing de Gaming para Mercado Libre con accesos por categoría y plataforma. La página reúne consolas, periféricos y equipamiento para armar un espacio de juego.",
    "slides": [
      {
        "label": "Cabecera y accesos por categoría",
        "alt": "Gaming: cabecera y accesos por categoría.",
        "width": 1200,
        "height": 470,
        "src": "recursos-v22/landings/gaming-01.webp"
      },
      {
        "label": "Equipamiento gamer",
        "alt": "Gaming: equipamiento gamer.",
        "width": 1200,
        "height": 414,
        "src": "recursos-v22/landings/gaming-02.webp"
      },
      {
        "label": "Plataformas y periféricos",
        "alt": "Gaming: plataformas y periféricos.",
        "width": 1200,
        "height": 541,
        "src": "recursos-v22/landings/gaming-03.webp"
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
    "infoPerSlide": true,
    "tools": "Adobe Photoshop y Adobe Firefly",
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
        "src": "recursos-v22/display/pieza-01.webp",
        "width": 1008,
        "height": 528
      },
      {
        "label": "Suplementos · Colección",
        "alt": "Envases de creatina con ambientación de gimnasio.",
        "note": "El gimnasio da contexto, con los envases en primer plano.",
        "src": "recursos-v22/display/pieza-02.webp",
        "width": 1532,
        "height": 1124
      },
      {
        "label": "Suplementos · Creatina",
        "alt": "Dos productos de creatina en un escenario deportivo oscuro.",
        "note": "El contraste destaca los envases y los separa del fondo.",
        "src": "recursos-v22/display/pieza-03.webp",
        "width": 1008,
        "height": 528
      },
      {
        "label": "Hair Week",
        "alt": "Gráfica Hair Week con cuatro personas sobre fondo claro.",
        "note": "Un fondo limpio deja que el título y los retratos organicen la pieza.",
        "src": "recursos-v22/display/pieza-04.webp",
        "width": 1008,
        "height": 528
      },
      {
        "label": "Liquidación Full",
        "alt": "Gráfica roja con el descuento destacado en amarillo y blanco.",
        "note": "El porcentaje es lo primero que se lee; los demás elementos acompañan el mensaje.",
        "src": "recursos-v22/display/pieza-05.webp",
        "width": 1008,
        "height": 528
      }
    ],
    "category": "BANNERS / DISPLAY"
  },
  "folletos": {
    "title": "Folletos",
    "infoPerSlide": true,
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
        "note": "Agrupé las marcas por promoción y destaqué los descuentos en rojo para que se puedan comparar de un vistazo los porcentajes, los 2×1 y las cuotas.",
        "src": "recursos-v22/editorial/folleto-01.webp",
        "width": 1168,
        "height": 1650
      },
      {
        "label": "Chango Más · Página interior",
        "alt": "Página interior de Chango Más con productos y precios en una grilla.",
        "note": "Distribuí doce productos en una grilla de tres columnas. Cada recuadro reúne el precio, la presentación y la foto del envase.",
        "src": "recursos-v22/editorial/folleto-02.webp",
        "width": 1168,
        "height": 1650
      },
      {
        "label": "Vital · Salta",
        "alt": "Folleto de Vital Salta con productos y precios sobre una grilla blanca.",
        "note": "Para las ofertas de Salta organicé veinte productos en cinco columnas. Destaqué los precios en azul y reservé la cabecera roja para la vigencia de la promoción.",
        "src": "recursos-v22/editorial/folleto-03.webp",
        "width": 595,
        "height": 842
      }
    ],
    "category": "EDITORIAL / FOLLETOS"
  },
  "redes-01": {
    "title": "Desiderum",
    "infoPerSlide": true,
    "slides": [
      {
        "label": "Actividad al aire libre",
        "note": "Enmarqué la foto del juego al aire libre con los colores de Desiderum y dejé el mensaje sobre el aprendizaje al pie.",
        "alt": "Desiderum: Actividad al aire libre",
        "src": "recursos-v22/redes/desiderum-01.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Taller de huerta",
        "note": "Combiné dos primeros planos de las plantas con un retrato para contar quiénes participan en la huerta y qué cultivan.",
        "alt": "Desiderum: Taller de huerta",
        "src": "recursos-v22/redes/desiderum-02.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día del Psiquiatra",
        "note": "Para el saludo institucional elegí una ilustración de dos manos que sostienen un cerebro. La fecha queda destacada en celeste.",
        "alt": "Desiderum: Día del Psiquiatra",
        "src": "recursos-v22/redes/desiderum-03.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día de la Soberanía Nacional",
        "note": "La foto del afiche hecho en el taller ocupa el centro de la placa. Debajo, la fecha y un texto breve presentan la conmemoración.",
        "alt": "Desiderum: Día de la Soberanía Nacional",
        "src": "recursos-v22/redes/desiderum-04.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Celebración de cumpleaños",
        "note": "Sumé globos alrededor de la foto y destaqué el saludo en celeste para acompañar el momento de soplar las velitas.",
        "alt": "Desiderum: Celebración de cumpleaños",
        "src": "recursos-v22/redes/desiderum-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Materiales del Día de la Tradición",
        "note": "Usé una foto de los trabajos del taller casi de borde a borde para que se aprecien las texturas de los mates y las empanadas.",
        "alt": "Desiderum: Materiales del Día de la Tradición",
        "src": "recursos-v22/redes/desiderum-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Concientización sobre el cáncer de mama",
        "note": "El rosa de la cinta se repite en la fecha y en el marco de la foto para identificar la campaña del 19 de octubre.",
        "alt": "Desiderum: Concientización sobre el cáncer de mama",
        "src": "recursos-v22/redes/desiderum-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día del Psicólogo",
        "note": "Elegí una escena de diálogo para acompañar el reconocimiento a los profesionales y el mensaje sobre el valor de la escucha.",
        "alt": "Desiderum: Día del Psicólogo",
        "src": "recursos-v22/redes/desiderum-08.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día Mundial de la Salud Mental",
        "note": "Organicé la publicación en viñetas que combinan ilustraciones y frases cortas sobre cómo escuchar y acompañar a otras personas.",
        "alt": "Desiderum: Día Mundial de la Salud Mental",
        "src": "recursos-v22/redes/desiderum-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Día Internacional de la Dislexia",
        "note": "Las letras dispersas alrededor de la figura introducen el tema. El texto al pie invita a pensar en las distintas formas de aprender.",
        "alt": "Desiderum: Día Internacional de la Dislexia",
        "src": "recursos-v22/redes/desiderum-10.webp",
        "width": 1080,
        "height": 1350
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Figma",
    "toolsLabel": "Herramientas de la serie",
    "category": "REDES SOCIALES / DESIDERUM"
  },
  "redes-02": {
    "title": "Herrajes Patricios",
    "infoPerSlide": true,
    "slides": [
      {
        "label": "Manija para puerta",
        "note": "La diagonal separa la foto de la manija instalada del detalle sobre fondo blanco, donde se aprecia el acabado del metal.",
        "alt": "Herrajes Patricios: Manija para puerta",
        "src": "recursos-v22/redes/herrajes-patricios-01.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Seguridad y elegancia con Yale",
        "note": "Sobre el azul de Herrajes Patricios destaqué el mensaje de Yale y agrupé los datos de contacto en la parte inferior.",
        "alt": "Herrajes Patricios: Seguridad y elegancia con Yale",
        "src": "recursos-v22/redes/herrajes-patricios-02.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Soportes para bicicletas",
        "note": "Mostré la bicicleta colgada en la pared junto al soporte aislado para explicar de un vistazo cómo se usa.",
        "alt": "Herrajes Patricios: Soportes para bicicletas",
        "src": "recursos-v22/redes/herrajes-patricios-03.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Cofre portavalores",
        "note": "Combiné un detalle de la bandeja interior con una vista del cofre abierto para mostrar cómo se distribuyen los compartimentos.",
        "alt": "Herrajes Patricios: Cofre portavalores",
        "src": "recursos-v22/redes/herrajes-patricios-04.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Escurreplatos para colgar",
        "note": "La foto de la cocina muestra dónde se coloca el escurreplatos. A la derecha, la vista del producto permite ver su estructura.",
        "alt": "Herrajes Patricios: Escurreplatos para colgar",
        "src": "recursos-v22/redes/herrajes-patricios-05.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Canasto extraíble de dos niveles",
        "note": "Usé una foto del canasto desplegado junto a la imagen de sus dos niveles para mostrar cómo aprovecha el interior del mueble.",
        "alt": "Herrajes Patricios: Canasto extraíble de dos niveles",
        "src": "recursos-v22/redes/herrajes-patricios-06.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Manija exterior con llave",
        "note": "Junto a la puerta de doble hoja coloqué un primer plano de la manija y el cilindro con llave.",
        "alt": "Herrajes Patricios: Manija exterior con llave",
        "src": "recursos-v22/redes/herrajes-patricios-07.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Barra antipánico",
        "note": "La barra roja conecta las dos vistas: la puerta de salida con el sistema instalado y el conjunto de piezas sobre blanco.",
        "alt": "Herrajes Patricios: Barra antipánico",
        "src": "recursos-v22/redes/herrajes-patricios-08.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Cerradura digital",
        "note": "Adapté la composición al formato de historia y reuní las vistas exterior e interior del cerrojo digital en la franja central.",
        "alt": "Herrajes Patricios: Cerradura digital",
        "src": "recursos-v22/redes/herrajes-patricios-09.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "Soluciones integrales para obras",
        "note": "Reservé el fondo azul para el mensaje y los datos de contacto. Un recorte diagonal muestra el frente del local.",
        "alt": "Herrajes Patricios: Soluciones integrales para obras",
        "src": "recursos-v22/redes/herrajes-patricios-10.webp",
        "width": 1080,
        "height": 1080
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Figma",
    "toolsLabel": "Herramientas de la serie",
    "category": "REDES SOCIALES / HERRAJES PATRICIOS"
  },
  "redes-03": {
    "title": "Dulces Huellas",
    "infoPerSlide": true,
    "slides": [
      {
        "label": "Sofá cama para mascotas",
        "note": "Presenté dos colores del sofá cama sobre círculos naranjas. La pregunta del título conecta el producto con la forma de dormir de cada mascota.",
        "alt": "Dulces Huellas: Sofá cama para mascotas",
        "src": "recursos-v22/redes/dulces-huellas-01.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Juegos y juguetes",
        "note": "Agrupé los juguetes por tamaño sobre círculos de distintos diámetros para mostrar la variedad sin tapar los detalles.",
        "alt": "Dulces Huellas: Juegos y juguetes",
        "src": "recursos-v22/redes/dulces-huellas-02.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Alimentación balanceada",
        "note": "Organicé los cinco puntos en una lista junto a la foto del perro y su plato, con el título en el naranja de la marca.",
        "alt": "Dulces Huellas: Alimentación balanceada",
        "src": "recursos-v22/redes/dulces-huellas-03.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Bolsos transportadores",
        "note": "Distribuí los bolsos en cuatro recortes para que se puedan comparar formas, colores y estampados en una sola publicación.",
        "alt": "Dulces Huellas: Bolsos transportadores",
        "src": "recursos-v22/redes/dulces-huellas-04.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Comederos",
        "note": "Combiné modelos individuales y dobles sobre el mismo fondo para mostrar las opciones de comederos de la tienda.",
        "alt": "Dulces Huellas: Comederos",
        "src": "recursos-v22/redes/dulces-huellas-05.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Piedritas sanitarias",
        "note": "Para esta historia agrupé los envases en el centro y reservé la franja naranja inferior para el contacto.",
        "alt": "Dulces Huellas: Piedritas sanitarias",
        "src": "recursos-v22/redes/dulces-huellas-06.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "Rascadores para gato",
        "note": "Mostré dos rascadores planos junto a un modelo con poste y plataforma para comparar las alternativas de un vistazo.",
        "alt": "Dulces Huellas: Rascadores para gato",
        "src": "recursos-v22/redes/dulces-huellas-07.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "Día de la Bandera",
        "note": "El perro con la bandera argentina protagoniza el saludo. Conservé el fondo de la serie y el naranja de Dulces Huellas.",
        "alt": "Dulces Huellas: Día de la Bandera",
        "src": "recursos-v22/redes/dulces-huellas-08.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "Envíos a domicilio",
        "note": "La imagen del repartidor con la caja refuerza el anuncio de envíos. El teléfono queda separado al pie de la historia.",
        "alt": "Dulces Huellas: Envíos a domicilio",
        "src": "recursos-v22/redes/dulces-huellas-09.webp",
        "width": 787,
        "height": 1400
      },
      {
        "label": "El amor por las mascotas",
        "note": "Elegí una escena de paseo y destaqué la palabra «amor» en naranja para cerrar el mensaje con el vínculo entre la persona y su mascota.",
        "alt": "Dulces Huellas: El amor por las mascotas",
        "src": "recursos-v22/redes/dulces-huellas-10.webp",
        "width": 787,
        "height": 1400
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Figma",
    "toolsLabel": "Herramientas de la serie",
    "category": "REDES SOCIALES / DULCES HUELLAS"
  },
  "redes-04": {
    "title": "Aiyra",
    "infoPerSlide": true,
    "slides": [
      {
        "label": "Climatización industrial",
        "note": "Usé la perspectiva del depósito para dar una idea de la escala del espacio y reservé la banda azul para el servicio de climatización.",
        "alt": "Aiyra: Climatización industrial",
        "src": "recursos-v22/redes/aiyra-01.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Expo Industrias",
        "note": "Combiné una foto del encuentro con una invitación que reúne el número de stand, el lugar y las fechas de la exposición.",
        "alt": "Aiyra: Expo Industrias",
        "src": "recursos-v22/redes/aiyra-02.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Transformación de planta",
        "note": "Abrí la serie con una pregunta en amarillo sobre fondo azul. La flecha invita a deslizar para ver los trabajos de modernización.",
        "alt": "Aiyra: Transformación de planta",
        "src": "recursos-v22/redes/aiyra-03.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Proyecto La Anónima",
        "note": "La fotografía muestra la instalación en obra. Identifiqué el proyecto de La Anónima en la banda azul, sin cubrir la imagen.",
        "alt": "Aiyra: Proyecto La Anónima",
        "src": "recursos-v22/redes/aiyra-04.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Producción inteligente",
        "note": "Elegí una foto del equipo trabajando entre las estructuras para presentar la aplicación de robótica en planta.",
        "alt": "Aiyra: Producción inteligente",
        "src": "recursos-v22/redes/aiyra-05.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Ronda de negocios",
        "note": "Preparé una placa para el segundo día de la exposición con la identificación de la ronda de negocios en el centro.",
        "alt": "Aiyra: Ronda de negocios",
        "src": "recursos-v22/redes/aiyra-06.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Plantas productivas",
        "note": "Reuní cuatro fotografías en una grilla para mostrar distintos trabajos de montaje y el interior de las plantas.",
        "alt": "Aiyra: Plantas productivas",
        "src": "recursos-v22/redes/aiyra-07.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Operación y mantenimiento",
        "note": "Invertí los colores de la serie y puse el título sobre una banda amarilla para distinguir el servicio de mantenimiento.",
        "alt": "Aiyra: Operación y mantenimiento",
        "src": "recursos-v22/redes/aiyra-08.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Media tensión",
        "note": "La foto de los técnicos frente a la instalación eléctrica da contexto al trabajo de media tensión que se anuncia al pie.",
        "alt": "Aiyra: Media tensión",
        "src": "recursos-v22/redes/aiyra-09.webp",
        "width": 1080,
        "height": 1350
      },
      {
        "label": "Obra, montaje y mantenimiento",
        "note": "Organicé los tres servicios en líneas separadas y cerré la placa con una pregunta dirigida a las empresas.",
        "alt": "Aiyra: Obra, montaje y mantenimiento",
        "src": "recursos-v22/redes/aiyra-10.webp",
        "width": 1080,
        "height": 1350
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Figma",
    "category": "REDES SOCIALES / AIYRA"
  },
  "redes-05": {
    "title": "Pretty Nails Claudina",
    "infoPerSlide": true,
    "slides": [
      {
        "label": "Estilo elegante",
        "note": "Tomé el azul de la manicura para el título y lo ubiqué junto a la firma, sin cubrir el detalle de la estrella.",
        "alt": "Pretty Nails Claudina: Estilo elegante",
        "src": "recursos-v22/redes/pretty-nails-01.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Diseño geométrico",
        "note": "Dejé el título y la marca sobre la textura clara de la izquierda para destacar las líneas y los planos de color de las uñas.",
        "alt": "Pretty Nails Claudina: Diseño geométrico",
        "src": "recursos-v22/redes/pretty-nails-02.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Estilo novia",
        "note": "Usé un título en rosa suave y una composición clara para acompañar la manicura francesa y sus detalles de pedrería.",
        "alt": "Pretty Nails Claudina: Estilo novia",
        "src": "recursos-v22/redes/pretty-nails-03.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Micro French",
        "note": "El título ocupa el espacio libre entre las manos. El encuadre permite apreciar el trazo negro que recorre cada punta.",
        "alt": "Pretty Nails Claudina: Micro French",
        "src": "recursos-v22/redes/pretty-nails-04.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Acabado metálico",
        "note": "Contrasté el brillo dorado de las uñas con un fondo gris y ubiqué el texto blanco a la izquierda de la mano.",
        "alt": "Pretty Nails Claudina: Acabado metálico",
        "src": "recursos-v22/redes/pretty-nails-05.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Colores terrosos",
        "note": "El encuadre reúne distintas tonalidades de marrón. Distribuí la marca y el título en las esquinas superiores.",
        "alt": "Pretty Nails Claudina: Colores terrosos",
        "src": "recursos-v22/redes/pretty-nails-06.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Diseño glazed",
        "note": "Usé texto blanco sobre las zonas oscuras de la foto para dejar visibles los reflejos rosados y azules del esmalte.",
        "alt": "Pretty Nails Claudina: Diseño glazed",
        "src": "recursos-v22/redes/pretty-nails-07.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Texturas 3D",
        "note": "El primer plano destaca los relieves dorados y los detalles tornasolados. El texto queda en el margen oscuro de la foto.",
        "alt": "Pretty Nails Claudina: Texturas 3D",
        "src": "recursos-v22/redes/pretty-nails-08.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Diseños abstractos",
        "note": "Ubiqué la marca y el título en la parte superior para dejar a la vista las líneas curvas sobre la base rosada.",
        "alt": "Pretty Nails Claudina: Diseños abstractos",
        "src": "recursos-v22/redes/pretty-nails-09.webp",
        "width": 1080,
        "height": 1080
      },
      {
        "label": "Estilo de noche",
        "note": "El título en negro acompaña los tonos oscuros de la manicura y deja en primer plano el contraste entre brillo y glitter.",
        "alt": "Pretty Nails Claudina: Estilo de noche",
        "src": "recursos-v22/redes/pretty-nails-10.webp",
        "width": 1080,
        "height": 1080
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Figma",
    "category": "REDES SOCIALES / PRETTY NAILS CLAUDINA"
  }
};
 const campaigns=[
  {
    "title": "Climatización",
    "intro": "Diseñé un banner de climatización para escritorio y celular. Ambienté los equipos en un dormitorio y destaqué las opciones de financiación y entrega.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Climatización: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/climatizacion-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Climatización: Main Slider para celular.",
        "src": "recursos-v22/campanas/climatizacion-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Celulares y smartwatches",
    "intro": "Agrupé celulares y relojes en un mismo banner y reservé un espacio para los beneficios de compra. Las versiones de escritorio y celular muestran cómo adapté la composición a cada pantalla.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Celulares y smartwatches: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/smartphones-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Celulares y smartwatches: Main Slider para celular.",
        "src": "recursos-v22/campanas/smartphones-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Celulares: todas las marcas",
    "intro": "Diseñé un banner multimarca para comparar modelos de celulares y sus precios. Reorganicé los equipos y las etiquetas de oferta en las versiones de escritorio y celular.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Celulares: todas las marcas: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/celulares-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Celulares: todas las marcas: Main Slider para celular.",
        "src": "recursos-v22/campanas/celulares-mobile.webp",
        "width": 984,
        "height": 449
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Accesorios de tecnología",
    "intro": "Diseñé dos versiones de un banner de periféricos y accesorios. Usé la iluminación para destacar los productos a un lado y dejar espacio para la promoción al otro.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Accesorios de tecnología: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/accesorios-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Accesorios de tecnología: Main Slider para celular.",
        "src": "recursos-v22/campanas/accesorios-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Zona Gamer",
    "intro": "Armé una escena de juego alrededor de una silla gamer. En los banners de escritorio y celular, el contraste con el fondo separa el equipamiento de los beneficios de compra.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Zona Gamer: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/zona-gamer-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Zona Gamer: Main Slider para celular.",
        "src": "recursos-v22/campanas/zona-gamer-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Medipiel",
    "intro": "Diseñé un banner para la promoción de Medipiel en escritorio y celular. Agrupé los productos de cuidado de la piel y el cabello sobre un tocador y destaqué el descuento a un lado.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Medipiel: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/medipiel-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Medipiel: Main Slider para celular.",
        "src": "recursos-v22/campanas/medipiel-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Suplementos",
    "intro": "Ambienté la campaña de verano en la playa. En los banners de escritorio y celular usé etiquetas amarillas para asociar cada suplemento con su precio.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Suplementos: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/suplementos-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Suplementos: Main Slider para celular.",
        "src": "recursos-v22/campanas/suplementos-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Vuelta a clases a la moda",
    "intro": "Diseñé los banners de vuelta a clases para escritorio y celular. Reuní zapatillas y mochilas de distintas marcas en una composición que destaca los beneficios de la campaña.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Vuelta a clases a la moda: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/vuelta-a-clases-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Vuelta a clases a la moda: Main Slider para celular.",
        "src": "recursos-v22/campanas/vuelta-a-clases-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
    "toolsLabel": "Herramientas de la serie",
    "category": "BANNERS / MAIN SLIDERS"
  },
  {
    "title": "Mundo Gamer",
    "intro": "Diseñé dos versiones del banner de Mundo Gamer con la consola como protagonista. Sobre el fondo azul destaqué los accesorios, la financiación y las opciones de envío.",
    "slides": [
      {
        "label": "Escritorio",
        "alt": "Mundo Gamer: Main Slider de escritorio.",
        "src": "recursos-v22/campanas/mundo-gamer-desktop.webp",
        "width": 1664,
        "height": 433
      },
      {
        "label": "Celular",
        "alt": "Mundo Gamer: Main Slider para celular.",
        "src": "recursos-v22/campanas/mundo-gamer-mobile.webp",
        "width": 984,
        "height": 450
      }
    ],
    "tools": "Adobe Photoshop, Illustrator y Adobe Firefly. Figma para componentes y variantes.",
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
  const toggle = document.querySelector('.pf-toggle');
  const compact = matchMedia('(max-width: 680px)');
  const previewCount = 6;
  let expanded = false;

  function updateGallery() {
    const category = filters.querySelector('[aria-pressed="true"]').dataset.filter;
    const preview = compact.matches && category === 'todos' && cards.length > previewCount;
    toggle.hidden = !preview;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Ver menos trabajos' : 'Ver todos los trabajos';
    cards.forEach((card, i) => {
      card.hidden = category === 'todos'
        ? preview && !expanded && i >= previewCount
        : card.dataset.category !== category;
    });
    const visible = cards.filter(card => !card.hidden);
    gallery.classList.toggle('pf-single', visible.length === 1);
    return visible;
  }

  toggle.addEventListener('click', () => {
    const top = toggle.getBoundingClientRect().top;
    expanded = !expanded;
    updateGallery();
    if (expanded) {
      cards[previewCount].focus({preventScroll:true});
      cards[previewCount].scrollIntoView({block:'nearest', behavior:motionSetting.matches ? 'instant' : 'smooth'});
    } else {
      window.scrollBy({top:toggle.getBoundingClientRect().top - top, behavior:'instant'});
    }
  });
  compact.addEventListener('change', updateGallery);
  updateGallery();

  function selectCategory(button) {
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    const visible = updateGallery();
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
 const labels=['Campañas digitales', 'Diseño gráfico', 'Diseño web', 'Diseño editorial', 'Redes sociales'];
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
  // Seguir el orden de las miniaturas. Fechas Dobles tiene su propio recorrido.
  const landingList = Array.from(document.querySelectorAll('[data-category="landings"][data-landing]'),
    button => landings[button.dataset.landing]);
  let landingBeforeZoom;
  const count = () => type === 'campaign' ? campaigns.length : slides.length;
  const allBanners = campaigns.flatMap((item,group) => item.slides.map((piece,offset) => ({...piece, title:item.title,group,offset})));
  const headline = dialog.querySelector('#pf-title');
  const lead = dialog.querySelector('.am-reader__lead');
  const descriptions = element('div','','pf-descriptions');
  headline.before(descriptions);
  descriptions.append(headline,lead);
  let panels, summaries;
  function showInfo() {
    field('[data-category-label]',project.category);
    let items;
    if (type === 'campaign') items = campaigns;
    else if (type === 'landing' && !project.banners) items = landingList;
    else if (project.infoPerSlide) items = slides;
    summaries = items?.map(item => {
      const pair = element('div');
      pair.append(element('h2',item.title ?? item.label),element('p',item.intro ?? item.note,'am-reader__lead'));
      return pair;
    });
    if (summaries) {
      descriptions.replaceChildren(...summaries);
    } else {
      headline.textContent = project.title;
      lead.textContent = project.intro;
      descriptions.replaceChildren(headline,lead);
    }
    story.replaceChildren();
    if (project.tools) {
      const list = element('dl');
      list.append(element('dt','Herramientas'),element('dd',project.tools));
      story.append(list);
    }
    if (type === 'landing') {
      const expand = element('button','Ampliar landing ↗','pf-process');
      expand.type = 'button';
      expand.onclick = showLanding;
      story.append(expand);
    }
  }

  // Superponer las fichas reserva el espacio de la más alta sin mover el visor.
  function selectSummary(i, direction) {
    if (!summaries) return;
    summaries.forEach((pair,n) => {
      pair.inert = n !== i;
      pair.firstElementChild.id = n === i ? 'pf-title' : '';
    });
    if (direction && !motionSetting.matches) {
      summaries[i].animate([{opacity:.55},{opacity:1}],{duration:200});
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
    markSlide(view,at,total);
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
      selectSummary(page,direction);
      story.querySelector('.pf-process').textContent = page === 0 && project.banners ? 'Ampliar banners ↗' : 'Ampliar landing ↗';
    }
    container.replaceChildren(...landingImages());
    updateArrows(view,page,project.banners ? 2 : landingList.length);
    if (project.banners) {
      view.querySelector('.pf-page').textContent = label + ' · ' + (page + 1) + ' / 2';
    }
    container.scrollTop = 0;
    container.scrollLeft = 0;
    if (direction && !motionSetting.matches && container.animate) {
      container.animate([{opacity:.45,transform:'translateX(' + direction * 24 + 'px)'},{opacity:1,transform:'none'}],
        {duration:260,easing:motionEase});
    }
  }
  function showLanding() {
    landingBeforeZoom = page;
    full.classList.add('pf-flow');
    full.classList.toggle('pf-sequence',Boolean(project.banners));
    renderLanding(full);
    full.showModal();
    fullSheet.scrollTop = 0;
  }
  function enlarge(i) {
    const sequence = type === 'campaign' ? allBanners : slides;
    if (i < 0 || i >= sequence.length) return;
    const direction = full.open ? Math.sign(i-index) : 0;
    index = i;
    const piece = sequence[i], image = full.querySelector('img');
    image.src = piece.src;
    image.alt = piece.alt || piece.label;
    full.querySelector('.am-ital-full-caption').textContent = (piece.title || project.title) + ' · ' + piece.label;
    updateArrows(full, index, sequence.length);
    if (direction) revealImage(image,direction);
    if (!full.open) full.showModal();
  }
  function artwork(piece, i) {
    const trigger = element('button','','pf-enlarge');
    trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Ampliar ' + piece.label);
    trigger.setAttribute('aria-haspopup','dialog');
    const img = new Image(piece.width,piece.height);
    img.dataset.source = piece.src;
    img.style.setProperty('--ratio',piece.width / piece.height);
    img.alt = piece.alt || piece.label;
    img.draggable = false;
    trigger.append(img);

    trigger.onclick = e => {
      if (e.detail && performance.now() < ignoreUntil) return;
      enlarge(type === 'campaign' ? allBanners.findIndex(b => b.src === piece.src) : i);
    };
    return trigger;
  }

  // Las piezas comparten la misma celda: la más alta reserva el espacio del visor.
  function buildPanels() {
    panels = (type === 'campaign' ? campaigns : slides).map((item,i) => {
      const panel = element('div','','pf-slide');
      if (type === 'campaign') {
        item.slides.forEach((piece,k) => panel.append(element('small',piece.label),artwork(piece,k)));
      } else {
        panel.append(artwork(item,i));
        if (!project.infoPerSlide) {
          panel.append(element('span',item.label,'pf-legend'));
          if (item.note) panel.append(element('small',item.note));
        }
      }
      return panel;
    });
    stage.replaceChildren(...panels);
  }

  function move(i) {
    if (i < 0 || i >= count()) return;
    const direction = dialog.open ? Math.sign(i - page) : 0;
    page = i;
    panels.forEach((panel,n) => {
      panel.inert = n !== i;
      panel.classList.toggle('is-current',n === i);
      if (Math.abs(n-i) <= 1) {
        panel.querySelectorAll('img[data-source]').forEach(img => {
          img.src = img.dataset.source;
          delete img.dataset.source;
        });
      }
    });
    if (type === 'campaign') {
      project = campaigns[i];
      slides = project.slides;
      story.querySelector('dd').textContent = project.tools;
    }
    selectSummary(page,direction);
    updateArrows(dialog,page,count());
    if (direction && !motionSetting.matches) {
      panels[i].animate([{transform:'translateX(' + direction*10 + 'px)'},{transform:'none'}],
        {duration:230,easing:motionEase});
    }
  }

  function open(button, kind, item) {
    origin = button;
    type = kind;
    project = item;
    slides = project.slides;
    dialog.dataset.kind = type;
    dialog.classList.toggle('pf-sequence',Boolean(project.banners));
    stage.tabIndex = type === 'landing' ? 0 : -1;
    showInfo();
    if (type === 'landing') {
      page = project.banners ? 0 : landingList.indexOf(project);
      renderLanding(dialog);
    } else {
      buildPanels();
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
      if (page !== landingBeforeZoom) renderLanding(dialog);
      story.querySelector('.pf-process').focus({preventScroll:true});
      return;
    }
    const campaign = type === 'campaign';
    const target = campaign ? allBanners[index].group : index;
    if (page !== target) move(target);
    panels[target].querySelectorAll('button')[campaign ? allBanners[index].offset : 0].focus({preventScroll:true});
  });
  dialog.addEventListener('close',() => origin?.focus({preventScroll:true}));
  for (const view of [dialog,full]) {
    const step = dir => {
      if (type === 'landing') {
        const total = project.banners ? 2 : landingList.length;
        if (page + dir < 0 || page + dir >= total) return;
        page += dir;
        if (!project.banners) {
          project = landingList[page];
          slides = project.slides;
        }
        renderLanding(view,dir);
      } else if (view === full) enlarge(index + dir);
      else move(page + dir);
    };
    view.querySelector('[data-prev]').onclick = () => step(-1);
    view.querySelector('[data-next]').onclick = () => step(1);
    view.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        step(e.key === 'ArrowLeft' ? -1 : 1);
      }
    });
    const area = view === full ? full.querySelector('.am-ital-full-sheet') : stage;
    area.addEventListener('touchstart',e => {
      touch = !view.classList.contains('is-magnified') && e.touches.length === 1 ? e.touches[0] : null;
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
