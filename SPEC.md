# Especificación Técnica — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web navideña que permite a cualquier persona escribir una carta a Santa Claus desde un formulario responsivo, enviarla al Polo Norte y recibir una respuesta cálida y festiva en formato de postal navideña, además de consultar las cartas enviadas recientemente en un buzón compartido.

---

## 2. Stack técnico

- **Framework**: Next.js 15 (App Router)
- **Lenguaje**: TypeScript (`strict: true`)
- **Estilos**: Tailwind CSS 3 + PostCSS + Autoprefixer
- **Tipografías**: `Plus Jakarta Sans` (interfaz) y `Playfair Display` (encabezados y postal) mediante `next/font/google`
- **Backend**: Next.js Route Handlers (`src/app/api/carta/route.ts`)
- **Contenedor / Despliegue**: Docker multi-etapa sobre `node:20-alpine` preparado para Google Cloud Run (`output: "standalone"`, puerto `8080`, host `0.0.0.0`)

---

## 3. Funcionalidades

### Formulario de envío
- Ubicado en el panel izquierdo de `src/app/page.tsx`.
- Incluye 3 campos obligatorios: **Tu nombre**, **Tu ciudad** y **Tu carta para Santa**.
- Cuenta con **chips de sugerencias rápidas** (*Paz y alegría*, *Me porté muy bien*, *Saludo a Rodolfo*, *Deseo especial*) que rellenan la carta con un texto inicial editable.
- Contador de caracteres en tiempo real con límite máximo de **500 caracteres** (`MAX_LONGITUD_CARTA`), validado tanto en el cliente como en el servidor.
- Al enviar con el botón **Enviar carta al Polo Norte**, muestra el estado de carga *"Los elfos están entregando tu carta..."* mientras procesa la petición `POST /api/carta`.

### Postal de Santa
- Ubicada en la pestaña **Postal de Santa** del panel derecho (*Buzón Postal Navideño*).
- Despliega la respuesta generada por `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts`.
- Presenta diseño de postal navideña sobre fondo rojo oscuro con paneles verde pino, borde tipo correo aéreo en rojo oscuro, dorado y verde pino, sello de *"Polo Norte • Correo Aéreo"*, destinatario (`nombre` y `ciudad`), estampilla decorativa dorada y fecha de envío.

### Cartas recientes
- Ubicadas en la pestaña **Cartas recientes** del panel derecho.
- Consulta `GET /api/carta` al cargar la página y tras cada nuevo envío.
- Lista las cartas almacenadas en memoria ordenadas de la más reciente a la más antigua (hasta `MAX_CARTAS_RECIENTES = 30`), mostrando remitente, ciudad, fecha, extracto de la carta y un botón *"Ver postal de Santa"* para abrir su respuesta en la pestaña de postal.

---

## 4. Estructura de archivos

```text
├── .dockerignore
├── .gcloudignore
├── .gitignore
├── Dockerfile
├── SPEC.md
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── public/
│   └── .gitkeep
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    └── lib/
        └── santa.ts
```

---

## 5. Cómo correr en local

Requiere **Node.js 20+** y **npm**.

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

4. Para probar el build de producción localmente:
   ```bash
   npm run build
   npm run start
   ```

---

## 6. Cómo desplegar en Google Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa configurado en `0.0.0.0:8080`, `.dockerignore` y `.gcloudignore`.

### Despliegue directo desde el código fuente

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```

### Build y ejecución local con Docker (opcional)

```bash
docker build -t correspondencia-santa .
docker run -p 8080:8080 correspondencia-santa
```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas desacopladas (`src/lib/santa.ts`)**: Por ahora, `generarRespuesta({ nombre, ciudad, carta })` selecciona aleatoriamente entre 4 plantillas cálidas en español que mencionan al remitente, su ciudad, a los elfos, a Rodolfo y al trineo. Se definió como función `async` para que reemplazarla por una llamada a un modelo de IA requiera modificar únicamente esa función.
- **Almacenamiento en memoria del servidor**: Las cartas se guardan en una lista en memoria respaldada en `globalThis.__santaCartasStore` con un límite de 30 registros recientes. Esto evita configurar una base de datos en esta primera etapa, aunque los datos se reinician cuando la instancia del servidor se detiene o escala a cero en Cloud Run.
- **Paleta visual de alto contraste**: Fondo rojo oscuro (`#5C0B10`) con paneles en verde pino (`#103B23`), adornos y botones dorados (`#FBBF24`) y tarjetas de lectura en blanco/marfil para mantener excelente legibilidad en escritorio y dispositivos móviles.
- **Íconos SVG inline**: Se optó por SVGs propios en lugar de librerías externas de íconos para reducir dependencias y mantener una imagen ligera en Cloud Run.

---

## 8. Pendientes

- **Conectar un modelo de IA**: Sustituir las plantillas estáticas dentro de `generarRespuesta` en `src/lib/santa.ts` por una llamada a un LLM (por ejemplo, Gemini API) que personalice la postal según el contenido específico de cada carta, manteniendo validación y moderación de contenido.
- **Persistencia permanente de cartas**: Reemplazar el arreglo en memoria en `src/lib/santa.ts` por una base de datos externa (como Firestore, Cloud SQL o Supabase) para conservar el historial entre reinicios y múltiples instancias en Cloud Run.
- **Pruebas automatizadas**: Añadir pruebas unitarias para `generarRespuesta` y pruebas de integración para `GET`/`POST /api/carta`.
