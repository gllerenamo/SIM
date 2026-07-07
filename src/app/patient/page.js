'use client';

import React from 'react';
import { useAuth } from '@/components/AuthProvider';

const Icon = {
  logout: () => <span style={{ marginLeft: 6 }}>→</span>,
};

export default function PatientDashboard() {
  const { user, profile, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', height: '100vh', fontFamily: 'var(--font-sans)', color: 'var(--fg-muted)' }}>
        Cargando historial de salud...
      </div>
    );
  }

  // Prevenir parpadeo o renderizado si no es paciente (AuthProvider redirige, pero por seguridad)
  if (!user || profile?.role !== 'paciente') {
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

        <div className="nav-section">Tu salud</div>
        <div className="nav-item active">
          <span>Mi caso</span>
          <span className="count">0</span>
        </div>
        <div className="nav-item">
          <span>Mensajes</span>
        </div>
        <div className="nav-item">
          <span>Documentos</span>
        </div>

        {/* Tarjeta del Paciente */}
        <div className="user-card">
          <div className="avatar">
            {profile?.full_name ? profile.full_name.split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase() : 'PA'}
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {profile?.full_name || 'Paciente SIM'}
            </div>
            <div className="tiny muted" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Paciente Registrado
            </div>
          </div>
        </div>
      </aside>

      {/* Panel Principal */}
      <main className="main">
        {/* Barra Superior */}
        <header className="topbar">
          <div className="crumb">
            <b>Mi caso</b> · vista general
          </div>
          <div className="row" style={{ gap: 14 }}>
            <span className="chip chip-info" style={{ textTransform: 'uppercase', fontSize: 10 }}>PACIENTE</span>
            <button className="btn btn-ghost btn-sm" onClick={signOut}>
              Salir <Icon.logout />
            </button>
          </div>
        </header>

        {/* Contenido */}
        <div className="content">
          <div className="page-head">
            <div>
              <div className="eyebrow">TU SALUD</div>
              <h1>Hola, {profile?.full_name?.split(' ')[0] || 'Paciente'}.</h1>
              <div className="sub">
                Aquí podrás ver la evolución y el estado del tratamiento coordinado por tu médico.
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 28 }}>
            {/* Columna Izquierda: Mensaje de Bienvenida / Estado */}
            <div className="stack-16">
              <div className="card" style={{ padding: 24, textAlign: 'center', border: '1px dashed var(--border-strong)', background: 'var(--bg-surface)' }}>
                <div className="font-serif" style={{ fontSize: 24, marginBottom: 8 }}>Tu historial clínico está seguro</div>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.55, marginBottom: 0 }}>
                  Aún no tienes casos activos registrados por un médico tratante. En cuanto tu médico configure tu caso en la plataforma, aparecerá aquí tu línea de tiempo, especialistas consultados, citas y chat de seguimiento directo.
                </p>
              </div>
            </div>

            {/* Columna Derecha: Información de Privacidad */}
            <div className="stack-16">
              <div className="card" style={{ padding: 22, background: 'var(--bg-surface)' }}>
                <div className="eyebrow" style={{ marginBottom: 8 }}>POR QUÉ NO VES TODO</div>
                <div style={{ fontSize: 14, marginBottom: 10, lineHeight: 1.5 }}>
                  La conversación entre tus médicos es privada por diseño. Tu doctora o doctor
                  te resumirá aquí solo lo confirmado, para evitar información clínica
                  sin contexto que pueda preocuparte sin necesidad.
                </div>
                <div className="tiny muted">
                  Puedes pedirle a tu médico cualquier detalle en cuanto se habilite el chat directo.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
