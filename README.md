# Audio Telemetry Sync 🏎️⏱️

Una extensión ligera para Google Chrome diseñada para sincronizar transmisiones de audio en vivo de YouTube con la imagen de la televisión. 

Es la herramienta ideal para escuchar relatos alternativos (como el stream de TelemetricoF1) mientras ves una carrera en otro medio de streaming, solucionando el desfase (delay) típico entre ambas señales.

## ✨ Características Principales

* **Desfase de Audio Preciso:** Retrasa el audio de la pestaña de YouTube activa entre 0 y 20 segundos, con una precisión de décimas de segundo, usando la Web Audio API.
* **Acceso Rápido al Stream:** Botón directo para abrir la transmisión en vivo de `@TelemetricoF1`.
* **Indicador de Estado "En Vivo":** Un discreto punto rojo titilante te avisa automáticamente si el canal está transmitiendo en vivo en ese exacto momento.

## 🛠️ Instalación (Modo Desarrollador)

Como esta extensión es de uso personal y no está publicada en la Chrome Web Store, debes instalarla manualmente:

1. Guarda todos los archivos del proyecto en una única carpeta (por ejemplo, `audio-telemetry-extension`).
2. Abre Google Chrome y escribe `chrome://extensions/` en la barra de direcciones.
3. En la esquina superior derecha, enciende el interruptor que dice **Modo de desarrollador**.
4. Haz clic en el botón **Cargar descomprimida** (Load unpacked) que aparecerá arriba a la izquierda.
5. Selecciona la carpeta que creaste en el paso 1.
6. ¡Listo! Haz clic en el ícono del "rompecabezas" en la barra de Chrome y presiona el pin al lado de "Audio Telemetry" para dejarla siempre a la vista.

## 🏁 Cómo usarla

1. Haz clic en la extensión y presiona **ABRIR STREAM** para ir al canal, o abre cualquier video de YouTube manualmente.
2. Una vez que el video esté reproduciéndose, haz clic en el ícono de la extensión en la barra superior.
3. Mueve el deslizador (slider) para agregar segundos de retraso al audio hasta que coincida perfectamente con la imagen de tu televisor.
4. Puedes minimizar o cambiar de pestaña, pero **no cierres** la pestaña de YouTube, ya que el audio se procesa allí mismo.

## 📁 Estructura de Archivos

* `manifest.json`: Define la identidad de la extensión y los permisos necesarios para interactuar con la pestaña de YouTube activa.
* `popup.html`: Contiene la estructura visual de la interfaz y los estilos CSS.
* `popup.js`: Es el motor principal; lee el valor del deslizador e inyecta el script de la Web Audio API (`DelayNode`) dentro del reproductor de YouTube.
* `telemetrico-live.js`: Módulo secundario que maneja el botón de redirección y consulta silenciosamente el estado "En Vivo" del canal de YouTube.
