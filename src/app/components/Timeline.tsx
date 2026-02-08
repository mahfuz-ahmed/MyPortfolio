import { motion } from "motion/react";
import {
  Briefcase,
  GraduationCap,
  Award,
  Rocket,
} from "lucide-react";

const timelineEvents = [
  {
    year: "2024",
    title: "Senior Full Stack Architect",
    company: "Tech Solutions Inc.",
    type: "work",
    icon: Briefcase,
    description:
      "Leading architecture design for enterprise applications, mentoring development teams, and driving cloud migration initiatives.",
    achievements: [
      "Architected microservices platform serving 1M+ users",
      "Reduced infrastructure costs by 40%",
      "Led team of 12 developers",
    ],
  },
  {
    year: "2023",
    title: "Azure Solutions Architect Certification",
    company: "Microsoft",
    type: "achievement",
    icon: Award,
    description:
      "Advanced certification in cloud architecture and Azure services.",
    achievements: [],
  },
  {
    year: "2021",
    title: "Full Stack Developer",
    company: "Digital Innovations Ltd.",
    type: "work",
    icon: Briefcase,
    description:
      "Developed enterprise solutions using Angular and ASP.NET Core, implementing CI/CD pipelines and automated testing.",
    achievements: [
      "Built 15+ production applications",
      "Implemented DevOps best practices",
      "Reduced deployment time by 60%",
    ],
  },
  {
    year: "2020",
    title: "Angular Expert Certification",
    company: "Angular Training",
    type: "achievement",
    icon: Award,
    description:
      "Advanced Angular certification with focus on RxJS and state management.",
    achievements: [],
  },
  {
    year: "2019",
    title: "Software Developer",
    company: "StartupHub Co.",
    type: "work",
    icon: Rocket,
    description:
      "Joined early-stage startup, built core product features from scratch using modern tech stack.",
    achievements: [
      "First engineering hire",
      "Helped scale from 0 to 100k users",
      "Established development workflows",
    ],
  },
  {
    year: "2018",
    title: "B.S. Computer Science",
    company: "University of Technology",
    type: "education",
    icon: GraduationCap,
    description:
      "Graduated with honors, specializing in software engineering and distributed systems.",
    achievements: [
      "GPA: 3.8/4.0",
      "Dean's List",
      "Research Assistant",
    ],
  },
];

export function Timeline() {
  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-blue-400 text-sm uppercase tracking-wider font-semibold">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Experience & Achievements
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A timeline of professional growth, key milestones,
            and continuous learning throughout my development
            career.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform -translate-x-1/2 hidden md:block" />

          {/* Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const isLeft = index % 2 === 0;
              const IconComponent = event.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className={`relative grid md:grid-cols-2 gap-8 items-center ${
                    isLeft ? "" : "md:text-right"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={
                      isLeft
                        ? "md:pr-12"
                        : "md:pl-12 md:col-start-2"
                    }
                  >
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 group">
                      {/* Year Badge */}
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
                          event.type === "work"
                            ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                            : event.type === "achievement"
                              ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                              : event.type === "education"
                                ? "bg-green-500/10 text-green-400 border border-green-500/20"
                                : "bg-pink-500/10 text-pink-400 border border-pink-500/20"
                        }`}
                      >
                        {event.year}
                      </motion.div>

                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-blue-400 text-sm mb-3">
                        {event.company}
                      </p>
                      <p className="text-gray-400 text-sm mb-4">
                        {event.description}
                      </p>

                      {event.achievements.length > 0 && (
                        <ul className="space-y-2">
                          {event.achievements.map(
                            (achievement, i) => (
                              <li
                                key={i}
                                className={`text-gray-300 text-sm flex items-start gap-2 ${
                                  isLeft
                                    ? ""
                                    : "md:flex-row-reverse md:text-right"
                                }`}
                              >
                                <span className="text-blue-400 mt-0.5">
                                  ✓
                                </span>
                                <span>{achievement}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Center Icon */}
                  <div
                    className={`absolute left-1/2 transform -translate-x-1/2 hidden md:flex ${
                      isLeft
                        ? "md:col-start-2"
                        : "md:col-start-1"
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-14 h-14 rounded-full p-3 shadow-lg ${
                        event.type === "work"
                          ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                          : event.type === "achievement"
                            ? "bg-gradient-to-br from-purple-500 to-pink-500"
                            : event.type === "education"
                              ? "bg-gradient-to-br from-green-500 to-emerald-500"
                              : "bg-gradient-to-br from-pink-500 to-red-500"
                      }`}
                    >
                      <IconComponent className="w-full h-full text-white" />
                    </motion.div>
                  </div>

                  {/* Mobile Icon */}
                  <div className="md:hidden absolute -left-2 top-6">
                    <div
                      className={`w-10 h-10 rounded-full p-2 shadow-lg ${
                        event.type === "work"
                          ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                          : event.type === "achievement"
                            ? "bg-gradient-to-br from-purple-500 to-pink-500"
                            : event.type === "education"
                              ? "bg-gradient-to-br from-green-500 to-emerald-500"
                              : "bg-gradient-to-br from-pink-500 to-red-500"
                      }`}
                    >
                      <IconComponent className="w-full h-full text-white" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-block backdrop-blur-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-8">
            <p className="text-gray-300 mb-4">
              Want to learn more about my experience?
            </p>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-semibold shadow-lg shadow-blue-500/50 transition-all">
              Download Resume
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}