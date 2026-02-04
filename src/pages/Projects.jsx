import { motion } from "framer-motion";

const projects = [
  {
    title: "Simple Admin Page",
    description:
      "A clean admin dashboard with product management, cart functionality, and responsive UI built using React and Tailwind CSS.",
    github: "https://github.com/KnnyWo/simple-admin-page.git",
    tech: ["React", "Tailwind", "JavaScript"],
  },
  {
    title: "YouTube Clone",
    description:
      "A YouTube-inspired web application showcasing video layouts, responsive design, and modern UI components.",
    github: "https://github.com/KnnyWo/YT-CLONE.git",
    tech: ["React", "API", "CSS"],
  },
  {
    title: "Bingo Web",
    description:
      "An interactive bingo web app demonstrating game logic, UI interaction, and front-end development skills.",
    github: "https://github.com/KnnyWo/BIngo_web.git",
    tech: ["JavaScript", "HTML", "CSS"],
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#0b1220] px-12 py-20">
      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-violet-400 uppercase tracking-widest text-sm mb-2">
            Projects
          </p>
          <h2 className="text-4xl font-bold text-white">
            My Works
          </h2>
        </motion.div>

        {/* PROJECT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.04 }}
              className="block bg-[#111827] border border-violet-500/20 rounded-xl p-6 hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/30 cursor-pointer"
            >
              {/* PROJECT TITLE */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {project.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-zinc-400 text-sm mb-5">
                {project.description}
              </p>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/30"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* HOVER TEXT */}
              <p className="mt-6 text-sm text-violet-400 opacity-70">
                Click to view on GitHub →
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
