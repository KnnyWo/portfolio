import { motion } from "framer-motion";

const skills = [
  { name: "HTML", level: "Advanced", percent: 90 },
  { name: "CSS / Tailwind", level: "Advanced", percent: 88 },
  { name: "JavaScript", level: "Intermediate", percent: 75 },
  { name: "React", level: "Intermediate", percent: 72 },
  { name: "Git & GitHub", level: "Intermediate", percent: 70 },
  { name: "UI Design", level: "Intermediate", percent: 68 },
];

export default function Skills() {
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
            Skills
          </p>
          <h2 className="text-4xl font-bold text-white">
            Technical Expertise
          </h2>
        </motion.div>

        {/* SKILLS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-[#111827] border border-violet-500/20 rounded-xl p-6 hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/20"
            >
              {/* SKILL NAME */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-white font-semibold text-lg">
                  {skill.name}
                </h3>
                <span className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/30">
                  {skill.level}
                </span>
              </div>

              {/* PROGRESS BAR */}
              <div className="w-full bg-[#1f2937] rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                />
              </div>

              {/* PERCENT */}
              <p className="text-right text-sm text-zinc-400 mt-2">
                {skill.percent}%
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
