'use client';

import React from 'react';
import { useAuth } from '@/components/AuthProvider';

const Icon = {
  plus: () => <span style={{ marginRight: 6 }}>+</span>,
  logout: () => <span style={{ marginLeft: 6 }}>→</span>,
};

export default function DoctorDashboard() {
  const { user, profile, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', height: '100vh', fontFamily: 'var(--font-sans)', color: 'var(--fg-muted)' }}>
        Cargando espacio clínico...
      </div>
    );
  }

  // Prevenir parpadeo o renderizado si no es médico (AuthProvider redirige, pero por seguridad)
  if (!user || profile?.role !== 'medico') {
    return null;
  }

  return (
    <div className="app">
      {/* Barra Lateral (Sidebar) */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <span>SIM</span>
        </div>

        <button className="btn btn-primary" style={{ marginBottom: 14, justifyContent: 'flex-start' }} disabled>
          <Icon.plus /> Nuevo caso
        </button>

        <div className="nav-section">Espacio clínico</div>
        <div className="nav-item active">
          <span>Casos</span>
          <span className="count">0</span>
        </div>
        <div className="nav-item">
          <span>Interconsultas</span>
        </div>
        <div className="nav-item">
          <span>Pacientes</span>
        </div>

        {/* Tarjeta del Médico */}
        <div className="user-card">
          <div className="avatar">
            {profile?.full_name ? profile.full_name.split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase() : 'MD'}
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {profile?.full_name || 'Médico SIM'}
            </div>
            <div className="tiny muted" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {profile?.specialty || 'General'} · {profile?.institution || 'HNERM'}
            </div>
          </div>
        </div>
      </aside>

      {/* Panel Principal */}
      <main className="main">
        {/* Barra Superior */}
        <header className="topbar">
          <div className="crumb">
            <b>Casos</b> · panel de control
          </div>
          <div className="row" style={{ gap: 14 }}>
            <span className="chip chip-elective" style={{ textTransform: 'uppercase', fontSize: 10 }}>MÉDICO PRO</span>
            <button className="btn btn-ghost btn-sm" onClick={signOut}>
              Salir <Icon.logout />
            </button>
          </div>
        </header>

        {/* Contenido */}
        <div className="content">
          <div className="page-head">
            <div>
              <div className="eyebrow">PANEL CLÍNICO</div>
              <h1>Bienvenido, {profile?.full_name?.split(' ')[0] || 'Colega'}.</h1>
              <div className="sub">
                Tu cuenta está verificada con el CMP: <b>{profile?.cmp}</b>
              </div>
            </div>
          </div>

          {/* Tarjetas KPI */}
          <div className="grid-3" style={{ marginBottom: 28 }}>
            <div className="card" style={{ padding: 22 }}>
              <div className="eyebrow">Casos activos</div>
              <div className="font-serif" style={{ fontSize: 44, lineHeight: 1.05, marginTop: 6 }}>0</div>
              <div className="tiny" style={{ marginTop: 6, color: 'var(--fg-subtle)' }}>Listo para crear tu primer caso</div>
            </div>
            <div className="card" style={{ padding: 22 }}>
              <div className="eyebrow">Interconsultas</div>
              <div className="font-serif" style={{ fontSize: 44, lineHeight: 1.05, marginTop: 6 }}>0</div>
              <div className="tiny" style={{ marginTop: 6, color: 'var(--fg-subtle)' }}>Pendientes de opinión de especialistas</div>
            </div>
            <div className="card" style={{ padding: 22 }}>
              <div className="eyebrow">Promedio de cierre</div>
              <div className="font-serif" style={{ fontSize: 44, lineHeight: 1.05, marginTop: 6 }}>--</div>
              <div className="tiny" style={{ marginTop: 6, color: 'var(--fg-subtle)' }}>Sin estadísticas acumuladas</div>
            </div>
          </div>

          {/* Aviso de Siguiente Fase */}
          <div className="card" style={{ padding: 32, textAlign: 'center', border: '1px dashed var(--border-strong)', background: 'var(--bg-surface)' }}>
            <div className="font-serif" style={{ fontSize: 24, marginBottom: 8 }}>Tu espacio de trabajo está listo</div>
            <p className="muted" style={{ fontSize: 14, maxWidth: 500, margin: '0 auto 20px', lineHeight: 1.5 }}>
              La infraestructura de autenticación y roles está operativa. En la **Fase 2** conectaremos esta interfaz a las tablas de Supabase para poder crear y visualizar casos clínicos reales.
            </p>
            <div style={{ display: 'inline-flex', gap: 10 }}>
              <span className="chip chip-info">Supabase Auth OK</span>
              <span className="chip chip-elective">RLS Habilitado</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
