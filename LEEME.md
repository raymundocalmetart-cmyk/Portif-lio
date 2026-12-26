# Catálogo de joyas — guía para Raymundo

## 1. Subir el sitio a GitHub (sin instalar nada)

1. Entra a tu repositorio en github.com (`Portif-lio`).
2. Toca **Add file** → **Upload files**.
3. Arrastra **todo el contenido** de la carpeta (index.html, style.css, app.js y la carpeta `data`). Si GitHub no acepta la carpeta, sube primero los 3 archivos y luego crea `data/pecas.json` con **Add file → Create new file**.
4. Abajo toca **Commit changes**.

## 2. Publicar el sitio (gratis)

1. En el repositorio: **Settings** → **Pages**.
2. En **Source** elige **Deploy from a branch**.
3. Branch: **main**, carpeta **/ (root)** → **Save**.
4. Espera 1–2 minutos. La dirección aparece arriba en esa misma pantalla.

## 3. Fotos y videos en Google Drive

1. Crea la carpeta `Catalogo-Joyas` y dentro una subcarpeta por pieza con su código (ej. `AN-AG-ESM-001`).
2. Cada foto o video debe estar compartido como **"Cualquier persona con el enlace"** → **Lector**. Si no, no se verá en el sitio.
3. El **ID** del archivo es la parte larga del enlace:
   `https://drive.google.com/file/d/ESTE_ES_EL_ID/view`
4. Ese ID se pega en `data/pecas.json`, en `fotos` y `video`.
5. Para probar, también se puede poner una foto dentro de la carpeta `fotos` del sitio y escribir su ruta, ej. `"fotos/AN-AG-ESM-001.jpg"`.

## 4. Códigos de pieza

`TIPO-MATERIAL-PIEDRA-NÚMERO`, ejemplo `AN-AG-ESM-014` (anillo, plata, esmeralda, nº 14).

- Tipos: AN anillo, PU pulsera, CO collar, AR aretes, DI dije
- Materiales: AU oro, AG plata, CU cobre, BR bronce, AL alpaca, MX mixto (2 o más metales sin uno predominante)
- Piedras: en el código de la pieza va solo la **especie** (3 letras, ej. `TOP`). En la ficha, cada piedra lleva su código completo: **ESPECIE + TALLA + VARIEDAD**.
  - Ejemplos: `TOPCL` = topacio, cabujón, london blue · `CUAFA` = cuarzo, facetada, amatista · `ESMF` = esmeralda facetada.
  - Tallas: F facetada, C cabujón, B bruta, T tallada, S esfera, D gota, E cabujón estrella, G cabujón ojo de gato.
  - La lista completa de especies y variedades está en **raymundocalmet.art/codigos.html** (con buscador).
  - En `pecas.json`: `"piedras": ["TOPCL", "TUMFN"]`. El sitio escribe solo el nombre en español, portugués e inglés.
- **Varias piedras o varios metales:** en el código va solo el **principal** (la piedra más importante; el metal predominante, o `MX` si es mitad y mitad). En la ficha se ponen **todos**: `"piedras": ["ESMF","CUAFA"]` y `"materiales": ["AG","CU"]`.
- Pieza sin piedra: se deja `"piedras": []` y en el código se usa `SIN` (ejemplo `AN-AG-SIN-002`).

## 5. WhatsApp

En `data/pecas.json`, en `"whatsapp"` escribe tu número con código de país, solo números (ejemplo: `51999999999`). Ya está cargado el número del negocio. Si queda vacío, el botón no aparece.

## Nota

Las 10 piezas actuales (con dibujos en la carpeta `fotos`) son solo **ejemplos**. Se reemplazan por piezas reales.
