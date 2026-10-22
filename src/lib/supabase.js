// Cliente de Supabase para el navegador.
// Usa la URL y la clave pública (anon) del .env. La tabla "solicitudes" solo permite INSERT
// al rol anónimo, así que acá nunca se lee nada: solo se insertan filas sin .select().
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.PUBLIC_SUPABASE_URL,
  import.meta.env.PUBLIC_SUPABASE_KEY,
  {
    // No hay login: no hace falta guardar sesión ni refrescar tokens.
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  },
);
