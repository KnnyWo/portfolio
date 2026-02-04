import { motion } from "framer-motion";

const reviews = [
  {
    name: "Client A",
    role: "Startup Founder",
    feedback:
      "Ken delivered a clean and responsive website with great attention to detail. Highly professional and easy to work with.",
  },
  {
    name: "Client B",
    role: "Project Manager",
    feedback:
      "Excellent front-end skills and great understanding of modern UI/UX. The project was delivered on time.",
  },
  {
    name: "Client C",
    role: "IT Instructor",
    feedback:
      "Shows strong potential as a front-end developer. Well-structured code and visually appealing designs.",
  },
];

export default function Reviews() {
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
            Testimonials
          </p>
          <h2 className="text-4xl font-bold text-white">
            What People Say
          </h2>
        </motion.div>

        {/* REVIEW CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.04 }}
              className="bg-[#111827] border border-violet-500/20 rounded-xl p-6 hover:border-violet-500 hover:shadow-xl hover:shadow-violet-500/30"
            >
              {/* QUOTE */}
              <p className="text-zinc-300 text-sm mb-6 leading-relaxed">
                “{review.feedback}”
              </p>

              {/* DIVIDER */}
              <div className="h-[1px] w-full bg-violet-500/20 mb-4"></div>

              {/* NAME */}
              <h3 className="text-white font-semibold">
                {review.name}
              </h3>

              {/* ROLE */}
              <p className="text-violet-400 text-sm">
                {review.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
