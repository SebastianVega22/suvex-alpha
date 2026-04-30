import React from "react";
import {
  BarChart3,
  Package,
  HeartPulse,
  ShieldCheck,
  ArrowRightLeft,
  Settings,
  CheckCircle2,
  Smartphone,
  Signal,
  Users,
  Building2,
  Menu,
  PlayCircle,
} from "lucide-react";

const COLORS = {
  blue: "#2D9CDB",
  teal: "#3FA7A3",
  green: "#8BC34A",
  text: "#1F2933",
  textSoft: "#52606D",
  textMuted: "#7B8794",
  bg: "#F4F6F8",
  badgeBg: "#EAF7F6",
  badgeText: "#2B7A78",
};

const modules = [
  {
    icon: <BarChart3 className="w-8 h-8" style={{ color: COLORS.blue }} />,
    title: "Producción",
    description: "Registra ordeño, litros y rendimiento diario sin perder detalle.",
  },
  {
    icon: <Package className="w-8 h-8" style={{ color: COLORS.teal }} />,
    title: "Inventario",
    description: "Controla alimento, medicamentos e insumos con entradas, salidas y stock.",
  },
  {
    icon: <HeartPulse className="w-8 h-8" style={{ color: COLORS.green }} />,
    title: "Salud",
    description: "Lleva tratamientos, historial y alertas sanitarias de cada animal.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8" style={{ color: COLORS.blue }} />,
    title: "Reproducción",
    description: "Gestiona servicios, preñez, partos, secado y eventos clave.",
  },
  {
    icon: <ArrowRightLeft className="w-8 h-8" style={{ color: COLORS.teal }} />,
    title: "Movimientos",
    description: "Registra ventas, compras, traslados e ingresos de animales.",
  },
  {
    icon: <Settings className="w-8 h-8" style={{ color: COLORS.green }} />,
    title: "Administración y reportes",
    description: "Visualiza indicadores, usuarios, permisos y métricas de la operación.",
  },
];

const pains = [
  "Datos en cuadernos, WhatsApp y notas sueltas",
  "Inventario desordenado que nunca cuadra",
  "Poco control sobre la producción diaria",
  "Seguimiento débil de salud y reproducción",
  "Información dispersa que retrasa decisiones",
];

const benefits = [
  "Reduce el desorden operativo",
  "Controla mejor la producción diaria",
  "Evita errores por información dispersa",
  "Haz seguimiento real al equipo",
  "Consulta todo desde un solo lugar",
  "Escala a múltiples fincas o empresas",
];

const testimonials = [
  {
    name: "Carlos Méndez",
    role: "Administrador ganadero, Antioquia",
    text: "Con Suvex dejamos de depender de cuadernos y mensajes sueltos. Hoy tenemos más control de producción y mejor seguimiento del equipo.",
  },
  {
    name: "Luisa Herrera",
    role: "Coordinadora operativa, empresa agropecuaria",
    text: "Lo que más valoramos fue centralizar inventario, salud y reportes en un solo lugar. Nos ahorra tiempo y reduce errores todos los días.",
  },
  {
    name: "Javier Roldán",
    role: "Propietario de finca lechera",
    text: "Es fácil de usar, incluso para personal de campo. Ahora vemos la operación más clara y tomamos decisiones con más confianza.",
  },
];

const stats = [
  { title: "Producción diaria", value: "1,280 L", caption: "Control en tiempo real" },
  { title: "Alertas sanitarias", value: "4", caption: "Seguimiento pendiente" },
  { title: "Stock disponible", value: "82%", caption: "Inventario actualizado" },
  { title: "Eventos programados", value: "11", caption: "Reproducción bajo control" },
];

const SectionTitle = ({ badge, title, description }) => (
  <div className="max-w-3xl mx-auto text-center mb-14">
    {badge && (
      <span
        className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold mb-4"
        style={{ backgroundColor: COLORS.badgeBg, color: COLORS.badgeText }}
      >
        {badge}
      </span>
    )}
    <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ color: COLORS.text }}>
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-lg leading-relaxed" style={{ color: COLORS.textSoft }}>
        {description}
      </p>
    )}
  </div>
);

