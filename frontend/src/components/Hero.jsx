function Hero() {
  return (
    <section id="home" className="relative pt-28 md:pt-36 scroll-mt-28">
      {/* Soft background like the mockup */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(28,100,242,0.06),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(212,175,55,0.08),transparent_55%)]" />
      <div className="relative container mx-auto py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-[10px] md:text-xs font-semibold text-white bg-[var(--color-accent)]/30 border-[6px] border-[var(--color-accent)]/60 rounded-full px-8 py-3">
              IEEE EMSI Marrakech
            </span>
            <h1 className="mt-5 text-[22px] md:text-2xl font-semibold text-[var(--color-primary-dark)]">
              Institut des Ingénieurs Électriciens et Électroniciens
            </h1>
            <p className="mt-4 text-slate-700 leading-relaxed max-w-xl">
              Une communauté d'étudiants passionnés par la science, l'ingénierie et les nouvelles technologies. Rejoignez-nous pour
              développer vos compétences techniques et humaines à travers des formations, workshops, compétitions et projets innovants.
            </p>
            <div className="mt-7">
              <a
                href="/signup"
                className="btn btn-primary"
              >
                Rejoignez-nous
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          {/* Right image card */}
          <div className="relative">
            {/* Decorative shape behind the card */}
            <div className="absolute -top-6 left-4 md:-top-8 md:left-6 w-40 md:w-56 h-28 md:h-40 rotate-6 rounded-2xl bg-[var(--color-primary-light)]/10" />

            <div className="relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-slate-200 bg-white">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
                alt="Circuit imprimé"
                className="block w-full h-[230px] md:h-[300px] object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
