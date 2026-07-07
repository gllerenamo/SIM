'use client';

import React from 'react';
import Link from 'next/link';

// --- Iconos Inline ---
const Icon = {
  arrow: () => <span style={{ display: 'inline-block', marginLeft: 4 }}>→</span>,
  plus: () => <span style={{ fontSize: 16, lineHeight: 1 }}>+</span>,
  back: () => <span>←</span>,
  send: () => <span style={{ fontSize: 14 }}>↗</span>,
  check: () => <span style={{ color: 'var(--primary)', marginRight: 8 }}>✓</span>,
};

// --- Componentes UI Básicos ---
const SimMark = ({ size = 28 }) => (
  <div
    className="brand-mark"
    style={{ width: size, height: size, fontSize: Math.round(size * 0.46) }}
  >
    S
  </div>
);

const Brand = ({ size = 'md' }) => (
  <div className="brand" style={{ padding: 0 }}>
    <SimMark size={size === 'lg' ? 36 : 28} />
    <span style={{ fontFamily: 'var(--font-serif)', fontSize: size === 'lg' ? 26 : 22, letterSpacing: '-0.01em' }}>
      SIM
    </span>
  </div>
);

const Chip = ({ kind = 'info', children }) => (
  <span className={`chip chip-${kind}`} style={{ margin: "1px" }}>
    <span className="dot" />
    {children}
  </span>
);

const UrgencyChip = ({ level }) => {
  const map = {
    urgente: { kind: 'urgent', label: 'Urgente' },
    prioritario: { kind: 'priority', label: 'Prioritario' },
    electivo: { kind: 'elective', label: 'Electivo' },
    informativo: { kind: 'info', label: 'Informativo' }
  };
  const m = map[level] || map.informativo;
  return <Chip kind={m.kind}>{m.label}</Chip>;
};

const AiMark = ({ children = 'Generado por IA' }) => (
  <span className="ai-mark">{children}</span>
);

// --- Secciones de la Landing Page ---

const LandingNav = () => (
  <nav className="nav">
    <Brand />
    <div className="links">
      <a href="#problema">Problema</a>
      <a href="#producto">Producto</a>
      <a href="#ia">IA clínica</a>
      <a href="#precios">Precios</a>
    </div>
    <div className="row">
      <Link href="/auth" className="btn btn-ghost btn-sm">
        Iniciar sesión
      </Link>
      <Link href="/auth?mode=signup" className="btn btn-primary btn-sm">
        Crear cuenta
      </Link>
    </div>
  </nav>
);

const HeroPreview = () => (
  <div style={{
    background: 'var(--bg-surface)',
    border: '1px solid var(--border)',
    borderRadius: 18,
    padding: 18,
    boxShadow: '0 30px 60px -30px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.04)',
    width: '100%',
    maxWidth: 500,
    justifySelf: 'center'
  }}>
    <div className="row" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
      <div className="font-mono tiny">CASO · SIM-2486</div>
      <UrgencyChip level="prioritario" />
    </div>
    <div className="font-serif" style={{ fontSize: 22, marginBottom: 4 }}>
      Hipertensión refractaria en paciente de 58 años
    </div>
    <div className="tiny" style={{ marginBottom: 18 }}>Med. tratante: Dra. C. Vargas · Cardiología</div>

    <div className="ai-panel" style={{ padding: '14px 16px', marginBottom: 14 }}>
      <div className="row" style={{ gap: 8, marginBottom: 6 }}>
        <AiMark>Resumen IA</AiMark>
        <span className="tiny">Claude Haiku 4.5</span>
      </div>
      <div style={{ fontSize: 13.5, lineHeight: 1.5 }}>
        Paciente con TAS &gt;160 pese a triple terapia. Última actualización del
        especialista sugiere descartar causa renovascular. <b>Pendiente:</b>
        confirmación de eco-doppler.
      </div>
    </div>

    <div className="msg-list" style={{ gap: 10 }}>
      <div className="msg msg-them" style={{ maxWidth: '90%' }}>
        <div>¿Probaste espironolactona antes de derivar a nefrología?</div>
        <div className="meta">Dr. F. Mendoza · Endocrinología · 09:14</div>
      </div>
      <div className="msg msg-me" style={{ maxWidth: '90%' }}>
        <div>Sí, sin respuesta a 25mg/día. Adjunto valores de aldosterona.</div>
        <div className="meta">Tú · 09:21</div>
      </div>
    </div>
  </div>
);

