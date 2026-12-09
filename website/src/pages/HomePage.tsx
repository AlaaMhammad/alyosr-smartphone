import { Link } from "react-router";
import { ClipboardList, Star, TrendingUp, Award, Clock, ChevronLeft, Smartphone, Battery, Wrench } from "lucide-react";
import { getCurrentUser } from "../utils/auth";

export function HomePage() {
  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white">
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-1">ALYOSR SMARTPHONE</h1>
              <p className="text-green-200">إصلاح الهواتف المحترف 📱</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-2xl">📱</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <p className="text-green-200 text-sm mb-1">مرحباً،</p>
            <p className="text-xl font-semibold">{user?.name}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-md mx-auto px-4 -mt-6 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-5 h-5 text-green-900" />
            </div>
            <p className="text-2xl font-bold text-green-900">4.9</p>
            <p className="text-xs text-gray-500">التقييم</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-green-900" />
            </div>
            <p className="text-2xl font-bold text-green-900">8K+</p>
            <p className="text-xs text-gray-500">جهاز مُصلّح</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Award className="w-5 h-5 text-green-900" />
            </div>
            <p className="text-2xl font-bold text-green-900">100%</p>
            <p className="text-xs text-gray-500">أصلي</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-md mx-auto px-4 mb-6">
        <h2 className="text-xl font-bold text-green-900 mb-4">الإجراءات السريعة</h2>
        <div className="grid grid-cols-2 gap-4">
          <Link
            to="/app/booking"
            className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
              <ClipboardList className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-1">حجز جديد</h3>
            <p className="text-sm text-green-200">احجز خدمة الإصلاح</p>
          </Link>

          <Link
            to="/app/my-bookings"
            className="bg-white border-2 border-green-200 rounded-2xl p-6 shadow-md hover:shadow-lg hover:border-green-900 transition-all"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
              <Clock className="w-6 h-6 text-green-900" />
            </div>
            <h3 className="font-bold text-lg mb-1 text-green-900">حجوزاتي</h3>
            <p className="text-sm text-gray-600">عرض الحجوزات</p>
          </Link>
        </div>
      </div>

      {/* Popular Services */}
      <div className="max-w-md mx-auto px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-green-900">الخدمات الأكثر طلباً</h2>
          <Link to="/app/booking" className="text-green-900 text-sm font-medium flex items-center gap-1 hover:text-green-700">
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4 transform rotate-180" />
          </Link>
        </div>

        <div className="space-y-3">
          <Link
            to="/app/booking/screen-repair"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-green-900"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Smartphone className="w-6 h-6 text-green-900" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-green-900 mb-1">إصلاح الشاشات</h3>
              <p className="text-sm text-gray-600">شاشة أصلية مضمونة</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs bg-green-100 px-2 py-1 rounded-full text-green-800">30-60 دقيقة</span>
            </div>
          </Link>

          <Link
            to="/app/booking/battery-replacement"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-green-900"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Battery className="w-6 h-6 text-green-900" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-green-900 mb-1">استبدال البطاريات</h3>
              <p className="text-sm text-gray-600">بطارية أصلية طويلة الأمد</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs bg-green-100 px-2 py-1 rounded-full text-green-800">20-40 دقيقة</span>
            </div>
          </Link>

          <Link
            to="/app/booking/software-repair"
            className="flex items-center gap-4 bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow border border-transparent hover:border-green-900"
          >
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Wrench className="w-6 h-6 text-yellow-700" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-green-900 mb-1">إصلاح البرمجيات</h3>
              <p className="text-sm text-gray-600">حل جميع مشاكل النظام</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-xs bg-yellow-100 px-2 py-1 rounded-full text-yellow-700">45-90 دقيقة</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-md mx-auto px-4 pb-24">
        <h2 className="text-xl font-bold text-green-900 mb-4">لماذا ALYOSR SMARTPHONE؟</h2>
        <div className="bg-gradient-to-br from-green-950 via-green-800 to-yellow-600 text-white rounded-2xl p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-lg">✅</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">قطع غيار أصلية</h3>
              <p className="text-sm text-green-200">نستخدم فقط قطع الغيار الأصلية المضمونة</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-lg">⚡</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">إصلاح سريع</h3>
              <p className="text-sm text-green-200">معظم الإصلاحات تتم خلال ساعة واحدة</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-lg">🛡️</span>
            </div>
            <div>
              <h3 className="font-bold mb-1">ضمان شامل</h3>
              <p className="text-sm text-green-200">ضمان يصل إلى 6 أشهر على جميع الإصلاحات</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}