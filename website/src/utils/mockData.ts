import { Booking } from "./booking";

// Create demo bookings for the demo account
export const createDemoBookings = (userId: string): Booking[] => {
  const today = new Date();
  const bookings: Booking[] = [
    {
      id: "BK1001",
      serviceId: "screen-repair",
      serviceTitle: "إصلاح الشاشات",
      userId: userId,
      date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "10:00",
      numberOfPeople: 1,
      location: "حي النخيل - الرياض",
      notes: "شاشة iPhone 14 Pro مكسورة",
      totalPrice: 350,
      status: "confirmed",
      queueNumber: 23,
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1002",
      serviceId: "battery-replacement",
      serviceTitle: "استبدال البطاريات",
      userId: userId,
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "14:30",
      numberOfPeople: 1,
      location: "حي العليا - الرياض",
      notes: "بطارية Samsung Galaxy ضعيفة",
      totalPrice: 250,
      status: "pending",
      queueNumber: 45,
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1003",
      serviceId: "software-repair",
      serviceTitle: "إصلاح البرمجيات",
      userId: userId,
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "09:00",
      numberOfPeople: 1,
      location: "حي السليمانية - جدة",
      notes: "تحديث نظام وحل مشاكل - تم بنجاح",
      totalPrice: 200,
      status: "completed",
      queueNumber: 12,
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1004",
      serviceId: "hardware-repair",
      serviceTitle: "إصلاح الأجهزة",
      userId: userId,
      date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "11:00",
      numberOfPeople: 1,
      location: "حي السلام - الدمام",
      notes: "إصلاح زر الباور والكاميرا",
      totalPrice: 300,
      status: "confirmed",
      queueNumber: 8,
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1005",
      serviceId: "emergency",
      serviceTitle: "خدمة الطوارئ السريعة",
      userId: userId,
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "22:30",
      numberOfPeople: 1,
      location: "حي الملز - الرياض",
      notes: "خدمة سريعة وممتازة - هاتف لا يعمل",
      totalPrice: 500,
      status: "completed",
      queueNumber: 1,
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1006",
      serviceId: "screen-repair",
      serviceTitle: "إصلاح الشاشات",
      userId: userId,
      date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "13:00",
      numberOfPeople: 1,
      location: "حي القدس - الرياض",
      notes: "شاشة Huawei متصدعة",
      totalPrice: 350,
      status: "pending",
      queueNumber: 34,
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1007",
      serviceId: "battery-replacement",
      serviceTitle: "استبدال البطاريات",
      userId: userId,
      date: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "16:00",
      numberOfPeople: 1,
      location: "حي النسيم - جدة",
      notes: "بطارية Xiaomi تفرغ بسرعة",
      totalPrice: 250,
      status: "confirmed",
      queueNumber: 18,
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1008",
      serviceId: "screen-repair",
      serviceTitle: "إصلاح الشاشات",
      userId: userId,
      date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "10:30",
      numberOfPeople: 1,
      location: "حي الياسمين - الرياض",
      notes: "استبدال شاشة Oppo",
      totalPrice: 350,
      status: "confirmed",
      queueNumber: 7,
      createdAt: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1009",
      serviceId: "software-repair",
      serviceTitle: "إصلاح البرمجيات",
      userId: userId,
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "08:30",
      numberOfPeople: 1,
      location: "حي الربيع - الدمام",
      notes: "فرمتة وتحديث - تم بنجاح",
      totalPrice: 200,
      status: "completed",
      queueNumber: 15,
      createdAt: new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "BK1010",
      serviceId: "hardware-repair",
      serviceTitle: "إصلاح الأجهزة",
      userId: userId,
      date: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: "15:00",
      numberOfPeople: 1,
      location: "حي المروج - الخبر",
      notes: "تغيير سماعة ومنفذ شحن",
      totalPrice: 300,
      status: "pending",
      queueNumber: 28,
      createdAt: new Date().toISOString(),
    },
  ];

  return bookings;
};

export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo bookings for demo account
  if (userId === "demo@alyosrsmartphone.shop") {
    const demoBookings = createDemoBookings(userId);
    localStorage.setItem("bookings", JSON.stringify(demoBookings));
  } else {
    // For new users, check if bookings exist
    const existingBookings = localStorage.getItem("bookings");
    if (!existingBookings || existingBookings === "[]") {
      const demoBookings = createDemoBookings(userId);
      localStorage.setItem("bookings", JSON.stringify(demoBookings));
    }
  }
};
