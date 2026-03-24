export default function DeVCoreLandingPage() {
  const services = [
    {
      title: "Páginas Web para Negocios",
      description:
        "Creamos sitios modernos, rápidos y pensados para convertir visitas en clientes.",
      icon: "🌐",
    },
    {
      title: "Tiendas Online",
      description:
        "Lanza tu catálogo digital y vende por internet con una experiencia simple y profesional.",
      icon: "🛒",
    },
    {
      title: "Sistemas a Medida",
      description:
        "Desarrollamos soluciones para automatizar procesos y hacer crecer tu negocio.",
      icon: "⚙️",
    },
  ];

  const benefits = [
    "Diseño profesional y moderno",
    "Optimizada para celulares",
    "Integración con WhatsApp",
    "Velocidad y enfoque en ventas",
    "Soporte y mantenimiento",
    "Escalable para crecer contigo",
  ];

  const portfolio = [
    {
      name: "Restaurante Sabor Local",
      type: "Landing page + reservas",
    },
    {
      name: "Clínica Dental Nova",
      type: "Web corporativa + contacto",
    },
    {
      name: "Inmobiliaria Horizonte",
      type: "Catálogo digital de propiedades",
    },
  ];

  const plans = [
    {
      name: "Plan Básico",
      price: "Desde S/ 499",
      features: ["1 página profesional", "Botón de WhatsApp", "Diseño responsive", "Entrega rápida"],
    },
    {
      name: "Plan Pro",
      price: "Desde S/ 999",
      features: ["Hasta 5 secciones", "SEO básico", "Formulario de contacto", "Diseño orientado a ventas"],
      featured: true,
    },
    {
      name: "Plan Premium",
      price: "Desde S/ 1,999",
      features: ["Sistema a medida", "Automatizaciones", "Panel o funcionalidades extra", "Soporte prioritario"],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <span className="text-xl font-bold tracking-tight">DevCore Solutions</span>
            <p className="text-xs text-slate-400">Desarrollo web que impulsa ventas</p>
          </div>
          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#servicios" className="transition hover:text-white">Servicios</a>
            <a href="#beneficios" className="transition hover:text-white">Beneficios</a>
            <a href="#portafolio" className="transition hover:text-white">Portafolio</a>
            <a href="#precios" className="transition hover:text-white">Precios</a>
            <a href="#contacto" className="transition hover:text-white">Contacto</a>
          </nav>
          <a
            href="https://wa.me/51999999999"
            className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg transition hover:scale-105"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_30%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
            <div>
              <span className="mb-4 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
                Soluciones web para negocios en crecimiento
              </span>
              <h1 className="max-w-2xl text-4xl font-black leading-tight md:text-6xl">
                Creamos páginas web que convierten visitas en clientes.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Ayudamos a negocios, emprendedores y empresas a vender más con sitios web modernos,
                rápidos y estratégicos.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/51999999999"
                  className="rounded-2xl bg-white px-6 py-3 font-semibold text-slate-900 shadow-xl transition hover:scale-105"
                >
                  Solicitar propuesta
                </a>
                <a
                  href="#portafolio"
                  className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5"
                >
                  Ver trabajos
                </a>
              </div>
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 text-sm text-slate-300">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-bold text-white">+20</p>
                  <p>Ideas listas para desarrollar</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-bold text-white">24/7</p>
                  <p>Canal de contacto</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-2xl font-bold text-white">100%</p>
                  <p>Adaptado a móvil</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
                <div className="rounded-[1.5rem] bg-slate-900 p-4 ring-1 ring-white/10">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                    <div className="border-b border-white/10 p-4">
                      <p className="text-sm text-slate-400">Vista previa</p>
                      <h3 className="text-xl font-bold">Tu negocio en internet, bien presentado</h3>
                    </div>
                    <div className="grid gap-4 p-4">
                      <div className="rounded-2xl bg-gradient-to-r from-cyan-500/20 to-violet-500/20 p-5">
                        <p className="text-sm text-slate-300">Diseño atractivo</p>
                        <p className="mt-2 text-2xl font-bold">Más confianza, más conversiones</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-white/10 p-4">
                          <p className="text-sm text-slate-400">WhatsApp</p>
                          <p className="mt-1 font-semibold">Integrado</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 p-4">
                          <p className="text-sm text-slate-400">SEO</p>
                          <p className="mt-1 font-semibold">Preparado</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Servicios</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Lo que podemos construir para ti</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              Diseñamos soluciones digitales enfocadas en imagen profesional, captación de clientes y crecimiento.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-xl transition hover:-translate-y-1 hover:bg-white/[0.08]"
              >
                <div className="text-4xl">{service.icon}</div>
                <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="beneficios" className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Beneficios</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Tu página no debe solo verse bien, debe vender.</h2>
              <p className="mt-5 max-w-xl leading-8 text-slate-300">
                Cada proyecto se desarrolla con enfoque en conversión, experiencia de usuario y presencia profesional.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                  <p className="font-medium">✅ {benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="portafolio" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Portafolio</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Ejemplos de proyectos</h2>
            </div>
            <p className="max-w-xl text-slate-300">
              Puedes reemplazar estos ejemplos por tus trabajos reales o por demos que hagas para captar clientes.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {portfolio.map((item) => (
              <div key={item.name} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-lg">
                <div className="mb-5 aspect-[4/3] rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900" />
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-2 text-slate-300">{item.type}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="precios" className="border-y border-white/10 bg-white/[0.03]">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Precios</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Planes pensados para empezar y crecer</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-[2rem] border p-8 shadow-xl ${
                    plan.featured
                      ? "border-cyan-400/50 bg-cyan-400/10"
                      : "border-white/10 bg-white/5"
                  }`}
                >
                  {plan.featured && (
                    <span className="mb-4 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-900">
                      Recomendado
                    </span>
                  )}
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="mt-3 text-3xl font-black">{plan.price}</p>
                  <ul className="mt-6 space-y-3 text-slate-200">
                    {plan.features.map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="mx-auto max-w-5xl px-6 py-20">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/15 to-violet-500/15 p-10 text-center shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Contacto</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">¿Listo para lanzar tu negocio en internet?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-200">
              Escríbenos y te ayudamos a crear una página web profesional que transmita confianza y genere oportunidades.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://wa.me/51999999999"
                className="rounded-2xl bg-white px-6 py-3 font-semibold text-slate-900 shadow-xl transition hover:scale-105"
              >
                Hablar por WhatsApp
              </a>
              <a
                href="mailto:contacto@nexoratech.com"
                className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5"
              >
                contacto@nexoratech.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 DevCore Solutions. Desarrollo web para negocios que quieren crecer.
      </footer>
    </div>
  );
}
