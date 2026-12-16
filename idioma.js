// Se ejecuta antes de pintar el contenido. No envía la ubicación a ningún servicio.
(() => {
  const current = document.documentElement.lang;
  const url = new URL(location.href);
  const explicit = url.searchParams.get('lang');
  const valid = lang => lang === 'es' || lang === 'en';
  const key = 'pipedrau.language';

  function region() {
    // Zonas IANA de países hispanohablantes y alias usados por algunos dispositivos.
    const zones = new Set([
      'Europe/Madrid','Atlantic/Canary','Africa/Ceuta','Africa/Malabo','Pacific/Galapagos','Pacific/Easter',
      ...('Bogota Lima Caracas Santiago Coyhaique Punta_Arenas Asuncion Montevideo La_Paz Guayaquil ' +
         'Havana Santo_Domingo Puerto_Rico Guatemala Tegucigalpa El_Salvador Managua Costa_Rica Panama ' +
         'Mexico_City Cancun Merida Monterrey Matamoros Chihuahua Ciudad_Juarez Ojinaga Mazatlan ' +
         'Bahia_Banderas Hermosillo Tijuana Santa_Isabel Ensenada Buenos_Aires Cordoba Rosario Jujuy Catamarca Mendoza')
        .split(' ').map(zone => 'America/' + zone)
    ]);
    let zone;
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch {}
    if (zone && zone.includes('/') && !zone.startsWith('Etc/')) {
      return zones.has(zone) || zone.startsWith('America/Argentina/') ? 'es' : 'en';
    }
    const locale = navigator.languages?.[0] || navigator.language || 'es';
    return /^es(?:-|$)/i.test(locale) ? 'es' : 'en';
  }

  let saved;
  try {
    if (valid(explicit)) localStorage.setItem(key, explicit);
    saved = localStorage.getItem(key);
  } catch {} // La navegación funciona también cuando se bloquea el almacenamiento.
  // Las direcciones /en/ son explícitas. Respeta la navegación interna elegida.
  const internal = document.referrer.startsWith(location.origin + '/');
  const target = valid(explicit) ? explicit : current === 'en' ? 'en'
    : valid(saved) ? saved : internal ? current : region();
  if (current !== target) {
    url.pathname = target === 'en' ? '/en' + url.pathname : url.pathname.slice(3);
    location.replace(url.href);
    return;
  }
  if (valid(explicit)) {
    url.searchParams.delete('lang');
    history.replaceState(history.state, '', url.href);
  }
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.lang-toggle');
    if (!toggle) return;
    const update = () => {
      const dest = new URL(toggle.href);
      const active = document.querySelector('.jump a[aria-current="location"]');
      dest.hash = active && scrollY > 0 ? active.hash : location.hash;
      toggle.href = dest.href;
    };
    update();
    window.addEventListener('hashchange',update);
    // El visor de ilustraciones puede retirar el fragmento con replaceState.
    // En proyectos, la selección también puede cambiar al desplazarse.
    for (const event of ['focus','pointerdown','click']) toggle.addEventListener(event,update);
  });
})();
