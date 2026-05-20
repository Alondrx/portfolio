const Hero = () => {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
      style={{ background: 'radial-gradient(ellipse at 60% 0%, #1a0a3e 0%, #0a0a0f 60%)' }}
    >
      <div className="max-w-3xl w-full">
        <p className="text-violet-400 text-sm tracking-widest uppercase mb-4">
          Bienvenido a mi portafolio
        </p>

        <h1
          className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Tu Nombre<br />
          <span style={{ color: '#a78bfa' }}>Completo</span>
        </h1>

        <p className="text-xl text-gray-400 mb-4">
          Estudiante de Ingeniería en Sistemas
        </p>

        <p className="text-gray-500 max-w-xl leading-relaxed mb-10">
          Apasionado/a por la tecnología y el desarrollo de software. Me enfoco en crear
          soluciones innovadoras y aprender constantemente para resolver problemas del mundo real.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 rounded-full text-sm font-medium text-white transition-all duration-200 hover:scale-105"
            style={{ background: '#7c3aed' }}
          >
            Ver proyectos
          </button>
          <button
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 rounded-full text-sm font-medium text-gray-300 border border-white/20 hover:border-violet-400 hover:text-white transition-all duration-200"
          >
            Contáctame
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero