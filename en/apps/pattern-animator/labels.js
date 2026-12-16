// English UI for the existing editor. Keep the original p5 values, filenames,
// user SVGs, selectors, storage and drawing code independent of the display text.
(() => {
  'use strict';
  const labels = {
    'Configuración Básica': 'Basic settings',
    'Dimensiones:': 'Dimensions:',
    'Aplicar': 'Apply',
    'Cantidad de partículas': 'Particles',
    'Tamaño': 'Size',
    'Velocidad': 'Speed',
    'Patrón Inicial': 'Starting pattern',
    'Aleatorio': 'Random',
    'Cuadrícula': 'Grid',
    'Cuadrícula Polar': 'Polar grid',
    'Espiral': 'Spiral',
    'Líneas': 'Lines',
    'Estrella': 'Star',
    'Anillos': 'Rings',
    'Hexágonos': 'Hexagons',
    'Ondas': 'Waves',
    'Centro': 'Center',
    'Amplitud': 'Amplitude',
    'Frecuencia': 'Frequency',
    'Cantidad de ondas': 'Wave count',
    'Paleta de Colores': 'Color palette',
    'Color de fondo:': 'Background color:',
    'Paletas predefinidas:': 'Palette presets:',
    'Azules': 'Blues',
    'Rojos': 'Reds',
    'Verdes': 'Greens',
    'Degradado Arcoíris': 'Rainbow gradient',
    'Neón': 'Neon',
    'Monocromático': 'Monochrome',
    'Colores recientes:': 'Recent colors:',
    'Colores de la paleta:': 'Palette colors:',
    'Restaurar colores predeterminados': 'Restore default colors',
    'Modo de Movimiento': 'Motion',
    'Flujo de Campo': 'Flow field',
    'Movimiento Aleatorio': 'Random motion',
    'Onda Senoidal': 'Sine wave',
    'Movimiento Zigzag': 'Zigzag',
    'Movimiento Circular': 'Circular motion',
    'Movimiento Espiral': 'Spiral motion',
    'Movimiento Lissajous': 'Lissajous curve',
    'Movimiento Browniano': 'Brownian motion',
    'Atracción al Mouse': 'Move toward pointer',
    'Repulsión del Mouse': 'Move away from pointer',
    'Movimiento Figura Ocho': 'Figure eight',
    'Movimiento Corazón': 'Heart',
    'Movimiento Órbita': 'Orbit',
    'Movimiento Explosión': 'Explosion',
    'Movimiento Rosa Polar': 'Polar rose',
    'Movimiento Fractal': 'Fractal motion',
    'Mover Abajo': 'Move down',
    'Mover Arriba': 'Move up',
    'Mover Derecha': 'Move right',
    'Mover Izquierda': 'Move left',
    'Mover Diagonal Derecha': 'Move down and right',
    'Mover Diagonal Izquierda': 'Move down and left',
    'Gravedad': 'Gravity',
    'Caos': 'Chaos',
    'Turbulencia': 'Turbulence',
    'Apariencia': 'Appearance',
    'Forma de partícula:': 'Particle shape:',
    'Círculo': 'Circle',
    'Cuadrado': 'Square',
    'Triángulo': 'Triangle',
    'Pentágono': 'Pentagon',
    'Hexágono': 'Hexagon',
    'Octágono': 'Octagon',
    'Línea': 'Line',
    'Curva': 'Curve',
    'Línea Larga': 'Long line',
    'Rotación inicial:': 'Starting angle:',
    'Aleatoria': 'Random',
    'Contraria': 'Opposite directions',
    'Velocidad de rotación': 'Rotation speed',
    'Formas Personalizadas': 'Custom shapes',
    'Importa imágenes o SVG para usar como partículas (PNG, JPG, GIF, WEBP, SVG):': 'Import PNG, JPG, GIF, WebP or SVG files to use as particles.',
    'Importar imagen': 'Import image',
    'Volver a formas estándar': 'Use standard shapes',
    'No hay formas personalizadas importadas.': 'No custom shapes imported yet.',
    'GIF no recuperable': 'GIF unavailable',
    'Imagen no recuperable': 'Image unavailable',
    'Por favor, vuelve a importarlo': 'Import it again.',
    'Por favor, vuelve a importarla': 'Import it again.',
    'Tipo de forma no válido': 'Invalid shape type',
    'IMAGEN': 'IMAGE',
    'Usar': 'Use',
    'Rastro de Partículas': 'Particle trails',
    'Mostrar rastro': 'Show trails',
    'Longitud del rastro': 'Trail length',
    'Tamaño final del rastro': 'Trail end size',
    'Efectos': 'Effects',
    'Efectos Básicos': 'Basic effects',
    'Ruido gráfico': 'Noise',
    'Desenfoque': 'Blur',
    'Efecto Pixelado': 'Pixelation',
    'Pixelado': 'Pixelate',
    'Tamaño píxel': 'Pixel size',
    'Aplicar sobre desenfoque': 'Apply after blur',
    'Efecto Bloom': 'Bloom',
    'Bloom (Resplandor)': 'Bloom (glow)',
    'Intensidad': 'Intensity',
    'Umbral': 'Threshold',
    'Color del bloom:': 'Bloom color:',
    'Efecto Semitono': 'Halftone effect',
    'Semitono': 'Halftone',
    'Escala': 'Scale',
    'Preservar colores': 'Preserve colors',
    'Modo de fusión:': 'Blend mode:',
    'Superposición': 'Overlay',
    'Multiplicar': 'Multiply',
    'Negativo': 'Negative',
    'Aberración Cromática': 'Chromatic aberration',
    'Animación': 'Animate',
    'Efecto Glitch': 'Glitch effect',
    'Acciones': 'Actions',
    'Reiniciar Partículas': 'Reset particles',
    'Guardar Imagen': 'Save image',
    'Cargando...': 'Loading…',
    'Procesando video...': 'Processing video…',
    'Preparando encoder MP4...': 'Preparing MP4 encoder…',
    'Finalizando MP4...': 'Finishing MP4 export…',
    'Grabar': 'Record',
    'Grabando...': 'Recording…',
    'Grabando': 'Recording',
    'Toca aquí para mostrar los controles': 'Tap here to show controls',
    'Toca la pantalla para añadir partículas': 'Tap the screen to add particles',
    'Usa estos botones para controlar la animación': 'Use these buttons to control the animation',
    'Toca el menú para acceder a los controles': 'Tap the menu to open the controls',
    'Toca aquí para añadir partículas': 'Tap here to add particles',
    'Para una mejor experiencia, gira tu dispositivo a modo horizontal': 'Rotate your device to landscape for a better view',
    'Por favor, introduce valores numéricos válidos.': 'Enter valid numbers.',
    'Por favor, introduce valores entre 100 y 5000.': 'Enter values between 100 and 5000.',
    'Hubo un problema al procesar el video. Inténtalo de nuevo.': 'Could not process the video. Try again.',
    'Tu navegador no soporta la API de grabación de medios. Intenta con Chrome, Firefox o Edge actualizado.': 'Your browser does not support video recording. Try the latest version of Chrome, Firefox or Edge.',
    'Error al iniciar la grabación': 'Could not start recording',
    'Por favor, selecciona un archivo SVG válido (extensión .svg).': 'Choose a valid SVG file (.svg).',
    'El archivo seleccionado no parece ser un SVG válido.': 'The selected file does not appear to be a valid SVG.',
    'Este SVG es bastante grande y podría afectar el rendimiento. ¿Deseas continuar?': 'This SVG is large and may slow down the animation. Continue?',
    'Hubo un problema al procesar el archivo SVG. Asegúrate de que es un archivo SVG válido.': 'Could not process the SVG. Check that the file is a valid SVG.',
    'Error al leer el archivo. Inténtalo de nuevo.': 'Could not read the file. Try again.',
    'No se pudo acceder al archivo seleccionado.': 'Could not access the selected file.',
    'El archivo importado no contiene un elemento SVG válido.': 'The imported file does not contain a valid SVG element.',
    'Error: No se pudo cargar el encoder MP4. Se usará WebM como alternativa.': 'Could not load the MP4 encoder. Switching to WebM.',
    'Error al iniciar la grabación MP4. Se usará WebM como alternativa.': 'Could not start MP4 recording. Switching to WebM.',
    'Error al finalizar la grabación MP4. Puede que el video no se haya guardado correctamente.': 'Could not finish MP4 recording. The video may not have saved correctly.',
    'Por favor, selecciona un archivo de imagen válido (SVG, PNG, JPG, GIF, WEBP).': 'Choose a valid image file (SVG, PNG, JPG, GIF or WebP).',
    'No se pudo cargar el GIF correctamente. Intenta con otra imagen.': 'Could not load the GIF. Try a different image.'
  };

  function english(message) {
    if (typeof message !== 'string') return message;
    if (Object.hasOwn(labels, message)) return labels[message];
    const colon = message.indexOf(': ');
    const key = message.slice(0, colon);
    if (colon > 0 && Object.hasOwn(labels, key)) {
      return labels[key] + message.slice(colon).replace('(Profundo)', '(deep)').replace('(Extremo)', '(extreme)');
    }
    return message.replace(/^Uniforme (\d+°)$/, 'Uniform $1')
      .replace(/^¿Estás seguro de eliminar la forma "(.*)"\?$/, 'Delete the shape “$1”?');
  }

  function translateText(node) {
    const parent = node.parentElement;
    if (!parent || parent.closest('svg, style, .forma-personalizada-nombre')) return;
    const text = node.data.trim();
    const translated = english(text);
    if (translated === text) return;
    // p5 reads option.value in its change handlers. Some options inherit the text.
    if (parent instanceof HTMLOptionElement && !parent.hasAttribute('value')) parent.value = parent.value;
    node.data = node.data.replace(text, () => translated);
  }

  function translate(element) {
    if (!element) return;
    if (element.nodeType === Node.TEXT_NODE) return translateText(element);
    const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) translateText(texts.currentNode);
  }

  // Only text added to the controls, recording status and loader can change.
  // Setting Text.data does not trigger another childList callback.
  const changes = new MutationObserver(records => {
    for (const record of records) record.addedNodes.forEach(translate);
  });
  const observe = element => {
    translate(element);
    changes.observe(element, {childList:true, subtree:true});
  };
  document.querySelectorAll('#grabacion-tiempo, #iniciar-grabacion, #loading-indicator p').forEach(observe);

  function after(owner, method, fn) {
    const original = owner[method];
    owner[method] = function (...args) {
      const result = original.apply(this, args);
      fn();
      return result;
    };
  }
  after(UI, 'crearControles', () => observe(UI.controlPanel.elt));
  after(window, 'mostrarMensajeOrientacion', () => translate(document.getElementById('orientation-message')));

  // The shared editor locates three toolbar buttons by their original Spanish titles.
  // Mirror their active states using the unchanged actions in this English page.
  const action = method => '.action-button[onclick="UI.' + method + '()"]';
  for (const [method, active] of [
    ['toggleVisibilidad', () => Config.controlVisible],
    ['toggleAddParticleOnClick', () => UI.addParticleOnClickEnabled],
    ['toggleGrabacionModal', () => document.getElementById('grabacion-modal').classList.contains('visible')]
  ]) {
    const button = document.querySelector(action(method));
    after(UI, method, () => button.classList.toggle('active', active()));
  }

  const menu = selector => selector === '.action-button[title*="Controles"]' ? action('toggleVisibilidad') : selector;
  const tutorial = UI._mostrarTooltip;
  UI._mostrarTooltip = function (text, position, target, duration) {
    return tutorial.call(this, english(text), position, menu(target), duration);
  };
  const tip = DeviceDetector._crearTooltip;
  DeviceDetector._crearTooltip = function (text, target, duration) {
    return tip.call(this, english(text), menu(target), duration);
  };
  for (const name of ['alert', 'confirm']) {
    const show = window[name].bind(window);
    window[name] = message => show(english(message));
  }
})();
