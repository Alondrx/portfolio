import { Code, Database, Wrench, Globe, Terminal } from 'lucide-react'

const skillCategories = [
  {
    title: 'Lenguajes',
    icon: <Terminal size={18} />,
    skills: ['JavaScript', 'Python', 'Java', 'TypeScript', 'C++'],
  },
  {
    title: 'Frontend',
    icon: <Globe size={18} />,
    skills: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Backend',
    icon: <Code size={18} />,
    skills: ['Node.js', 'Express', 'Django', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Bases de datos',
    icon: <Database size={18} />,
    skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'Firebase'],
  },
  {
    title: 'Herramientas',
    icon: <Wrench size={18} />,
    skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman'],
  },
]

const Skills = () => {
  return (
    <section id="habilidades" className="py-24 px-6" style={{ background: '#0a0a0f' }}>
      <div className="max-w-6xl mx-auto">
        <p className="text-violet-400 text-sm tracking-widest uppercase mb-2">Lo que sé hacer</p>
        <h2 className="text-4xl font-bold text-white mb-12" style={{ fontFamily: 'Syne, sans-serif' }}>
          Habilidades
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="p-6 rounded-xl border border-white/10 hover:border-violet-500/40 transition-colors duration-300"
              style={{ background: '#13131f' }}
            >
              <div className="flex items-center gap-2 text-violet-400 mb-4">
                {cat.icon}
                <span className="font-semibold text-white text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {cat.title}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1 rounded-full text-violet-300 border border-violet-500/30"
                    style={{ background: '#1e1040' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills