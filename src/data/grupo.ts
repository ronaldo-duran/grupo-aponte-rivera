// Datos del Grupo Aponte Rivera.
//
// Los sectores y los comercios salen de lo que el cliente ya confirmó en la
// app del Club (repo fidelizacion-GEAR):
//  - Catálogo de beneficios aprobado por el cliente
//    (tests/Fixtures/beneficios-catalogo.json): El Rancho de Javi,
//    Cervecería BBC, Constructora Inmobiliaria Laura Rivera, Peluquería
//    Monarca y Hubble Alquileres Recreacionales.
//  - Brief de diseño (docs/diseno/README.md): Colegio Semillitas del Futuro.
// Los otros nueve nombres del seeder de la app son inventados, por eso no
// están aquí. TODO(cliente): completar los 15 comercios con nombre, sede y foto.

export type IconoSector =
  | 'restaurante'
  | 'heladeria'
  | 'cerveceria'
  | 'colegio'
  | 'inmobiliaria'
  | 'peluqueria'
  | 'recreacion'
  | 'seguros';

export interface Sector {
  slug: string;
  nombre: string;
  descripcion: string;
  /** Ícono: nombre semántico que se dibuja en línea como SVG (Icono.astro). */
  icono: IconoSector;
}

export const sectores: Sector[] = [
  {
    slug: 'restaurantes',
    nombre: 'Restaurantes',
    descripcion: 'Cocina de autor y sabores de siempre en nuestras mesas.',
    icono: 'restaurante',
  },
  {
    slug: 'heladerias',
    nombre: 'Heladerías',
    descripcion: 'Postres y helados artesanales para cerrar el día.',
    icono: 'heladeria',
  },
  {
    slug: 'cervecerias',
    nombre: 'Cervecerías',
    descripcion: 'Cerveza fría y buen ambiente para encontrarse.',
    icono: 'cerveceria',
  },
  {
    slug: 'educacion',
    nombre: 'Educación',
    descripcion: 'Formación con propósito para las familias de la región.',
    icono: 'colegio',
  },
  {
    slug: 'inmobiliaria',
    nombre: 'Inmobiliaria',
    descripcion: 'Proyectos de vivienda y acompañamiento en cada compra.',
    icono: 'inmobiliaria',
  },
  {
    slug: 'belleza',
    nombre: 'Belleza',
    descripcion: 'Cortes, color y cuidado personal con manos expertas.',
    icono: 'peluqueria',
  },
  {
    slug: 'recreacion',
    nombre: 'Recreación',
    descripcion: 'Alquileres recreacionales para el descanso y los planes en familia.',
    icono: 'recreacion',
  },
  {
    slug: 'seguros',
    nombre: 'Seguros y fianzas',
    descripcion: 'Respaldo y tranquilidad para tus proyectos y tu familia.',
    icono: 'seguros',
  },
];

export interface Comercio {
  nombre: string;
  /** `slug` de un sector de la lista de arriba. */
  sector: Sector['slug'];
  /** TODO(cliente): sede o barrio. Si falta, la tarjeta no lo muestra. */
  sede?: string;
  /**
   * TODO(cliente): ruta de la foto dentro de public/ (p. ej.
   * '/comercios/rancho-de-javi.jpg'), en 4:3. Sin foto, la tarjeta muestra el
   * ícono del sector.
   */
  foto?: string;
  /** Sitio o página del negocio. Si falta, la tarjeta no enlaza. */
  url?: string;
}

export const comercios: Comercio[] = [
  { nombre: 'El Rancho de Javi', sector: 'restaurantes' },
  { nombre: 'Cervecería BBC', sector: 'cervecerias' },
  {
    nombre: 'Colegio Semillitas del Futuro',
    sector: 'educacion',
    url: 'https://www.facebook.com/profile.php?id=61554088910864',
  },
  {
    nombre: 'Constructora Inmobiliaria Laura Rivera',
    sector: 'inmobiliaria',
    url: 'https://laurarivera.co',
  },
  {
    // TODO(cliente): confirmar que el dominio con ñ sigue activo.
    nombre: 'Asociación Mi Sueño Mi Hogar',
    sector: 'inmobiliaria',
    url: 'https://misueñomihogar.com',
  },
  { nombre: 'Peluquería Monarca', sector: 'belleza' },
  {
    nombre: 'Hubble Alquileres Recreacionales',
    sector: 'recreacion',
    url: 'https://hubble.com.co',
  },
  { nombre: 'Fianza Ferrer', sector: 'seguros' },
];

export const grupo = {
  nombre: 'Grupo Aponte Rivera',
  nombreLargo: 'Grupo Empresarial Aponte Rivera',
  lema: 'Un grupo, muchas experiencias',
  // TODO(cliente): confirmar el número de comercios.
  totalComercios: 15,
  // Datos confirmados por el cliente (los mismos del sitio anterior).
  ciudad: 'Villa del Rosario, Norte de Santander',
  fundado: 2023,
  telefono: '+57 301 687 0057',
  whatsapp: '573016870057',
  email: 'grupoempresarialaponterivera@gmail.com',
  urlClubApp: 'https://club.grupoaponterivera.com',
  // Foto del grupo para "Nosotros" (del sitio anterior). Sin foto, la sección
  // muestra un panel decorativo con el logo.
  fotoNosotros: '/nosotros-grupo.webp' as string | undefined,
  redes: {
    facebook: 'https://www.facebook.com/grupoempresarialaponterivera',
    instagram: 'https://www.instagram.com/grupoempresarialaponterivera/',
    tiktok: 'https://www.tiktok.com/@grupoaponterivera',
  },
  /** Historia del grupo, en párrafos (tomada del sitio anterior). */
  historia: [
    'El Grupo Empresarial Aponte Rivera nació en 2023 en Villa del Rosario, de la mano de Gabriel Aponte y Laura Rivera, abogados, esposos y socios de un mismo propósito.',
    'Todo empezó con la Constructora Inmobiliaria Laura Rivera, referente en la gestión de subsidios de arriendo en el área metropolitana de Cúcuta. Desde ahí el grupo fue creciendo hacia la vivienda, la educación, la gastronomía, la recreación y más, siempre con la misma vocación: generar oportunidades y aportar a la comunidad.',
  ],
  // TODO(cliente): ajustar misión y visión si el cliente tiene una versión nueva.
  mision:
    'Construir sueños y mejorar la calidad de vida de la comunidad, ofreciendo productos y servicios de alta calidad a precios accesibles.',
  vision:
    'Ser un referente empresarial integral donde se encuentran la humanidad y la excelencia, reconocidos por la calidad de nuestros productos y servicios y por nuestro aporte a la comunidad, líderes en oportunidades de vivienda, desarrollo sostenible e inclusión social en Villa del Rosario y la región.',
};

/** Busca el sector de un comercio. Falla en el build si el slug no existe. */
export function sectorDe(comercio: Comercio): Sector {
  const sector = sectores.find((s) => s.slug === comercio.sector);
  if (!sector) {
    throw new Error(`El comercio "${comercio.nombre}" tiene un sector que no existe.`);
  }
  return sector;
}
