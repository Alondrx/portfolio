const Projects = () => {
  const projects = [
    {
      title: "Sistema de Gestión Académica",
      description: "Aplicación web completa para gestionar estudiantes, cursos y calificaciones. Incluye panel administrativo y portal para estudiantes.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      link: "https://github.com/tuusuario/proyecto1",
      demo: "https://proyecto1-demo.vercel.app"
    },
    {
      title: "E-commerce Responsive",
      description: "Tienda online con carrito de compras, pasarela de pagos y panel de administración. Diseño responsive y optimizado para SEO.",
      technologies: ["React", "Redux", "Firebase", "Stripe"],
      link: "https://github.com/tuusuario/proyecto2",
      demo: "https://proyecto2-demo.vercel.app"
    },
    {
      title: "API REST para Blog",
      description: "Backend robusto con autenticación JWT, CRUD completo de posts, comentarios y usuarios. Documentación con Swagger.",
      technologies: ["Node.js", "Express", "PostgreSQL", "JWT"],
      link: "https://github.com/tuusuario/proyecto3",
      demo: null
    },
    {
      title: "Dashboard Analítico",
      description: "Panel de visualización de datos en tiempo real con gráficos interactivos y filtros dinámicos para análisis de métricas.",
      technologies: ["React", "Chart.js", "Tailwind CSS", "API"],
      link: "https://github.com/tuusuario/proyecto4",
      demo: "https://proyecto4-demo.vercel.app"
    }
  ];

  return (
    <section id="proyectos" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Proyectos</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-xl transition overflow-hidden">
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-blue-600 hover:text-blue-800 transition"
                  >
                    <Github className="w-5 h-5 mr-1" />
                    Código
                  </a>
                  {project.demo && (
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 hover:text-blue-800 transition"
                    >
                      <ExternalLink className="w-5 h-5 mr-1" />
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};