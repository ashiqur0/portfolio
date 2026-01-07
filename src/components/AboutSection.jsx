export default function AboutSection() {
  const stats = [
    { number: "5+", label: "Years Experience" },
    { number: "50+", label: "Projects Completed" },
    { number: "20+", label: "Happy Clients" },
    { number: "24/7", label: "Support" }
  ]

  return (
    <section className="w-full max-w-[960px] px-6 lg:px-40 py-12" id="about">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="h-px w-8 bg-primary"></span>
          <h2 className="text-primary text-sm font-bold uppercase tracking-wider">About Me</h2>
        </div>
        <h3 className="text-3xl font-bold leading-tight text-slate-900 dark:text-white">Architecting Digital Solutions 100</h3>
        <p className="text-base lg:text-lg leading-relaxed text-slate-600 dark:text-text-secondary">
          I am a dedicated developer with a passion for creating efficient and visually appealing digital experiences. With expertise in both frontend and backend technologies, I turn complex problems into elegant solutions. My journey in tech has been driven by a curiosity to understand how things work and a desire to build tools that make life easier. When I&apos;m not coding, I&apos;m likely exploring new tech trends or contributing to open-source projects.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col gap-1 p-4 rounded-xl bg-surface-dark border border-border-dark">
              <span className="text-3xl font-bold text-white">{stat.number}</span>
              <span className="text-xs text-text-secondary">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}