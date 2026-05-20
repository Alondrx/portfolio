import { Mail, Github, Linkedin } from 'lucide-react'

const Contact = () => {
  return (
    <section
      id="contacto"
      className="py-24 px-6"
      style={{ background: 'radial-gradient(ellipse at 40% 100%, #1a0a3e 0%, #0a0a0f 60%)' }}>
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-violet-400 text-sm tracking-widest uppercase mb-2">¿Hablamos?</p>
        <h2 className="text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
          Contacto
        </h2>
        <p className="text-gray-400 max-w-lg mx-auto mb-12">
          ¿Tienes un proyecto en mente o quieres colaborar? No dudes en escribirme, estaré encantado/a de responder.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <a
            href="mailto:tuemail@ejemplo.com"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all duration-200 hover:scale-105"
            style={{ background: '#7c3aed' }}
          >
            <Mail size={16} />
            tuemail@ejemplo.com
          </a>

          <a
            href="https://github.com/tuusuario"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-gray-300 border border-white/20 hover:border-violet-400 hover:text-white transition-all duration-200"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/tuusuario"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-gray-300 border border-white/20 hover:border-violet-400 hover:text-white transition-all duration-200"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
        </div>

        <p className="text-gray-600 text-sm">
          © 2025 Tu Nombre. Todos los derechos reservados.
        </p>
      </div>
    </section>
  )
}

export default Contact