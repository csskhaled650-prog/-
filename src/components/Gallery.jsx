import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gallery } from '../data/site';

export function Gallery() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="gallery" ref={ref} className="relative py-20 md:py-28 bg-paper">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-4xl md:text-6xl font-black text-ink-900">
              {gallery.title} <span className="text-tomato-500">{gallery.titleAccent}</span>
            </h2>
          </div>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
          {gallery.items.map((item, i) => (
            <motion.figure
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group relative mb-4 break-inside-avoid rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <figcaption className="absolute bottom-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <h3 className="font-display text-lg font-bold text-paper-100">{item.title}</h3>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
