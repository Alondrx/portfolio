const Hero = () => {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <div className="text-center px-4">
        <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
          TN
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">Tu Nombre Completo</h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-6">Estudiante de Ingeniería en Sistemas</p>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
          Apasionada por la tecnología y el desarrollo de software. Me enfoco en crear soluciones innovadoras 
          y aprender constantemente nuevas tecnologías para resolver problemas del mundo real.
        </p>
        <button 
          onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition transform hover:scale-105"
        >
          Contáctame
        </button>
      </div>
    </section>
  );
};