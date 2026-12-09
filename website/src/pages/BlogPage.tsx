import { Link } from "react-router";
import { ArrowLeft, Calendar, Clock, User, TrendingUp } from "lucide-react";

export function BlogPage() {
  const articles = [
    {
      id: "react-native-future",
      title: "مستقبل تطوير التطبيقات مع React Native: ثورة في عالم البرمجة",
      excerpt: "استكشف كيف تغير React Native وجه تطوير التطبيقات وكيف تساعد شركات مثل Hoska Dev في بناء تطبيقات عالية الأداء بكفاءة أكبر.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
      author: "فريق Hoska Dev",
      date: "25 يناير 2026",
      readTime: "8 دقائق",
      category: "تطوير التطبيقات"
    },
    {
      id: "modern-web-architecture",
      title: "العمارة الحديثة لتطبيقات الويب: دليل شامل من Hoska Dev",
      excerpt: "تعرف على أحدث معايير وأنماط العمارة البرمجية التي نستخدمها في Hoska Dev لبناء تطبيقات ويب قابلة للتطوير وسريعة الأداء.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
      author: "فريق Hoska Dev",
      date: "20 يناير 2026",
      readTime: "10 دقائق",
      category: "هندسة البرمجيات"
    },
    {
      id: "ai-software-development",
      title: "الذكاء الاصطناعي في تطوير البرمجيات: كيف تستخدم Hoska Dev AI لتحسين الإنتاجية",
      excerpt: "اكتشف كيف يمكن للذكاء الاصطناعي أن يغير طريقة تطوير البرمجيات وكيف تدمج Hoska Dev هذه التقنيات في سير العمل اليومي.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
      author: "فريق Hoska Dev",
      date: "15 يناير 2026",
      readTime: "9 دقائق",
      category: "الذكاء الاصطناعي"
    }
  ];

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
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">مدونة التقنية</h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              مقالات تقنية شاملة حول تطوير البرمجيات والتطبيقات من فريق خبراء Hoska Dev
            </p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link
                key={article.id}
                to={`/blog/${article.id}`}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all border-2 border-transparent hover:border-green-600"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-green-900 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {article.category}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-green-800 transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm text-green-800 font-medium">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">هل تبحث عن شريك تقني موثوق��</h2>
          <p className="text-xl text-green-100 mb-6">
            Hoska Dev تقدم حلول برمجية متكاملة لتحويل أفكارك إلى واقع رقمي
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-green-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all"
          >
            <TrendingUp className="w-6 h-6" />
            زيارة موقع Hoska Dev
            <ArrowLeft className="w-5 h-5" />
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
