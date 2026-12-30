import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus } from 'react-icons/fa';
import { menu, brand } from '../data/site';
import { useCart } from '../context/CartContext';

const allItems = Object.values(menu.items).flat();
const popularItems = menu.popular.map((id) => allItems.find((i) => i.id === id)).filter(Boolean);

function DishCard({ item, onAdd }) {
  return (
    <article className="group bg-paper-100 rounded-2xl overflow-hidden border border-ink-900/10 hover:bg-tomato-500 hover:border-tomato-500 transition-colors duration-300 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {item.tag && (
          <span className="absolute top-3 right-3 bg-tomato-500 text-paper-100 text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors duration-300 group-hover:bg-paper-100 group-hover:text-tomato-500">
            {item.tag}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-ink-900 text-lg leading-tight transition-colors duration-300 group-hover:text-paper-100">{item.name}</h3>
          <span className="font-display font-black text-tomato-500 whitespace-nowrap transition-colors duration-300 group-hover:text-paper-100" dir="ltr">
            {item.price} <span className="text-xs font-body">{brand.currency}</span>
          </span>
        </div>
        <button
          onClick={() => onAdd(item)}
          className="mt-4 w-full py-2.5 rounded-xl bg-ink-900 text-paper-100 font-bold text-sm transition-colors flex items-center justify-center gap-2 group-hover:bg-paper-100 group-hover:text-ink-900"
        >
          <FaPlus className="text-[11px]" />
          أضف للطلب
        </button>
      </div>
    </article>
  );
}

export function Menu() {
  const [active, setActive] = useState('grill');
  const { add } = useCart();
  const items = menu.items[active] || [];

  return (
    <section id="menu" className="relative py-20 md:py-28 bg-paper-200">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        {/* Popular */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <span className="font-display text-xl font-black text-ink-900">الأكثر طلبًا</span>
            <span className="h-px flex-1 bg-ink-900/10" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {popularItems.map((item) => (
              <DishCard key={`p-${item.id}`} item={item} onAdd={add} />
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {menu.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-bold transition-colors border ${
                active === cat.id
                  ? 'bg-tomato-500 text-paper-100 border-tomato-500'
                  : 'border-ink-900/15 text-ink-700 hover:border-ink-900/40 bg-paper-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {items.map((item) => (
              <DishCard key={item.id} item={item} onAdd={add} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
