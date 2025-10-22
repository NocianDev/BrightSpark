import React, { useState } from "react";

// BrightSpark — React component compatible with Vite + Tailwind
// This file is written to avoid tricky JSX constructs that sometimes break TypeScript parsers.

const BrightSparkApp: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement & { name: HTMLInputElement };
    const nameInput = (form.elements.namedItem("name") as HTMLInputElement) || null;
    const name = (nameInput && nameInput.value) ? nameInput.value : "Cliente";
    // In production replace alert with real API call
    window.alert(`Gracias, ${name}! Hemos recibido su mensaje. Nos pondremos en contacto pronto.`);
    form.reset();
    setMenuOpen(false);
  }

  const menuIconPath = menuOpen
    ? "M6 18L18 6M6 6l12 12"
    : "M4 6h16M4 12h16M4 18h16";

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-900 to-slate-900 text-slate-50 antialiased">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg grid place-items-center font-extrabold bg-gradient-to-br from-pink-500 to-cyan-400 text-white shadow-lg">BS</div>
            <div>
              <h1 className="text-lg font-semibold leading-tight">BrightSpark</h1>
              <p className="text-sm opacity-80">Soluciones web profesionales — Diseño y rendimiento</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-3">
            <a href="#features" className="px-3 py-2 rounded-md hover:bg-white/5">Características</a>
            <a href="#pricing" className="px-3 py-2 rounded-md hover:bg-white/5">Precios</a>
            <a href="#contact" className="px-3 py-2 rounded-md bg-gradient-to-r from-cyan-400 to-pink-500 text-slate-900 text-white font-semibold">Contrata ahora</a>
          </nav>

          <div className="md:hidden">
            <button
              aria-label="menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="p-2 rounded-md bg-white/5"
              type="button"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuIconPath} />
              </svg>
            </button>
          </div>
        </header>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden mb-6 bg-white/5 rounded-lg p-4">
            <a href="#features" className="block py-2" onClick={() => setMenuOpen(false)}>Características</a>
            <a href="#pricing" className="block py-2" onClick={() => setMenuOpen(false)}>Precios</a>
            <a href="#contact" className="block py-2 bg-gradient-to-r from-cyan-400 to-pink-500 text-slate-900 rounded-md text-center font-semibold" onClick={() => setMenuOpen(false)}>Contrata ahora</a>
          </div>
        )}

        <main>
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-300 text-slate-900 font-semibold text-sm">Lanzamiento · 2024</span>

              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">Landing profesional y optimizada para empresas</h2>

              <p className="text-slate-200 max-w-prose">BrightSpark ofrece páginas orientadas a resultados: enfoque en velocidad, conversión y una experiencia coherente para clientes y socios. Componentes accesibles y listos para integrar en su flujo de trabajo.</p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a href="#contact" className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-gradient-to-r from-pink-500 to-cyan-400 text-white font-semibold shadow">Contactar</a>
                <a href="#pricing" className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-white/10">Ver precios</a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-xs opacity-80">Tiempo de implementación</div>
                  <div className="mt-2 text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-500">Implementación rápida</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-xs opacity-80">Soporte</div>
                  <div className="mt-2">Documentación y mantenimiento opcional</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-xs opacity-80">Ámbito</div>
                  <div className="mt-2">Soluciones · Servicios · Empresas</div>
                </div>
              </div>
            </div>

            <aside className="order-first lg:order-last">
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-cyan-400 to-pink-500 h-64 sm:h-80 flex items-center justify-center">
                <div className="w-10/12 h-4/5 rounded-xl bg-white/10 p-6 flex flex-col items-center justify-center gap-2">
                  <div className="px-3 py-1 rounded-md bg-white/20 text-sm font-semibold">BrightSpark</div>
                  <div className="text-2xl font-extrabold">Experiencia y rendimiento</div>
                  <div className="opacity-80 text-sm text-center">Demostración visual — colores y jerarquía adaptables</div>
                </div>
              </div>
            </aside>
          </section>

          <section id="features" className="mt-12">
            <div className="bg-white/5 rounded-xl p-6">
              <h3 className="text-xl font-bold">Qué incluye</h3>
              <ul className="mt-3 space-y-2 text-slate-200">
                <li> Código fuente organizado y listo para producción.</li>
                <li> Paleta de colores definida, gradientes y microinteracciones.</li>
                <li> Secciones: hero, características, precios y contacto, con llamadas a la acción claras.</li>
              </ul>
            </div>
          </section>

          <section id="pricing" className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/5 rounded-xl p-6">
              <h4 className="font-semibold">Plan Básico</h4>
              <p className="mt-2 text-sm opacity-80">Ideal para pequeñas empresas</p>
              <div className="mt-4 text-2xl font-extrabold">$500</div>
            </div>
            <div className="bg-white/5 rounded-xl p-6">
              <h4 className="font-semibold">Plan Pro</h4>
              <p className="mt-2 text-sm opacity-80">Solución personalizada</p>
              <div className="mt-4 text-2xl font-extrabold">$900</div>
            </div>
          </section>

          <section id="contact" className="mt-10">
            <div className="bg-white/5 rounded-xl p-6">
              <h3 className="text-xl font-bold">Contacto</h3>
              <form className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
                <input name="name" placeholder="Nombre" className="col-span-1 md:col-span-1 p-3 rounded-md bg-transparent border border-white/10" required />
                <input name="email" type="email" placeholder="Correo" className="col-span-1 md:col-span-1 p-3 rounded-md bg-transparent border border-white/10" required />
                <textarea name="message" rows={4} placeholder="¿Qué necesita su empresa?" className="md:col-span-2 p-3 rounded-md bg-transparent border border-white/10" />

                <div className="md:col-span-2 flex items-center gap-3">
                  <button type="submit" className="px-5 py-3 rounded-md bg-gradient-to-r from-pink-500 to-cyan-400 text-white font-semibold">Enviar</button>
                  <div className="text-sm opacity-70">Opción de integración con CRM disponible en proyectos Pro.</div>
                </div>
              </form>
            </div>
          </section>

          <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 opacity-90">
            <div>© <strong>BrightSpark</strong> 2024</div>
            <div className="text-sm">Hecho con ✨ para su negocio</div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default BrightSparkApp;
