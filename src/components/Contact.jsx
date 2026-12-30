import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaTruck, FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { contact, brand } from '../data/site';

const icons = { map: FaMapMarkerAlt, phone: FaPhoneAlt, clock: FaClock, truck: FaTruck };

export function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-28 bg-paper">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Info */}
          <div>
            <h2 className="font-display text-4xl md:text-6xl font-black mb-8 text-ink-900">
              {contact.title} <span className="text-tomato-500">{contact.titleAccent}</span>
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              {contact.info.map((item, i) => {
                const Icon = icons[item.icon];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="rounded-2xl border border-ink-900/10 bg-paper-100 p-5"
                  >
                    <span className="w-10 h-10 rounded-full bg-tomato-500/10 text-tomato-600 flex items-center justify-center mb-3">
                      <Icon className="text-sm" />
                    </span>
                    <div className="text-xs text-ink-500">{item.label}</div>
                    <div className="font-bold text-ink-900 mt-1">{item.value}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[2rem] bg-ink-900 p-8 md:p-12 text-center overflow-hidden"
          >
            <div className="relative">
              <h3 className="font-display text-3xl md:text-4xl font-black text-paper-100 mb-3">جاهز تطلب؟</h3>
              <p className="text-paper-100/60 mb-8">اختار من المنيو واطلب في دقيقتين — توصيل لحد باب البيت.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="menu"
                  smooth
                  duration={900}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-tomato-500 text-paper-100 font-bold text-lg hover:bg-tomato-400 transition-colors cursor-pointer"
                >
                  اطلب دلوقتي
                </Link>
                <a
                  href={`tel:${brand.phone.replace(/\s/g, '')}`}
                  className="w-full sm:w-auto px-8 py-4 rounded-full border border-paper-100/25 text-paper-100 font-bold text-lg hover:bg-paper-100/5 transition-colors"
                  dir="ltr"
                >
                  {brand.phone}
                </a>
              </div>

              <div className="flex justify-center gap-3 mt-9">
                {[FaInstagram, FaFacebook, FaWhatsapp].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="social"
                    className="w-11 h-11 rounded-full border border-paper-100/20 flex items-center justify-center text-paper-100/70 hover:bg-tomato-500 hover:text-paper-100 hover:border-tomato-500 transition-colors"
                  >
                    <Icon className="text-sm" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
