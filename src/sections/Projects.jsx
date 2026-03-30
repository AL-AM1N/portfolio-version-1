import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import parcelhub from './../../public/projects/parcelHub.png'
import tourbengal from './../../public/projects/tourBengal.png'

const projects = [
  {
    title: "ParcelHub – Parcel Delivery App",
    description:
      "A secure parcel management system using JWT authentication and role-based access control. Features a dynamic dashboard for real-time tracking and delivery status updates.",
    image: parcelhub,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase", "JWT"],
    link: "https://percel-hub.web.app",
    githubClient: "https://github.com/AL-AM1N/ParcelHub-A-Parcel-Management-System",
    githubServer: "https://github.com/AL-AM1N/parcel-hub-server",
  },
  {
    title: "Tour Bengal – Tourism Platform",
    description:
      "A modern tourism booking platform with an intuitive user interface, responsive UI components, and secure Firebase authentication for seamless travel planning.",
    image: tourbengal,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase"],
    link: "https://tour-bengal-client.vercel.app/",
    githubClient: "https://github.com/AL-AM1N/tour-Bengal-client",
    githubServer: "https://github.com/AL-AM1N/tour-bengal-server",
  },
  {
    title: "JobNest - Job Portal",
    description:
      "A full-featured job portal where admins can manage postings and applications, while users can browse and apply for jobs with real-time status tracking.",
    image: "/projects/jobnest.png",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase", "JWT"],
    link: "#",
    githubClient: "https://github.com/AL-AM1N/job-portal-client",
    githubServer: "https://github.com/AL-AM1N/job-portal-server",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1 border border-primary/10 hover:border-primary/30 transition-all duration-300"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
                  {project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all group/link"
                      title="Live Preview"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  )}
                  {project.githubClient && (
                    <a
                      href={project.githubClient}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-2"
                      title="Client Repo"
                    >
                      <Github className="w-5 h-5" />
                      <span className="text-[10px] font-bold uppercase">Client</span>
                    </a>
                  )}
                  {project.githubServer && (
                    <a
                      href={project.githubServer}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-2"
                      title="Server Repo"
                    >
                      <Github className="w-5 h-5" />
                      <span className="text-[10px] font-bold uppercase">Server</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 rounded-full bg-surface text-[10px] font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          {/* <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton> */}
        </div>
      </div>
    </section>
  );
};
