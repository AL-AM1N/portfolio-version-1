import { Briefcase, ExternalLink } from "lucide-react";

const experiences = [
  {
    period: "Jan 2025 — Feb 2026",
    role: "Web Developer (Intern + Full-time)",
    company: "Ekattor IT",
    link: "https://www.ekattorit.com/",
    description:
      "Developed scalable and responsive web applications using React.js, Tailwind CSS, and modern JavaScript. Collaborated with designers to transform UI/UX prototypes into functional interfaces and optimized performance across all platforms.",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "REST API"],
    current: false,
  },
  {
    period: "Feb 2022 — Dec 2024",
    role: "Information Analysis and Data Entry Executive",
    company: "eChithi",
    link: "https://echithi.com/home/",
    description:
      "Managed critical data analysis and entry operations. Utilized specialized website dashboards and office productivity tools to maintain high data accuracy and operational efficiency.",
    technologies: ["Dashboard", "MS Excel", "MS Word", "Google Sheet"],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Experience that{" "}
            <span className="font-serif italic font-normal text-white">
              speaks volumes.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A track record of my professional growth, building scalable web applications and delivering high-quality digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {experiences.map((exp, idx) => {
            // Make the first card span 2 columns on mostly-large screens if it's the current one
            const isFeatured = exp.current && idx === 0;

            return (
              <div
                key={idx}
                className={`glass p-8 rounded-3xl border border-primary/20 hover:border-primary/50 transition-all duration-300 group flex flex-col ${
                  isFeatured ? "md:col-span-2 md:flex-row md:items-center gap-8" : "gap-6"
                }`}
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                <div className={`flex flex-col ${isFeatured ? "md:w-1/2" : "flex-1"}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <span className="text-sm font-bold text-primary flex items-center gap-2">
                        {exp.period}
                        {exp.current && (
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-1">{exp.role}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <p className="text-lg text-muted-foreground">{exp.company}</p>
                    {exp.link && (
                      <a 
                        href={exp.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
                
                <div className={`flex flex-col justify-between ${isFeatured ? "md:w-1/2" : "flex-1"}`}>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {exp.technologies.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-3 py-1.5 bg-surface text-xs font-medium rounded-lg text-muted-foreground border border-border group-hover:border-primary/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
