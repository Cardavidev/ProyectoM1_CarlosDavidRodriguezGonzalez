# Documentación de Desarrollo: Generador de Paletas de Colores (Colorfly Studio)

Este documento resume paso a paso el proceso de creación y mejora de la aplicación web estática **Generador de Paletas de Colores**, desarrollada exclusivamente con **HTML5, CSS3 y JavaScript puro** (sin frameworks ni librerías externas).

---

## 1. Primera Versión: Estructura Base y Conversión de Formatos

**Objetivo del paso:**\
Crear la base funcional del generador permitiendo elegir entre **6, 8 y 9 colores**, generando colores internamente en formato **HSL**, convirtiéndolos a **RGBA** y finalmente a **HEX** para su visualización y copia al portapapeles.

### Qué se hizo en este paso:

* **`index.html`:** Se creó la estructura principal con un encabezado de controles (`<select>` para la cantidad de colores y botón **Generar Paleta**), el contenedor de la cuadrícula (`#palette-grid`) y un elemento para notificaciones flotantes (`#toast`).
* **`styles.css`:** Se definieron variables CSS para la paleta de la interfaz, un diseño responsivo con CSS Grid (`3x2` para 6 colores, `4x2` para 8 y `3x3` para 9), tarjetas con efecto *hover* y estilos del *toast*.
* **`script.js`:** Se implementaron las funciones matemáticas puras `generateRandomHSL()`, `hslToRgba()` y `rgbaToHex()`, además de la función para copiar el código **HEX** al portapapeles al hacer clic en cualquier tarjeta.

![Primera versión del generador](./assets/(1)%20Plantilla-Web-App-1.gif)

---

## 2. Segunda Versión: Optimización de Estado, Switch HEX/HSL y Tooltips

**Objetivo del paso:**\
Mejorar la experiencia de usuario evitando que la paleta cambie al modificar la cantidad de colores, limpiando la interfaz visual y agregando interactividad para alternar entre formatos.

### Qué se hizo en este paso:

* **Conservación de colores al cambiar la cantidad (`script.js`):** Se creó el arreglo de estado `currentPalette`. Al pasar de 6 a 8 o 9 colores, el código únicamente genera y añade los colores faltantes sin modificar los anteriores. Al bajar la cantidad, recorta la vista usando `.slice(0, count)`.
* **Eliminación de RGBA en la vista:** Se quitó la etiqueta de texto `rgba(...)` de las tarjetas para lograr un diseño más limpio y directo.
* **Switch para alternar entre HEX y HSL (`index.html`, `styles.css`, `script.js`):** Se incorporó un interruptor deslizante (*toggle switch*) creado con CSS puro que permite cambiar el texto visible y el formato copiado entre **HEX** y **HSL**, manteniendo siempre el código **HEX** para pintar el fondo visual de cada tarjeta.
* **Notificaciones / Tooltips dinámicos (`script.js`):** Se configuraron mensajes flotantes para cada acción:
  * `"Paleta generada exitosamente"` al presionar el botón de generar.
  * `"Formato HSL"` / `"Formato HEX"` al alternar el switch.

![Segunda versión con switch y toasts](./assets/(2)%20Plantilla-Web-App-2.gif)

---

## 3. Tercera Versión: Estilizado del Footer (`Colorfly Studio`)

**Objetivo del paso:**\
Dar un acabado visual coherente al pie de página del `index.html` e impedir que flote en medio de la pantalla cuando hay pocos elementos.

### Qué se hizo en este paso:

* **Estilos de `.footer` (`styles.css`):** Se agregaron estilos alineados con las variables del proyecto (`--text-muted`, borde superior sutil `#e5e7eb`, alineación centrada y espaciado responsivo).
* **Sticky Footer con Flexbox (`styles.css`):** Se actualizó `body` con `display: flex; flex-direction: column;` y `.app-container` con `flex: 1;` para asegurar que el footer permanezca siempre en la parte inferior de la ventana sin importar la cantidad de colores seleccionados.

![Diseño final con footer - parte 1](./assets/(3)%20Plantilla-Web-App-3.1.png)

![Diseño final con footer - parte 2](./assets/(4)%20Plantilla-Web-App-3.2.png)

---

## 4. Rediseño Pixel Art y Bloqueo de Colores

En esta etapa de evolución de la aplicación web **Generador de Paletas - Colorfly Studio**, se pasó de una cuadrícula clásica de tarjetas a una experiencia visual estilo **Pixel Art** basada en paletas de pintor responsivas y con funcionalidad para bloquear colores.

### 🟢 Fase 1: Rediseño Pixel Art y Paleta de Pintor Responsiva

#### Objetivo solicitado

Transformar los archivos originales (`index.html`, `styles.css` y `script.js`) para darles una estética **Pixel Art** legible y disponer los colores como motas de pintura sobre una paleta física:

* **Escritorio (`> 768px`):** Paleta clásica ovalada/redonda con agujero para el pulgar.
* **Móvil/Tablet (`<= 768px`):** Paleta recta/rectangular con muesca superior.
* **Interacción:** Mostrar la tarjeta informativa del color al pasar el cursor sobre la mota de pintura.

#### Cambios realizados

