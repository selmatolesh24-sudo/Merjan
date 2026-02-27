import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { motion } from "framer-motion";

const translations = {
  RU: {
    checkout: "Оформление заказа",
    back: "Назад",
    billing: "Адрес доставки",
    payment: "Способ оплаты",
    fullName: "ФИО",
    email: "Email",
    phone: "Телефон",
    address: "Адрес",
    city: "Город",
    zipCode: "Почтовый индекс",
    creditCard: "Кредитная карта",
    bankTransfer: "Банковский перевод",
    paypal: "PayPal",
    cardNumber: "Номер карты",
    expiry: "Действительна до",
    cvv: "CVV",
    orderSummary: "Сводка заказа",
    subtotal: "Сумма",
    shipping: "Доставка",
    tax: "Налог",
    total: "Итого",
    placeOrder: "Оформить заказ",
    shippingFree: "Бесплатно",
    processing: "Обработка платежа...",
    success: "Заказ оформлен!",
    successMessage: "Спасибо за покупку. Ваш номер заказа: #",
    continueShop: "Продолжить покупки"
  },
  EN: {
    checkout: "Checkout",
    back: "Back",
    billing: "Shipping Address",
    payment: "Payment Method",
    fullName: "Full Name",
    email: "Email",
    phone: "Phone",
    address: "Address",
    city: "City",
    zipCode: "Zip Code",
    creditCard: "Credit Card",
    bankTransfer: "Bank Transfer",
    paypal: "PayPal",
    cardNumber: "Card Number",
    expiry: "Expires",
    cvv: "CVV",
    orderSummary: "Order Summary",
    subtotal: "Subtotal",
    shipping: "Shipping",
    tax: "Tax",
    total: "Total",
    placeOrder: "Place Order",
    shippingFree: "Free",
    processing: "Processing payment...",
    success: "Order Placed!",
    successMessage: "Thank you for your purchase. Your order number is: #",
    continueShop: "Continue Shopping"
  },
  TR: {
    checkout: "Ödeme",
    back: "Geri",
    billing: "Teslimat Adresi",
    payment: "Ödeme Yöntemi",
    fullName: "Ad Soyad",
    email: "E-posta",
    phone: "Telefon",
    address: "Adres",
    city: "Şehir",
    zipCode: "Posta Kodu",
    creditCard: "Kredi Kartı",
    bankTransfer: "Banka Transferi",
    paypal: "PayPal",
    cardNumber: "Kart Numarası",
    expiry: "Geçerlilik",
    cvv: "CVV",
    orderSummary: "Siparişin Özeti",
    subtotal: "Ara Toplam",
    shipping: "Kargo",
    tax: "Vergi",
    total: "Toplam",
    placeOrder: "Sipariş Ver",
    shippingFree: "Ücretsiz",
    processing: "Ödeme işleniyor...",
    success: "Sipariş Verildi!",
    successMessage: "Satın aldığınız için teşekkür ederiz. Sipariş numaranız: #",
    continueShop: "Alışverişe Devam Et"
  },
  KZ: {
    checkout: "Төленгіш",
    back: "Артқа",
    billing: "Жеткізу мекенжайы",
    payment: "Төлемді қоршеген әдісі",
    fullName: "Толық ат-жөнегі",
    email: "Email",
    phone: "Телефон",
    address: "Мекен-жай",
    city: "Қала",
    zipCode: "Жеткізу индексі",
    creditCard: "Кредиттік карта",
    bankTransfer: "Банк аудармасы",
    paypal: "PayPal",
    cardNumber: "Карта нөмері",
    expiry: "Жарамдылығы",
    cvv: "CVV",
    orderSummary: "Тапсырысының қысқаша мәліметі",
    subtotal: "Аралық сумма",
    shipping: "Жеткізу",
    tax: "Салық",
    total: "Барлығы",
    placeOrder: "Тапсырыс беру",
    shippingFree: "Ақысыз",
    processing: "Төлем өңделуде...",
    success: "Тапсырыс берілді!",
    successMessage: "Сатып алуына рахмет. Сіздің тапсырысынының нөмері: #",
    continueShop: "Сатып алуды жалғастыру"
  }
};

type PaymentMethod = "card" | "transfer" | "paypal";

interface CheckoutProps {
  items: any[];
  total: number;
  lang: keyof typeof translations;
  onBack: () => void;
}

