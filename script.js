document.addEventListener("DOMContentLoaded", () => {
  const colorCountSelect = document.getElementById("color-count");
  const generateBtn = document.getElementById("generate-btn");
  const paletteGrid = document.getElementById("palette-grid");
  const toast = document.getElementById("toast");

  let toastTimeout;

  // 1. Generar valores HSL aleatorios
  function generateRandomHSL() {
    const h = Math.floor(Math.random() * 360);
    const s = Math.floor(Math.random() * 41) + 50; // Saturación entre 50% y 90%
    const l = Math.floor(Math.random() * 46) + 30; // Luminosidad entre 30% y 75%
    return { h, s, l };
  }

  // 2. Convertir HSL a RGBA (alfa fijo en 1 para visualización sólida)
  function hslToRgba(h, s, l, a = 1) {
    const sNorm = s / 100;
    const lNorm = l / 100;

    const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = lNorm - c / 2;

    let rPrime = 0, gPrime = 0, bPrime = 0;

    if (h >= 0 && h < 60) {
      rPrime = c; gPrime = x; bPrime = 0;
    } else if (h >= 60 && h < 120) {
      rPrime = x; gPrime = c; bPrime = 0;
    } else if (h >= 120 && h < 180) {
      rPrime = 0; gPrime = c; bPrime = x;
    } else if (h >= 180 && h < 240) {
      rPrime = 0; gPrime = x; bPrime = c;
    } else if (h >= 240 && h < 300) {
      rPrime = x; gPrime = 0; bPrime = c;
    } else {
      rPrime = c; gPrime = 0; bPrime = x;
    }

    const r = Math.round((rPrime + m) * 255);
    const g = Math.round((gPrime + m) * 255);
    const b = Math.round((bPrime + m) * 255);

    return { r, g, b, a };
  }

  // 3. Convertir RGBA a HEX
  function rgbaToHex(r, g, b) {
    const toHex = (value) => value.toString(16).padStart(2, "0").toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  // Mostrar notificación al copiar
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2000);
  }

  // Copiar código HEX al portapapeles
  function copyToClipboard(hexCode) {
    navigator.clipboard.writeText(hexCode).then(() => {
      showToast(`Copiado: ${hexCode}`);
    }).catch(() => {
      showToast("No se pudo copiar el código");
    });
  }

  // Renderizar la paleta completa en el DOM
  function renderPalette() {
    const count = parseInt(colorCountSelect.value, 10);
    paletteGrid.innerHTML = "";

    // Ajustar distribución de columnas para 8 colores (4x2) frente a 6 o 9 colores (3x2 / 3x3)
    if (count === 8) {
      paletteGrid.classList.add("cols-4");
    } else {
      paletteGrid.classList.remove("cols-4");
    }

    for (let i = 0; i < count; i++) {
      const hsl = generateRandomHSL();
      const rgba = hslToRgba(hsl.h, hsl.s, hsl.l, 1);
      const hex = rgbaToHex(rgba.r, rgba.g, rgba.b);

      const hslString = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
      const rgbaString = `rgba(${rgba.r}, ${rgba.g}, ${rgba.b}, ${rgba.a})`;

      const card = document.createElement("article");
      card.className = "color-card";
      card.title = "Haz clic para copiar el código HEX";

      // La visualización de fondo utiliza directamente el formato HEX
      card.innerHTML = `
        <div class="color-preview" style="background-color: ${hex};">
          <span class="copy-badge">Copiar HEX</span>
        </div>
        <div class="color-info">
          <span class="hex-value">${hex}</span>
          <span class="format-detail">${hslString}</span>
          <span class="format-detail">${rgbaString}</span>
        </div>
      `;

      card.addEventListener("click", () => copyToClipboard(hex));
      paletteGrid.appendChild(card);
    }
  }

  // Eventos
  generateBtn.addEventListener("click", renderPalette);
  colorCountSelect.addEventListener("change", renderPalette);

  // Generar una paleta inicial al cargar la página
  renderPalette();
});
