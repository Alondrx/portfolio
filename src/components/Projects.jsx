import { Github, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'Sistema de Gestión Académica',
    description: 'Aplicación web completa para gestionar estudiantes, cursos y calificaciones. Incluye panel administrativo y portal para estudiantes.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://github.com/tuusuario/proyecto1',
    demo: 'https://proyecto1-demo.vercel.app',
  },
  {
    title: 'E-commerce Responsive',
    description: 'Tienda online con carrito de compras, pasarela de pagos y panel de administración. Diseño responsive y optimizado para SEO.',
    technologies: ['React', 'Redux', 'Firebase', 'Stripe'],
    link: 'https://github.com/tuusuario/proyecto2',
    demo: 'https://proyecto2-demo.vercel.app',
  },
  {
    title: 'API REST para Blog',
    description: 'Backend robusto con autenticación JWT, CRUD completo de posts, comentarios y usuarios. Documentación con Swagger.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
    link: 'https://github.com/tuusuario/proyecto3',
    demo: null,
  },
  {
    title: 'Dashboard Analítico',
    description: 'Panel de visualización de datos en tiempo real con gráficos interactivos y filtros dinámicos para análisis de métricas.',
    technologies: ['React', 'Chart.js', 'Tailwind CSS', 'REST API'],
    link: 'https://github.com/tuusuario/proyecto4',
    demo: 'https://proyecto4-demo.vercel.app',
  },
]

const Projects = () => {
  return (
    <section id="proyectos" className="py-24 px-6" style={{ background: '#0d0d14' }}>
      <div className="max-w-6xl mx-auto">
        <p className="text-violet-400 text-sm tracking-widest uppercase mb-2">Lo que he construido</p>
        <h2 className="text-4xl font-bold text-white mb-12" style={{ fontFamily: 'Syne, sans-serif' }}>
          Proyectos
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-white/10 hover:border-violet-500/40 transition-all duration-300 flex flex-col"
              style={{ background: '#13131f' }}
            >
              <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 rounded text-violet-300 border border-violet-500/20"
                    style={{ background: '#1e1040' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Github size={15} />
                  Código
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    <ExternalLink size={15} />
                    Demo en vivo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects