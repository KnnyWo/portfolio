import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 w-full z-50 bg-[#0b1220]/90 backdrop-blur border-b border-violet-500/10"
    >
      <div className="max-w-6xl mx-auto px-12 py-4 flex items-center justify-between">

        {/* LOGO / NAME */}
        <div className="text-white font-bold text-lg tracking-wide">
          Ken<span className="text-violet-500">.</span>
        </div>

        {/* LINKS */}
        <div className="flex gap-8 text-sm">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Skills", path: "/skills" },
            { name: "Projects", path: "/projects" },
            { name: "Reviews", path: "/reviews" },
            { name: "Contact", path: "/contact" },
          ].map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative text-zinc-300 hover:text-white transition ${
                  isActive ? "text-white" : ""
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  {/* ACTIVE UNDERLINE */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-2 left-0 right-0 h-[2px] bg-violet-500 rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

      </div>
    </motion.nav>
  );
}
