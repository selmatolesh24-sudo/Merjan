import { Card, CardContent } from "../components/ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../components/ui/sheet";
import { ShoppingCart, Mountain, Phone, Mail, MapPin, Trash2, Leaf, Zap, Heart, Globe, ChevronDown, Check, Minus, Plus } from "lucide-react";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Checkout from "./Checkout";

// 1. ЕДИНЫЙ СЛОВАРЬ ПЕРЕВОДОВ
const translations = {
  RU: {
    nav: { home: "Главная", catalog: "Каталог", about: "О нас", contact: "Контакты" },
    hero: { title1: "Альпийская", title2: "Чистота", subtitle: "Бытовая химия MERJAN: профессиональное качество, вдохновленное чистотой горных вершин." },
    about: {
      title: "С заботой о самом важном",
      p1: { t: "Семейное наследие", d: "На протяжении поколений MERJAN посвящена комфорту дома и благополучию семьи. Каждая формула создана с любовью, обеспечивая нежный уход, который заслуживает ваша семья." },
      p2: { t: "Технологии Matik", d: "Наши запатентованные формулы Matik и Pro обеспечивают профессиональную глубокую чистку. Разработаны для превосходного удаления пятен и защиты тканей при любой температуре воды." },
      p3: { t: "Эко-ответственность", d: "100% биоразлагаемые ингредиенты и формулы без фосфатов. Мы обязуемся защищать окружающую среду и здоровье вашей семьи с каждой стиркой." }
    },
    cart: { title: "Ваша корзина", empty: "Корзина пуста", subtotal: "Сумма", total: "Итого", checkout: "Оформить заказ", add: "Купить" },
    products: [
      { id: 1, name: "MERJAN MATIK - Для Белого", cat: "Стиральный порошок", desc: "Технология Active Fresh для идеальной белизны. Бережная стирка.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/xoymLBEEkmBbMJRh.webp", price: 12.99 },
      { id: 2, name: "MERJAN MATIK - Для Цветного", cat: "Стиральный порошок", desc: "Сохраняет яркость красок. Глубокое очищение волокон ткани.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/aPCiAXGguitMqHuZ.webp", price: 12.99 },
      { id: 3, name: "MERJAN - Ручная стирка", cat: "Порошок для рук", desc: "Специальная формула. Защита кожи рук и чистота вещей.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/nogwUDkuDnLJHLEg.webp", price: 5.99 },
      { id: 4, name: "MERJAN Liquid - Белое", cat: "Жидкое средство", desc: "Глубокая очистка и сохранение структуры белой ткани.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/kCbMFeQKzeYqLUqT.webp", price: 8.99 }
    ]
  },
  EN: {
    nav: { home: "Home", catalog: "Catalog", about: "About", contact: "Contact" },
    hero: { title1: "Alpine", title2: "Purity", subtitle: "MERJAN chemicals: professional quality inspired by mountain peaks." },
    about: {
      title: "Caring for What Matters",
      p1: { t: "Family Heritage", d: "For generations, MERJAN has been dedicated to home comfort and family well-being. Every formula is crafted with love, ensuring your loved ones experience the gentle care they deserve." },
      p2: { t: "Matik Tech", d: "Our proprietary Matik and Pro formulas deliver professional-grade deep cleaning. Engineered for superior stain removal and fabric protection at any water temperature." },
      p3: { t: "Eco-Friendly", d: "100% biodegradable ingredients and phosphate-free formulas. We're committed to protecting the environment and the health of your family, one wash at a time." }
    },
    cart: { title: "Your Cart", empty: "Cart is empty", subtotal: "Subtotal", total: "Total", checkout: "Checkout", add: "Buy" },
    products: [
      { id: 1, name: "MERJAN MATIK - White", cat: "Washing Powder", desc: "Active Fresh technology for perfect whiteness.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/xoymLBEEkmBbMJRh.webp", price: 12.99 },
      { id: 2, name: "MERJAN MATIK - Color", cat: "Washing Powder", desc: "Preserves color brightness. Deep fiber cleaning.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/aPCiAXGguitMqHuZ.webp", price: 12.99 },
      { id: 3, name: "MERJAN - Hand Wash", cat: "Hand Powder", desc: "Special formula. Protects skin and cleans deeply.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/nogwUDkuDnLJHLEg.webp", price: 5.99 },
      { id: 4, name: "MERJAN Liquid - White", cat: "Liquid Detergent", desc: "Deep cleaning for white fabric structures.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/kCbMFeQKzeYqLUqT.webp", price: 8.99 }
    ]
  },
  TR: {
    nav: { home: "Anasayfa", catalog: "Katalog", about: "Hakkımızda", contact: "İletişim" },
    hero: { title1: "Alp", title2: "Tazeliği", subtitle: "MERJAN: Dağ zirvelerinden ilham alan profesyonel temizlik." },
    about: {
      title: "En Önemli Şeye Önem Veriyoruz",
      p1: { t: "Aile Mirası", d: "Nesiller boyunca MERJAN, ev konforu ve aile refahına adanmıştır. Her formül sevgiyle hazırlanır, ailenizin hak ettiği nazik bakımı sağlar." },
      p2: { t: "Matik Teknolojisi", d: "Patentli Matik ve Pro formüllerimiz profesyonel düzeyde derin temizlik sağlar. Her su sıcaklığında üstün leke giderme ve kumaş koruması için tasarlanmıştır." },
      p3: { t: "Eko-Sorumluluk", d: "%100 biyolojik olarak parçalanabilir bileşenler ve fosfatsız formüller. Çevreyi ve ailenizin sağlığını her yıkamada korumaya kararlıyız." }
    },
    cart: { title: "Sepetiniz", empty: "Sepet boş", subtotal: "Ara Toplam", total: "Toplam", checkout: "Satın Al", add: "Ekle" },
    products: [
      { id: 1, name: "MERJAN MATIK - Beyaz", cat: "Toz Deterjan", desc: "Mükemmel beyazlık için Active Fresh teknolojisi.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/xoymLBEEkmBbMJRh.webp", price: 12.99 },
      { id: 2, name: "MERJAN MATIK - Renkli", cat: "Toz Deterjan", desc: "Renk canlılığını korur. Derinlemesine temizlik.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/aPCiAXGguitMqHuZ.webp", price: 12.99 },
      { id: 3, name: "MERJAN - Elde Yıkama", cat: "Elde Yıkama", desc: "Özel formül. Cildi korur ve temizler.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/nogwUDkuDnLJHLEg.webp", price: 5.99 },
      { id: 4, name: "MERJAN Liquid - Beyaz", cat: "Sıvı Deterjan", desc: "Beyaz dokuların derinlemesine temizliği.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/kCbMFeQKzeYqLUqT.webp", price: 8.99 }
    ]
  },
  KZ: {
    nav: { home: "Басты бет", catalog: "Каталог", about: "Біз туралы", contact: "Контактілер" },
    hero: { title1: "Альпі", title2: "Тазалығы", subtitle: "MERJAN: тау шыңдарының тазалығынан шабыт алған кәсіби сапа." },
    about: {
      title: "Маңызды нәрсеге қамқорлық",
      p1: { t: "Отбасылық мұра", d: "Ұрпақтар бойы MERJAN үй ынамдылығы мен отбасы сәтіне арналған. Әрбір формула махаббатпен құрылған, сіздің отбасыңыз сұрайтын ұқыпты күтімді қамтамасыз етеді." },
      p2: { t: "Matik технологиясы", d: "Біздің патенттелген Matik және Pro формулалары кәсіби деңгейде терең тазалау қамтамасыз етеді. Кез келген су температурасында жоғары дәрежелі дақ өндіру және тіндерді қорғау үшін инженерленген." },
      p3: { t: "Эко-жауапкершілік", d: "100% биологиялық ыдырайтын ингредиенттер және фосфатсыз формулалар. Біз әрбір жуынуда ортаны және сіздің отбасыңыздың денсаулығын қорғауға міндеттемелі.." }
    },
    cart: { title: "Себетіңіз", empty: "Себет бос", subtotal: "Аралық сумма", total: "Жиыны", checkout: "Тапсырыс беру", add: "Сатып алу" },
    products: [
      { id: 1, name: "MERJAN MATIK - Ақ түсті", cat: "Ұнтақ", desc: "Мінсіз ақтыққа арналған Active Fresh технологиясы.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/xoymLBEEkmBbMJRh.webp", price: 12.99 },
      { id: 2, name: "MERJAN MATIK - Түрлі түсті", cat: "Ұнтақ", desc: "Түстердің қанықтылығын сақтайды. Терең тазарту.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/aPCiAXGguitMqHuZ.webp", price: 12.99 },
      { id: 3, name: "MERJAN - Қолмен жуу", cat: "Қол ұнтағы", desc: "Арнайы формула. Теріні қорғайды және тазалайды.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/nogwUDkuDnLJHLEg.webp", price: 5.99 },
      { id: 4, name: "MERJAN Liquid - Ақ түсті", cat: "Сұйық құрал", desc: "Ақ матаның құрылымын сақтайды және тазалайды.", img: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663359045403/kCbMFeQKzeYqLUqT.webp", price: 8.99 }
    ]
  }
};

export default function Home() {
  const [lang, setLang] = useState<keyof typeof translations>("RU");
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const t = translations[lang];
  const languages = ["RU", "EN", "TR", "KZ"] as const;

  // Функции корзины
  const addToCart = (productId: number) => {
    const product = t.products.find(p => p.id === productId);
    const existing = cartItems.find(item => item.id === productId);
    if (existing) {
      setCartItems(cartItems.map(item => item.id === productId ? { ...item, q: item.q + 1 } : item));
    } else {
      setCartItems([...cartItems, { ...product, q: 1 }]);
    }
  };

  const removeFromCart = (productId: number) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, newQ: number) => {
    if (newQ <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item => item.id === productId ? { ...item, q: newQ } : item));
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.q, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.q, 0);

  const handleCheckout = () => {
    setIsDrawerOpen(false);
    setTimeout(() => setIsCheckout(true), 300);
  };

  const handleBackFromCheckout = () => {
    setIsCheckout(false);
  };

  if (isCheckout) {
    return <Checkout items={cartItems} total={cartTotal} lang={lang} onBack={handleBackFromCheckout} />;
  }

  return (
    <div className="min-h-screen bg-white font-['Inter'] overflow-x-hidden">
      {/* HEADER */}
      <motion.header 
        className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-2 md:gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <Mountain className="text-blue-600 w-7 md:w-8 h-7 md:h-8" />
            <span className="text-xl md:text-2xl font-black tracking-tighter text-slate-900">MERJAN</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-8 text-sm font-semibold uppercase tracking-widest">
            {[
              { href: "#home", label: t.nav.home },
              { href: "#about", label: t.nav.about },
              { href: "#products", label: t.nav.catalog },
              { href: "#contact", label: t.nav.contact }
            ].map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="text-slate-700 hover:text-blue-600 transition relative group"
                whileHover={{ scale: 1.05 }}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            {/* Language Selector with Dropdown */}
            <div ref={langRef} className="relative">
              <motion.button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="flex items-center gap-2 px-3 py-2 rounded-full bg-gradient-to-r from-slate-100 to-slate-50 hover:from-slate-200 hover:to-slate-100 transition border border-slate-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Globe size={16} className="text-blue-600" />
                <span className="text-xs font-bold text-slate-700">{lang}</span>
                <motion.div
                  animate={{ rotate: showLangDropdown ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={12} className="text-slate-600" />
                </motion.div>
              </motion.button>

              {/* Language Dropdown */}
              <AnimatePresence>
                {showLangDropdown && (
                  <motion.div
                    className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden z-50 min-w-max"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {languages.map((lng) => (
                      <motion.button
                        key={lng}
                        onClick={() => {
                          setLang(lng);
                          setShowLangDropdown(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm font-semibold transition ${
                          lang === lng
                            ? "bg-blue-500 text-white"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                        whileHover={{ x: 5 }}
                      >
                        <span className="flex items-center gap-2">
                          {lng}
                          {lang === lng && <Check size={16} />}
                        </span>
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart Button */}
            <motion.button
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-2 md:p-2.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white transition shadow-lg hover:shadow-blue-500/30"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart size={20} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", duration: 0.3 }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* HERO SECTION */}
      <section id="home" className="relative h-screen md:h-[120vh] flex items-center justify-start overflow-hidden pt-20 md:pt-16">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover" />
          <motion.div 
            className="absolute inset-0 bg-white/40 backdrop-blur-[1px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            className="max-w-2xl bg-white/50 p-6 md:p-10 lg:p-12 rounded-2xl md:rounded-3xl backdrop-blur-lg border border-white/60 shadow-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-4 md:mb-6 leading-tight"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {t.hero.title1} <br/>
              <motion.span 
                className="text-blue-600 inline-block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {t.hero.title2}
              </motion.span>
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-slate-800 mb-6 md:mb-8 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {t.hero.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.button
                onClick={() => window.location.href='#products'}
                className="rounded-full px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 font-bold text-white shadow-lg hover:shadow-blue-600/40 transition text-base md:text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t.nav.catalog}
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT / PILLARS */}
      <motion.section 
        id="about" 
        className="py-16 md:py-24 bg-white"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-12 md:mb-16 italic text-center text-slate-900"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {t.about.title}
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6 md:gap-12">
            {[
              { icon: Heart, color: "text-red-500", p: t.about.p1, delay: 0 },
              { icon: Zap, color: "text-blue-600", p: t.about.p2, delay: 0.2 },
              { icon: Leaf, color: "text-green-600", p: t.about.p3, delay: 0.4 }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: item.delay }}
                viewport={{ once: true }}
              >
                <Card className="p-6 md:p-8 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl md:rounded-3xl border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105">
                  <motion.div whileHover={{ scale: 1.2, rotate: 10 }}>
                    <item.icon className={`w-12 md:w-16 h-12 md:h-16 ${item.color} mx-auto mb-6`} />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold mb-4 text-slate-900">{item.p.t}</h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">{item.p.d}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CATALOG */}
      <motion.section 
        id="products" 
        className="py-16 md:py-24 bg-gradient-to-br from-slate-50 via-white to-slate-50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 uppercase tracking-tighter text-slate-900"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {t.nav.catalog}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {t.products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all rounded-2xl md:rounded-3xl overflow-hidden h-full flex flex-col group">
                  <motion.div 
                    className="aspect-square bg-white p-4 md:p-6 overflow-hidden relative"
                    whileHover={{ scale: 1.05 }}
                  >
                    <img 
                      src={product.img} 
                      alt={product.name} 
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={false}
                    />
                  </motion.div>
                  <CardContent className="p-4 md:p-6 flex-1 flex flex-col">
                    <p className="text-xs text-blue-600 font-bold mb-2 uppercase tracking-widest">{product.cat}</p>
                    <h3 className="text-base md:text-lg font-bold mb-2 text-slate-900">{product.name}</h3>
                    <p className="text-gray-500 text-sm mb-4 h-12 line-clamp-2 flex-1">{product.desc}</p>
                    <div className="flex items-center justify-between gap-4 mt-auto">
                      <span className="text-lg md:text-xl font-black text-blue-600">${product.price}</span>
                      <motion.button
                        onClick={() => addToCart(product.id)}
                        className="rounded-full bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white px-4 md:px-5 py-2 font-semibold text-sm transition shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {t.cart.add}
                      </motion.button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FOOTER */}
      <motion.footer 
        id="contact" 
        className="bg-gradient-to-b from-slate-900 via-slate-950 to-black text-white py-12 md:py-24"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-6 md:mb-8">
              <Mountain className="w-7 md:w-8 h-7 md:h-8 text-blue-400" />
              <span className="text-2xl md:text-3xl font-black">MERJAN</span>
            </div>
            <p className="text-slate-400 text-sm md:text-base">Premium household care from the heart of the mountains.</p>
          </motion.div>
          
          <motion.div 
            className="space-y-4 md:space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {[
              { icon: Phone, text: "+90 XXX XXX XX XX" },
              { icon: Mail, text: "info@merjan.com" },
              { icon: MapPin, text: "Turkey / Global" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-center gap-4 group"
                whileHover={{ x: 10 }}
              >
                <item.icon className="text-blue-400 flex-shrink-0 w-5 h-5" />
                <span className="text-slate-300 group-hover:text-white transition text-sm md:text-base">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="text-right"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg md:text-xl font-bold mb-4">MERJAN 2026</h4>
            <p className="text-slate-500 text-sm md:text-base">All rights reserved.</p>
          </motion.div>
        </div>
      </motion.footer>

      {/* DRAWER / CART */}
      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <SheetContent side="right" className="w-full sm:w-[450px] bg-gradient-to-b from-slate-50 to-white p-0 flex flex-col">
          <SheetHeader className="px-6 pt-6 pb-4 border-b bg-white">
            <SheetTitle className="text-2xl font-black text-slate-900">{t.cart.title}</SheetTitle>
          </SheetHeader>
          <div className="flex-1 flex flex-col overflow-hidden">
            {cartItems.length === 0 ? (
              <motion.div 
                className="flex-1 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="text-center">
                  <motion.div
                    className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ShoppingCart size={32} className="text-slate-400" />
                  </motion.div>
                  <p className="text-slate-400 text-lg font-semibold">{t.cart.empty}</p>
                </div>
              </motion.div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                  <AnimatePresence mode="popLayout">
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -20, scale: 0.9 }}
                        className="flex gap-4 pb-4 border-b items-start group"
                      >
                        <motion.img 
                          src={item.img} 
                          className="w-20 h-20 object-contain bg-slate-50 rounded-xl flex-shrink-0"
                          whileHover={{ scale: 1.1 }}
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-sm text-slate-900 mb-1">{item.name}</h4>
                          <p className="text-xs text-slate-500 mb-3">${item.price}</p>
                          <div className="flex items-center gap-2">
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.q - 1)}
                              className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 transition"
                              whileTap={{ scale: 0.85 }}
                            >
                              <Minus size={14} className="text-slate-600" />
                            </motion.button>
                            <span className="font-bold text-sm w-6 text-center">{item.q}</span>
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.q + 1)}
                              className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 transition"
                              whileTap={{ scale: 0.85 }}
                            >
                              <Plus size={14} className="text-slate-600" />
                            </motion.button>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-bold text-blue-600 text-sm">${(item.price * item.q).toFixed(2)}</p>
                          <motion.button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-600 mt-2 p-1 hover:bg-red-50 rounded transition"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Trash2 size={16} />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <motion.div 
                  className="bg-white border-t px-6 py-6 space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between text-slate-600 text-sm">
                      <span>{t.cart.subtotal}</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600 text-sm">
                      <span>{t.cart.total}</span>
                      <span className="font-bold text-lg text-blue-600">${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <motion.button
                    onClick={handleCheckout}
                    className="w-full py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-blue-600/30 transition"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t.cart.checkout}
                  </motion.button>
                </motion.div>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}