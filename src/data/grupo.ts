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
  | 'recreacion';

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
}

export const comercios: Comercio[] = [
  { nombre: 'El Rancho de Javi', sector: 'restaurantes' },
  { nombre: 'Cervecería BBC', sector: 'cervecerias' },
  { nombre: 'Colegio Semillitas del Futuro', sector: 'educacion' },
  { nombre: 'Constructora Inmobiliaria Laura Rivera', sector: 'inmobiliaria' },
  { nombre: 'Peluquería Monarca', sector: 'belleza' },
  { nombre: 'Hubble Alquileres Recreacionales', sector: 'recreacion' },
];

export const grupo = {
  nombre: 'Grupo Aponte Rivera',
  lema: 'Un grupo, muchas experiencias',
  // TODO(cliente): confirmar el número de comercios y el contacto definitivo.
  totalComercios: 15,
  ciudad: 'Colombia',
  email: 'contacto@grupoaponterivera.com', // TODO(cliente): correo real
  urlClubApp: 'https://club.grupoaponterivera.com',
};

/** Busca el sector de un comercio. Falla en el build si el slug no existe. */
export function sectorDe(comercio: Comercio): Sector {
  const sector = sectores.find((s) => s.slug === comercio.sector);
  if (!sector) {
    throw new Error(`El comercio "${comercio.nombre}" tiene un sector que no existe.`);
  }
  return sector;
}
