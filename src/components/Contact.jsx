const Contact = () => {
  return (
    <section id="contacto" className="py-20 px-4 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8">Contacto</h2>
        <p className="text-xl mb-12">
          ¿Tienes algún proyecto en mente o quieres colaborar? ¡No dudes en contactarme!
        </p>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
          <a 
            href="mailto:tuemail@ejemplo.com" 
            className="flex items-center bg-white text-blue-600 px-6 py-3 rounded-full hover:bg-gray-100 transition transform hover:scale-105"
          >
            <Mail className="w-5 h-5 mr-2" />
            tuemail@ejemplo.com
          </a>
          
          <a 
            href="https://github.com/tuusuario" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center bg-white text-blue-600 px-6 py-3 rounded-full hover:bg-gray-100 transition transform hover:scale-105"
          >
            <Github className="w-5 h-5 mr-2" />
            GitHub
          </a>
          
          <a 
            href="https://linkedin.com/in/tuusuario" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center bg-white text-blue-600 px-6 py-3 rounded-full hover:bg-gray-100 transition transform hover:scale-105"
          >
            <Linkedin className="w-5 h-5 mr-2" />
            LinkedIn
          </a>
        </div>

        <p className="text-sm opacity-80">
          © 2025 Tu Nombre. Todos los derechos reservados.
        </p>
      </div>
    </section>
  );
};