const Hero = () => (
  <section className="hero">
    <div>
      <div className="eyebrow">SIM · Sistema de Interconsulta Médica</div>
      <h1>
        Interconsultas clínicas, <em>fuera</em> de WhatsApp.
      </h1>
      <p className="lede">
        Una plataforma diseñada para que los especialistas peruanos coordinen casos
        con privacidad, trazabilidad e historial estructurado. El paciente conserva
        visibilidad de su proceso sin exposición al razonamiento clínico aún sin consolidar.
      </p>
      <div className="row">
        <Link href="/auth?mode=signup" className="btn btn-primary btn-lg">
          Comenzar gratis <Icon.arrow />
        </Link>
        <Link href="/auth" className="btn btn-ghost btn-lg">
          Ver demo del producto
        </Link>
      </div>

      <div className="row" style={{ marginTop: 40, gap: 36, flexWrap: 'wrap' }}>
        <div className="stack-6">
          <div className="font-mono tiny">CIFRADO + TRAZABLE</div>
          <div style={{ fontSize: 14 }}>Cumple Ley 29733 desde el primer caso</div>
        </div>
        <div className="stack-6">
          <div className="font-mono tiny">IA DE SOPORTE</div>
          <div style={{ fontSize: 14 }}>Clasificación, resumen y sugerencias</div>
        </div>
        <div className="stack-6">
          <div className="font-mono tiny">GRATIS HASTA 5 CASOS</div>
          <div style={{ fontSize: 14 }}>Sin tarjeta, sin compromiso</div>
        </div>
      </div>
    </div>

    <HeroPreview />
  </section>
);

const ProblemSection = () => (
  <section className="section" id="problema">
    <div className="inner">
      <div className="eyebrow" style={{ marginBottom: 14 }}>EL PROBLEMA</div>
      <h2>El 73% de las interconsultas en hospitales públicos del Perú ocurren por WhatsApp.</h2>
      <p className="sub">
        Sin trazabilidad. Sin historial estructurado por caso. Con riesgo
        permanente de filtración de datos sensibles. Los médicos lo saben —
        no es el canal correcto, es el único disponible.
      </p>

      <div className="grid-3">
        <div className="feature-card">
          <div className="index">01 / WHATSAPP</div>
          <h3>Conversaciones que se pierden</h3>
          <p>El historial clínico se diluye entre chats personales. Buscar "el paciente con la
          arritmia de la semana pasada" es responsabilidad de la memoria, no del sistema.</p>
        </div>
        <div className="feature-card">
          <div className="index">02 / LLAMADAS</div>
          <h3>Sin registro formal</h3>
          <p>Las decisiones tomadas por teléfono no quedan ancladas al caso. Cuando el paciente
          regresa en 3 meses, la línea de razonamiento ya se evaporó.</p>
        </div>
        <div className="feature-card">
          <div className="index">03 / HIS</div>
          <h3>Sistemas hospitalarios rígidos</h3>
          <p>Pensados para facturar y administrar camas, no para razonar clínicamente entre
          especialistas. Sin colaboración en tiempo real.</p>
        </div>
      </div>
    </div>
  </section>
);

const FeatureBullet = ({ children }) => (
  <div className="row" style={{ gap: 10, color: 'inherit' }}>
    <span style={{ width: 5, height: 5, borderRadius: 999, background: 'currentColor', opacity: 0.6 }} />
    <span style={{ fontSize: 14 }}>{children}</span>
  </div>
);

