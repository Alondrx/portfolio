const Education = () => {
  const certifications = [
    'Desarrollo Web Full Stack — Udemy (2024)',
    'JavaScript Avanzado y ES6+ — Platzi (2023)',
    'React: The Complete Guide — Udemy (2024)',
    'Node.js y Express — Coursera (2023)',
  ]

  return (
    <section id="educacion" className="py-24 px-6" style={{ background: '#0a0a0f' }}>
      <div className="max-w-4xl mx-auto">
        <p className="text-violet-400 text-sm tracking-widest uppercase mb-2">Mi trayectoria</p>
        <h2 className="text-4xl font-bold text-white mb-12" style={{ fontFamily: 'Syne, sans-serif' }}>
          Educación
        </h2>

        <div
          className="p-8 rounded-xl border border-white/10 mb-6"
          style={{ background: '#13131f' }}
        >
          <div className="border-l-2 border-violet-500 pl-6">
            <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
              Ingeniería en Sistemas
            </h3>
            <p className="text-violet-300 mb-1">Universidad Tecnológica Nacional</p>
            <p className="text-gray-500 text-sm mb-4">2021 – 2026 (Esperado)</p>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• Promedio actual: 8.5 / 10</li>
              <li>• Cursos relevantes: Algoritmos, Bases de Datos, Desarrollo Web, Ingeniería de Software</li>
              <li>• Proyectos: Sistema de gestión universitaria, App móvil para biblioteca digital</li>
            </ul>
          </div>
        </div>

        <div
          className="p-8 rounded-xl border border-white/10"
          style={{ background: '#13131f' }}
        >
          <h3 className="text-xl font-bold text-white mb-5" style={{ fontFamily: 'Syne, sans-serif' }}>
            Certificaciones y cursos
          </h3>
          <ul className="space-y-3">
            {certifications.map((cert, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-400 text-sm">
                <span className="text-violet-500 mt-0.5">▹</span>
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Education