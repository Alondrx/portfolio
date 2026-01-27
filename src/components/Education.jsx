const Education = () => {
  return (
    <section id="educacion" className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Educación</h2>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="border-l-4 border-blue-600 pl-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Ingeniería en Sistemas</h3>
            <p className="text-xl text-gray-600 mb-2">Universidad Tecnológica Nacional</p>
            <p className="text-gray-500 mb-4">2021 - 2026 (Esperado)</p>
            <div className="text-gray-600 space-y-2">
              <p>• Promedio actual: 8.5/10</p>
              <p>• Cursos relevantes: Algoritmos y Estructuras de Datos, Bases de Datos, Desarrollo Web, Ingeniería de Software</p>
              <p>• Proyectos destacados: Sistema de gestión universitaria, Aplicación móvil para biblioteca digital</p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Certificaciones y Cursos</h3>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>Desarrollo Web Full Stack - Udemy (2024)</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>JavaScript Avanzado y ES6+ - Platzi (2023)</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>React - The Complete Guide - Udemy (2024)</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span>Node.js y Express - Coursera (2023)</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};