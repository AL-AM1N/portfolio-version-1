export const Skills = () => {
  const skills = [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
    "Vercel",
    "Firebase",
    "JWT",
    "Git",
    "GitHub",
    "Figma"
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Core Technologies
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            My <span className="font-serif italic font-normal text-white">Skills.</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A comprehensive list of technologies I use to build scalable, full-stack web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="glass p-6 rounded-2xl border border-primary/20 flex items-center justify-center animate-fade-in hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 group"
              style={{ animationDelay: `${(idx + 1) * 50}ms` }}
            >
              <span className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
