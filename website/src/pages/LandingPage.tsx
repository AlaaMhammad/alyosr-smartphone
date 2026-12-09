import { Link } from "react-router";
import { 
  Smartphone, 
  Battery, 
  Wrench, 
  Settings, 
  Zap,
  CheckCircle,
  Star,
  Download,
  ArrowLeft,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Award,
  Users,
  TrendingUp
} from "lucide-react";
import { useState } from "react";

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      icon: Smartphone,
      title: "إصلاح الشاشات",
      description: "استبدال وإصلاح شاشات جميع أنواع الهواتف بقطع غيار أصلية",
      time: "30-60 دقيقة",
      price: "من 150 ريال"
    },
    {
      icon: Battery,
      title: "استبدال البطاريات",
      description: "بطاريات أصلية مع ضمان 6 أشهر لجميع أنواع الهواتف",
      time: "20-40 دقيقة",
      price: "من 100 ريال"
    },
    {
      icon: Settings,
      title: "إصلاح البرمجيات",
      description: "حل مشاكل النظام، التحديثات، وإزالة الفيروسات",
      time: "45-90 دقيقة",
      price: "من 80 ريال"
    },
    {
      icon: Wrench,
      title: "إصلاح الأجهزة",
      description: "إصلاح المكونات الداخلية والأعطال الإلكترونية",
      time: "60-120 دقيقة",
      price: "من 120 ريال"
    },
    {
      icon: Zap,
      title: "خدمة الطوارئ",
      description: "خدمة سريعة متاحة 24/7 لإصلاح الأعطال العاجلة",
      time: "فوري",
      price: "من 200 ريال"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "قطع غيار أصلية",
      description: "نستخدم فقط قطع غيار أصلية 100% مع ضمان الجودة"
    },
    {
      icon: Award,
      title: "فنيون معتمدون",
      description: "فريق من الخبراء المعتمدين في إصلاح جميع أنواع الهواتف"
    },
    {
      icon: Clock,
      title: "إصلاح سريع",
      description: "معظم الإصلاحات تتم في نفس اليوم بأعلى جودة"
    },
    {
      icon: CheckCircle,
      title: "ضمان شامل",
      description: "ضمان يصل إلى 6 أشهر على جميع الإصلاحات"
    }
  ];

  const testimonials = [
    {
      name: "أحمد العتيبي",
      rating: 5,
      comment: "خدمة ممتازة! تم إصلاح شاشة هاتفي في أقل من ساعة والنتيجة رائ��ة. فريق محترف وأسعار معقولة.",
      service: "إصلاح الشاشات",
      date: "منذ أسبوعين"
    },
    {
      name: "فاطمة السالم",
      rating: 5,
      comment: "استبدلت بطارية هاتفي القديم وأصبح كالجديد! الفنيون محترفون جداً والضمان رائع.",
      service: "استبدال البطاريات",
      date: "منذ شهر"
    },
    {
      name: "محمد الشهري",
      rating: 5,
      comment: "تعامل راقي واحترافية عالية. أنصح الجميع بالتعامل معهم. حلوا مشكلة برمجية معقدة بسرعة.",
      service: "إصلاح البرمجيات",
      date: "منذ 3 أيام"
    },
    {
      name: "نورة القحطاني",
      rating: 5,
      comment: "أفضل مركز إصلاح هواتف جربته! السعر مناسب والجودة عالية. شكراً لكم!",
      service: "إصلاح الأجهزة",
      date: "منذ أسبوع"
    }
  ];

  const stats = [
    { number: "10,000+", label: "عميل سعيد" },
    { number: "15,000+", label: "جهاز تم إصلاحه" },
    { number: "98%", label: "نسبة الرضا" },
    { number: "24/7", label: "دعم متواصل" }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 rounded-xl flex items-center justify-center">
                <span className="text-xl">📱</span>
              </div>
              <div>
                <h1 className="font-bold text-gray-900">ALYOSR SMARTPHONE</h1>
                <p className="text-xs text-green-700">إصلاح الهواتف المحترف</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#services" className="text-gray-700 hover:text-green-800 font-medium transition-colors">
                الخدمات
              </a>
              <a href="#features" className="text-gray-700 hover:text-green-800 font-medium transition-colors">
                المميزات
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-green-800 font-medium transition-colors">
                آراء العملاء
              </a>
              <Link to="/blog" className="text-gray-700 hover:text-green-800 font-medium transition-colors">
                المدونة
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-green-800 font-medium transition-colors">
                تواصل معنا
              </Link>
              <Link
                to="/login"
                className="bg-gradient-to-r from-green-950 via-green-800 to-yellow-600 text-white px-6 py-2 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                دخول التطبيق
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col gap-4">
                <a href="#services" className="text-gray-700 hover:text-green-800 font-medium">
                  الخدمات
                </a>
                <a href="#features" className="text-gray-700 hover:text-green-800 font-medium">
                  المميزات
                </a>
                <a href="#testimonials" className="text-gray-700 hover:text-green-800 font-medium">
                  آراء العملاء
                </a>
                <Link to="/blog" className="text-gray-700 hover:text-green-800 font-medium">
                  المدونة
                </Link>
                <Link to="/contact" className="text-gray-700 hover:text-green-800 font-medium">
                  تواصل معنا
                </Link>
                <Link
                  to="/login"
                  className="bg-gradient-to-r from-green-950 via-green-800 to-yellow-600 text-white px-6 py-3 rounded-xl font-bold text-center"
                >
                  دخول التطبيق
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                إصلاح احترافي لهاتفك في دقائق
              </h1>
              <p className="text-xl text-green-100 mb-8 leading-relaxed">
                نوفر خدمات إصلاح شاملة لجميع أنواع الهواتف الذكية بقطع غيار أصلية وضمان يصل إلى 6 أشهر. فريقنا من الخبراء المعتمدين جاهز لخدمتك 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/login"
                  className="bg-white text-green-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all text-center"
                >
                  احجز الآن
                </Link>
                <a
                  href="#services"
                  className="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/30 transition-all text-center"
                >
                  اعرف المزيد
                </a>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border-4 border-white/20">
                  <span className="text-9xl">📱</span>
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Zap className="w-12 h-12 text-green-900" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                  <Shield className="w-12 h-12 text-green-900" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-green-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600">نوفر مجموعة شاملة من خدمات إصلاح الهواتف</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-green-600 hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 rounded-2xl flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>{service.time}</span>
                  </div>
                  <div className="text-green-900 font-bold">{service.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا نحن؟</h2>
            <p className="text-xl text-gray-600">نتميز بالجودة والاحترافية في كل ما نقدمه</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-green-900" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ثقة عملائنا هي أكبر نجاحاتنا</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">{testimonial.comment}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-300">
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-green-700">{testimonial.service}</p>
                  </div>
                  <p className="text-sm text-gray-500">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Download className="w-20 h-20 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">حمّل التطبيق الآن</h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              احجز خدمات إصلاح هاتفك بسهولة من خلال تطبيقنا. متوفر قريباً على جميع المنصات.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all flex items-center gap-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-12" />
              </button>
              <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all flex items-center gap-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-12" />
              </button>
            </div>
            <p className="text-green-200 mt-6">أو استخدم التطبيق مباشرة من المتصفح</p>
            <Link
              to="/login"
              className="inline-block bg-white text-green-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all mt-4"
            >
              ابدأ الآن
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Partner Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600 mb-4">تم التطوير بواسطة</p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-2xl font-bold text-green-900 hover:text-green-700 transition-colors"
            >
              <TrendingUp className="w-8 h-8" />
              Hoska Dev
            </a>
            <p className="text-gray-600 mt-2">شريكك التقني في التحول الرقمي</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 rounded-xl flex items-center justify-center">
                  <span className="text-xl">📱</span>
                </div>
                <h3 className="font-bold text-lg">ALYOSR SMARTPHONE</h3>
              </div>
              <p className="text-gray-400 text-sm">
                إصلاح احترافي لجميع أنواع الهواتف الذكية بأعلى جودة وأفضل سعر.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#services" className="hover:text-white transition-colors">الخدمات</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">المميزات</a></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">المدونة</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>800-ALYOSR (259677)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>support@alyosrsmartphone.shop</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>الرياض، المملكة العربية السعودية</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">الشريك التقني</h4>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 transition-colors font-bold text-lg"
              >
                Hoska Dev
              </a>
              <p className="text-gray-400 text-sm mt-2">
                شركة رائدة في تطوير البرمجيات والتطبيقات
              </p>
              <div className="flex gap-3 mt-4">
                <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <TrendingUp className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 ALYOSR SMARTPHONE. جميع الحقوق محفوظة. | تطوير: <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">Hoska Dev</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
