/**
 * مصدر الحقيقة الواحد للبراند والمحتوى.
 * عدّل هنا فقط لتغيير البراند أو المنيو بالكامل.
 */

export const brand = {
  name: 'EMBER',
  nameAr: 'جمر',
  taglineAr: 'مطبخ على النار',
  taglineEn: 'Fire Kitchen',
  since: '2019',
  currency: 'ج.م',
  phone: '0100 000 0000',
  whatsapp: '201000000000',
  address: '١٤ شارع النيل، الزمالك — القاهرة',
  hours: 'يوميًا · ١٢ ظهرًا — ١ صباحًا',
  deliveryFee: 25,
  minOrder: 120,
  social: [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'TikTok', href: '#' },
  ],
};

export const nav = [
  { name: 'المنيو', to: 'menu' },
  { name: 'المعرض', to: 'gallery' },
  { name: 'آراء الضيوف', to: 'reviews' },
  { name: 'تواصل', to: 'contact' },
];

export const hero = {
  title: ['نار', 'دخان'],
  slogan: 'طعم الجمر الأصلي — من قلب النار لطبقك.',
  cta: 'اطلب الآن',
  cta2: 'شوف المنيو',
  image: '/images/food/grill.jpg',
};

export const menu = {
  kicker: 'المنيو',
  title: 'اختار أكل',
  titleAccent: 'واطلبه',
  categories: [
    { id: 'mezza', name: 'مقبلات', en: 'Mezza' },
    { id: 'grill', name: 'على الجمر', en: 'Grill' },
    { id: 'mains', name: 'أطباق رئيسية', en: 'Mains' },
    { id: 'dessert', name: 'حلويات', en: 'Sweets' },
  ],
  items: {
    mezza: [
      { id: 1, name: 'فول وطعمية بلدي', price: 35, img: '/images/food/falafel.jpg' },
      { id: 2, name: 'شوربة العدس', price: 45, img: '/images/food/soup.jpg' },
      { id: 3, name: 'حمّص بالطحينة', price: 50, img: '/images/food/foul.jpg' },
      { id: 4, name: 'محشي ورق عنب', price: 120, img: '/images/food/mahshi.jpg', tag: 'الأشهر' },
    ],
    grill: [
      { id: 5, name: 'مشاوي مختلطة', price: 280, img: '/images/food/grill.jpg', tag: 'الأكثر طلبًا' },
      { id: 6, name: 'كفتة لحم', price: 165, img: '/images/kofta.jpg' },
      { id: 7, name: 'شاورما لحم', price: 95, img: '/images/food/shawarma.jpg', tag: 'الأكثر طلبًا' },
      { id: 8, name: 'سجق بلدي', price: 85, img: '/images/sausage.jpg' },
      { id: 9, name: 'كبدة إسكندراني', price: 75, img: '/images/food/kebda.jpg' },
    ],
    mains: [
      { id: 10, name: 'كشري الجمر', price: 70, img: '/images/koshari-tahrir.jpg', tag: 'الأكثر طلبًا' },
      { id: 11, name: 'ملوخية بالفراخ', price: 110, img: '/images/molokhia.jpg' },
      { id: 12, name: 'أرز بالمكسرات', price: 60, img: '/images/rice.jpg' },
      { id: 13, name: 'فطير مشلتت', price: 55, img: '/images/food/bread.jpg' },
    ],
    dessert: [
      { id: 14, name: 'كنافة قشطة', price: 65, img: '/images/food/kunafa.jpg', tag: 'الأكثر طلبًا' },
      { id: 15, name: 'أم علي', price: 60, img: '/images/food/ummali.jpg' },
      { id: 16, name: 'بسبوسة', price: 45, img: '/images/food/dessert.jpg' },
      { id: 17, name: 'حلويات مشكّلة', price: 80, img: '/images/sweets.jpg' },
    ],
  },
  popular: [5, 7, 10, 14],
};

export const gallery = {
  kicker: 'المعرض',
  title: 'من',
  titleAccent: 'المطبخ',
  items: [
    { image: '/images/food/grill.jpg', title: 'على الجمر' },
    { image: '/images/koshari-tahrir.jpg', title: 'كشري الجمر' },
    { image: '/images/food/shawarma.jpg', title: 'شاورما' },
    { image: '/images/food/kunafa.jpg', title: 'كنافة' },
    { image: '/images/food/mahshi.jpg', title: 'محشي' },
    { image: '/images/food/restaurant.jpg', title: 'جو المكان' },
    { image: '/images/kofta.jpg', title: 'كفتة' },
    { image: '/images/food/falafel.jpg', title: 'طعمية' },
    { image: '/images/sausage.jpg', title: 'سجق' },
    { image: '/images/food/bread.jpg', title: 'فطير' },
    { image: '/images/rice.jpg', title: 'أرز' },
    { image: '/images/food/ummali.jpg', title: 'أم علي' },
  ],
};

export const reviews = {
  kicker: 'آراء الضيوف',
  title: 'الناس',
  titleAccent: 'بتقول إيه',
  items: [
    { name: 'أحمد م.', area: 'الزمالك', text: 'أحسن مشاوي جربتها من زمان.', rating: 5 },
    { name: 'سارة ع.', area: 'التجمع', text: 'الجو حلو والأكل طازة، هنرجع تاني.', rating: 5 },
    { name: 'محمود س.', area: 'مدينة نصر', text: 'الكشري والكنافة تحفة، والتوصيل سريع.', rating: 5 },
  ],
};

export const loyalty = {
  kicker: 'نادي جمر',
  title: 'اطلب',
  titleAccent: 'واكسب',
  perks: [
    { t: 'نقاط على كل طلب', d: '١ جنيه = ١ نقطة' },
    { t: 'توصيل مجاني', d: 'للطلبات فوق ٣٠٠' },
    { t: 'طبق هدية', d: 'في عيد ميلادك' },
  ],
};

export const contact = {
  kicker: 'تواصل',
  title: 'اطلب',
  titleAccent: 'أو زورنا',
  info: [
    { label: 'العنوان', value: brand.address, icon: 'map' },
    { label: 'الهاتف', value: brand.phone, icon: 'phone' },
    { label: 'المواعيد', value: brand.hours, icon: 'clock' },
    { label: 'التوصيل', value: `داخل القاهرة · ${brand.deliveryFee} ${brand.currency}`, icon: 'truck' },
  ],
};

export const footer = {
  blurb: 'مطبخ على النار — مشاوي وأطباق طازة، توصيل لحد باب البيت.',
  links: ['المنيو', 'المعرض', 'آراء الضيوف', 'تواصل'],
};
