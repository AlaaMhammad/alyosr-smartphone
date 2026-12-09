import { useNavigate } from "react-router";
import { FileText, ChevronRight, CheckCircle } from "lucide-react";

export function TermsPage() {
  const navigate = useNavigate();

  const sections = [
    {
      title: "1. القبول بالشروط",
      content: "باستخدامك لخدمات ALYOSR SMARTPHONE، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام الخدمة."
    },
    {
      title: "2. الخدمات المقدمة",
      content: "ALYOSR SMARTPHONE هي منصة متخصصة في إصلاح الهواتف المحمولة. نحن نوفر خدمات متنوعة تشمل: إصلاح الشاشات، استبدال البطاريات، إصلاح البرمجيات والأنظمة، إصلاح الأجهزة والمكونات الداخلية، وخدمات الطوارئ السريعة."
    },
    {
      title: "3. الحجز والدفع",
      content: "يتم الحجز من خلال التطبيق بتحديد نوع الإصلاح والتاريخ والوقت المطلوب. السعر النهائي يشمل قطع الغيار الأصلية والعمالة وضريبة القيمة المضافة 15%. الدفع يتم نقداً عند استلام الجها�� بعد الإصلاح."
    },
    {
      title: "4. قطع الغيار والجودة",
      content: "نستخدم فقط قطع غيار أصلية ومعتمدة من الشركات المصنعة. جميع القطع تأتي مع ضمان يتراوح من 3 إلى 6 أشهر حسب نوع القطعة. نضمن جودة الإصلاح والأداء الأمثل للجهاز."
    },
    {
      title: "5. سياسة الإلغاء",
      content: "يمكنك إلغاء الحجز قبل 24 ساعة من موعد الإصلاح دون أي رسوم. الإلغاء خلال 24 ساعة قد يتطلب دفع 25% من قيمة الحجز. عدم الحضور في الموعد المحدد يتطلب دفع 50% من قيمة الحجز."
    },
    {
      title: "6. الضمان والمسؤولية",
      content: "نوفر ضمان على جميع الإصلاحات يتراوح من 3 إلى 6 أشهر. لا نتحمل مسؤولية الأضرار الناتجة عن سوء الاستخدام، السقوط، أو التلف بالماء بعد الإصلاح. يجب الإبلاغ عن أي مشاكل خلال 48 ساعة من الإصلاح."
    },
    {
      title: "7. البيانات والمحتوى",
      content: "ننصح بشدة بعمل نسخة احتياطية لبياناتك قبل تسليم الجهاز. نحن غير مسؤولين ع�� فقدان أي بيانات أثناء عملية الإصلاح. يجب عليك إزالة أي معلومات حساسة قبل تسليم الجهاز."
    },
    {
      title: "8. حماية البيانات الشخصية",
      content: "نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية وفقاً لقوانين حماية البيانات في المملكة العربية السعودية. لن يتم مشاركة بياناتك مع أي طرف ثالث دون موافقتك."
    },
    {
      title: "9. السلوك والاستخدام المقبول",
      content: "يجب على المستخدمين التعامل بأدب واحترام مع فريق الدعم والفنيين. أي سلوك غير لائق أو مسيء سيؤدي إلى إيقاف الحساب بشكل فوري. كما يجب توفير معلومات صحيحة ودقيقة عن الجهاز والمشكلة."
    },
    {
      title: "10. حقوق الملكية الفكرية",
      content: "جميع المحتويات والعلامات التجارية والشعارات الموجودة في التطبيق هي ملك لشركة ALYOSR SMARTPHONE ولا يجوز استخدامها دون إذن كتابي مسبق."
    },
    {
      title: "11. تعديل الشروط",
      content: "نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق."
    },
    {
      title: "12. القانون الواجب التطبيق",
      content: "تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية، وأي نزاع ينشأ عنها يخضع للاختصاص القضائي للمحاكم السعودية."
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
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">الشروط والأحكام</h1>
              <p className="text-green-200 text-sm">شروط استخدام الخدمة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-gradient-to-br from-green-50 to-yellow-50 border-2 border-green-200 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 leading-relaxed">
              يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدمات ALYOSR SMARTPHONE. استخدامك للتطبيق يعني موافقتك على هذه الشروط.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-5"
            >
              <h3 className="font-bold text-green-900 mb-3 text-lg">
                {section.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 bg-white rounded-2xl shadow-md p-5 text-center">
          <p className="text-sm text-gray-600 mb-2">
            آخر تحديث: 1 فبراير 2026
          </p>
          <p className="text-xs text-gray-500">
            © 2026 ALYOSR SMARTPHONE. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  );
}