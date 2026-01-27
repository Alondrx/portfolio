const Skills = () => {
  const skillCategories = [
    {
      title: "Lenguajes de Programación",
      icon: <Code className="w-6 h-6" />,
      skills: ["JavaScript", "Python", "Java", "C++", "TypeScript"]
    },
    {
      title: "Frontend",
      icon: <Code className="w-6 h-6" />,
      skills: ["React", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]
    },
    {
      title: "Backend",
      icon: <Database className="w-6 h-6" />,
      skills: ["Node.js", "Express", "Django", "REST APIs", "GraphQL"]
    },
    {
      title: "Bases de Datos",
      icon: <Database className="w-6 h-6" />,
      skills: ["MySQL", "MongoDB", "PostgreSQL", "Firebase"]
    },
    {
      title: "Herramientas",
      icon: <Wrench className="w-6 h-6" />,
      skills: ["Git", "GitHub", "VS Code", "Docker", "Postman"]
    }
  ];

  return (
    <section id="habilidades" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Habilidades</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="flex items-center mb-4 text-blue-600">
                {category.icon}
                <h3 className="text-xl font-semibold ml-2">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};