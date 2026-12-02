// Genera las imágenes para compartir en redes y los íconos PNG del sitio.
//
// Por qué en el navegador: así usan la misma fuente del sitio (Montserrat, de
// Fontsource) y el logo de public/logo-r.png sin sumar dependencias para
// dibujar texto en Node.
//
// Cómo usarlo:
//   1. npm run dev y abre http://localhost:4321 en Chrome o Edge.
//   2. Abre la consola (F12), pega este archivo completo y pulsa Enter.
//   3. El navegador descarga og-grupo.jpg, og-club.jpg, apple-touch-icon.png
//      y favicon-96.png. Muévelos a public/ reemplazando los anteriores.
//
// Los colores copian los tokens de src/styles/global.css: si cambian allá,
// cámbialos aquí y vuelve a generar.

(async () => {
  const C = {
    noche950: "#060e17",
    noche900: "#0a1622",
    noche800: "#0d1b2a",
    noche700: "#16283f",
    azul300: "#8cc4ff",
    azul400: "#4da3ff",
    ink1: "#f4f7fb",
    ink2: "#c5d0de",
    ink3: "#8fa0b5",
    bronce: "#b87b50",
    plata: "#c9d1da",
    oro: "#d4af37",
    diamante: "#4da3ff",
  };
  const FUENTE = '"Montserrat Variable"';

  await Promise.all(
    [400, 500, 600, 700, 800].map((peso) =>
      document.fonts.load(`${peso} 40px ${FUENTE}`),
    ),
  );

  // Logo R: silueta blanca que se pinta del color que se pida.
  const logo = new Image();
  logo.src = "/logo-r.png";
  await logo.decode();

  const lienzo = (ancho, alto) => {
    const canvas = document.createElement("canvas");
    canvas.width = ancho;
    canvas.height = alto;
    return [canvas, canvas.getContext("2d")];
  };

  const logoDeColor = (alto, color) => {
    const ancho = Math.round((alto * logo.naturalWidth) / logo.naturalHeight);
    const [canvas, ctx] = lienzo(ancho, alto);
    ctx.drawImage(logo, 0, 0, ancho, alto);
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, ancho, alto);
    return canvas;
  };

  const dibujarLogo = (ctx, cx, y, alto, color) => {
    const img = logoDeColor(alto, color);
    ctx.drawImage(img, Math.round(cx - img.width / 2), y);
  };

  const fondo = (ctx, W, H) => {
    const g = ctx.createRadialGradient(
      W / 2,
      0,
      0,
      W / 2,
      0,
      Math.hypot(W / 2, H) * 0.95,
    );
    g.addColorStop(0, C.noche700);
    g.addColorStop(0.45, C.noche800);
    g.addColorStop(1, C.noche950);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    const brillo = ctx.createRadialGradient(W / 2, -40, 0, W / 2, -40, 280);
    brillo.addColorStop(0, "rgba(77,163,255,0.20)");
    brillo.addColorStop(1, "rgba(77,163,255,0)");
    ctx.fillStyle = brillo;
    ctx.fillRect(0, 0, W, H);
  };

  const texto = (
    ctx,
    t,
    x,
    y,
    { peso = 600, tamano = 24, color = C.ink1, espacio = 0 } = {},
  ) => {
    ctx.font = `${peso} ${tamano}px ${FUENTE}`;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.letterSpacing = `${espacio}px`;
    ctx.fillText(t, x + espacio / 2, y);
    ctx.letterSpacing = "0px";
  };

  // Texto centrado hecho de tramos con estilos distintos.
  const tramos = (ctx, partes, cx, y, tamano) => {
    const medir = (p) => {
      ctx.font = `${p.italica ? "italic " : ""}${p.peso} ${tamano}px ${FUENTE}`;
      return ctx.measureText(p.t).width;
    };
    const total = partes.reduce((suma, p) => suma + medir(p), 0);
    let x = cx - total / 2;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    for (const p of partes) {
      const w = medir(p);
      ctx.fillStyle = p.color;
      ctx.fillText(p.t, x, y);
      x += w;
    }
  };

  const pastilla = (ctx, cx, y, t) => {
    ctx.font = `600 19px ${FUENTE}`;
    ctx.letterSpacing = "4px";
    const w = ctx.measureText(t).width + 56;
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, y, w, 44, 22);
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(77,163,255,0.35)";
    ctx.stroke();
    ctx.fillStyle = C.azul300;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(t, cx + 2, y + 23);
    ctx.letterSpacing = "0px";
  };

  const pie = (ctx, W, H) => {
    tramos(
      ctx,
      [
        { t: "APONTE RIVERA", peso: 800, color: C.ink1 },
        { t: "   ·   ", peso: 500, color: C.ink3 },
        { t: "GRUPO EMPRESARIAL", peso: 600, color: C.azul400 },
      ],
      W / 2,
      H - 40,
      18,
    );
  };

  const rombo = (ctx, cx, cy, r, color) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };

  const descargar = async (canvas, nombre, tipo, calidad) => {
    const blob = await new Promise((r) => canvas.toBlob(r, tipo, calidad));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nombre;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const W = 1200;
  const H = 630;

  // Imagen del grupo (home y páginas sin imagen propia).
  {
    const [canvas, ctx] = lienzo(W, H);
    fondo(ctx, W, H);
    dibujarLogo(ctx, W / 2, 62, 96, C.azul400);
    pastilla(ctx, W / 2, 190, "15 COMERCIOS · UNA SOLA FAMILIA");
    texto(ctx, "Un grupo,", W / 2, 340, { peso: 700, tamano: 80 });
    texto(ctx, "muchas experiencias", W / 2, 432, {
      peso: 700,
      tamano: 80,
      color: C.azul400,
    });
    texto(
      ctx,
      "Restaurantes · Heladerías · Cervecerías · Educación · Inmobiliaria",
      W / 2,
      500,
      { peso: 500, tamano: 24, color: C.ink2 },
    );
    pie(ctx, W, H);
    await descargar(canvas, "og-grupo.jpg", "image/jpeg", 0.9);
  }

  // Imagen del Club.
  {
    const [canvas, ctx] = lienzo(W, H);
    fondo(ctx, W, H);
    dibujarLogo(ctx, W / 2, 52, 92, C.azul400);
    texto(ctx, "CLUB", W / 2, 238, {
      peso: 800,
      tamano: 72,
      color: C.azul400,
      espacio: 4,
    });
    tramos(
      ctx,
      [
        { t: "APONTE ", peso: 500, color: C.ink1 },
        { t: "RIVERA", peso: 800, color: C.ink1 },
      ],
      W / 2,
      318,
      72,
    );
    tramos(
      ctx,
      [
        { t: "Ser parte tiene sus ", peso: 500, italica: true, color: C.ink1 },
        { t: "beneficios.", peso: 700, italica: true, color: C.azul400 },
      ],
      W / 2,
      386,
      30,
    );
    const niveles = [
      ["BRONCE", C.bronce, 1],
      ["PLATA", C.plata, 2],
      ["ORO", C.oro, 3],
      ["DIAMANTE", C.diamante, 4],
    ];
    const paso = 220;
    const x0 = W / 2 - paso * 1.5;
    niveles.forEach(([nombre, color, rombos], i) => {
      const cx = x0 + i * paso;
      const separacion = 22;
      const inicio = cx - ((rombos - 1) * separacion) / 2;
      for (let j = 0; j < rombos; j++)
        rombo(ctx, inicio + j * separacion, 458, 9, color);
      texto(ctx, nombre, cx, 504, { peso: 800, tamano: 24, color, espacio: 1 });
    });
    pie(ctx, W, H);
    await descargar(canvas, "og-club.jpg", "image/jpeg", 0.9);
  }

  // Ícono para iOS: cuadrado lleno (iOS redondea las esquinas), como el
  // "Ícono de la App" de la lámina de marca.
  {
    const [canvas, ctx] = lienzo(180, 180);
    ctx.fillStyle = C.noche800;
    ctx.fillRect(0, 0, 180, 180);
    dibujarLogo(ctx, 90, 36, 108, C.azul400);
    await descargar(canvas, "apple-touch-icon.png", "image/png");
  }

  // Favicon: cuadro redondeado azul institucional con la R.
  {
    const [canvas, ctx] = lienzo(96, 96);
    ctx.beginPath();
    ctx.roundRect(0, 0, 96, 96, 20);
    ctx.fillStyle = C.noche800;
    ctx.fill();
    dibujarLogo(ctx, 48, 16, 64, C.azul400);
    await descargar(canvas, "favicon-96.png", "image/png");
  }
})();
