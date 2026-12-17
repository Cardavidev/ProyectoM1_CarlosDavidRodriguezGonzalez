# Proyecto Integrador Módulo 1 - Colorfly Studio

# Repositorio del proyecto - Generador de paletas

Aplicación web desarrollada como proyecto integrador del Módulo 1. Permite generar paletas aleatorias, elegir entre 6, 8 o 9 colores, cambiar el formato de visualización y bloquear los colores que se desean conservar.

* [Demo en línea](https://cardavidev.github.io/ProyectoM1_CarlosDavidRodriguezGonzalez/)
* [Repositorio en GitHub](https://github.com/Cardavidev/ProyectoM1_CarlosDavidRodriguezGonzalez)

## Vista previa

![Demostración del generador de paletas](/documentacion/assets/Muestra-Web-App.gif)

---

# Colorfly Studio

Colorfly Studio es un generador interactivo de paletas de colores construido con HTML, CSS y JavaScript puro. La interfaz presenta los colores sobre una paleta de pintor y adapta su distribución para escritorio y dispositivos móviles.

## Acceso a la aplicación

* **Demo en línea:** [https://cardavidev.github.io/ProyectoM1_CarlosDavidRodriguezGonzalez/](https://cardavidev.github.io/ProyectoM1_CarlosDavidRodriguezGonzalez/)
* **Repositorio:** [https://github.com/Cardavidev/ProyectoM1_CarlosDavidRodriguezGonzalez](https://github.com/Cardavidev/ProyectoM1_CarlosDavidRodriguezGonzalez)

### Ejecución local con Go Live (VS Code)

1. Clona el repositorio y abre la carpeta del proyecto en **Visual Studio Code**:
   ```bash
   git clone https://github.com/Cardavidev/ProyectoM1_CarlosDavidRodriguezGonzalez.git
   ```
2. Instala la extensión **Live Server** en Visual Studio Code (si aún no la tienes instalada).
3. Abre el archivo `index.html` y haz clic en el botón **Go Live** en la barra de estado inferior derecha (o haz clic derecho sobre `index.html` y selecciona **Open with Live Server**).
4. La aplicación se abrirá automáticamente en tu navegador local (por defecto en `http://127.0.0.1:5500`) con recarga automática ante cambios.

## Características principales

* Generación aleatoria de paletas de colores.
* Selección de 6, 8 o 9 colores.
* Generación de valores mediante el modelo HSL.
* Visualizacion de cada color en formato HEX o HSL.
* Copiado del código de color al portapapeles.
* Bloqueo de colores individuales para conservarlos al regenerar la paleta.
* Renderizado dinámico de la interfaz mediante JavaScript y el DOM.
* Diseño responsive con presentación de paleta adaptada para escritorio y móvil.

## Tecnologías utilizadas

* **HTML5:** estructura de la aplicación.
* **CSS3:** diseño visual, distribución responsive y animaciones.
* **JavaScript:** generación de colores, conversión HSL-HEX, eventos y manipulación del DOM.
* **Git y GitHub:** control de versiones y alojamiento del proyecto.
* **Google Fonts:** tipografias Silkscreen y VT323.

## Estructura del proyecto

```text
ProyectoM1_CarlosDavidRodriguezGonzalez/
├── index.html
├── styles.css
├── script.js
├── assets/
│   └── Promt inicial.gif
└── README.md
```

* `index.html`: estructura principal de la aplicación y controles.
* `styles.css`: estilos, paleta visual, componentes pixel art y responsive.
* `script.js`: lógica de generación, formato, bloqueo y copiado de colores.
* `assets/`: recursos multimedia utilizados por el proyecto.
* `README.md`: documentación del proyecto.

## Decisiones técnicas destacadas

### 1. Generación de colores en HSL

Los colores se crean con valores aleatorios de:

* **Hue:** tono entre 0 y 359 grados.
* **Saturation:** intensidad entre 50% y 90%.
* **Lightness:** luminosidad entre 30% y 75%.

HSL permite controlar las caracteristicas visuales de cada color de forma independiente.

### 2. Conversión de HSL a HEX

JavaScript convierte internamente los componentes HSL a RGB y luego a hexadecimal. De esta manera la interfaz puede mostrar ambos formatos sin volver a generar los colores.

### 3. Paleta y estado en memoria

El arreglo `currentPalette` conserva los colores activos y el estado de bloqueo. Al generar una nueva paleta, los elementos marcados como bloqueados se mantienen y los restantes se reemplazan.

### 4. Renderizado dinámico del DOM

La cantidad seleccionada determina cuántos elementos se crean y cómo se distribuyen. La función de renderizado actualiza la paleta sin requerir bloques de HTML separados para cada cantidad.

### 5. Diseño responsive

En escritorio se utiliza una paleta ovalada con posiciones distribuidas en arco. En pantallas pequeñas cambia a una superficie rectangular y una cuadrícula adaptada a 6, 8 o 9 colores.

## Uso

1. Selecciona 6, 8 o 9 colores.
2. Pulsa **Generar Paleta** para crear nuevos colores.
3. Usa el interruptor para alternar entre **HEX** y **HSL**.
4. Pasa el cursor sobre una mota para mostrar su informacion.
5. Activa el candado para conservar un color al generar otra paleta.
6. Haz clic sobre una mota para copiar su código.

## Evidencia del proyecto

La demostración GIF disponible en `assets/Promt inicial.gif` muestra el uso principal de la aplicación.

## Documentación de desarrollo con IA

Para conocer el paso a paso de cómo se construyó y evolucionó este proyecto con asistencia de IA (desde la estructura base y conversión de formatos hasta el rediseño Pixel Art y el bloqueo de colores), consulta la documentación completa:

* [Documentación del Generador de Paletas (Colorfly Studio)](./documentacion/documentación-del-generador-de-paletas.md)

## Autor

**Carlos David Rodríguez González**

* GitHub: [@Cardavidev](https://github.com/Cardavidev)

Desarrollado como proyecto de aprendizaje de desarrollo web con HTML, CSS y JavaScript puro.

