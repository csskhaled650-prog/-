import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaStar } from 'react-icons/fa';
import { brand, hero } from '../data/site';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[100svh] flex items-end overflow-hidden">
      {/* صورة الخلفية كاملة */}
      <img
        src={hero.image}
        alt={brand.name}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* تعتيم متدرّج لقراءة الكلام فوق الصورة */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/55 to-transparent" />

      {/* شارة التقييم */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="absolute top-28 md:top-32 right-5 md:right-10 hidden sm:flex items-center gap-3 bg-paper-100 rounded-2xl px-5 py-4"
      >
        <span className="w-11 h-11 rounded-full bg-tomato-500 text-paper-100 flex items-center justify-center">
          <FaStar className="text-sm" />
        </span>
        <div>
          <div className="font-display font-black text-ink-900 leading-none">٤.٩</div>
          <div className="text-xs text-ink-600 mt-1">من ٨٤٠ تقييم</div>
        </div>
      </motion.div>

      {/* المحتوى فوق الصورة */}
      <div className="relative w-full max-w-[1400px] mx-auto px-5 md:px-10 pb-14 md:pb-20 pt-32">
        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-paper-100 leading-[0.95] text-[20vw] md:text-[13vw] lg:text-[7.5vw]"
        >
          <span className="block">{hero.title[0]}</span>
          <span className="block text-tomato-400">{hero.title[1]}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-5 md:mt-6 max-w-2xl text-lg md:text-2xl font-medium text-paper-100/85 leading-relaxed"
        >
          {hero.slogan}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-8 md:mt-10 flex flex-wrap items-center gap-3"
        >
          <Link
            to="menu"
            smooth
            duration={1000}
            className="px-8 py-4 rounded-full bg-tomato-500 text-paper-100 font-bold text-lg hover:bg-tomato-600 transition-colors cursor-pointer"
          >
            {hero.cta}
          </Link>
          <Link
            to="menu"
            smooth
            duration={1000}
            className="px-8 py-4 rounded-full font-bold text-lg text-paper-100 border border-paper-100/40 hover:bg-paper-100 hover:text-ink-900 transition-colors cursor-pointer"
          >
            {hero.cta2}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
