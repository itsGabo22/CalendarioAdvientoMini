# Guía de Despliegue y Uso 🚀

¡Tu calendario está listo! Aquí tienes los pasos para subirlo a internet y crear tu regalo.

## 1. Subir a GitHub Pages (Gratis)
Para que la página sea accesible desde cualquier lugar (y funcione el QR), necesitas subirla.

1.  Ve a [GitHub](https://github.com) e inicia sesión.
2.  Crea un **Nuevo Repositorio** (ponle un nombre como `calendario-navidad-2025`).
    *   Márcalo como **Público**.
    *   No marques "Initialize with README".
3.  Sube los archivos que creamos (`index.html`, `style.css`, `script.js`) a ese repositorio.
    *   Puedes hacerlo desde la web de GitHub dando click en "uploading an existing file".
    *   Arrastra los 3 archivos y dale a "Commit changes".
4.  Activa **GitHub Pages**:
    *   En tu repositorio, ve a **Settings** (Configuración) > **Pages** (en el menú de la izquierda).
    *   En "Source", selecciona `Deploy from a branch`.
    *   En "Branch", selecciona `main` (o `master`) y la carpeta `/ (root)`.
    *   Dale a **Save**.
5.  Espera unos minutos y refresca la página. Verás un link arriba que dice:
    `Your site is live at https://tu-usuario.github.io/calendario-navidad-2025/`

**¡Ese es el link final de tu calendario!**

## 2. Generar el Código QR
Una vez tengas el link final (el de arriba 👆):

1.  Ve a cualquier generador de QR gratuito (ej: [qr-code-generator.com](https://es.qr-code-generator.com/)).
2.  Pega el link de tu página (GitHub Pages).
3.  Descarga la imagen del QR.
4.  ¡Imprímela o ponla en la carta que le vas a dar!

## 3. Personalizar los Mensajes (Importante ⚠️)
Actualmente, el calendario tiene mensajes de prueba y links de ejemplo.
Para poner tus propios mensajes de amor:

1.  Abre el archivo `script.js` en tu computadora (click derecho > Abrir con Bloc de Notas o VS Code).
2.  Busca la parte que dice `const adventData = [...]`.
3.  Verás bloques como este:
    ```javascript
    {
        day: 1,
        dateStr: "2025-12-24",
        title: "Día 1: ¡Feliz Navidad!",
        message: "TU MENSAJE AQUÍ",
        link: "TU LINK DE YOUTUBE AQUÍ",
        ...
    }
    ```
4.  Edita los textos y los links entre las comillas `""`.
5.  Guarda el archivo y **vuelve a subirlo a GitHub** siguiendo los mismos pasos del punto 1 para actualizar tu página.

¡Espero que le encante! 🎄❤️
