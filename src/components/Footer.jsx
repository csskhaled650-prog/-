import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { brand, footer, nav } from '../data/site';

export function Footer() {
  return (
    <footer className="relative bg-ink-900 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-16 pb-8 relative">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="flex items-baseline gap-3 mb-5">
              <span className="font-latin text-3xl font-semibold tracking-[0.12em] text-paper-100" dir="ltr">
                {brand.name}
              </span>
              <span className="w-px h-5 bg-paper-100/20" />
              <span className="font-display text-xl font-bold text-tomato-400">{brand.nameAr}</span>
            </div>
            <p className="text-paper-100/55 leading-relaxed max-w-sm mb-6">{footer.blurb}</p>
            <div className="flex gap-3">
              {[FaInstagram, FaFacebook, FaWhatsapp].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="w-10 h-10 rounded-full border border-paper-100/15 flex items-center justify-center text-paper-100/70 hover:bg-tomato-500 hover:text-paper-100 hover:border-tomato-500 transition-colors"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-display font-bold text-paper-100 mb-5 text-sm tracking-wider">تنقل</h4>
              <ul className="space-y-3 text-paper-100/55 text-sm">
                {nav.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} smooth duration={900} className="link-underline hover:text-tomato-400 transition-colors cursor-pointer">
                      {n.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-paper-100 mb-5 text-sm tracking-wider">تواصل</h4>
              <ul className="space-y-3 text-paper-100/55 text-sm">
                <li>{brand.address}</li>
                <li dir="ltr" className="text-right">{brand.phone}</li>
                <li>{brand.hours}</li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className="select-none text-center font-latin font-medium leading-none text-paper-100/[0.05] text-[22vw] mb-6"
          dir="ltr"
        >
          {brand.name}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-paper-100/40 pt-6 border-t border-paper-100/10">
          <span>© {new Date().getFullYear()} {brand.name} — كل الحقوق محفوظة</span>
          <span className="label-en">Crafted with fire in Cairo</span>
        </div>
      </div>
    </footer>
  );
}
