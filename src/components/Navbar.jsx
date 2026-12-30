import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaShoppingBag } from 'react-icons/fa';
import { brand, nav } from '../data/site';
import { useCart } from '../context/CartContext';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();
  const dark = !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass py-3' : 'py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 flex items-center justify-between">
          <Link to="hero" smooth duration={900} className="cursor-pointer flex items-baseline gap-2">
            <span
              className={`font-latin text-2xl font-semibold tracking-[0.12em] transition-colors ${
                dark ? 'text-paper-100' : 'text-ink-900'
              }`}
              dir="ltr"
            >
              {brand.name}
            </span>
            <span className={`w-px h-4 transition-colors ${dark ? 'bg-paper-100/30' : 'bg-ink-900/20'}`} />
            <span
              className={`font-display text-lg font-bold transition-colors ${
                dark ? 'text-tomato-400' : 'text-tomato-500'
              }`}
            >
              {brand.nameAr}
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-9">
            {nav.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                smooth
                duration={900}
                spy
                activeClass={dark ? 'text-tomato-400' : 'text-tomato-500'}
                className={`link-underline text-[15px] font-bold transition-colors cursor-pointer ${
                  dark ? 'text-paper-100 hover:text-tomato-400' : 'text-ink-800 hover:text-tomato-500'
                }`}
              >
                {l.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCartOpen(true)}
              className={`relative flex items-center gap-2 rounded-full pl-3 pr-4 h-11 transition-colors ${
                dark
                  ? 'bg-paper-100 text-ink-900 hover:bg-tomato-500 hover:text-paper-100'
                  : 'bg-ink-900 text-paper-100 hover:bg-tomato-500'
              }`}
              aria-label="سلة الطلب"
            >
              <span className="text-sm font-bold hidden sm:block">طلبي</span>
              <span className="relative">
                <FaShoppingBag className="text-[15px]" />
                {count > 0 && (
                  <span
                    className={`absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-tomato-500 text-paper-100 text-[10px] font-bold flex items-center justify-center border-2 transition-colors ${
                      dark ? 'border-paper-100' : 'border-ink-900'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </span>
            </button>

            <button
              onClick={() => setOpen(true)}
              aria-label="القائمة"
              className={`lg:hidden w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                dark ? 'border-paper-100/40 text-paper-100' : 'border-ink-900/10 text-ink-900'
              }`}
            >
              <span className="flex flex-col gap-[5px]">
                <span className="w-5 h-0.5 bg-current" />
                <span className="w-5 h-0.5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-paper lg:hidden"
          >
            <div className="px-5 py-5 flex items-center justify-between">
              <span className="font-latin text-xl tracking-[0.12em] text-ink-900" dir="ltr">{brand.name}</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="إغلاق"
                className="w-11 h-11 rounded-full hairline flex items-center justify-center text-ink-900"
              >
                ✕
              </button>
            </div>
            <div className="px-8 mt-6 flex flex-col">
              {nav.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    to={l.to}
                    smooth
                    duration={900}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-3xl font-black text-ink-900 border-b border-ink-900/10 cursor-pointer"
                  >
                    {l.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="absolute bottom-8 inset-x-8 text-sm text-ink-600">{brand.phone}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
