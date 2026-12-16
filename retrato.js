// Retrato impreso en el navegador a partir de la fotografía del CV.
// Una única pasada al elegir cada técnica. No hay bucle de animación.
(() => {
  const photo = document.querySelector('#original');
  const canvas = document.querySelector('#portrait');
  const controls = document.querySelector('.modes');
  const buttons = [...controls.querySelectorAll('button')];
  const ctx = canvas.getContext('2d');
  const width = 534, height = 431, scale = canvas.width / width;
  const ink = [26, 54, 255];
  const clamp = value => Math.max(0, Math.min(value, 1));
  const colors = document.documentElement.lang === 'en'
    ? ['Blue halftone portrait of Felipe Ruiz', 'Portrait of Felipe Ruiz in text characters', 'Black and white portrait of Felipe Ruiz']
    : ['semitono azul', 'caracteres', 'blanco y negro'].map(style => 'Retrato de Felipe Ruiz en '+style);

  // Contorno en coordenadas de la foto 408 × 578. El pelo conserva sus luces.
  const contour = new Path2D(`M44 99 Q92 38 189 48 Q315 49 317 143
    L334 204 323 226 314 252 312 274 305 280 Q311 298 332 301
    Q345 292 353 296 L365 301 406 298 408 298 Q461 304 505 353
    L520 490 185 489 198 463 Q196 446 209 430 L224 406 223 397 226 395
    Q212 363 205 357 Q197 348 197 332 Q179 335 172 328 L160 316
    Q152 313 147 303 L130 267 123 253 114 238 94 216 88 190
    L72 188 73 182 89 180 87 169 Q41 150 44 99Z`);
  let pixels, mask;
  function samplePhoto() {
    const layer = document.createElement('canvas');
    layer.width = 408; layer.height = 578;
    const source = layer.getContext('2d', {willReadFrequently:true});
    source.drawImage(photo, 0, 0);
    pixels = source.getImageData(0, 0, 408, 578).data;
    source.clearRect(0, 0, 408, 578);
    source.fill(contour);
    mask = source.getImageData(0, 0, 408, 578).data;
  }
  function hairAlpha(x, y, grey) {
    const hair = y < 112 || (y < 180 && (x < 109 || x > 263)) ||
      (y < 224 && (x < 98 || x > 295)) || (y < 277 && x > 309);
    return hair ? clamp((170-grey)/77) : 1;
  }
  function density(x, y) {
    if (x < 44 || (x >= 406 && y < 298)) return 0;
    const i = (Math.floor(y)*408 + Math.min(405, Math.floor(x)))*4;
    if (!mask[i+3]) return 0;
    const grey = pixels[i];
    // Separar los mechones más finos del fondo gris del retrato.
    const alpha = hairAlpha(x,y,grey);
    return alpha * clamp((225-grey) / 191);
  }
  function print() {
    const frame = ctx.createImageData(canvas.width, canvas.height);
    const out = frame.data;
    // Trama a 45 grados con grano fijo. Se disuelve hacia el borde derecho.
    let seed = 483;
    function noise() {
      seed = Math.imul(1664525, seed) + 1013904223 | 0;
      return (seed >>> 0) / 4294967296;
    }
    const blocks = Array.from({length: 100 * 100}, noise);
    const screen = Array.from({length: canvas.width}, (_, i) => Math.cos(i * Math.PI * 2 / (scale*3.35)));
    for (let py = 0; py < canvas.height; py++) {
      const y = py/scale + 28;
      const line = Math.floor(y / 5);
      const offset = blocks[line]*18 - 4;
      for (let px = 0; px < canvas.width; px++) {
        const x = px/scale - 54;
        const tile = blocks[Math.floor((x+54)/6) + 100*line];
        const edge = 240 + y*.36;
        const k = clamp((x-edge+35)/116);
        const d = density(x - (offset + tile*40)*k, y);
        if (!d || k > tile*.87+.11 || x > 460) continue;
        const grain = (noise()-.5)*.17;
        const pattern = (screen[px]+screen[py])*.212;
        const dot = clamp((d + grain + pattern - .5)*9 + .5);
        const alpha = clamp(d*.36 + dot*.64 + grain*.3) * clamp((477-x)/27);
        const i = (py*canvas.width + px)*4;
        out[i] = ink[0]; out[i+1] = ink[1] - d*21; out[i+2] = ink[2] - Math.pow(d,4)*55;
        out[i+3] = alpha*255;
      }
    }
    ctx.putImageData(frame, 0, 0);
  }
  function characters() {
    const chars = ' .:;-+ox%&#@▓█';
    ctx.font = 'bold 6px "Courier New",monospace';
    ctx.fillStyle = 'rgb(' + ink.join(',') + ')';
    for (let y = 0; y < height; y += 5.1) {
      for (let x = 0; x < width; x += 3.6) {
        const value = density(x-54, y+28) * clamp((width-16-x)/72);
        if (!value) continue;
        ctx.fillText(chars[Math.round(value*(chars.length-1))], x, y+4);
      }
    }
  }
  function photograph() {
    const isolated = document.createElement('canvas');
    isolated.width = 408; isolated.height = 578;
    const surface = isolated.getContext('2d');
    const cutout = new ImageData(pixels.slice(), 408, 578);
    for (let y=0; y<277; y++) {
      for (let x=0; x<408; x++) {
        const i=(408*y+x)*4;
        cutout.data[i+3] = 255*hairAlpha(x,y,pixels[i]);
      }
    }
    surface.putImageData(cutout,0,0);
    ctx.translate(54,-28);
    ctx.clip(contour);
    ctx.drawImage(isolated,0,0);
    ctx.drawImage(photo, 399,298,6,200,405,298,85,200);
  }
  function render(mode) {
    ctx.save();
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.scale(scale,scale);
    [print,characters,photograph][mode]();
    ctx.restore();
    canvas.setAttribute('aria-label',colors[mode]);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === mode));
  }
  async function start() {
    if (!ctx) return;
    await photo.decode();
    samplePhoto();
    render(0);
    buttons.forEach((button, i) => button.addEventListener('click', () => render(i)));
    photo.hidden = true;
    canvas.hidden = controls.hidden = false;
  }
  start().catch(() => { photo.hidden = false; });
})();
