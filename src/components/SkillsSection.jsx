export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: "devices",
      skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 & CSS3", "Redux"]
    },
    {
      title: "Backend & Database",
      icon: "dns",
      skills: ["Node.js", "Express", "Python / Django", "PostgreSQL", "MongoDB", "GraphQL"]
    },
    {
      title: "Tools & DevOps",
      icon: "build",
      skills: ["Git & GitHub", "Docker", "AWS", "CI/CD Pipelines", "Figma"]
    },
    {
      title: "Soft Skills",
      icon: "groups",
      skills: ["Problem Solving", "Agile Methodology", "Team Leadership", "Communication"]
    }
  ]

  return (
    <section className="w-full bg-surface-dark py-16" id="skills">
      <div className="w-full max-w-[960px] mx-auto px-6 lg:px-40">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-primary"></span>
            <h2 className="text-primary text-sm font-bold uppercase tracking-wider">Technical Skills</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {skillCategories.map((category, index) => (
              <div key={index} className="flex flex-col gap-4">
                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">{category.icon}</span> {category.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className="px-3 py-1.5 rounded-full bg-background-dark border border-border-dark text-sm text-text-secondary hover:text-white hover:border-primary transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}