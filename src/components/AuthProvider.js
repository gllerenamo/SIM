'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

const AuthContext = createContext({
  user: null,
  profile: null,
  loading: true,
  signOut: async () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Función para obtener el perfil de la base de datos
  const fetchProfile = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error fetching profile:', error.message);
        return null;
      }
      return data;
    } catch (err) {
      console.error('Unexpected error fetching profile:', err);
      return null;
    }
  };

  useEffect(() => {
    let mounted = true;

    // 1. Obtener la sesión inicial
    const initializeAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error getting initial session:', error.message);
          if (mounted) setLoading(false);
          return;
        }

        if (session?.user) {
          const prof = await fetchProfile(session.user.id);
          if (mounted) {
            setUser(session.user);
            setProfile(prof);
          }
        }
      } catch (err) {
        console.error('Auth initialization failed:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    initializeAuth();

    // 2. Escuchar cambios en el estado de autenticación (login, logout, token refrescado)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;
      
      setLoading(true);
      
      if (session?.user) {
        const prof = await fetchProfile(session.user.id);
        setUser(session.user);
        setProfile(prof);
      } else {
        setUser(null);
        setProfile(null);
      }
      
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // 3. Control de rutas y redirecciones automáticas en base a la sesión y roles
  useEffect(() => {
    if (loading) return;

    const isPublicPath = pathname === '/' || pathname === '/auth';
    const isDoctorPath = pathname.startsWith('/doctor');
    const isPatientPath = pathname.startsWith('/patient');

    if (!user) {
      // Redirigir a login si intenta ingresar a páginas privadas sin autenticación
      if (isDoctorPath || isPatientPath) {
        router.replace('/auth');
      }
    } else {
      // Si está logueado, redirigir desde páginas públicas a sus respectivos dashboards
      if (isPublicPath) {
        if (profile?.role === 'medico') {
          router.replace('/doctor');
        } else if (profile?.role === 'paciente') {
          router.replace('/patient');
        }
      }

      // Restricción cruzada de roles en rutas privadas
      if (isDoctorPath && profile?.role === 'paciente') {
        router.replace('/patient');
      }
      if (isPatientPath && profile?.role === 'medico') {
        router.replace('/doctor');
      }
    }
  }, [user, profile, loading, pathname, router]);

  const signOut = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
    setLoading(false);
    router.replace('/');
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
