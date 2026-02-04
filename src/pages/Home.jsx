import Reveal from "../components/Reveal";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="min-h-screen bg-[#0b1220] px-12 py-20 flex items-center">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <Reveal>
          <div>
            <p className="text-violet-400 uppercase tracking-widest text-sm mb-3">
              Front-End Developer
            </p>
            <h1 className="text-5xl font-bold text-white mb-6">
              Hi, I’m <span className="text-violet-500">Ken</span>
            </h1>
            <p className="text-zinc-300 mb-8 leading-relaxed">
              I build clean, modern, and user-focused web applications using
              React and Tailwind CSS.
            </p>

            <Link
              to="/contact"
              className="inline-block px-6 py-3 bg-violet-600 rounded-lg text-white hover:bg-violet-700 transition"
            >
              Contact Me
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="relative">
            <div className="absolute inset-0 bg-violet-500 blur-3xl opacity-30 rounded-full"></div>
            <img
              src="j.jpg"
              className="relative w-80 mx-auto rounded-2xl border border-violet-500/30"
            />
          </div>
        </Reveal>

      </div>
    </section>
  );
}
