import { useNavigate } from "react-router";
import { Phone, Mail, MessageCircle, ChevronRight, HelpCircle } from "lucide-react";

export function SupportPage() {
  const navigate = useNavigate();

  const faqs = [
    {
      q: "كيف أحجز خدمة إصلاح الهاتف؟",
      a: "يمكنك حجز الخدمة من خلال الضغط على زر \"حجز\" في الشريط السفلي، ثم اختيار نوع الخدمة المناسبة (إصلاح الشاشات، البطاريات، البرمجيات، الأجهزة، أو الطوارئ السريعة) وملء التفاصيل المطلوبة."
    },
    {
      q: "ما هي خدمات الإصلاح المتوفرة؟",
      a: "نوفر 5 أنواع من الخدمات: إصلاح الشاشات، استبدال البطاريات، إصلاح البرمجيات والأنظمة، إصلاح الأجهزة والمكونات، وخدمة الطوارئ السريعة متاحة 24/7."
    },
    {
      q: "هل قطع الغيار أصلية؟",
      a: "نعم، نستخدم قطع غيار أصلية 100% ومضمونة. جميع القطع المستخدمة معتمدة من الشركات المصنعة وتأتي مع ضمان."
    },
    {
      q: "ما هي مدة الإصلاح؟",
      a: "ختلف مدة الإصلاح حسب النوع: الشاشات 30-60 دقيقة، البطاريات 20-40 دقيقة، البرمجيات 45-90 دقيقة، الأجهزة 60-120 دقيقة، والطوارئ فورية."
    },
    {
      q: "هل يوجد ضمان على الإصلاح؟",
      a: "نعم، نوفر ضمان على جميع الإصلاحات: 3 أشهر للشاشات، 6 أشهر للبطاريات، 3 أشهر للبرمجيات والأجهزة، مع متابعة مجانية لأي مشاكل."
    },
    {
      q: "هل يمكنني إلغاء الحجز؟",
      a: "نعم، يمكنك إلغاء الحجز قبل 24 ساعة من موعد الإصلاح دون أي رسوم. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة."
    },
    {
      q: "ما هي طرق الدفع المتاحة؟",
      a: "حالياً نوفر الدفع النقدي عند إتمام الإصلاح. السعر يشمل قطع الغيار والعمالة مع ضمان الجودة."
    },
    {
      q: "هل التطبيق مجاني؟",
      a: "نعم، استخدام تطبيق ALYOSR SMARTPHONE مجاني تماماً. احجز الخدمة واستمتع بهاتف كالجديد."
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: "اتصل بنا",
      description: "800-ALYOSR (259677)",
      color: "bg-green-100",
      iconColor: "text-green-900"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      description: "support@alyosrsmartphone.shop",
      color: "bg-green-100",
      iconColor: "text-green-900"
    },
    {
      icon: MessageCircle,
      title: "الدردشة المباشرة",
      description: "متاح 24/7",
      color: "bg-green-100",
      iconColor: "text-green-900"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/app/profile")}
            className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-1">المساعدة والدعم</h1>
              <p className="text-green-200">نحن هنا لمساعدتك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 py-6">
        <h2 className="text-xl font-bold text-green-900 mb-4">تواصل معنا</h2>
        <div className="space-y-3">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className={`${method.color} rounded-2xl p-4 flex items-center gap-4 border-2 border-green-200`}
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                <method.icon className={`w-6 h-6 ${method.iconColor}`} />
              </div>
              <div>
                <h3 className="font-bold text-green-900">{method.title}</h3>
                <p className="text-sm text-gray-600">{method.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <h2 className="text-xl font-bold text-green-900 mb-4">الأسئلة الشائعة</h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md p-4 border border-gray-100">
              <h3 className="font-bold text-green-900 mb-2 flex items-start gap-2">
                <span className="text-green-600 flex-shrink-0">س:</span>
                <span>{faq.q}</span>
              </h3>
              <p className="text-gray-700 text-sm mr-5">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* App Info */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="mt-8 bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white rounded-2xl p-6 text-center shadow-lg">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl">📱</span>
          </div>
          <h3 className="text-xl font-bold mb-1">ALYOSR SMARTPHONE</h3>
          <p className="text-green-200 mb-2">إصلاح الهواتف المحترف</p>
          <p className="text-xs text-green-300">الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}