1. **`index.html`**

   * Se integraron las fuentes pixel art legibles **Silkscreen** (títulos, botones y etiquetas) y **VT323** (textos y códigos de color) desde Google Fonts.
   * Se envolvió el contenedor de la paleta dentro de la estructura `.palette-stage` y `.painter-palette`, añadiendo los elementos decorativos `.palette-notch` (muesca superior) y `.thumb-hole` (agujero del pulgar).
   * Se añadió un texto de ayuda (`.hint-text`) indicando cómo interactuar con las motas.

2. **`styles.css`**

   * Se redefinieron las variables CSS con tonos madera (`--wood-light`, `--wood-mid`, `--wood-dark`, `--wood-edge`) y bordes gruesos estilo retro (`--border-pixel`).
   * Se añadió un fondo con cuadrícula sutil y sombras duras (`box-shadow` sin desenfoque) en el encabezado, botones, selects y switch.
   * Se diseñó la **paleta clásica ovalada** para escritorio con posicionamiento absoluto en arco para 6, 8 y 9 motas de pintura (`.dab-6-*`, `.dab-8-*`, `.dab-9-*`).
   * Se diseñó la **paleta recta** dentro de `@media (max-width: 768px)` usando CSS Grid para adaptar los colores en pantallas pequeñas.
   * Se configuró `.color-card` para que aparezca de forma flotante al hacer `hover` o `focus` sobre cada mota (abriéndose hacia abajo en las motas superiores para no salirse de la pantalla).

3. **`script.js`**

   * Se mantuvo la lógica de generación HSL aleatoria y conversión a HEX.
   * Se actualizó `renderPalette()` para crear elementos `.paint-dab` con su mota (`.dab-swatch`) y su tarjeta flotante (`.color-card`).
   * Se agregó la función `shouldOpenBelow(count, index)` para controlar la dirección de despliegue de las tarjetas en escritorio.

#### 📸 Espacio para Captura / GIF — Fase 1

> **Vista de Escritorio (Paleta clásica redonda y hover sobre mota de pintura):**
>
>![Captura o GIF de la paleta clásica en escritorio](./assets/(5)%20Estilo-Captura-Fase-1.1-Escritorio.png
)
>
>![Captura o GIF de la paleta clásica en escritorio](./assets/(6)%20Estilo-Captura-Fase-1.2-Escritorio.png
)
>

> **Vista Móvil (Paleta recta rectangular responsiva):**
>
> ![Captura o GIF de la paleta recta en móvil](./assets/(7)%20Estilo-Captura-Fase-1-Telefono.png)
>


---

### 🔒 Fase 2: Switch de Bloqueo de Colores con Candado

#### Objetivo solicitado

Añadir un switch individual para bloquear o desbloquear los colores deseados:

* Incluir un **icono de candado** junto al switch que se cierre al activarse y se abra al desactivarse.
* Visualizar los colores bloqueados con un **contorno metálico** en la mota de pintura.
* Mostrar un **toast** indicando `"Color [código en el formato actual] bloqueado / desbloqueado"`.

#### Cambios realizados

1. **`styles.css`**

   * Se agregaron variables para los tonos metálicos (`--metal-light`, `--metal-mid`, `--metal-dark`).
   * Se creó la clase `.paint-dab.locked .dab-swatch` para aplicar un contorno metálico plateado/acero con brillo a las motas bloqueadas.
   * Se diseñó la fila `.lock-row` dentro de `.color-info` para alojar el mini-switch (`.lock-switch`) y el icono del candado (`.lock-icon`).
   * Se configuró la visibilidad condicional de los arcos del candado (`.lock-shackle-closed` y `.lock-shackle-open`) según el estado `.locked`.

2. **`script.js`**

   * Se añadió la propiedad `locked: false` a cada objeto de color creado por `createColorObject()`.
   * Se actualizó `generateNewPalette()` para conservar los colores que tengan `locked: true` y regenerar únicamente los desbloqueados.
   * Se implementó `getLockIconSVG()` para renderizar un candado **SVG pixel art** dentro de cada tarjeta.
   * Se añadieron los listeners con `e.stopPropagation()` en `.lock-row` para que activar/desactivar el switch no copie accidentalmente el color, y se vinculó el evento `change` para actualizar la clase `.locked` y disparar el `showToast()` correspondiente.

#### 📸 Espacio para Captura / GIF — Fase 2

> **Switch de bloqueo, candado y contorno metálico:**
>
> ![Captura o GIF del bloqueo de colores y contorno metálico](./assets/(8)%20Fase2-bloqueo-candado.gif)
>

> **Regeneración conservando colores bloqueados:**
>
> ![Captura o GIF regenerando paleta con colores bloqueados](./assets/(9)%20Fase2-regenerar-bloqueados.gif)
>

---

## 📂 Resumen de Archivos Finales

| Archivo | Rol principal en el proyecto |
| :--- | :--- |
| `index.html` | Estructura semántica, controles de cantidad, switch HEX/HSL, footer, fuentes pixel art (`Silkscreen` y `VT323`) y contenedores de la paleta de pintor. |
| `styles.css` | Variables de diseño, estética Pixel Art, paleta ovalada (escritorio) / recta (móvil), tarjetas flotantes, switches, borde metálico de bloqueo, toast y sticky footer. |
| `script.js` | Estado en memoria (`currentPalette`), conversiones HSL/HEX, renderizado DOM de motas, lógica de bloqueo/desbloqueo con candado SVG, portapapeles y notificaciones toast. |