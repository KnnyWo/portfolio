import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="min-h-screen bg-[#0b1220] px-12 py-20">
      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-violet-400 uppercase tracking-widest text-sm mb-2">
            Contact
          </p>
          <h2 className="text-4xl font-bold text-white">
            Get In Touch
          </h2>
        </motion.div>

        {/* CONTACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* EMAIL */}
          <motion.a
            href="mailto:kennyangeloo08@gmail.com"
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-[#111827] border border-violet-500/20 rounded-xl p-8 text-center hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/30"
          >
            <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-violet-500/10 text-violet-400 text-xl">
              ✉️
            </div>
            <h3 className="text-white font-semibold mb-2">Email</h3>
            <p className="text-zinc-300 text-sm">
              kennyangeloo08@gmail.com
            </p>
          </motion.a>

          {/* GITHUB */}
          <motion.a
            href="https://github.com/"
            target="_blank"
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-[#111827] border border-violet-500/20 rounded-xl p-8 text-center hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/30"
          >
            <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-violet-500/10 text-violet-400 text-xl">
              🐙
            </div>
            <h3 className="text-white font-semibold mb-2">GitHub</h3>
            <p className="text-zinc-300 text-sm">
              View My Projects
            </p>
          </motion.a>

          {/* FACEBOOK */}
          <motion.a
            href="https://facebook.com/"
            target="_blank"
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-[#111827] border border-violet-500/20 rounded-xl p-8 text-center hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/30"
          >
            <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-violet-500/10 text-violet-400 text-xl">
              📘
            </div>
            <h3 className="text-white font-semibold mb-2">Facebook</h3>
            <p className="text-zinc-300 text-sm">
              Connect With Me
            </p>
          </motion.a>

        </div>
      </div>
    </section>
  );
}
