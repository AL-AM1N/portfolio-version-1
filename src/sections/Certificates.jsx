import { ExternalLink, Award, Eye } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/Modal";
import mern from "./../assets/certificate_img/mern.PNG";
import js from "./../assets/certificate_img/js.PNG";
import python from "./../assets/certificate_img/python.PNG";
import vc from "./../assets/certificate_img/vc.PNG";
import ui from "./../assets/certificate_img/ui ux.PNG";
import english from "./../assets/certificate_img/english.PNG";

const certificates = [
  {
    title: "MERN Stack Front To Back",
    issuer: "Coursera",
    date: "Mar 2, 2026",
    verificationLink: "https://coursera.org/verify/specialization/ZCA1VV5RLP1F",
    description: "Congratulations on successfully completing the MERN Stack Front To Back: Full Stack React, Redux and Node.js course! You have mastered the MERN stack, covering MongoDB, Express, React, and Node.js. Throughout the course, you built a solid backend foundation, configured databases, and created robust API routes with secure user authentication and data validation. You then advanced to frontend development, managing state with Redux, creating dynamic user interfaces, and integrating backend services. By deploying a fully functional, production-ready application, you’ve gained comprehensive skills in full-stack development. Well done!",
    image: mern,
    gained: "I gained comprehensive skills in full-stack development by mastering the MERN stack. This includes building robust backend foundations with secure API routes, configuring MongoDB databases, handling state management with Redux, developing dynamic React UIs, and deploying production-ready web applications."
  },
  {
    title: "Introduction to Web Development",
    issuer: "Coursera & IBM",
    date: "Mar 2, 2026",
    verificationLink: "https://coursera.org/verify/F315FOHUEJSP",
    description: "Introduction to Web Development with HTML, CSS, JavaScript. An online course authorized by IBM and offered through Coursera.",
    image: js,
    gained: "I acquired foundational skills in web development, focusing on the core building blocks of the web: HTML, CSS, and JavaScript. I learned how to structure web pages, style elements effectively, and add interactive features to create engaging user experiences."
  },
  {
    title: "Python Programming",
    issuer: "Coursera",
    date: "Dec 6, 2024",
    verificationLink: "https://coursera.org/verify/920XBUO8CJZB",
    description: "Comprehensive Python programming fundamentals and problem-solving strategies.",
    image: python,
    gained: "I developed a strong understanding of Python programming concepts. This includes writing efficient scripts, utilizing Python's extensive logic structures, and solving complex problems through clean, well-structured code."
  },
  {
    title: "UI/UX Design Fundamentals",
    issuer: "FutureNation",
    date: "Dec 31, 2024",
    verificationLink: "https://platform.futurenation.gov.bd/courses",
    description: "Fundamentals of UI/UX design covering user research, wireframing, and prototyping.",
    image: ui,
    gained: "I learned the essential principles of User Interface and User Experience design. I gained the ability to create intuitive, user-centric designs, focusing on wireframing, prototyping, and understanding user behavior to deliver impactful digital products."
  },
  {
    title: "English Online Self-Study Level C1",
    issuer: "British Council",
    date: "Dec 7, 2024",
    verificationLink: "https://credentials.englishonline.britishcouncil.org/72b81dda-30a0-448c-bbc8-4bd5ac4488ad##acc.QdeNYEH4",
    description: "Advanced English proficiency certification demonstrating mastery of the language in professional settings.",
    image: english,
    gained: "I achieved advanced English proficiency at the C1 level. This certification reflects my ability to communicate fluently and effectively in professional scenarios, comprehend complex texts, and articulate detailed ideas with precision."
  },
  {
    title: "Vice-Chancellor's Award",
    issuer: "University of Asia Pacific",
    date: "2023, 2024, 2025",
    verificationLink: "#",
    description: "Recognized for academic excellence at the University of Asia Pacific for five consecutive semesters. (Fall semester 2023, 2024 and Spring 2023, 2024, 2025)",
    image: vc,
    gained: "I received consistent recognition for maintaining high academic excellence across multiple semesters at the University of Asia Pacific, demonstrating continuous dedication to my engineering studies."
  }
];

export const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Credentials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Professional <span className="font-serif italic font-normal text-white">Certifications.</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Showcasing continuous learning and professional development through verified courses and bootcamps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="glass rounded-2xl flex flex-col overflow-hidden animate-fade-in hover:border-primary/50 transition-all duration-300 border border-primary/10 group"
              style={{ animationDelay: `${(idx + 1) * 150}ms` }}
            >
              <div 
                className="relative h-48 w-full overflow-hidden cursor-pointer"
                onClick={() => setSelectedCert(cert)}
              >
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                  <span className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye className="w-4 h-4" /> View Details
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {cert.title}
                </h3>
                <p className="text-primary text-sm font-medium mb-4">
                  {cert.issuer} • {cert.date}
                </p>
                <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-3">
                  {cert.description}
                </p>
                
                <a
                  href={cert.verificationLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors mt-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  Verify Online <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={!!selectedCert} onClose={() => setSelectedCert(null)}>
        {selectedCert && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground pr-8">
              {selectedCert.title}
            </h3>
            
            <div className="rounded-xl overflow-hidden border border-primary/20 bg-background/50">
               <img 
                 src={selectedCert.image} 
                 alt={selectedCert.title} 
                 className="w-full h-auto max-h-[40vh] object-cover"
               />
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-2 text-primary">What I Gained</h4>
              <p className="text-muted-foreground leading-relaxed">
                {selectedCert.gained}
              </p>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-border mt-6">
              <span className="text-sm font-medium text-muted-foreground">
                Issued by {selectedCert.issuer} ({selectedCert.date})
              </span>
              <a
                href={selectedCert.verificationLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm bg-primary/10 text-primary hover:bg-primary/20 px-4 py-2 rounded-full transition-colors"
              >
                Verify Online <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </Modal>

    </section>
  );
};