export default function Checkout({ items, total, lang, onBack }: CheckoutProps) {
  const t = translations[lang];
  const [step, setStep] = useState<"info" | "payment" | "success">("info");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
    expiry: "",
    cvv: ""
  });

  const shipping = total > 50 ? 0 : 5.99;
  const tax = total * 0.1;
  const finalTotal = total + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    // Имитация обработки платежа
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStep("success");
    setIsProcessing(false);
  };

  const handleContinueShopping = () => {
    onBack();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-12 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          className="mb-12 flex items-center gap-4"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <motion.button
            onClick={handleContinueShopping}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft size={24} />
          </motion.button>
          <h1 className="text-4xl font-black text-white">{t.checkout}</h1>
        </motion.div>

        {step === "success" ? (
          <motion.div
            className="flex justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Card className="w-full max-w-md bg-white shadow-2xl border-0">
              <CardContent className="pt-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                >
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check size={40} className="text-white" />
                  </div>
                </motion.div>
                <h2 className="text-3xl font-bold mb-4 text-slate-900">{t.success}</h2>
                <p className="text-gray-600 mb-8">
                  {t.successMessage}
                  <span className="font-bold text-blue-600">#2024-{Math.floor(Math.random() * 10000)}</span>
                </p>
                <motion.button
                  onClick={handleContinueShopping}
                  className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg font-bold text-white rounded-xl transition"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t.continueShop}
                </motion.button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <motion.div
              className="md:col-span-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {step === "info" && (
                <motion.div variants={itemVariants} className="space-y-6">
                  {/* Billing Info */}
                  <Card className="bg-white/10 border-white/20 backdrop-blur">
                    <CardHeader>
                      <CardTitle className="text-white">{t.billing}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="fullName"
                          placeholder={t.fullName}
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className="px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                          type="email"
                          name="email"
                          placeholder={t.email}
                          value={formData.email}
                          onChange={handleInputChange}
                          className="px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <input
                          type="tel"
                          name="phone"
                          placeholder={t.phone}
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                          type="text"
                          name="address"
                          placeholder={t.address}
                          value={formData.address}
                          onChange={handleInputChange}
                          className="px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="city"
                          placeholder={t.city}
                          value={formData.city}
                          onChange={handleInputChange}
                          className="px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                          type="text"
                          name="zipCode"
                          placeholder={t.zipCode}
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          className="px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Payment Method */}
                  <Card className="bg-white/10 border-white/20 backdrop-blur">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Lock size={20} /> {t.payment}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { id: "card", label: t.creditCard },
                        { id: "transfer", label: t.bankTransfer },
                        { id: "paypal", label: t.paypal }
                      ].map(method => (
                        <motion.label
                          key={method.id}
                          className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            paymentMethod === method.id
                              ? "bg-blue-500/20 border-blue-500"
                              : "bg-white/5 border-white/20 hover:border-white/40"
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={method.id}
                            checked={paymentMethod === method.id as PaymentMethod}
                            onChange={() => setPaymentMethod(method.id as PaymentMethod)}
                            className="w-5 h-5"
                          />
                          <span className="text-white font-semibold">{method.label}</span>
                        </motion.label>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Card Details (if credit card selected) */}
                  {paymentMethod === "card" && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <Card className="bg-white/10 border-white/20 backdrop-blur">
                        <CardHeader>
                          <CardTitle className="text-white">{t.creditCard}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <input
                            type="text"
                            name="cardNumber"
                            placeholder={t.cardNumber}
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <div className="grid grid-cols-2 gap-4">
                            <input
                              type="text"
                              name="expiry"
                              placeholder={t.expiry}
                              value={formData.expiry}
                              onChange={handleInputChange}
                              className="px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <input
                              type="text"
                              name="cvv"
                              placeholder={t.cvv}
                              value={formData.cvv}
                              onChange={handleInputChange}
                              className="px-4 py-3 rounded-lg bg-white/90 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <button
                      onClick={handlePayment}
                      disabled={isProcessing}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 py-6 text-lg font-bold text-white rounded-xl disabled:opacity-50 transition"
                    >
                      {isProcessing ? t.processing : t.placeOrder}
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>

            {/* Order Summary */}
            <motion.div variants={itemVariants} initial="hidden" animate="visible">
              <Card className="sticky top-4 bg-white/10 border-white/20 backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-white">{t.orderSummary}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Order Items */}
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {items.map(item => (
                      <motion.div
                        key={item.id}
                        className="flex justify-between text-white/80"
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                      >
                        <div className="text-sm">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs">Qty: {item.q}</p>
                        </div>
                        <p className="font-bold">${(item.price * item.q).toFixed(2)}</p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="border-t border-white/20 pt-4 space-y-3">
                    <motion.div className="flex justify-between text-white/80">
                      <span>{t.subtotal}</span>
                      <span>${total.toFixed(2)}</span>
                    </motion.div>
                    <motion.div className="flex justify-between text-white/80">
                      <span>{t.shipping}</span>
                      <span className={shipping === 0 ? "text-green-400 font-bold" : ""}>
                        {shipping === 0 ? t.shippingFree : `$${shipping.toFixed(2)}`}
                      </span>
                    </motion.div>
                    <motion.div className="flex justify-between text-white/80">
                      <span>{t.tax}</span>
                      <span>${tax.toFixed(2)}</span>
                    </motion.div>
                    <div className="border-t border-white/20 pt-3 flex justify-between text-xl font-black text-white">
                      <span>{t.total}</span>
                      <span className="text-blue-400">${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
