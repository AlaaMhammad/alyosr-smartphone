import { Link } from "react-router";
import { Phone, Mail, MapPin, Send, Clock, TrendingUp } from "lucide-react";
import { useState } from "react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store in localStorage (in real app, this would be sent to a server)
    const messages = JSON.parse(localStorage.getItem("contact_messages") || "[]");
    messages.push({
      ...formData,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem("contact_messages", JSON.stringify(messages));
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 rounded-xl flex items-center justify-center">
                <span className="text-xl">📱</span>
              </div>
              <div>
                <h1 className="font-bold text-gray-900">ALYOSR SMARTPHONE</h1>
                <p className="text-xs text-green-700">إصلاح الهواتف المحترف</p>
              </div>
            </Link>

            <div className="flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-green-800 font-medium transition-colors">
                الرئيسية
              </Link>
              <Link to="/blog" className="text-gray-700 hover:text-green-800 font-medium transition-colors">
                المدونة
              </Link>
              <Link
                to="/login"
                className="bg-gradient-to-r from-green-950 via-green-800 to-yellow-600 text-white px-6 py-2 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">تواصل معنا</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              نحن هنا للإجابة على جميع استفساراتك ومساعدتك في إصلاح هاتفك
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">معلومات الاتصال</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                تواصل معنا عبر أي من القنوات التالية. فريقنا متاح لخدمتك على مدار الساعة.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-green-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">الهاتف</h3>
                    <p className="text-gray-600">800-ALYOSR (259677)</p>
                    <p className="text-sm text-gray-500">متاح 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-green-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600">support@alyosrsmartphone.shop</p>
                    <p className="text-sm text-gray-500">نرد خلال 24 ساعة</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-green-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">العنوان</h3>
                    <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                    <p className="text-sm text-gray-500">شارع الملك فهد</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-green-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">ساعات العمل</h3>
                    <p className="text-gray-600">السبت - الخميس: 9 صباحاً - 10 مساءً</p>
                    <p className="text-gray-600">الجمعة: 2 مساءً - 10 مساءً</p>
                    <p className="text-sm text-green-700 font-medium mt-1">خدمة الطوارئ 24/7</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 bg-gray-200 rounded-2xl h-64 flex items-center justify-center">
                <MapPin className="w-12 h-12 text-gray-400" />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">أرسل رسالة</h2>
                
                {submitted ? (
                  <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-900" />
                    </div>
                    <h3 className="text-xl font-bold text-green-900 mb-2">تم إرسال رسالتك بنجاح!</h3>
                    <p className="text-gray-600">سنتواصل معك في أقرب وقت ممكن</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">الاسم الكامل *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">البريد الإلكتروني *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
                        placeholder="example@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">رقم الجوال *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
                        placeholder="05xxxxxxxx"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">الموضوع *</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors"
                      >
                        <option value="">اختر الموضوع</option>
                        <option value="repair">استفسار عن الإصلاح</option>
                        <option value="booking">الحجز والمواعيد</option>
                        <option value="pricing">الأسعار والعروض</option>
                        <option value="warranty">الضمان</option>
                        <option value="complaint">شكوى</option>
                        <option value="other">آخر</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">الرسالة *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none transition-colors resize-none"
                        placeholder="اكتب رسالتك هنا..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-green-950 via-green-800 to-yellow-600 text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      <span>إرسال الرسالة</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Partner CTA */}
      <section className="py-16 bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">هل تريد تطبيق مشابه لمشروعك؟</h2>
          <p className="text-xl text-green-100 mb-6">
            تواصل مع Hoska Dev لبناء تطبيق احترافي يناسب احتياجاتك
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-green-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all"
          >
            <TrendingUp className="w-6 h-6" />
            زيارة موقع Hoska Dev
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2026 ALYOSR SMARTPHONE. جميع الحقوق محفوظة. | تطوير:{" "}
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
