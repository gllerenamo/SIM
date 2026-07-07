'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/components/AuthProvider';

// --- Iconos Inline ---
const Icon = {
  back: () => <span>←</span>,
  arrow: () => <span style={{ display: 'inline-block', marginLeft: 6 }}>→</span>,
};

function AuthFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, profile, loading: authLoading } = useAuth();

  // Estados del Formulario
  const [mode, setMode] = useState('login'); // login | signup
  const [role, setRole] = useState('medico'); // medico | paciente
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  // Campos del Médico
  const [cmp, setCmp] = useState('');
  const [specialty, setSpecialty] = useState('Cardiología');
  const [institution, setInstitution] = useState('');

  // Estados de carga e interfaz
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Inicializar modo desde la URL si existe (ej. /auth?mode=signup)
  useEffect(() => {
    const queryMode = searchParams.get('mode');
    if (queryMode === 'signup' || queryMode === 'login') {
      setMode(queryMode);
    }
  }, [searchParams]);

  // Si el usuario ya está autenticado, el AuthProvider se encargará de redirigir,
  // pero agregamos una protección local preventiva.
  useEffect(() => {
    if (!authLoading && user && profile) {
      if (profile.role === 'medico') {
        router.replace('/doctor');
      } else {
        router.replace('/patient');
      }
    }
  }, [user, profile, authLoading, router]);

  // Limpiar mensajes de error/éxito al cambiar de modo/rol
  useEffect(() => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setEmail('');
    setPassword('');
    setFullName('');
    setCmp('');
    setInstitution('');
  }, [mode, role]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Por favor introduce correo y contraseña.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setSubmitting(true);

    try {
      if (mode === 'login') {
        // --- INICIO DE SESIÓN ---
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          throw new Error(error.message);
        }

        setSuccessMsg('Sesión iniciada con éxito. Redirigiendo...');
      } else {
        // --- REGISTRO DE USUARIO ---
        if (!fullName.trim()) {
          throw new Error('El nombre completo es requerido.');
        }

        let metadata = {
          full_name: fullName.trim(),
          role: role,
        };

        if (role === 'medico') {
          if (!cmp.trim()) {
            throw new Error('El código CMP es requerido para registrarse como médico.');
          }

          // 1. Validar CMP contra la API interna
          const verifyRes = await fetch('/api/verify-cmp', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ cmp: cmp.trim() }),
          });

          const verifyData = await verifyRes.json();

          if (!verifyRes.ok) {
            throw new Error(verifyData.error || 'Verificación de CMP fallida.');
          }

          // 2. Adjuntar metadatos de médico verificado
          metadata = {
            ...metadata,
            cmp: verifyData.cmp,
            specialty,
            institution: institution.trim() || 'HNERM', // default
          };
        }

        // 3. Crear cuenta en Supabase Auth
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: metadata, // Estos metadatos dispararán el trigger en Postgres
          },
        });

        if (error) {
          throw new Error(error.message);
        }

        // Si el usuario se crea pero la sesión no está activa de inmediato (requiere confirmación de email)
        if (data.user && data.session === null) {
          setSuccessMsg(
            'Registro completado. Por favor revisa tu correo electrónico para confirmar tu cuenta.'
          );
        } else {
          setSuccessMsg('Registro exitoso. Iniciando sesión...');
        }
      }
    } catch (err) {
      setErrorMsg(err.message || 'Ocurrió un error inesperado.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell" data-screen-label="02 Auth">
      {/* Panel Izquierdo Lateral */}
      <aside className="auth-aside">
        <div className="brand">
          <div className="brand-mark">S</div>
          <span>SIM</span>
        </div>
        <div>
          <div className="quote">
            Opinión
          </div>
          <div className="quote-by">Dra. C. Vargas · Cardiología · Clinica Arequipa</div>
        </div>
        <div className="font-mono tiny" style={{ color: 'oklch(0.6 0.012 215)' }}>
          PROTOTIPO MVP · 2026 · PERÚ
        </div>
      </aside>

      {/* Formulario de Autenticación */}
      <main className="auth-form">
        <div className="form-card">
          <Link href="/" className="btn btn-ghost btn-sm" style={{ marginBottom: 24, paddingLeft: 4 }}>
            <Icon.back /> Volver
          </Link>

          <div className="font-serif" style={{ fontSize: 32, letterSpacing: '-0.015em', marginBottom: 6 }}>
            {mode === 'login' ? 'Bienvenida de vuelta' : 'Crear una cuenta'}
          </div>
          <div className="muted" style={{ marginBottom: 24, fontSize: 14 }}>
            {mode === 'login'
              ? 'Elige tu rol e introduce tus credenciales para ingresar.'
              : 'Elige cómo vas a usar SIM. Puedes cambiar después desde tu perfil.'}
          </div>

          {/* Selector de Rol */}
          <div className="role-picker">
            <button
              type="button"
              className={`role-tab ${role === 'medico' ? 'active' : ''}`}
              onClick={() => setRole('medico')}
              disabled={submitting}
            >
              <div className="role-title">Soy médico</div>
              <div className="role-desc">Casos, interconsultas y seguimiento</div>
            </button>
            <button
              type="button"
              className={`role-tab ${role === 'paciente' ? 'active' : ''}`}
              onClick={() => setRole('paciente')}
              disabled={submitting}
            >
              <div className="role-title">Soy paciente</div>
              <div className="role-desc">Sigue tu caso y habla con tu médico</div>
            </button>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="stack-16">
            {mode === 'signup' && (
              <div>
                <label className="label">Nombre completo</label>
                <input
                  className="input"
                  placeholder="Ej: Dra. Camila Vargas o Rosa Luna"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            )}

            <div>
              <label className="label">Correo electrónico</label>
              <input
                className="input"
                type="email"
                placeholder="usuario@correo.pe"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label">Contraseña</label>
              <input
                className="input"
                type="password"
                placeholder="••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Campos Condicionales de Registro de Médico */}
            {mode === 'signup' && role === 'medico' && (
              <div className="stack-12" style={{ padding: '12px 14px', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', background: 'var(--bg-surface)' }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--primary)' }}>Datos del Colegiado (CMP)</div>
                <div>
                  <label className="label">Código CMP</label>
                  <input
                    className="input"
                    placeholder="Ej: 24860 o 12345"
                    value={cmp}
                    onChange={(e) => setCmp(e.target.value)}
                    required
                  />
                  <div className="help">Usado para consultar al Colegio Médico del Perú.</div>
                </div>
                <div>
                  <label className="label">Especialidad</label>
                  <select
                    className="select"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                  >
                    <option value="Cardiología">Cardiología</option>
                    <option value="Nefrología">Nefrología</option>
                    <option value="Endocrinología">Endocrinología</option>
                    <option value="Radiología">Radiología</option>
                    <option value="Medicina General">Medicina General</option>
                  </select>
                </div>
                <div>
                  <label className="label">Institución / Hospital</label>
                  <input
                    className="input"
                    placeholder="Ej: Hospital Goyeneche o Clínica Arequipa"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Mensajes de feedback */}
            {errorMsg && (
              <div style={{ color: 'var(--u-urgent-fg)', background: 'var(--u-urgent-bg)', border: '1px solid var(--u-urgent-bd)', padding: '10px 12px', borderRadius: 'var(--r-md)', fontSize: 13 }}>
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div style={{ color: 'var(--u-elective-fg)', background: 'var(--u-elective-bg)', border: '1px solid var(--u-elective-bd)', padding: '10px 12px', borderRadius: 'var(--r-md)', fontSize: 13 }}>
                {successMsg}
              </div>
            )}

            {/* Botón de envío */}
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={submitting}>
              {submitting ? 'Cargando...' : mode === 'login' ? 'Entrar' : 'Registrarse'} <Icon.arrow />
            </button>
          </form>

          {/* Cambiar Modo */}
          <div className="tiny muted" style={{ marginTop: 22, textAlign: 'center' }}>
            {mode === 'login' ? (
              <>
                ¿Primera vez en SIM?{' '}
                <a onClick={() => setMode('signup')} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 500 }}>
                  Crear cuenta
                </a>
              </>
            ) : (
              <>
                ¿Ya tienes una cuenta?{' '}
                <a onClick={() => setMode('login')} style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 500 }}>
                  Iniciar sesión
                </a>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="auth-shell"><main className="auth-form"><div className="form-card">Cargando...</div></main></div>}>
      <AuthFormContent />
    </Suspense>
  );
}