const ProductSection = () => (
  <section className="section bg-dark" id="producto">
    <div className="inner">
      <div className="eyebrow" style={{ marginBottom: 14 }}>EL PRODUCTO</div>
      <h2>Dos canales, intencionalmente separados.</h2>
      <p className="sub">
        El razonamiento clínico entre especialistas vive en un canal protegido.
        El paciente accede a un canal paralelo con el médico tratante y al estado
        de su caso, sin exposición al hilo de interconsulta.
      </p>

      <div className="grid-2" style={{ marginTop: 12 }}>
        <div className="feature-card" style={{ minHeight: 280 }}>
          <div className="row" style={{ gap: 10 }}>
            <div style={{ width: 8, height: 8, background: 'var(--primary)', transform: 'rotate(45deg)' }} />
            <div className="eyebrow">CANAL CLÍNICO</div>
          </div>
          <h3 style={{ fontSize: 22 }}>Médico ↔ Médico</h3>
          <p style={{ marginBottom: 16 }}>
            Interconsultas estructuradas por caso clínico. Historial completo,
            participantes identificados, derivaciones trazables. El paciente
            no accede a este hilo: preserva la naturalidad del razonamiento
            clínico aún sin consolidar.
          </p>
          <div className="stack-8" style={{ marginTop: 'auto' }}>
            <FeatureBullet>Resumen automático del caso</FeatureBullet>
            <FeatureBullet>Sugerencia IA de especialistas</FeatureBullet>
            <FeatureBullet>Exportable como PDF clínico</FeatureBullet>
          </div>
        </div>

        <div className="feature-card" style={{ minHeight: 280 }}>
          <div className="row" style={{ gap: 10 }}>
            <div style={{ width: 8, height: 8, background: 'oklch(0.72 0.012 215)', borderRadius: 999 }} />
            <div className="eyebrow">CANAL DE SEGUIMIENTO</div>
          </div>
          <h3 style={{ fontSize: 22 }}>Médico tratante ↔ Paciente</h3>
          <p style={{ marginBottom: 16 }}>
            El paciente ve el estado de su caso —especialistas asignados,
            etiqueta de urgencia, última actualización— y se comunica
            directamente con su médico tratante, que integra y traduce los
            hallazgos de la interconsulta.
          </p>
          <div className="stack-8" style={{ marginTop: 'auto' }}>
            <FeatureBullet>Chat directo con el médico tratante</FeatureBullet>
            <FeatureBullet>Estado del caso siempre visible</FeatureBullet>
            <FeatureBullet>Sin terminología clínica fuera de contexto</FeatureBullet>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AiCapability = ({ tag, title, desc }) => (
  <div className="feature-card">
    <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
      <AiMark>IA</AiMark>
      <span className="font-mono tiny">{tag}</span>
    </div>
    <h3 style={{ fontSize: 19, marginBottom: 8 }}>{title}</h3>
    <p>{desc}</p>
  </div>
);

const AiSection = () => (
  <section className="section" id="ia">
    <div className="inner">
      <div className="eyebrow" style={{ marginBottom: 14 }}>INTELIGENCIA ARTIFICIAL CLÍNICA</div>
      <h2>IA que reduce fricción, no que decide por el médico.</h2>
      <p className="sub">
        Tres puntos donde la IA quita carga operativa sin sustituir criterio clínico.
        Todo desidentificado, todo trazable, todo corregible.
      </p>

      <div className="grid-3">
        <AiCapability
          tag="HAIKU 4.5"
          title="Clasificación de urgencia"
          desc="Analiza el texto libre del médico y asigna una etiqueta orientativa: Urgente, Prioritario, Electivo o Informativo. El médico puede corregirla; la corrección retroalimenta el modelo."
        />
        <AiCapability
          tag="HAIKU 4.5"
          title="Resumen estructurado del caso"
          desc="Tres puntos fijos: motivo principal, estado actual, pendientes. Se regenera bajo demanda sobre el hilo completo, sin reemplazar el historial."
        />
        <AiCapability
          tag="SONNET 4.6"
          title="Sugerencia de especialistas"
          desc="A partir del motivo de interconsulta, devuelve 1–3 especialidades pertinentes con justificación breve y filtra médicos disponibles en el directorio."
        />
      </div>

      <div className="card" style={{ marginTop: 32, padding: 22, display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div className="eyebrow" style={{ marginBottom: 6 }}>PRIVACIDAD</div>
          <div style={{ fontWeight: 500, marginBottom: 4 }}>Cero datos identificatorios al modelo.</div>
          <div className="muted tiny">
            Las llamadas se realizan desde el servidor con texto clínico desidentificado.
            Los outputs se etiquetan con <span className="font-mono">ai_generated:true</span> para la trazabilidad y auditoría.
          </div>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <Chip kind="elective">Ley 29733</Chip>
          <Chip kind="info">RLS Supabase</Chip>
          <Chip kind="info">Logs auditables</Chip>
        </div>
      </div>
    </div>
  </section>
);

const PlanCard = ({ name, price, tagline, features, cta, featured }) => (
  <div className="card" style={{
    padding: 28,
    border: featured ? '1px solid var(--primary)' : '1px solid var(--border)',
    background: featured ? 'var(--primary-soft)' : 'var(--bg-elevated)',
    position: 'relative',
  }}>
    {featured && (
      <div style={{
        position: 'absolute', top: 14, right: 14,
        fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.08em',
        textTransform: 'uppercase', color: 'var(--primary)'
      }}>Recomendado</div>
    )}
    <div className="eyebrow">{name}</div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, margin: '10px 0 4px' }}>
      <span className="font-serif" style={{ fontSize: 44 }}>{price}</span>
      <span className="muted tiny">{tagline}</span>
    </div>
    <hr className="hairline" style={{ margin: '18px 0' }} />
    <div className="stack-8" style={{ marginBottom: 22 }}>
      {features.map(f => (
        <div key={f} className="row" style={{ gap: 10, alignItems: 'flex-start' }}>
          <span style={{ color: 'var(--primary)', fontSize: 13, marginTop: 2 }}>✓</span>
          <span style={{ fontSize: 14 }}>{f}</span>
        </div>
      ))}
    </div>
    <Link
      href="/auth?mode=signup"
      className={featured ? 'btn btn-primary' : 'btn btn-outline'}
      style={{ width: '100%' }}
    >
      {cta}
    </Link>
  </div>
);

const PricingSection = () => (
  <section className="section" id="precios" style={{ background: 'var(--bg-surface)' }}>
    <div className="inner">
      <div className="eyebrow" style={{ marginBottom: 14 }}>PRECIOS</div>
      <h2>Gratis para empezar. Asequible al escalar.</h2>
      <p className="sub">El paciente nunca paga. El médico paga sólo cuando supera los 5 casos activos.</p>

      <div className="grid-3">
        <PlanCard
          name="Paciente"
          price="S/ 0"
          tagline="Siempre"
          features={['Acceso completo a su caso', 'Chat con médico tratante', 'Estado y línea de tiempo']}
          cta="Crear cuenta"
        />
        <PlanCard
          name="Médico Free"
          price="S/ 0"
          tagline="Hasta 5 casos activos"
          features={['Casos clínicos básicos', 'Chat con pacientes', 'Sin interconsultas internas']}
          cta="Empezar gratis"
        />
        <PlanCard
          name="Médico Pro"
          price="S/ 39"
          tagline="por mes"
          features={['Casos ilimitados', 'Interconsultas con colegas', 'Módulo IA completo', 'Historial exportable']}
          cta="Probar 14 días"
          featured
        />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{
    padding: '40px 48px',
    borderTop: '1px solid var(--border)',
    background: 'var(--bg-surface)',
  }}>
    <div style={{ maxWidth: 1280, margin: '0 auto' }} className="spread">
      <div className="row" style={{ gap: 12 }}>
        <Brand />
        <span className="tiny muted">· Lima, Perú · 2026</span>
      </div>
      <div className="tiny muted font-mono">PROTOTIPO MVP · v1.0</div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="landing" data-screen-label="01 Landing">
      <LandingNav />
      <Hero />
      <ProblemSection />
      <ProductSection />
      <AiSection />
      <PricingSection />
      <Footer />
    </div>
  );
}
