document.addEventListener("DOMContentLoaded", () => {
  const colorCountSelect = document.getElementById("color-count");
  const generateBtn = document.getElementById("generate-btn");
  const formatSwitch = document.getElementById("format-switch");
  const labelHex = document.getElementById("label-hex");
  const labelHsl = document.getElementById("label-hsl");
  const paletteGrid = document.getElementById("palette-grid");
  const toast = document.getElementById("toast");

  let toastTimeout;
  // Estado en memoria: guarda siempre la paleta actual (máximo 9 colores)
  let currentPalette = [];
  let currentFormat = "HEX"; // "HEX" o "HSL"

  // 1. Generar valores HSL aleatorios
  function generateRandomHSL() {
    const h = Math.floor(Math.random() * 360);
    const s = Math.floor(Math.random() * 41) + 50; // 50% a 90%
    const l = Math.floor(Math.random() * 46) + 30; // 30% a 75%
    return { h, s, l };
  }

  // 2. Convertir HSL a HEX (pasando por RGB internamente)
  function hslToHex(h, s, l) {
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

    const toHex = (value) => value.toString(16).padStart(2, "0").toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  // Crear un objeto de color con sus formatos HEX y HSL
  function createColorObject() {
    const hsl = generateRandomHSL();
    const hex = hslToHex(hsl.h, hsl.s, hsl.l);
    return {
      hex,
      hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`
    };
  }

  // Mostrar notificación flotante (tooltip/toast)
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2000);
  }

  // Copiar código de color según el formato activo
  function copyToClipboard(code) {
    navigator.clipboard.writeText(code).then(() => {
      showToast(`Copiado: ${code}`);
    }).catch(() => {
      showToast("No se pudo copiar el código");
    });
  }

  // Generar una paleta completamente nueva
  function generateNewPalette() {
    const count = parseInt(colorCountSelect.value, 10);
    currentPalette = [];
    for (let i = 0; i < count; i++) {
      currentPalette.push(createColorObject());
    }
    renderPalette();
    showToast("Paleta generada exitosamente");
  }

  // Determinar si la tarjeta flotante debe abrirse hacia abajo en las motas superiores (escritorio)
  function shouldOpenBelow(count, index) {
    if (count === 6) return index <= 2;
    if (count === 8) return index <= 3;
    if (count === 9) return index <= 3;
    return false;
  }

  // Renderizar la paleta en forma de motas de pintura
  function renderPalette() {
    const count = parseInt(colorCountSelect.value, 10);
    paletteGrid.innerHTML = "";

    // En móvil, usar 3 columnas para 9 colores y 2 para 6 u 8
    if (count === 9) {
      paletteGrid.classList.add("cols-3");
    } else {
      paletteGrid.classList.remove("cols-3");
    }

    const visibleColors = currentPalette.slice(0, count);

    visibleColors.forEach((colorObj, index) => {
      const displayText = currentFormat === "HEX" ? colorObj.hex : colorObj.hsl;

      const dab = document.createElement("div");
      dab.className = `paint-dab dab-${count}-${index}`;
      if (shouldOpenBelow(count, index)) {
        dab.classList.add("card-below");
      }
      dab.tabIndex = 0;
      dab.setAttribute("role", "button");
      dab.setAttribute("aria-label", `Color ${displayText}. Haz clic para copiar`);
      dab.title = `Haz clic para copiar el código ${currentFormat}`;

      dab.innerHTML = `
        <div class="dab-swatch" style="--dab-color: ${colorObj.hex};"></div>
        <article class="color-card">
          <div class="color-preview" style="background-color: ${colorObj.hex};">
            <span class="copy-badge">Copiar ${currentFormat}</span>
          </div>
          <div class="color-info">
            <span class="color-value">${displayText}</span>
          </div>
        </article>
      `;

      dab.addEventListener("click", () => copyToClipboard(displayText));
      dab.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          copyToClipboard(displayText);
        }
      });

      paletteGrid.appendChild(dab);
    });
  }

  // Evento: botón "Generar Paleta"
  generateBtn.addEventListener("click", generateNewPalette);

  // Evento: cambiar cantidad de colores SIN regenerar los existentes
  colorCountSelect.addEventListener("change", () => {
    const newCount = parseInt(colorCountSelect.value, 10);
    while (currentPalette.length < newCount) {
      currentPalette.push(createColorObject());
    }
    renderPalette();
  });

  // Evento: alternar formato entre HEX y HSL con el switch
  formatSwitch.addEventListener("change", () => {
    if (formatSwitch.checked) {
      currentFormat = "HSL";
      labelHsl.classList.add("active");
      labelHex.classList.remove("active");
      showToast("Formato HSL");
    } else {
      currentFormat = "HEX";
      labelHex.classList.add("active");
      labelHsl.classList.remove("active");
      showToast("Formato HEX");
    }
    renderPalette();
  });

  // Inicialización: carga la primera paleta sin mostrar el toast de generación manual
  const initialCount = parseInt(colorCountSelect.value, 10);
  for (let i = 0; i < initialCount; i++) {
    currentPalette.push(createColorObject());
  }
  renderPalette();
});
