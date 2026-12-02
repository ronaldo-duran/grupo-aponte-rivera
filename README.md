# Grupo Aponte Rivera — sitio web

Sitio web corporativo del **Grupo Aponte Rivera** con la landing del **Club
Aponte Rivera** (el programa de fidelización del grupo).

Este repositorio es **solo el sitio de marketing**. La aplicación del Club
(PWA del cliente, cajero y panel) vive aparte, en
[`fidelizacion-GEAR`](https://github.com/ronaldo-duran/fidelizacion-GEAR), y se
publica en `club.grupoaponterivera.com`.

## Stack

- **[Astro](https://astro.build) 5** — sitio estático, cero JS por defecto.
- **[Tailwind CSS](https://tailwindcss.com) v4** — vía `@tailwindcss/vite`.
- **Fontsource** — fuente auto-alojada (sin CDN): Montserrat, la de la marca.
- **Node 22** (ver `.nvmrc`).

## Comandos

```bash
npm install
npm run dev        # servidor de desarrollo en http://localhost:4321
npm run build      # genera el sitio estático en dist/
npm run preview    # sirve dist/ para revisar el build
npm run format     # Prettier
npm run lint       # Prettier en modo check
```

## Estructura

```
src/
├── data/            Contenido editable (comercios, niveles, textos del club)
│   ├── grupo.ts
│   └── club.ts
├── layouts/
│   └── Base.astro   Cabeza, header, footer, SEO, animación al hacer scroll
├── components/      Header, Footer, Logo, Icono, Check
├── pages/
│   ├── index.astro  Home del grupo
│   └── club.astro   Landing del Club Aponte Rivera
└── styles/
    └── global.css   Tokens de marca (azules del Club) y utilidades
```

## SEO y compartir

- `src/pages/sitemap.xml.ts` y `src/pages/robots.txt.ts` se generan a partir
  de `site` en `astro.config.mjs`. **Al crear una página nueva, agrégala a la
  lista del sitemap.**
- Imágenes para compartir (1200×630): `public/og-grupo.jpg` por defecto y
  `public/og-club.jpg` en la landing del Club. Una página usa otra con la
  prop `imagen` de `Base.astro`.
- Íconos: `favicon-96.png` y `apple-touch-icon.png`.
- Las imágenes y los íconos PNG salen de `scripts/imagenes-compartir.js`, que
  se corre en la consola del navegador con el sitio abierto (instrucciones
  dentro del archivo). Si cambian los textos, el número de comercios o el
  logo, se regeneran.

## Identidad visual

El sitio usa la **lámina de marca del Club Aponte Rivera** que entregó el
cliente (diciembre de 2026), la misma que ya usa la app del Club:

- **Logo R** en Azul Corporativo. Vive en `public/logo-r.png` como silueta
  blanca y el componente `Logo.astro` lo pinta con una máscara, así toma
  cualquier color de la paleta. Al lado del logo va "Aponte Rivera · Grupo
  empresarial" (header y footer) o "Club Aponte Rivera" (landing).
- **Paleta:** Azul Institucional `#0D1B2A` (fondos), Azul Corporativo
  `#4DA3FF` (acento, botones y enlaces) y Gris Perla `#E9EEF5`. Dorado
  `#D4AF37` y bronce `#B87B50` se usan **solo** para los niveles.
- **Logotipos:** `Marca.astro` dibuja los tres de la lámina: `principal`
  (hero del Club), `apilada` (footer) y `linea` (header).
- **Tarjetas de nivel metálicas** (`.tarjeta-nivel` en `global.css`) y la
  franja de seis íconos del Club, como en la lámina.
- **Tipografía:** Montserrat en títulos y textos.
- **Lema del Club:** "Ser parte tiene sus beneficios."

Todos los colores, fuentes y tokens están en `src/styles/global.css` (bloque
`@theme`). Para reteñir el sitio se cambian ahí, en un solo lugar. **No pongas
hex sueltos en las vistas.**

## Contenido pendiente del cliente — `TODO(cliente)`

El scaffold usa textos de trabajo y datos de ejemplo marcados con
`TODO(cliente)` en `src/data/`. Falta confirmar:

- Los 9 comercios que faltan, y la sede y la foto de todos. Hoy están los 6
  que el cliente ya confirmó. Se cargan en `comercios` de `src/data/grupo.ts`;
  cada foto va en `public/comercios/` en 4:3 y se enlaza con `foto`. La
  tarjeta "+N comercios más" desaparece sola al llegar a los 15.
- Logo en vector (SVG) o PNG grande con fondo transparente: hoy `logo-r.png`
  sale del archivo de 625 px que envió el cliente.
- Correo y canales de contacto reales.
- Umbrales de puntos definitivos (hoy son supuestos de diseño).

## Reglas de negocio que la copia debe respetar

Vienen del `CLAUDE.md` de `fidelizacion-GEAR`:

- **Los puntos son estatus, no moneda.** Nunca usar lenguaje de "canjear" o
  "gastar" puntos.
- Membresía confirmada: **solo Diamante**, $49.900/mes o $499.000/año.
- Los puntos tienen **vigencia de 1 año**.
- Registro del cliente: **tipo + número de documento y PIN**.

## Despliegue

El sitio es **estático**: `npm run build` genera `dist/` y eso es todo lo que
se publica. No corre como una app de Node en el servidor, así que **no gasta
un cupo de Node.js de Hostinger**; Node solo hace falta para compilar, y eso
pasa en GitHub Actions.

El workflow `.github/workflows/desplegar.yml` se dispara en cada push a `main`
(o a mano con "Run workflow"): compila el sitio y sube el contenido de `dist/`
al `public_html` del **dominio principal** por `rsync` sobre SSH. Usa
`--delete`, así que ese docroot queda igual a `dist/` (no mezcles ahí otros
archivos).

### Secretos del repositorio (Settings → Secrets and variables → Actions)

| Secreto       | Valor                                                                 |
| ------------- | --------------------------------------------------------------------- |
| `SSH_HOST`    | Host SSH de Hostinger                                                  |
| `SSH_PORT`    | Puerto SSH de Hostinger (suele ser `65002`)                           |
| `SSH_USER`    | Usuario SSH (p. ej. `u120078462`)                                     |
| `SSH_KEY`     | Llave **privada** cuya pública está en `~/.ssh/authorized_keys` del servidor |
| `DEPLOY_PATH` | Ruta del `public_html` del dominio principal (sin barra final)        |

### Paso único en Hostinger

En hPanel, apunta el dominio `grupoaponterivera.com` (y `www`) a ese
`public_html`. El subdominio del Club (`club.grupoaponterivera.com`) no se toca.
