import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { reviews } from '../data/site';

export function Reviews() {
  const [index, setIndex] = useState(0);
  const r = reviews.items[index];

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % reviews.items.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="reviews" className="relative py-20 md:py-28 bg-paper-100">
      <div className="max-w-3xl mx-auto px-5 md:px-10 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-black mb-12 text-ink-900">
          {reviews.title} <span className="text-tomato-500">{reviews.titleAccent}</span>
        </h2>

        <span className="block font-latin text-6xl leading-none text-tomato-500/30 mb-4" dir="ltr">”</span>

        <div className="min-h-[130px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-display text-2xl md:text-4xl font-bold leading-snug text-ink-900">
                {r.text}
              </p>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-1" dir="ltr">
          {Array.from({ length: r.rating }).map((_, i) => (
            <FaStar key={i} className="text-tomato-500 text-sm" />
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="w-10 h-10 rounded-full bg-tomato-500/10 text-tomato-600 flex items-center justify-center font-display font-bold">
            {r.name.charAt(0)}
          </span>
          <div className="text-right">
            <div className="font-bold text-ink-900">{r.name}</div>
            <div className="text-xs text-ink-500">{r.area}</div>
          </div>
        </div>

        <div className="flex justify-center gap-2.5 mt-8">
          {reviews.items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`رأي ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'bg-tomato-500 w-8' : 'bg-ink-900/20 w-3.5'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
