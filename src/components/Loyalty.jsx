import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { loyalty } from '../data/site';

export function Loyalty() {
  return (
    <section className="relative py-16 md:py-20 bg-ink-900">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-3 gap-10 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-black text-paper-100">
              {loyalty.title} <span className="text-tomato-400">{loyalty.titleAccent}</span>
            </h2>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
            {loyalty.perks.map((p, i) => (
              <motion.div
                key={p.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl bg-ink-800 border border-paper-100/10 p-6 text-center"
              >
                <div className="w-10 h-10 mx-auto rounded-full bg-tomato-500 text-paper-100 flex items-center justify-center font-black mb-4">
                  {i + 1}
                </div>
                <div className="font-display font-bold text-paper-100">{p.t}</div>
                <div className="text-sm text-paper-100/50 mt-1">{p.d}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <Link
            to="menu"
            smooth
            duration={900}
            className="inline-block px-8 py-3.5 rounded-full bg-tomato-500 text-paper-100 font-bold hover:bg-tomato-400 transition-colors cursor-pointer"
          >
            ابدأ اطلب واكسب نقاط
          </Link>
        </div>
      </div>
    </section>
  );
}
