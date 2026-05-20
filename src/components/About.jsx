const About = () => {
  return (
    <section id="sobre-mi" className="py-24 px-6" style={{ background: '#0d0d14' }}>
      <div className="max-w-4xl mx-auto">
        <p className="text-violet-400 text-sm tracking-widest uppercase mb-2">Quién soy</p>
        <h2 className="text-4xl font-bold text-white mb-12" style={{ fontFamily: 'Syne, sans-serif' }}>
          Sobre mí
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5 text-gray-400 leading-relaxed">
            <p>
              Soy estudiante de Ingeniería en Sistemas con gran interés en el desarrollo de
              software y las nuevas tecnologías. Me considero una persona autodidacta, siempre
              dispuesta a enfrentar nuevos desafíos y aprender de cada experiencia.
            </p>
            <p>
              Mi objetivo es convertirme en un desarrollador/a completo/a, capaz de crear
              aplicaciones robustas y escalables. Actualmente me especializo en desarrollo
              web full-stack y exploro áreas como inteligencia artificial y ciencia de datos.
            </p>
            <p>
              Fuera del código, me gusta mantenerme actualizado/a con las últimas tendencias
              tecnológicas y contribuir a proyectos de código abierto.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Proyectos completados', value: '10+' },
              { label: 'Tecnologías aprendidas', value: '15+' },
              { label: 'Años estudiando', value: '4' },
              { label: 'Cursos certificados', value: '8' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-xl border border-white/10"
                style={{ background: '#13131f' }}
              >
                <p className="text-3xl font-bold text-violet-400" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About