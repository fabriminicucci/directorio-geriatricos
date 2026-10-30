// Acceso a los datos del sitio: TODA la lectura de geriátricos y localidades pasa por acá.
// Hoy lee los JSON de src/data/. Para migrar a Supabase alcanza con cambiar este archivo:
// las páginas solo usan las funciones exportadas (getLocalidades, getGeriatricosPorLocalidad, etc.).
import type { ImageMetadata } from 'astro';
import geriatricosJson from '../data/geriatricos.json';
import localidadesJson from '../data/localidades.json';

export interface Foto {
  src: string; // ruta dentro de src/assets/ (ej: "geriatricos/ejemplo-fachada.jpg")
  alt: string;
}

export interface Geriatrico {
  id: number;
  slug: string;
  nombre: string;
  localidad: string; // slug de la localidad (ej: "moron")
  direccion: string;
  descripcionCorta: string;
  descripcionLarga: string[]; // un párrafo por elemento
  servicios: string[];
  whatsapp: string; // solo números, con código de país (ej: 5491100000001)
  telefonoVisible: string;
  domicilio: boolean;
  fotoPrincipal: Foto;
  galeria: Foto[]; // 6 fotos
  lat: number;
  lng: number;
}

export interface Localidad {
  nombre: string;
  slug: string;
  partido: string;
  intro: string;
}

const todosLosGeriatricos: Geriatrico[] = geriatricosJson.geriatricos;

// Ordenadas alfabéticamente para menús, listados y el autocompletado.
const todasLasLocalidades: Localidad[] = [...localidadesJson.localidades].sort((a, b) =>
  a.nombre.localeCompare(b.nombre, 'es'),
);

/** Todas las localidades, ordenadas alfabéticamente. */
export const getLocalidades = (): Localidad[] => todasLasLocalidades;

/** Una localidad por su slug, o undefined si no existe. */
export const getLocalidad = (slug: string): Localidad | undefined =>
  todasLasLocalidades.find((l) => l.slug === slug);

/** Todos los geriátricos. */
export const getGeriatricos = (): Geriatrico[] => todosLosGeriatricos;

/** Los geriátricos de una localidad (por slug), ordenados por nombre. */
export const getGeriatricosPorLocalidad = (slugLocalidad: string): Geriatrico[] =>
  todosLosGeriatricos
    .filter((g) => g.localidad === slugLocalidad)
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

/** Un geriátrico por su slug, o undefined si no existe. */
export const getGeriatrico = (slug: string): Geriatrico | undefined =>
  todosLosGeriatricos.find((g) => g.slug === slug);

// ——— Fotos ———
// Las rutas del JSON apuntan a src/assets/. Se resuelven a imágenes que astro:assets puede optimizar.
const imagenes = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

/** Convierte la ruta de una foto del JSON en una imagen para <Image>. Falla en el build si no existe. */
export const getImagen = (src: string): ImageMetadata => {
  const imagen = imagenes[`../assets/${src}`];
  if (!imagen) throw new Error(`[datos] No existe la foto src/assets/${src}`);
  return imagen.default;
};

// Compatibilidad: algunos componentes importan las listas directamente.
export const localidades = todasLasLocalidades;
export const geriatricos = todosLosGeriatricos;
