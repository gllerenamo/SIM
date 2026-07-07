import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// 1. Cliente seguro que respeta RLS, asociando el token de autorización del usuario si se provee.
// Ideal para API Routes que reciben peticiones del frontend.
export const getSupabaseServer = (token = null) => {
  if (!supabaseUrl) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL is not configured.');
  }

  if (token) {
    // Retornar cliente con el token JWT del usuario para que se aplique RLS
    return createClient(supabaseUrl, supabaseAnonKey, {
      global: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
      auth: {
        persistSession: false,
      },
    });
  }

  // Cliente estándar sin sesión (usa anon key)
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
    },
  });
};

// 2. Cliente administrador (Service Role). BYPASSEA RLS.
// Úselo SOLO en rutas API protegidas del servidor para tareas administrativas del sistema 
// (ej. triggers de eventos del sistema, registros de auditoría de IA, desidentificación de datos).
export const getSupabaseAdmin = () => {
  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error('Supabase Server environment variables are missing.');
  }

  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
};
