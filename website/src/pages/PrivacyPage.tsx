import { useNavigate } from "react-router";
import { Shield, Lock, Eye, Database, Bell, UserX, ChevronRight } from "lucide-react";

export function PrivacyPage() {
  const navigate = useNavigate();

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

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">سياسة الخصوصية</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white rounded-2xl p-5 mb-6 shadow-lg">
          <div className="flex items-start gap-3">
            <Lock className="w-6 h-6 text-white flex-shrink-0 mt-0.5" />
            <p className="text-sm text-green-100 leading-relaxed">
              نحن في ALYOSR SMARTPHONE ملتزمون بحماية خصوصيتك وأمن بياناتك الشخصية. هذه السياسة توضح كيف نجمع ونستخدم ونحمي معلوماتك.
            </p>
          </div>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-4">
          {/* Data Collection */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Database className="w-5 h-5 text-green-900" />
              </div>
              <h2 className="text-lg font-bold text-green-900">البيانات التي نجمعها</h2>
            </div>
            <ul className="space-y-2 mr-13 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الجوال</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>معلومات الحجز: الموقع، نوع الإصلاح، تاريخ ووقت الخدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>بيانات الجهاز: نوع الهاتف، موديل الجهاز، مشكلة الجهاز</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>بيانات الاستخدام: كيفية تفاعلك مع التطبيق</span>
              </li>
            </ul>
          </div>

          {/* Data Usage */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Eye className="w-5 h-5 text-green-900" />
              </div>
              <h2 className="text-lg font-bold text-green-900">كيف نستخدم بياناتك</h2>
            </div>
            <ul className="space-y-2 mr-13 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>تقديم خدمات إصلاح الهواتف المطلوبة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>التواصل معك بشأن حجوزاتك ومواعيد الإصلاح</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>تحسين جودة الخدمات والإصلاحات المقدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>إرسال التحديثات والعروض الخاصة (يمكنك إلغاء الاشتراك)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>معالجة المدفوعات وإدارة الضمانات</span>
              </li>
            </ul>
          </div>

          {/* Data Protection */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-green-900" />
              </div>
              <h2 className="text-lg font-bold text-green-900">حماية البيانات</h2>
            </div>
            <ul className="space-y-2 mr-13 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>تخزين آمن باستخدام تقنيات التشفير المتقدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>عدم مشاركة بياناتك مع أطراف ثالثة دون موافقتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>فريق مدرب على أمن المعلومات</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>مراجعة دورية لإجراءات الأمن</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>حماية بيانات الدفع باستخدام معايير PCI DSS</span>
              </li>
            </ul>
          </div>

          {/* Your Rights */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <UserX className="w-5 h-5 text-green-900" />
              </div>
              <h2 className="text-lg font-bold text-green-900">حقوقك</h2>
            </div>
            <ul className="space-y-2 mr-13 text-gray-700 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>الوصول إلى بياناتك الشخصية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>تصحيح أو تحديث معلوماتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>حذف بياناتك نهائياً</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>رفض استخدام بياناتك للتسويق</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-900 font-bold">•</span>
                <span>نقل بياناتك إلى خدمة أخرى</span>
              </li>
            </ul>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5 text-green-900" />
              </div>
              <h2 className="text-lg font-bold text-green-900">الإشعارات والتواصل</h2>
            </div>
            <p className="text-gray-700 text-sm mr-13 leading-relaxed">
              قد نرسل لك إشعارات حول حجوزاتك، تحديثات الخدمة، والعروض الترويجية. يمكنك إلغاء الاشتراك في أي وقت من خلال إعدادات التطبيق أو الرابط في البريد الإلكتروني.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-green-50 rounded-2xl p-5 border-2 border-green-200">
            <h3 className="font-bold text-green-900 mb-2">تواصل معنا</h3>
            <p className="text-sm text-gray-700 mb-3">
              لأي استفسارات حول سياسة الخصوصية، تواصل معنا:
            </p>
            <p className="text-sm text-green-900 font-medium">
              support@alyosrsmartphone.shop
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            © 2026 ALYOSR SMARTPHONE. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </div>
  );
}