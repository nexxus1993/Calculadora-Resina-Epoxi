# 🚀 Cómo publicar tu Calculadora Resina Epoxi gratis

Tu app ya está lista como **PWA (Progressive Web App)**. Los usuarios pueden abrirla desde el navegador e instalarla en su teléfono como si fuera una app nativa — sin Play Store.

---

## 📁 Archivos que tienes listos

| Archivo | Descripción |
|---|---|
| `index.html` | La calculadora completa, optimizada para móvil |
| `manifest.json` | Hace que la app sea instalable |
| `sw.js` | Service Worker — permite funcionar sin internet |
| `icon-192.png` | Ícono de la app (192×192 px) — **debes crearlo** |
| `icon-512.png` | Ícono de la app (512×512 px) — **debes crearlo** |

> ⚠️ Los íconos son opcionales pero recomendados. Puedes crearlos en [Canva](https://canva.com) o [favicon.io](https://favicon.io) y guardarlos con esos nombres exactos.

---

## 🌐 Opción A — GitHub Pages (100% gratis, recomendado)

### Paso 1: Crear cuenta en GitHub
1. Ve a [github.com](https://github.com) y crea una cuenta gratuita.

### Paso 2: Crear un repositorio nuevo
1. Haz clic en **"New repository"** (botón verde).
2. Nombre del repositorio: `calculadora-resina` (o el que quieras).
3. Selecciona **"Public"**.
4. Haz clic en **"Create repository"**.

### Paso 3: Subir tus archivos
1. En la página del repositorio, haz clic en **"uploading an existing file"**.
2. Arrastra y suelta estos archivos:
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon-192.png` (si lo tienes)
   - `icon-512.png` (si lo tienes)
3. Haz clic en **"Commit changes"**.

### Paso 4: Activar GitHub Pages
1. Ve a **Settings** → **Pages** (en el menú izquierdo).
2. En "Branch", selecciona **`main`** y carpeta **`/ (root)`**.
3. Haz clic en **Save**.

### Paso 5: ¡Listo! 🎉
En 1-2 minutos tu app estará disponible en:
```
https://TU-USUARIO.github.io/calculadora-resina/
```

---

## ⚡ Opción B — Netlify (aún más fácil, también gratis)

1. Ve a [netlify.com](https://netlify.com) y crea una cuenta gratuita.
2. En el dashboard, arrastra tu **carpeta completa** al área que dice *"Drag and drop your site folder here"*.
3. ¡Listo! Netlify te da una URL automáticamente en segundos.

> Puedes conectar un dominio personalizado en ambas opciones (ej: `calculadoraresina.com`) si compras uno (~$10/año).

---

## 📱 Cómo instalan la app los usuarios (Android)

1. El usuario abre el link en **Chrome para Android**.
2. Chrome muestra automáticamente un banner: **"Instalar app"**.
3. El usuario toca "Instalar" y la app aparece en su pantalla de inicio.
4. Funciona sin internet desde ese momento. ✅

## 🍎 En iPhone (iOS)

1. El usuario abre el link en **Safari**.
2. Toca el botón de compartir (cuadrado con flecha ↑).
3. Selecciona **"Añadir a pantalla de inicio"**.
4. Toca **"Añadir"**.

---

## 📢 Cómo compartir tu app

Una vez publicada, comparte el link por:
- WhatsApp / Telegram
- Grupos de Facebook de manualidades/resina
- Instagram (link en bio)
- TikTok / YouTube (en descripción de videos)
- Reddit: r/resin, r/ResinCasting

---

## 🔄 Cómo actualizar la app en el futuro

Para hacer cambios:
1. Edita `index.html` localmente.
2. En GitHub, abre el archivo → haz clic en el ícono del lápiz (✏️) → pega el nuevo contenido → **"Commit changes"**.
3. Cambia el número de versión en `sw.js`: `resina-calc-v1` → `resina-calc-v2` (esto fuerza la actualización en los teléfonos de los usuarios).

---

*Calculadora Resina Epoxi · PWA lista para publicar*
