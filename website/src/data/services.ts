export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerSlot: number;
  image: string;
  features: string[];
  waitingTime: string;
}

export const services: Service[] = [
  {
    id: "screen-repair",
    title: "إصلاح الشاشات",
    description: "استبدال وإصلاح شاشات الهواتف المكسورة أو التالفة",
    icon: "Smartphone",
    basePrice: 150,
    pricePerSlot: 200,
    image: "smartphone screen repair broken glass",
    waitingTime: "30-60 دقيقة",
    features: [
      "قطع غيار أصلية ومضمونة",
      "اختبار اللمس والألوان",
      "تنظيف كامل للجهاز",
      "ضمان 3 أشهر على الشاشة",
    ],
  },
  {
    id: "battery-replacement",
    title: "استبدال البطاريات",
    description: "تغيير البطارية الضعيفة أو التالفة ببطارية جديدة",
    icon: "Battery",
    basePrice: 100,
    pricePerSlot: 150,
    image: "smartphone battery replacement charging",
    waitingTime: "20-40 دقيقة",
    features: [
      "بطاريات أصلية عالية الجودة",
      "فحص صحة البطارية",
      "اختبار الشحن والأداء",
      "ضمان 6 أشهر على البطارية",
    ],
  },
  {
    id: "software-repair",
    title: "إصلاح البرمجيات",
    description: "حل مشاكل النظام، الفيروسات، والتحديثات",
    icon: "Wrench",
    basePrice: 80,
    pricePerSlot: 120,
    image: "smartphone software update repair",
    waitingTime: "45-90 دقيقة",
    features: [
      "إزالة الفيروسات والبرمجيات الخبيثة",
      "تحديث نظام التشغيل",
      "استعادة البيانات المفقودة",
      "تحسين الأداء والسرعة",
    ],
  },
  {
    id: "hardware-repair",
    title: "إصلاح الأجهزة",
    description: "إصلاح الأزرار، الكاميرا، السماعات، والمكونات الأخرى",
    icon: "Settings",
    basePrice: 120,
    pricePerSlot: 180,
    image: "smartphone hardware repair components",
    waitingTime: "60-120 دقيقة",
    features: [
      "إصلاح أزرار التشغيل والصوت",
      "استبدال الكاميرا الأمامية والخلفية",
      "إصلاح السماعات والميكروفون",
      "معالجة مشاكل الشحن",
    ],
  },
  {
    id: "emergency",
    title: "خدمة الطوارئ السريعة",
    description: "خدمة فورية متاحة 24/7 لإصلاح هاتفك عاجلاً",
    icon: "Zap",
    basePrice: 200,
    pricePerSlot: 300,
    image: "urgent smartphone repair emergency service",
    waitingTime: "فوري",
    features: [
      "خدمة فورية على مدار الساعة",
      "أولوية في الإصلاح",
      "فريق تقني محترف متاح دائماً",
      "إصلاح سريع خلال ساعة",
    ],
  },
];
