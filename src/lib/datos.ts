// Lee los JSON de datos y los exporta con tipos, para usarlos en todas las páginas.
import geriatricosJson from '../data/geriatricos.json';
import localidadesJson from '../data/localidades.json';

export interface Foto {
  src: string; // ruta dentro de src/assets/ (ej: "geriatricos/placeholder.jpg")
  alt: string;
}

export interface Geriatrico {
  id: number;
  nombre: string;
  slug: string;
  localidad: string;
  localidad_slug: string;
  direccion: string;
  telefonoVisible: string;
  whatsapp: string;
  descripcion: string;
  servicios: string[];
  domicilio: boolean;
  fotos: Foto[];
  lat: number;
  lng: number;
}

export interface Localidad {
  nombre: string;
  slug: string;
  partido: string;
  intro: string;
}

export const geriatricos: Geriatrico[] = geriatricosJson.geriatricos;
// Ordenadas alfabéticamente para menús y listados.
export const localidades: Localidad[] = [...localidadesJson.localidades].sort((a, b) =>
  a.nombre.localeCompare(b.nombre, 'es'),
);
