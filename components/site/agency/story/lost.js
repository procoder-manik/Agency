/* A phone short of memory can take the graphics card away for a moment. The browser then paints its own white error picture,
   so the canvas is hidden (globals.css) until the 3D is back; three.js starts drawing again by itself. */
export function hideWhileLost(canvas) {
  canvas.addEventListener('webglcontextlost', () => canvas.setAttribute('data-lost', ''));
  canvas.addEventListener('webglcontextrestored', () => canvas.removeAttribute('data-lost'));
}