const StatCard = ({ title, value, caption }) => (
  <div className="rounded-2xl bg-white border border-gray-200 p-4 shadow-sm">
    <p className="text-sm" style={{ color: COLORS.textMuted }}>{title}</p>
    <h4 className="text-2xl font-bold mt-1" style={{ color: COLORS.text }}>{value}</h4>
    <p className="text-xs mt-1" style={{ color: COLORS.textMuted }}>{caption}</p>
  </div>
);

export default function Landing() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: COLORS.bg, color: COLORS.text }}>
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/90 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-8 h-24 flex items-center justify-between">
          <div className="flex items-center">
           <img
  src="/logo-suvex-horizontal.jpeg"
  alt="Suvex"
  className="h-20 md:h-22 lg:h-24 w-auto object-contain"
/>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm" style={{ color: COLORS.textSoft }}>
            <a href="#solucion" className="transition hover:opacity-80">
              Solución
            </a>
            <a href="#modulos" className="transition hover:opacity-80">
              Módulos
            </a>
            <a href="#beneficios" className="transition hover:opacity-80">
              Beneficios
            </a>
            <a href="#testimonios" className="transition hover:opacity-80">
              Testimonios
            </a>
            <a href="#contacto" className="transition hover:opacity-80">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden md:inline-flex items-center rounded-xl border px-5 py-3 font-semibold transition"
              style={{ borderColor: "#D1D5DB", color: COLORS.textSoft }}
            >
              Ingresar
            </a>

            <a
              href="#demo"
              className="hidden md:inline-flex items-center rounded-xl px-5 py-3 text-white font-semibold transition shadow-lg"
              style={{ backgroundColor: COLORS.green }}
            >
              Quiero ver Suvex
            </a>

            <button className="md:hidden p-2 rounded-lg border border-gray-200 bg-white">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at top left, rgba(45,156,219,0.12), transparent 35%), radial-gradient(circle at bottom right, rgba(139,195,74,0.14), transparent 30%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-28 relative">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span
                className="inline-flex items-center rounded-full bg-white border px-4 py-1.5 text-sm font-medium shadow-sm"
                style={{ borderColor: "#DDE3E9", color: COLORS.teal }}
              >
                Software SaaS para gestión ganadera y administración de fincas
              </span>

              <h2 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight leading-tight" style={{ color: COLORS.text }}>
                Menos desorden.
                <span style={{ color: COLORS.green }}> Más control en tu finca.</span>
              </h2>

              <p className="mt-6 text-lg md:text-xl leading-relaxed max-w-2xl" style={{ color: COLORS.textSoft }}>
                Suvex te ayuda a registrar, controlar y analizar toda la operación
                ganadera desde celular o computadora, sin depender de cuadernos,
                WhatsApp o reportes atrasados.
              </p>

              <p className="mt-4 text-base" style={{ color: COLORS.textMuted }}>
                Producción, inventario, salud, reproducción y reportes en una sola plataforma.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#demo"
                  className="inline-flex items-center justify-center rounded-2xl px-6 py-4 text-white font-semibold transition shadow-xl"
                  style={{ backgroundColor: COLORS.green }}
                >
                  Quiero ver Suvex
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border bg-white px-6 py-4 font-semibold transition"
                  style={{ borderColor: "#D1D5DB", color: COLORS.text }}
                >
                  <PlayCircle className="w-5 h-5" />
                  Ver el sistema en acción
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Multiempresa",
                  "Roles y permisos",
                  "Fácil en campo",
                  "Preparado para crecer",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white border border-gray-200 px-4 py-2 text-sm shadow-sm"
                    style={{ color: COLORS.textSoft }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Mockup */}
            <div className="relative">
              <div className="rounded-[2rem] bg-white border border-gray-200 shadow-2xl p-4 md:p-6">
                <div className="rounded-[1.5rem] text-white p-4" style={{ backgroundColor: "#1F2933" }}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-400">Dashboard general</p>
                      <h3 className="text-xl font-bold">Resumen de finca</h3>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-sm"
                      style={{ backgroundColor: "rgba(139,195,74,0.15)", color: "#B7E07A" }}
                    >
                      Operación activa
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat) => (
                      <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        caption={stat.caption}
                      />
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-4">
                    <p className="text-sm text-gray-300 mb-3">Actividad reciente</p>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between text-gray-200">
                        <span>Registro de ordeño completado</span>
                        <span className="text-gray-400">08:12</span>
                      </div>
                      <div className="flex items-center justify-between text-gray-200">
                        <span>Ingreso de medicamentos al inventario</span>
                        <span className="text-gray-400">09:40</span>
                      </div>
                      <div className="flex items-center justify-between text-gray-200">
                        <span>Control sanitario programado</span>
                        <span className="text-gray-400">11:05</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-2 md:-right-8 w-56 rounded-[2rem] bg-white border border-gray-200 shadow-2xl p-4">
                <div className="rounded-[1.5rem] p-4" style={{ backgroundColor: "#EEF8F3" }}>
                  <div className="flex items-center gap-2 font-semibold" style={{ color: COLORS.teal }}>
                    <Smartphone className="w-5 h-5" />
                    Registro en campo
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl bg-white p-3 border border-[#DDE3E9]">
                      <p className="text-xs" style={{ color: COLORS.textMuted }}>Producción</p>
                      <p className="font-semibold" style={{ color: COLORS.text }}>Litros registrados: 145</p>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-[#DDE3E9]">
                      <p className="text-xs" style={{ color: COLORS.textMuted }}>Conectividad</p>
                      <p className="font-semibold flex items-center gap-2" style={{ color: COLORS.text }}>
                        <Signal className="w-4 h-4 text-amber-500" />
                        Señal limitada
                      </p>
                    </div>
                    <button
                      className="w-full rounded-xl py-3 text-white font-semibold transition"
                      style={{ backgroundColor: COLORS.green }}
                    >
                      Guardar registro
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problema */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <SectionTitle
            badge="El problema"
            title="Tu finca no necesita más apuntes. Necesita control."
            description="Cuando la información está en cuadernos, WhatsApp o archivos sueltos, se pierde tiempo, se cometen errores y decidir bien se vuelve más difícil."
          />

          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            {pains.map((pain) => (
              <div
                key={pain}
                className="rounded-2xl border border-gray-200 p-6 bg-[#FAFBFC] shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center font-bold">
                    !
                  </div>
                  <p className="text-lg leading-relaxed" style={{ color: COLORS.textSoft }}>{pain}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-xl max-w-3xl mx-auto font-medium" style={{ color: COLORS.text }}>
            Si no ves lo que pasa en la finca a tiempo, reaccionas tarde.
          </p>
        </div>
      </section>

      {/* Solución */}
      <section id="solucion" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <SectionTitle
            badge="La solución"
            title="Todo lo importante de tu finca, organizado en un solo sistema"
            description="Suvex conecta el trabajo de campo con la administración para que registres mejor, controles más y tomes decisiones con datos reales."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Ahorra tiempo en registros y seguimiento",
              "Reduce errores por pérdida o duplicidad de información",
              "Mejora la visibilidad de toda la operación",
              "Facilita el control por empresa, finca, usuario y rol",
              "Permite trabajar desde móvil o computadora",
              "Prepara tu operación para crecer sin perder orden",
            ].map((item, index) => (
              <div
                key={item}
                className="rounded-2xl bg-white p-6 border border-gray-200 shadow-sm hover:shadow-md transition"
              >
                <CheckCircle2
                  className="w-6 h-6 mb-4"
                  style={{ color: [COLORS.blue, COLORS.teal, COLORS.green][index % 3] }}
                />
                <p className="text-lg" style={{ color: COLORS.textSoft }}>{item}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-lg font-medium" style={{ color: COLORS.textSoft }}>
            Más control diario. Menos errores. Mejores decisiones.
          </p>
        </div>
      </section>

      {/* Módulos */}
      <section id="modulos" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <SectionTitle
            badge="Módulos"
            title="Seis módulos. Una sola operación bajo control."
            description="Cada área clave de tu finca conectada en un sistema claro, práctico y fácil de usar."
          />

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {modules.map((module) => (
              <div
                key={module.title}
                className="group rounded-3xl border border-gray-200 bg-[#F8FAFB] p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#EDF7FF] flex items-center justify-center mb-5">
                  {module.icon}
                </div>
                <h3 className="text-2xl font-bold" style={{ color: COLORS.text }}>{module.title}</h3>
                <p className="mt-4 leading-relaxed" style={{ color: COLORS.textSoft }}>{module.description}</p>
                <button
                  className="mt-6 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all"
                  style={{ color: COLORS.blue }}
                >
                  Ver más
                  <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section id="beneficios" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <SectionTitle
            badge="Beneficios"
            title="Más control diario. Menos errores. Mejores decisiones."
            description="Suvex te ayuda a ordenar la operación y a gestionar mejor cada área de tu finca."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={benefit}
                className="rounded-2xl bg-white p-6 border border-gray-200 shadow-sm"
              >
                <CheckCircle2
                  className="w-6 h-6 mb-4"
                  style={{ color: [COLORS.blue, COLORS.teal, COLORS.green][index % 3] }}
                />
                <p className="text-lg font-medium" style={{ color: COLORS.text }}>
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campo */}
      <section id="como-funciona" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span
                className="inline-flex rounded-full px-4 py-1.5 text-sm font-medium"
                style={{ backgroundColor: COLORS.badgeBg, color: COLORS.badgeText }}
              >
                Trabajo real en campo
              </span>

              <h2 className="mt-5 text-3xl md:text-5xl font-bold tracking-tight" style={{ color: COLORS.text }}>
                Hecho para usarse fácil,
                <span style={{ color: COLORS.teal }}> incluso en campo</span>
              </h2>

              <p className="mt-5 text-lg leading-relaxed" style={{ color: COLORS.textSoft }}>
                Suvex está diseñado para registrar información rápido, con una interfaz
                clara, botones grandes y flujos simples para operarios, administradores y equipos.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Botones grandes y claros",
                  "Interfaz simple y fácil de aprender",
                  "Registro rápido desde móvil",
                  "Ideal para operarios y administradores",
                  "Preparado para conectividad limitada y futura operación offline",
                ].map((item, index) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 mt-0.5"
                      style={{ color: [COLORS.blue, COLORS.teal, COLORS.green][index % 3] }}
                    />
                    <p style={{ color: COLORS.textSoft }}>{item}</p>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-xl font-semibold" style={{ color: COLORS.text }}>
                Porque en campo nadie tiene tiempo para pelear con el sistema.
              </p>
            </div>

            <div
              className="rounded-[2rem] p-6 shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${COLORS.blue} 0%, ${COLORS.teal} 50%, ${COLORS.green} 100%)`,
              }}
            >
              <div className="rounded-[1.7rem] bg-white p-5">
                <div className="rounded-[1.5rem] border border-gray-200 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm" style={{ color: COLORS.textMuted }}>App móvil</p>
                      <h3 className="font-bold text-xl" style={{ color: COLORS.text }}>Registro rápido</h3>
                    </div>
                    <Smartphone className="w-6 h-6" style={{ color: COLORS.teal }} />
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-xl bg-[#F8FAFB] p-4 border border-gray-200">
                      <p className="text-xs" style={{ color: COLORS.textMuted }}>Animal</p>
                      <p className="font-semibold" style={{ color: COLORS.text }}>#A-2481</p>
                    </div>
                    <div className="rounded-xl bg-[#F8FAFB] p-4 border border-gray-200">
                      <p className="text-xs" style={{ color: COLORS.textMuted }}>Evento</p>
                      <p className="font-semibold" style={{ color: COLORS.text }}>Tratamiento sanitario registrado</p>
                    </div>
                    <div className="rounded-xl bg-[#F8FAFB] p-4 border border-gray-200">
                      <p className="text-xs" style={{ color: COLORS.textMuted }}>Estado de red</p>
                      <p className="font-semibold text-amber-600">Conectividad limitada</p>
                    </div>
                    <button
                      className="w-full rounded-xl py-3 text-white font-semibold transition"
                      style={{ backgroundColor: COLORS.teal }}
                    >
                      Guardar y sincronizar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section id="testimonios" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <SectionTitle
            badge="Prueba social"
            title="Cuando la finca se ordena, se nota en todo"
            description="Más claridad en la operación, menos improvisación y mejores decisiones."
          />

          <div className="grid lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-3xl bg-white border border-gray-200 p-7 shadow-sm hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg"
                    style={{ backgroundColor: "#EAF7F6", color: COLORS.teal }}
                  >
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <h4 className="font-bold" style={{ color: COLORS.text }}>{testimonial.name}</h4>
                    <p className="text-sm" style={{ color: COLORS.textMuted }}>{testimonial.role}</p>
                  </div>
                </div>
                <p className="leading-relaxed" style={{ color: COLORS.textSoft }}>
                  “{testimonial.text}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section
        id="demo"
        className="py-20 md:py-28 text-white"
        style={{
          background: `linear-gradient(135deg, ${COLORS.blue} 0%, ${COLORS.teal} 55%, ${COLORS.green} 100%)`,
        }}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
          <span className="inline-flex rounded-full bg-white/10 border border-white/10 px-4 py-1.5 text-sm font-medium">
            Da el siguiente paso
          </span>

          <h2 className="mt-6 text-3xl md:text-5xl font-bold tracking-tight">
            Empieza a gestionar tu finca con el control que tu operación necesita
          </h2>

          <p className="mt-6 text-lg md:text-xl text-white/90 leading-relaxed">
            Deja atrás el desorden, centraliza la información y toma decisiones con datos claros desde el primer día.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:sara.sua0228@gmail.com?subject=Solicitud%20de%20demo%20Suvex"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-7 py-4 font-bold transition"
              style={{ color: COLORS.teal }}
            >
              Quiero ver Suvex
            </a>
            <a
              href="mailto:sara.sua0228@gmail.com"
              className="inline-flex items-center justify-center rounded-2xl border border-white/20 px-7 py-4 font-semibold hover:bg-white/10 transition"
            >
              Hablar con Sara
            </a>
          </div>

          <p className="mt-6 text-sm text-white/80">
            Haz que tu finca funcione con más orden, más control y menos improvisación.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-[#0F1720] text-gray-300 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-14">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div>
                <img
  src="/logo-suvex-horizontal-removebg-preview.png"
  alt="Suvex"
  className="h-16 md:h-20 lg:h-24 w-auto object-contain"
/>
                <p className="text-sm text-gray-400 mt-3">
                  Gestión ganadera y administración de fincas en una sola plataforma.
                </p>
              </div>

              <p className="mt-5 text-gray-400 max-w-md leading-relaxed">
                Un software pensado para ordenar la operación, mejorar el control diario
                y ayudar a tomar mejores decisiones.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Enlaces</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-white transition">Inicio</a></li>
                <li><a href="#modulos" className="hover:text-white transition">Funcionalidades</a></li>
                <li><a href="#como-funciona" className="hover:text-white transition">Cómo funciona</a></li>
                <li><a href="#testimonios" className="hover:text-white transition">Testimonios</a></li>
                <li><a href="#demo" className="hover:text-white transition">Solicitar demo</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Contacto</h4>
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-2">
                  <Users className="w-4 h-4" style={{ color: COLORS.green }} />
                  Sara Sua
                </p>
                <p className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" style={{ color: COLORS.teal }} />
                  Suvex
                </p>
                <a
                  href="mailto:sara.sua0228@gmail.com"
                  className="block hover:text-white transition"
                >
                  sara.sua0228@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Suvex. Todos los derechos reservados.</p>
            <p>Tu finca merece más que hojas sueltas y mensajes perdidos.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}