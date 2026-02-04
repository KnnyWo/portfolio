import { motion } from "framer-motion";

export default function About() {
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
            About Me
          </p>
          <h2 className="text-4xl font-bold text-white">
            Get to know me better
          </h2>
        </motion.div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-zinc-300 leading-relaxed"
          >
            <p>
              I’m an IT student from AMA with a strong focus on front-end web
              development. I enjoy building clean, responsive, and modern
              interfaces using React, Tailwind CSS, and JavaScript.
            </p>

            <p className="mt-4">
              I am passionate about learning new technologies, improving my
              design sense, and creating user-friendly web applications that
              feel smooth and professional.
            </p>
          </motion.div>

          {/* RIGHT BOXES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {[
              {
                title: "Front-end Focus",
                desc: "Specializing in React, Tailwind CSS, and modern UI development.",
              },
              {
                title: "Continuous Learner",
                desc: "Always improving skills and exploring new web technologies.",
              },
              {
                title: "Clean Design",
                desc: "Focused on readable layouts and smooth user experience.",
              },
              {
                title: "Goal-Oriented",
                desc: "Aiming to become a professional front-end developer.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="bg-[#111827] border border-violet-500/20 rounded-xl p-6 hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/20"
              >
                <h3 className="text-white font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
