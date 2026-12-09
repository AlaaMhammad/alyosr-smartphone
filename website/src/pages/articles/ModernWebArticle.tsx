import { Link } from "react-router";
import { ArrowLeft, Calendar, Clock, User, Share2, TrendingUp, ExternalLink } from "lucide-react";

export function ModernWebArticle() {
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
              <Link to="/" className="text-gray-700 hover:text-green-800 font-medium">
                الرئيسية
              </Link>
              <Link to="/blog" className="text-gray-700 hover:text-green-800 font-medium">
                المدونة
              </Link>
              <Link to="/login" className="bg-gradient-to-r from-green-950 via-green-800 to-yellow-600 text-white px-6 py-2 rounded-xl font-bold hover:shadow-lg transition-all">
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
            <Link to="/" className="hover:text-green-800">الرئيسية</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-green-800">المدونة</Link>
            <span>/</span>
            <span className="text-green-800">العمارة الحديثة لتطبيقات الويب</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            العمارة الحديثة لتطبيقات الويب: دليل شامل من Hoska Dev
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 mb-8 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2 text-gray-600">
              <User className="w-5 h-5" />
              <span>فريق Hoska Dev</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span>20 يناير 2026</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5" />
              <span>10 دقائق قراءة</span>
            </div>
            <button className="mr-auto flex items-center gap-2 text-green-800 hover:text-green-900 font-medium">
              <Share2 className="w-5 h-5" />
              <span>مشاركة</span>
            </button>
          </div>

          {/* Featured Image */}
          <div className="mb-12 rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200"
              alt="Modern Web Architecture"
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="bg-gradient-to-br from-green-50 to-yellow-50 border-r-4 border-green-600 p-6 rounded-lg mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-0">
                في عصر التحول الرقمي السريع، أصبح ��ناء تطبيقات ويب قابلة للتطوير وعالية الأداء أمراً بالغ الأهمية. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نتبع أحدث معايير العمارة البرمجية لضمان تقديم حلول تقنية متقدمة تلبي احتياجات عملائنا وتتجاوز توقعاتهم.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">ما هي العمارة البرمجية لتطبيقات الويب؟</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              العمارة البرمجية (Software Architecture) هي البنية التحتية والتصميم الأساسي الذي يحدد كيفية تنظيم مكونات التطبيق وتفاعلها مع بعضها البعض. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نؤمن بأن اختيار العمارة الصحيحة منذ البداية يمكن أن يحدد نجاح أو فشل المشروع بأكمله.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              العمارة الجيدة ت��ميز بعدة خصائص أساسية: القابلية للتطوير (Scalability)، سهولة الصيانة (Maintainability)، الأمان (Security)، والأداء العالي (Performance). كل هذه العناصر تُؤخذ في الاعتبار عند تصميم تطبيقات الويب في Hoska Dev.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">أنماط العمارة الحديثة التي نستخدمها في Hoska Dev</h2>
            
            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. عمارة Microservices (الخدمات المصغرة)</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نعتمد بشكل كبير على عمارة الخدمات المصغرة للمشاريع الكبيرة والمعقدة. بدلاً من بناء تطبيق واحد ضخم (Monolithic)، نقسم التطبيق إلى خدمات صغيرة مستقلة، كل منها مسؤول عن وظيفة محددة.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>مزايا Microservices التي نستفيد منها:</strong>
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>التطوير المستقل:</strong> يمكن لفرق مختلفة العمل على خدمات مختلفة بشكل متزامن</li>
              <li><strong>القابلية للتطوير:</strong> يمكن توسيع الخدمات الفردية حسب الحاجة دون التأثير على باقي النظام</li>
              <li><strong>اختيار التقنية المناسبة:</strong> كل خدمة يمكن أن تُبنى بالتقنية الأنسب لها</li>
              <li><strong>سهولة الصيانة:</strong> الأخطاء في خدمة واحدة لا تؤثر على باقي التطبيق</li>
              <li><strong>النشر المستقل:</strong> يمكن تحديث خدمة واحدة دون الحاجة لإعادة نشر التطبيق بالكامل</li>
            </ul>

            <p className="text-gray-700 leading-relaxed mb-6">
              في مشروع حديث لأحد عملائنا في قطاع الخدمات اللوجستية، استخدمنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a> عمارة Microservices لبناء نظام معقد يتعامل مع أكثر من 100,000 طلب يومياً. ا��نتيجة كانت نظاماً قابلاً للتطوير بسهولة ويعمل بكفاءة عالية.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. عمارة Serverless (بدون خوادم)</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              تقنية Serverless تمثل ثورة في عالم تطوير التطبيقات. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نستخدم منصات مثل AWS Lambda، Google Cloud Functions، وAzure Functions لبناء تطبيقات لا تحتاج إدارة البنية التحتية.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>لماذا نختار Serverless؟</strong>
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>تكلفة منخفضة:</strong> تدفع فقط مقابل الموارد المستخدمة فعلياً</li>
              <li><strong>توسع تلقائي:</strong> المنصة تتعامل مع التوسع تلقائياً حسب الحمل</li>
              <li><strong>صيانة أقل:</strong> لا حاجة لإدارة الخوادم أو نظام التشغيل</li>
              <li><strong>تطوير أسرع:</strong> التركيز على منطق الأعمال بدلاً من البنية التحتية</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. عمارة JAMstack</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              JAMstack (JavaScript, APIs, Markup) هي عمارة حديثة نستخدمها في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a> لبناء مواقع وتطبيقات ويب سريعة وآمنة. المبدأ الأساسي هو فصل الواجهة الأمامية عن الخلفية واستخدام APIs للتواصل بينهما.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              موقعك الذي تتصفحه الآن، ALYOSR SMARTPHONE، مبني باستخدام مبادئ JAMstack، مما يوفر تجربة تصفح سريعة وسلسة. في Hoska Dev، نستخدم تقنيات مثل React، Next.js، وGatsby لتنفيذ هذا النمط.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">المبادئ الأساسية للعمارة الجيدة في Hoska Dev</h2>
            
            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. مبدأ المسؤولية الواحدة (Single Responsibility Principle)</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نلتزم بمبدأ أن كل مكون أو وحدة في الكود يجب أن تكون مسؤولة عن وظيفة واحدة فقط. هذا يجعل الكود أسهل في الفهم، الاختبار، والصيانة.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              على سبيل المثال، في نظام الحجز لتطبيق ALYOSR SMARTPHONE، لدينا مكونات منفصلة لـ: عرض النماذج، التحقق من البيانات، إرسال البيانات، وإدارة الحالة. كل مكون له وظيفة واحدة واضحة.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. فصل الاهتمامات (Separation of Concerns)</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              نحن في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a> نفصل منطق الأعمال عن واجهة المستخدم، ونفصل طبقة البيانات عن طبقة العرض. هذا الفصل الواضح يسهّل صيانة وتطوير التطبيق في المستقبل.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. قابلية الاختبار (Testability)</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              كل تطبيق نبنيه في Hoska Dev مصمم ليكون قابلاً للاختبار بسهولة. نستخدم منهجية Test-Driven Development (TDD) في العديد من مشاريعنا، مما يضمن جودة الكود ويقلل من الأخطاء.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">التقنيات والأدوات التي نستخدمها في Hoska Dev</h2>
            
            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Frontend Technologies</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نتقن استخدام أحدث تقنيات تطوير الواجهات الأمامية:
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>React و React Native:</strong> لبناء واجهات تفاعلية وتطبيقات موبايل</li>
              <li><strong>Next.js:</strong> لتطبيقات React مع Server-Side Rendering</li>
              <li><strong>TypeScript:</strong> لكتابة كود أكثر أماناً وسهولة في الصيانة</li>
              <li><strong>Tailwind CSS:</strong> لتصميم واجهات حديثة بسرعة وكفاءة</li>
              <li><strong>Redux و Zustand:</strong> لإدارة الحالة في التطبيقات المعقدة</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Backend Technologies</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a> خبير في بناء Backend قوي وآمن:
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>Node.js و Express:</strong> لبناء APIs سريعة وفعالة</li>
              <li><strong>Python و Django/Flask:</strong> للتطبيقات التي تتطلب معالجة بيانات معقدة</li>
              <li><strong>PostgreSQL و MongoDB:</strong> لإدارة البيانات بكفاءة</li>
              <li><strong>Redis:</strong> للتخزين المؤقت وتحسين الأداء</li>
              <li><strong>GraphQL:</strong> لواجهات APIs مرنة وفعالة</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">DevOps و Cloud</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نطبق أفضل ممارسات DevOps:
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>Docker و Kubernetes:</strong> لتعبئة ونشر التطبيقات</li>
              <li><strong>CI/CD:</strong> باستخدام GitHub Actions، GitLab CI، أو Jenkins</li>
              <li><strong>AWS، Google Cloud، Azure:</strong> لاستضافة وإدارة التطبيقات</li>
              <li><strong>Monitoring:</strong> باستخدام Prometheus، Grafana، وDatadog</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الأمان في العمارة البرمجية</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              الأمان ليس ميزة إضافية، بل هو جزء أساسي من العمارة البرمجية في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>. نطبق مبدأ "الأمان بالتصميم" (Security by Design) في كل مشروع.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>إجراءات الأمان التي نطبقها:</strong>
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>التشفير الشامل:</strong> تشفير البيانات في حالة السكون والحركة</li>
              <li><strong>المصادقة والترخيص:</strong> استخدام OAuth 2.0، JWT، وغيرها</li>
              <li><strong>حماية من الهجمات:</strong> CSRF، XSS، SQL Injection، وغيرها</li>
              <li><strong>مراجعة الكود الأمنية:</strong> فحص دوري للكود للكشف عن الثغرات</li>
              <li><strong>تحديثات منتظمة:</strong> تحديث المكتبات والأطر لإصلاح الثغ��ات</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">قابلية التطوير والأداء</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نصمم التطبيقات لتكون قابلة للتطوير منذ اليوم الأول. نستخدم تقنيات مثل Load Balancing، Caching، وDatabase Sharding لضمان أن التطبيق يمكنه التعامل مع نمو المستخدمين.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>استراتيجيات تحسين الأداء:</strong>
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>Code Splitting:</strong> تقسيم الكود لتحميل أسرع</li>
              <li><strong>Lazy Loading:</strong> تحميل المكونات حسب الحاجة</li>
              <li><strong>CDN:</strong> توزيع المحتوى عبر شبكة عالمية</li>
              <li><strong>Database Indexing:</strong> تحسين استعلامات قاعدة البيانات</li>
              <li><strong>Image Optimization:</strong> ضغط وتحسين الصور</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">منهجية التطوير في Hoska Dev</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              نحن في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a> نتبع منهجية Agile في التطوير. نعمل في سبرينتات قصيرة، نتواصل بشكل مستمر مع العملاء، ونسلم إصدارات قابلة للعمل بشكل منتظم.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              <strong>مراحل المشروع النموذجية:</strong>
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>الاكتشاف والتحليل:</strong> فهم احتياجات العميل والمستخدمين</li>
              <li><strong>التصميم المعماري:</strong> اختيار التقنيات والعمارة المناسبة</li>
              <li><strong>التطوير التكراري:</strong> بناء التطبيق في سبرينتات قصيرة</li>
              <li><strong>الاختبار المستمر:</strong> اختبار كل ميزة قبل الانتقال للتالية</li>
              <li><strong>النشر والصيانة:</strong> إطلاق التطبيق والدعم المستمر</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">دراسة حالة: تطبيق ALYOSR SMARTPHONE</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              التطبيق الذي تستخدمه الآن هو مثال حي على خبرتنا في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>. تم بناؤه باستخدام:
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-6 mr-6">
              <li><strong>React Router:</strong> لإدارة التنقل بين الصفحات</li>
              <li><strong>LocalStorage API:</strong> لتخزين البيانات محلياً</li>
              <li><strong>Tailwind CSS:</strong> للتصميم السريع والمتجاوب</li>
              <li><strong>TypeScript:</strong> لكتابة كود آمن وموثوق</li>
              <li><strong>Progressive Web App:</strong> للعمل كتطبيق موبايل</li>
            </ul>

            <p className="text-gray-700 leading-relaxed mb-6">
              النتيجة: تطبيق سريع، آمن، وسهل الاستخدام يوفر تجربة ممتازة للمستخدمين.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">الخلاصة</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              العمارة البرمجية الجيدة هي أساس أي تطبيق ناجح. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a>، نجمع بين أحدث التقنيات وأفضل الممارسات لبناء تطبيقات قابلة للتطوير، آمنة، وعالية الأداء.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              سواء كنت تبحث عن بناء تطبيق ويب جديد، تحديث تطبيق موجود، أو تحتاج استشارة تقنية، فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-green-800 font-bold hover:text-green-900">Hoska Dev</a> جاهز لمساعدتك. خبرتنا الواسعة وشغفنا بالتقنية يضمنان لك الحصول على حل برمجي متميز.
            </p>

            {/* CTA Box */}
            <div className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white rounded-2xl p-8 my-12">
              <h3 className="text-2xl font-bold mb-4">هل تريد بناء تطبيق بعمارة برمجية حديثة؟</h3>
              <p className="text-green-100 mb-6 text-lg">
                استفد من خبرة Hoska Dev في تصميم وبناء تطبيقات ويب قابلة للتطوير
              </p>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-green-900 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all"
              >
                <TrendingUp className="w-6 h-6" />
                تواصل مع Hoska Dev
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Back to Blog */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-green-800 hover:text-green-900 font-medium transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>العودة إلى المدونة</span>
            </Link>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2026 ALYOSR SMARTPHONE. جميع الحقوق محفوظة. | تطوير:{" "}
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300">
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
