import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaPlus, FaMinus, FaTimes, FaTrashAlt, FaCheck } from 'react-icons/fa';
import { brand } from '../data/site';
import { useCart } from '../context/CartContext';

export function CartDrawer() {
  const { items, open, setOpen, inc, dec, remove, subtotal, clear, count } = useCart();
  const [step, setStep] = useState('cart');
  const [mode, setMode] = useState('delivery');
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '' });
  const [orderNo, setOrderNo] = useState('');

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const fee = mode === 'delivery' && items.length ? brand.deliveryFee : 0;
  const total = subtotal + fee;
  const belowMin = subtotal > 0 && subtotal < brand.minOrder;

  const close = () => {
    setOpen(false);
    setTimeout(() => setStep('cart'), 350);
  };

  const submit = (e) => {
    e.preventDefault();
    setOrderNo('EM-' + Math.floor(1000 + Math.random() * 9000));
    setStep('done');
    clear();
  };

  const inputClass =
    'w-full bg-paper border border-ink-900/15 rounded-xl px-4 py-3 text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-tomato-500 transition-colors';

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[80] bg-ink-900/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 z-[90] w-full max-w-md bg-paper-100 flex flex-col border-l border-ink-900/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-ink-900/10">
              <div className="flex items-center gap-3">
                <h3 className="font-display text-2xl font-black text-ink-900">طلبي</h3>
                {count > 0 && (
                  <span className="text-xs font-bold bg-tomato-500 text-paper-100 rounded-full px-2.5 py-1">
                    {count} صنف
                  </span>
                )}
              </div>
              <button
                onClick={close}
                aria-label="إغلاق"
                className="w-10 h-10 rounded-full hairline flex items-center justify-center text-ink-700 hover:bg-ink-900/5"
              >
                <FaTimes />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-16">
                      <span className="w-16 h-16 rounded-full bg-ink-900/5 flex items-center justify-center text-2xl mb-4">🍽️</span>
                      <p className="font-display text-xl font-bold text-ink-900 mb-1">سلتك فاضية</p>
                      <p className="text-ink-600 text-sm mb-6">اختار من المنيو وابدأ طلبك.</p>
                      <Link
                        to="menu"
                        smooth
                        duration={800}
                        onClick={close}
                        className="px-6 py-3 rounded-full bg-tomato-500 text-paper-100 font-bold cursor-pointer"
                      >
                        شوف المنيو
                      </Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-ink-900/8">
                      {items.map((i) => (
                        <div key={i.id} className="flex items-center gap-3 py-4">
                          <img src={i.img} alt={i.name} className="w-16 h-16 rounded-xl object-cover" />
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-ink-900 truncate">{i.name}</div>
                            <div className="text-tomato-500 font-black text-sm mt-1" dir="ltr">
                              {i.price * i.qty} {brand.currency}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => dec(i.id)}
                              className="w-8 h-8 rounded-full border border-ink-900/15 flex items-center justify-center text-ink-800 hover:bg-ink-900/5"
                              aria-label="تقليل"
                            >
                              <FaMinus className="text-[10px]" />
                            </button>
                            <span className="w-5 text-center font-bold text-ink-900">{i.qty}</span>
                            <button
                              onClick={() => inc(i.id)}
                              className="w-8 h-8 rounded-full border border-ink-900/15 flex items-center justify-center text-ink-800 hover:bg-ink-900/5"
                              aria-label="زيادة"
                            >
                              <FaPlus className="text-[10px]" />
                            </button>
                          </div>
                          <button
                            onClick={() => remove(i.id)}
                            className="text-ink-400 hover:text-tomato-500 transition-colors mr-1"
                            aria-label="حذف"
                          >
                            <FaTrashAlt className="text-xs" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form id="checkout-form" onSubmit={submit} className="space-y-4 pt-2">
                  <div className="grid grid-cols-2 gap-2 p-1 bg-paper rounded-xl border border-ink-900/10">
                    {[
                      { id: 'delivery', label: 'توصيل' },
                      { id: 'pickup', label: 'استلام من الفرع' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMode(m.id)}
                        className={`py-2.5 rounded-lg text-sm font-bold transition-colors ${
                          mode === m.id ? 'bg-ink-900 text-paper-100' : 'text-ink-700'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-ink-700 mb-1.5">الاسم</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="اسمك"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-ink-700 mb-1.5">رقم الموبايل</label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="01xxxxxxxxx"
                      dir="ltr"
                      className={`${inputClass} text-right`}
                    />
                  </div>
                  {mode === 'delivery' && (
                    <div>
                      <label className="block text-sm font-bold text-ink-700 mb-1.5">العنوان</label>
                      <input
                        required
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="المنطقة، الشارع، رقم العمارة"
                        className={inputClass}
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-bold text-ink-700 mb-1.5">ملاحظات (اختياري)</label>
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="مثال: بدون شطة"
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </form>
              )}

              {step === 'done' && (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="w-16 h-16 rounded-full bg-tomato-500 text-paper-100 flex items-center justify-center text-2xl mb-5"
                  >
                    <FaCheck />
                  </motion.span>
                  <p className="font-display text-2xl font-black text-ink-900 mb-2">تم استلام طلبك</p>
                  <p className="text-ink-600 text-sm mb-1">رقم الطلب</p>
                  <p className="font-latin text-xl text-tomato-500 mb-5" dir="ltr">{orderNo}</p>
                  <p className="text-ink-600 text-sm mb-6 max-w-xs">
                    هنكلمك على {brand.phone ? 'موبايلك' : ''} لتأكيد الطلب. شكرًا لاختيارك {brand.nameAr}!
                  </p>
                  <button
                    onClick={close}
                    className="px-8 py-3 rounded-full bg-tomato-500 text-paper-100 font-bold"
                  >
                    تمام
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            {step !== 'done' && items.length > 0 && (
              <div className="border-t border-ink-900/10 px-6 py-5 bg-paper-100">
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between text-ink-600">
                    <span>الإجمالي الفرعي</span>
                    <span dir="ltr" className="font-bold">{subtotal} {brand.currency}</span>
                  </div>
                  <div className="flex justify-between text-ink-600">
                    <span>{mode === 'delivery' ? 'التوصيل' : 'استلام'}</span>
                    <span dir="ltr" className="font-bold">{fee} {brand.currency}</span>
                  </div>
                  <div className="flex justify-between text-ink-900 font-display text-lg font-black pt-2 border-t border-ink-900/10">
                    <span>الإجمالي</span>
                    <span dir="ltr">{total} {brand.currency}</span>
                  </div>
                </div>

                {belowMin && (
                  <p className="text-xs text-tomato-600 bg-tomato-500/10 rounded-lg px-3 py-2 mb-3 font-bold">
                    الحد الأدنى للطلب {brand.minOrder} {brand.currency}
                  </p>
                )}

                {step === 'cart' ? (
                  <button
                    disabled={belowMin}
                    onClick={() => setStep('checkout')}
                    className="w-full py-4 rounded-xl bg-tomato-500 text-paper-100 font-bold text-lg hover:bg-tomato-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    إتمام الطلب
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="w-full py-4 rounded-xl bg-tomato-500 text-paper-100 font-bold text-lg hover:bg-tomato-600 transition-colors"
                  >
                    تأكيد الطلب · {total} {brand.currency}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
