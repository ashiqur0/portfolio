export default function ExperienceSection() {
  const experiences = [
    {
      period: "2022 - Present",
      title: "Senior Full Stack Developer",
      company: "TechSolutions Inc.",
      description: "Led the migration of legacy monolith to microservices using Node.js and Docker. Improved system scalability by 40%.",
      isActive: true
    },
    {
      period: "2020 - 2022",
      title: "Frontend Developer",
      company: "Creative Web Agency",
      description: "Developed responsive and interactive UIs for over 15 client projects using React and Tailwind CSS.",
      isActive: false
    },
    {
      period: "2018 - 2020",
      title: "Junior Web Developer",
      company: "StartUp Hub",
      description: "Assisted in backend API development and database management using Python and PostgreSQL.",
      isActive: false
    }
  ]

  const education = [
    {
      period: "2014 - 2018",
      title: "BSc in Computer Science",
      company: "University of Engineering & Technology",
      description: "Graduated with Honors. Focused on Algorithms, Data Structures, and Software Engineering.",
      isActive: true
    },
    {
      period: "2019",
      title: "Advanced Web Development Bootcamp",
      company: "Online Learning Platform",
      description: "Intensive 6-month certification covering MERN stack and Cloud Deployment.",
      isActive: false
    }
  ]

  const TimelineItem = ({ item }) => (
    <div className="relative pl-6">
      <span className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-background-dark ${
        item.isActive ? 'bg-primary' : 'bg-border-dark'
      }`}></span>
      <div className="flex flex-col gap-2">
        <span className={`text-xs font-bold uppercase tracking-wider ${
          item.isActive ? 'text-primary' : 'text-text-secondary'
        }`}>
          {item.period}
        </span>
        <h3 className="text-lg font-bold text-white">{item.title}</h3>
        <p className="text-sm font-medium text-text-secondary">{item.company}</p>
        <p className="text-sm leading-normal text-text-secondary mt-1">
          {item.description}
        </p>
      </div>
    </div>
  )

  return (
    <section className="w-full max-w-[960px] px-6 lg:px-40 py-16" id="experience">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Experience Column */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary text-3xl">work</span>
            <h2 className="text-2xl font-bold text-white">Experience</h2>
          </div>
          <div className="relative flex flex-col gap-8 pl-4 border-l-2 border-border-dark">
            {experiences.map((experience, index) => (
              <TimelineItem key={index} item={experience} />
            ))}
          </div>
        </div>
        
        {/* Education Column */}
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary text-3xl">school</span>
            <h2 className="text-2xl font-bold text-white">Education</h2>
          </div>
          <div className="relative flex flex-col gap-8 pl-4 border-l-2 border-border-dark">
            {education.map((edu, index) => (
              <TimelineItem key={index} item={edu} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}