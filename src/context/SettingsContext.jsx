import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const SettingsContext = createContext(null);

export const INITIAL_BARBERS = [
  {
    id: 'timur',
    name: 'Тимур Каримов',
    role: { uz: 'Top-barber', ru: 'Топ-барбер', en: 'Master Barber' },
    experience: 9,
    rating: 4.9,
    completed: 1840,
    priceMultiplier: 1.25,
    hours: '09:00 - 20:00',
    specialty: {
      uz: 'Klassik va Fade',
      ru: 'Классика и Фейд',
      en: 'Classic & Fade',
    },
    bio: {
      uz: 'Aniq chiziqlar, zamonaviy skin fade va soqol geometriyasi bo‘yicha mutaxassis.',
      ru: 'Специалист по точным линиям, современному skin fade и геометрии бороды.',
      en: 'Specialist in sharp lines, modern skin fades, and clean beard geometry.',
    },
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'rustam',
    name: 'Рустам Алиев',
    role: { uz: 'Senior Barber', ru: 'Старший барбер', en: 'Senior Barber' },
    experience: 7,
    rating: 4.8,
    completed: 1420,
    priceMultiplier: 1.15,
    hours: '10:00 - 21:00',
    specialty: {
      uz: 'Soqol parvarishi',
      ru: 'Моделирование бороды',
      en: 'Beard Sculpting',
    },
    bio: {
      uz: 'Issiq sochiq bilan xavfli ustara va murakkab soqol shakllantirish ustasi.',
      ru: 'Мастер опасного бритья с горячим полотенцем и сложного ухода за бородой.',
      en: 'Master of hot towel straight-razor shaves and detailed beard sculpting.',
    },
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'aziz',
    name: 'Азиз Рахимов',
    role: { uz: 'Style Barber', ru: 'Барбер-стилист', en: 'Style Barber' },
    experience: 5,
    rating: 4.9,
    completed: 980,
    priceMultiplier: 1.0,
    hours: '09:00 - 21:00',
    specialty: {
      uz: 'Krop va tekstura',
      ru: 'Кроп и текстура',
      en: 'Crop & Texture',
    },
    bio: {
      uz: 'Yevropa uslubidagi teksturali soch turmaklari va qulay kundalik ukladka.',
      ru: 'Европейские текстурные стрижки и лёгкая повседневная укладка.',
      en: 'European textured haircuts tailored for effortless daily styling.',
    },
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dmitriy',
    name: 'Дмитрий Волков',
    role: { uz: 'Master Barber', ru: 'Мастер-барбер', en: 'Master Barber' },
    experience: 8,
    rating: 4.9,
    completed: 1650,
    priceMultiplier: 1.2,
    hours: '10:00 - 20:00',
    specialty: {
      uz: 'Uzun sochlar',
      ru: 'Средняя и длинная длина',
      en: 'Long Hair & Scissor Work',
    },
    bio: {
      uz: 'Qaychi bilan nozik ishlash va erkaklar uchun tabiiy hajmli turmaklar.',
      ru: 'Тонкая работа ножницами и естественные объёмные мужские стрижки.',
      en: 'Precision scissor work and natural volume haircuts for longer styles.',
    },
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bekzod',
    name: 'Бекзод Тошматов',
    role: { uz: 'Barber', ru: 'Барбер', en: 'Barber' },
    experience: 4,
    rating: 4.7,
    completed: 760,
    priceMultiplier: 0.95,
    hours: '09:00 - 21:00',
    specialty: {
      uz: 'Fade va kontur',
      ru: 'Фейд и окантовка',
      en: 'Fade & Line-Up',
    },
    bio: {
      uz: 'Toza taper fade, tez va sifatli xizmat, zamonaviy yoshlar uslubi.',
      ru: 'Чистый taper fade, быстрая и аккуратная работа в современном стиле.',
      en: 'Clean taper fades and sharp line-ups with efficient attention to detail.',
    },
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sardor',
    name: 'Сардор Юсупов',
    role: { uz: 'Kids & Classic', ru: 'Детский и классический', en: 'Kids & Classic' },
    experience: 6,
    rating: 4.8,
    completed: 1120,
    priceMultiplier: 1.0,
    hours: '09:00 - 19:00',
    specialty: {
      uz: 'Bolalar va oilaviy',
      ru: 'Детские и классика',
      en: 'Kids & Classic Cuts',
    },
    bio: {
      uz: 'Bolalar bilan oson til topishadi, klassik va ozoda soch turmaklari ustasi.',
      ru: 'Отлично ладит с детьми, делает аккуратную классику и комфортный сервис.',
      en: 'Calm and patient with kids, specializing in neat classic cuts.',
    },
    photo: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'artur',
    name: 'Артур Соколов',
    role: { uz: 'VIP Barber', ru: 'VIP-барбер', en: 'VIP Barber' },
    experience: 11,
    rating: 5.0,
    completed: 2290,
    priceMultiplier: 1.35,
    hours: '11:00 - 21:00',
    specialty: {
      uz: 'Premium paketlar',
      ru: 'Премиум-уход',
      en: 'Premium Grooming',
    },
    bio: {
      uz: 'To‘liq obraz yaratish, premium kosmetika va individual konsultatsiya.',
      ru: 'Полный подбор образа, премиальный уход и индивидуальная консультация.',
      en: 'Complete image crafting, luxury grooming rituals, and private consultations.',
    },
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
  },
];

export const INITIAL_SERVICES = [
  {
    id: 'haircut-classic',
    category: 'haircuts',
    name: { uz: 'Klassik soch turmagi', ru: 'Мужская стрижка', en: 'Signature Haircut' },
    desc: {
      uz: 'Bosh yuvish, individual shakl, kontur va ukladka.',
      ru: 'Мытьё головы, подбор формы, окантовка и укладка.',
      en: 'Wash, tailored shape, clean outline, and finish styling.',
    },
    duration: 45,
    price: 120000,
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'skin-fade',
    category: 'haircuts',
    name: { uz: 'Skin Fade', ru: 'Скин Фейд', en: 'Skin Fade' },
    desc: {
      uz: 'Silliq o‘tish, aniq chiziqlar va premium yakun.',
      ru: 'Плавный переход в ноль, чёткие контуры и укладка.',
      en: 'Seamless zero fade, razor-sharp edges, and styling.',
    },
    duration: 45,
    price: 135000,
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'beard-style',
    category: 'beard',
    name: { uz: 'Soqol modellash', ru: 'Моделирование бороды', en: 'Beard Sculpting' },
    desc: {
      uz: 'Issiq sochiq, ustara bilan tekislash va yog‘ parvarishi.',
      ru: 'Горячее полотенце, окантовка бритвой и уход маслом.',
      en: 'Hot towel prep, razor detailing, and nourishing beard oil.',
    },
    duration: 30,
    price: 90000,
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'combo-royal',
    category: 'combos',
    name: { uz: 'Soch + Soqol kombo', ru: 'Комбо: Стрижка + Борода', en: 'Hair & Beard Combo' },
    desc: {
      uz: 'To‘liq obraz: soch turmagi, soqol shakli, yuvish va parvarish.',
      ru: 'Полный образ: стрижка, борода, мытьё и финишный уход.',
      en: 'Full look: haircut, beard sculpting, wash, and finish.',
    },
    duration: 75,
    price: 190000,
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'hair-wash',
    category: 'washing',
    name: { uz: 'Yuvish va ukladka', ru: 'Мытьё и укладка', en: 'Wash & Style' },
    desc: {
      uz: 'Tinchlantiruvchi massaj, premium shampun va ukladka.',
      ru: 'Освежающее мытьё с массажем головы и укладка.',
      en: 'Refreshing scalp wash, light massage, and styling.',
    },
    duration: 20,
    price: 55000,
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'winter-vip',
    category: 'premium',
    name: { uz: 'NORTHCUT Winter VIP', ru: 'NORTHCUT Winter VIP', en: 'NORTHCUT Winter VIP' },
    desc: {
      uz: 'Soch, soqol, yuz niqobi, issiq sochiq va bayramona parvarish.',
      ru: 'Стрижка, борода, чёрная маска, горячее полотенце и премиум-уход.',
      en: 'Haircut, beard ritual, charcoal mask, hot towel, and premium finish.',
    },
    duration: 90,
    price: 270000,
    image: 'https://images.unsplash.com/photo-1532710093739-9470acff878f?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'kids-cut',
    category: 'kids',
    name: { uz: 'Bolalar soch turmagi', ru: 'Детская стрижка', en: "Children's Haircut" },
    desc: {
      uz: '12 yoshgacha bolalar uchun qulay va ozoda soch turmagi.',
      ru: 'Аккуратная и комфортная стрижка для детей до 12 лет.',
      en: 'Gentle, neat haircut for kids up to 12 years old.',
    },
    duration: 30,
    price: 85000,
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=700&q=80',
  },
];

export const TRANSLATIONS = {
  ru: {
    brandSub: 'Зимний выпуск',
    nav: {
      home: 'Главная',
      barbers: 'Барберы',
      services: 'Услуги и цены',
      booking: 'Онлайн-запись',
      myBookings: 'Мои записи',
    },
    searchPlaceholder: 'Поиск барбера или услуги...',
    snowOn: 'Снег вкл',
    snowOff: 'Снег выкл',
    lightTheme: 'Зима',
    darkTheme: 'Ночь',
    heroTag: 'Зимний сезон 2026',
    heroTitle: 'Your Style. Your Barber. Your Time.',
    heroDesc:
      'Премиальный барбершоп в атмосфере европейской зимы. 7 мастеров, отдельные графики и честная онлайн-запись без ожиданий.',
    bookBtn: 'Записаться',
    viewBarbers: 'Наши барберы',
    promoTitle: 'Новогоднее предложение: −15% на комбо «Стрижка + Борода»',
    promoDesc: 'Действует на утренние визиты с 09:00 до 12:00 весь декабрь.',
    meetBarbers: 'Наши мастера',
    popularServices: 'Популярные услуги',
    whyUs: 'Почему NORTHCUT',
    reviewsTitle: 'Отзывы клиентов',
    hoursTitle: 'Режим работы',
    locationTitle: 'Адрес студии',
    locationText: 'Ташкент, ул. Амира Темура, 42',
    hoursText: 'Ежедневно: 09:00 – 21:00',
    phoneText: '+998 71 200 45 45',
    whyItems: [
      { title: '7 независимых мастеров', text: 'У каждого барбера свой график, стиль и свободные слоты.' },
      { title: 'Без накладок', text: 'Занятое время сразу закрывается и недоступно другим клиентам.' },
      { title: 'Зимняя атмосфера', text: 'Спокойный сервис, тёплые полотенца и премиальная косметика.' },
    ],
    all: 'Все',
    categories: {
      haircuts: 'Стрижки',
      beard: 'Борода',
      combos: 'Комбо',
      washing: 'Мытьё',
      premium: 'Премиум',
      kids: 'Детские',
    },
    expYears: 'лет опыта',
    cutsDone: 'стрижек',
    fromPrice: 'от',
    minutes: 'мин',
    currency: 'сум',
    selectBarber: 'Выберите барбера',
    selectService: 'Выберите услугу',
    selectDate: 'Выберите дату',
    selectTime: 'Выберите время',
    yourInfo: 'Ваши данные',
    fullName: 'Имя и фамилия',
    phone: 'Номер телефона',
    confirmBooking: 'Подтвердить запись',
    bookingSuccess: 'Запись подтверждена!',
    bookingId: 'Номер брони',
    noSlots: 'На эту дату свободных окон нет',
    upcoming: 'Предстоящие',
    history: 'История',
    cancel: 'Отменить запись',
    cancelled: 'Отменена',
    confirmed: 'Подтверждена',
    emptyBookings: 'У вас пока нет записей',
    back: 'Назад',
    next: 'Далее',
    close: 'Закрыть',
    availableToday: 'Свободные окна',
    bookWithBarber: 'Записаться к мастеру',
    favoritesOnly: 'Избранные',
    validationError: 'Заполните имя (мин. 2 символа) и корректный номер телефона.',
    slotTakenError: 'Это время уже занято. Выберите другой слот.',
  },
  uz: {
    brandSub: 'Qishki mavsum',
    nav: {
      home: 'Bosh sahifa',
      barbers: 'Barberlar',
      services: 'Xizmatlar',
      booking: 'Onlayn yozilish',
      myBookings: 'Mening yozuvlarim',
    },
    searchPlaceholder: 'Barber yoki xizmat qidirish...',
    snowOn: 'Qor yoniq',
    snowOff: 'Qor o‘chiq',
    lightTheme: 'Qish',
    darkTheme: 'Tun',
    heroTag: 'Qishki mavsum 2026',
    heroTitle: 'Your Style. Your Barber. Your Time.',
    heroDesc:
      'Yevropa qishki muhitidagi premium barbershop. 7 ta usta, alohida jadvallar va navbatsiz aniq onlayn yozilish.',
    bookBtn: 'Yozilish',
    viewBarbers: 'Bizning barberlar',
    promoTitle: 'Yangi yil taklifi: «Soch + Soqol» kombosiga −15%',
    promoDesc: 'Dekabr davomida soat 09:00 dan 12:00 gacha amal qiladi.',
    meetBarbers: 'Bizning ustalar',
    popularServices: 'Mashhur xizmatlar',
    whyUs: 'Nega NORTHCUT',
    reviewsTitle: 'Mijozlar fikri',
    hoursTitle: 'Ish vaqti',
    locationTitle: 'Manzil',
    locationText: 'Toshkent, Amir Temur ko‘chasi, 42',
    hoursText: 'Har kuni: 09:00 – 21:00',
    phoneText: '+998 71 200 45 45',
    whyItems: [
      { title: '7 ta mustaqil usta', text: 'Har bir barberning o‘z jadvali va bo‘sh vaqtlari bor.' },
      { title: 'Duplikatsiz yozilish', text: 'Band qilingan vaqt darhol yopiladi.' },
      { title: 'Qishki qulaylik', text: 'Issiq sochiqlar va premium parvarish vositalari.' },
    ],
    all: 'Barchasi',
    categories: {
      haircuts: 'Soch turmaklari',
      beard: 'Soqol',
      combos: 'Kombo',
      washing: 'Yuvish',
      premium: 'Premium',
      kids: 'Bolalar',
    },
    expYears: 'yil tajriba',
    cutsDone: 'xizmat',
    fromPrice: 'dan',
    minutes: 'daq',
    currency: 'so‘m',
    selectBarber: 'Barberni tanlang',
    selectService: 'Xizmatni tanlang',
    selectDate: 'Sanani tanlang',
    selectTime: 'Vaqtni tanlang',
    yourInfo: 'Ma’lumotlaringiz',
    fullName: 'Ism va familiya',
    phone: 'Telefon raqam',
    confirmBooking: 'Tasdiqlash',
    bookingSuccess: 'Yozilish tasdiqlandi!',
    bookingId: 'Bron raqami',
    noSlots: 'Bu sanada bo‘sh vaqt yo‘q',
    upcoming: 'Kutilayotgan',
    history: 'Tarix',
    cancel: 'Bekor qilish',
    cancelled: 'Bekor qilingan',
    confirmed: 'Tasdiqlangan',
    emptyBookings: 'Hozircha yozuvlar yo‘q',
    back: 'Orqaga',
    next: 'Keyingi',
    close: 'Yopish',
    availableToday: 'Bo‘sh vaqtlar',
    bookWithBarber: 'Ustaga yozilish',
    favoritesOnly: 'Sevimlilar',
    validationError: 'Ism va to‘g‘ri telefon raqamini kiriting.',
    slotTakenError: 'Bu vaqt band qilingan. Boshqa vaqt tanlang.',
  },
  en: {
    brandSub: 'Winter Edition',
    nav: {
      home: 'Home',
      barbers: 'Barbers',
      services: 'Services',
      booking: 'Book Online',
      myBookings: 'My Bookings',
    },
    searchPlaceholder: 'Search barber or service...',
    snowOn: 'Snow On',
    snowOff: 'Snow Off',
    lightTheme: 'Light',
    darkTheme: 'Midnight',
    heroTag: 'Winter Season 2026',
    heroTitle: 'Your Style. Your Barber. Your Time.',
    heroDesc:
      'A luxury winter-edition barbershop. 7 master barbers, independent schedules, and real-time collision-free booking.',
    bookBtn: 'Book an Appointment',
    viewBarbers: 'Meet Our Barbers',
    promoTitle: 'Holiday Offer: 15% Off Hair & Beard Combo',
    promoDesc: 'Valid on morning appointments between 09:00 and 12:00 all December.',
    meetBarbers: 'Meet Our Barbers',
    popularServices: 'Popular Services',
    whyUs: 'Why Choose NORTHCUT',
    reviewsTitle: 'Customer Reviews',
    hoursTitle: 'Working Hours',
    locationTitle: 'Location',
    locationText: 'Tashkent, 42 Amir Temur Avenue',
    hoursText: 'Daily: 09:00 – 21:00',
    phoneText: '+998 71 200 45 45',
    whyItems: [
      { title: '7 Independent Barbers', text: 'Each barber keeps a dedicated schedule and open slots.' },
      { title: 'Zero Double-Booking', text: 'Booked slots lock immediately across the platform.' },
      { title: 'Winter Hospitality', text: 'Calm service, hot towels, and premium grooming products.' },
    ],
    all: 'All',
    categories: {
      haircuts: 'Haircuts',
      beard: 'Beard',
      combos: 'Combos',
      washing: 'Washing',
      premium: 'Premium',
      kids: 'Kids',
    },
    expYears: 'yrs exp',
    cutsDone: 'cuts',
    fromPrice: 'from',
    minutes: 'min',
    currency: 'UZS',
    selectBarber: 'Select a Barber',
    selectService: 'Select a Service',
    selectDate: 'Choose Date',
    selectTime: 'Select Time',
    yourInfo: 'Your Information',
    fullName: 'Full Name',
    phone: 'Phone Number',
    confirmBooking: 'Confirm Appointment',
    bookingSuccess: 'Booking Confirmed!',
    bookingId: 'Booking ID',
    noSlots: 'No available slots on this date',
    upcoming: 'Upcoming',
    history: 'History',
    cancel: 'Cancel Appointment',
    cancelled: 'Cancelled',
    confirmed: 'Confirmed',
    emptyBookings: 'No appointments yet',
    back: 'Back',
    next: 'Next',
    close: 'Close',
    availableToday: 'Available Slots',
    bookWithBarber: 'Book with Barber',
    favoritesOnly: 'Favorites',
    validationError: 'Please enter a valid name and phone number.',
    slotTakenError: 'That slot was just booked. Please pick another time.',
  },
};

export const REVIEWS = [
  {
    id: 1,
    name: 'Алексей Н.',
    rating: 5,
    text: {
      ru: 'Лучший фейд в городе и очень уютная зимняя атмосфера. Записался к Тимуру — всё чётко по времени.',
      uz: 'Shahardagi eng zo‘r fade va qishki shinam muhit. Timurga yozildim — hammasi o‘z vaqtida.',
      en: 'Best fade in town with a calm winter atmosphere. Booked Timur and everything ran right on schedule.',
    },
  },
  {
    id: 2,
    name: 'Жасур М.',
    rating: 5,
    text: {
      ru: 'Удобная онлайн-запись, сразу видно свободные окна каждого мастера. Рустам отлично сделал бороду.',
      uz: 'Qulay onlayn yozilish, har bir ustaning bo‘sh vaqti ko‘rinadi. Rustam soqolni zo‘r tekisladi.',
      en: 'Super clean booking flow where every barber schedule is clear. Rustam nailed my beard.',
    },
  },
  {
    id: 3,
    name: 'Игорь П.',
    rating: 5,
    text: {
      ru: 'Приятный сервис без суеты. Ночной режим сайта вообще выглядит как отдельный продукт.',
      uz: 'Shovqinsiz va sifatli xizmat. Saytning tungi mavzusi juda chiroyli chiqqan.',
      en: 'Relaxed service with no rush. The midnight theme looks like a true luxury studio.',
    },
  },
];

function generateTimeSlots(hoursRange) {
  const [startStr, endStr] = hoursRange.split('-').map((s) => s.trim());
  const startHour = Number(startStr.split(':')[0]);
  const endHour = Number(endStr.split(':')[0]);
  const slots = [];
  for (let h = startHour; h < endHour; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
    slots.push(`${String(h).padStart(2, '0')}:45`);
  }
  return slots;
}

export function formatPrice(amount, currencyLabel) {
  return `${Math.round(amount).toLocaleString('ru-RU')} ${currencyLabel}`;
}

export function SettingsProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('northcut_lang') || 'ru');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  const [barbers] = useState(INITIAL_BARBERS);
  const [services] = useState(INITIAL_SERVICES);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('northcut_favorites') || '[]');
    } catch {
      return [];
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('northcut_bookings') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('northcut_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('northcut_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('northcut_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const t = useMemo(() => TRANSLATIONS[language] || TRANSLATIONS.ru, [language]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  const toggleFavorite = (barberId) => {
    setFavorites((prev) =>
      prev.includes(barberId) ? prev.filter((id) => id !== barberId) : [...prev, barberId]
    );
  };

  const getAvailableSlots = (barberId, date) => {
    const barber = barbers.find((b) => b.id === barberId);
    if (!barber || !date) return [];
    const allSlots = generateTimeSlots(barber.hours);
    const taken = new Set(
      bookings
        .filter((b) => b.barberId === barberId && b.date === date && b.status !== 'cancelled')
        .map((b) => b.time)
    );
    return allSlots.filter((slot) => !taken.has(slot));
  };

  const notifyTelegramBackend = async (event, payload) => {
    const apiBase = import.meta.env.VITE_API_URL;
    if (!apiBase) return;
    try {
      await fetch(`${apiBase}/api/bookings/notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event, ...payload }),
      });
    } catch {
      // Backend optional until connected
    }
  };

  const createBooking = ({ barberId, serviceId, date, time, customerName, phone }) => {
    const conflict = bookings.some(
      (b) =>
        b.barberId === barberId &&
        b.date === date &&
        b.time === time &&
        b.status !== 'cancelled'
    );
    if (conflict) {
      return { ok: false, error: t.slotTakenError };
    }

    const barber = barbers.find((b) => b.id === barberId);
    const service = services.find((s) => s.id === serviceId);
    const price = Math.round((service?.price || 0) * (barber?.priceMultiplier || 1));

    const newBooking = {
      id: `NC-${String(Date.now()).slice(-6)}`,
      barberId,
      barberName: barber?.name || '',
      serviceId,
      serviceName: service?.name || {},
      price,
      duration: service?.duration || 45,
      date,
      time,
      customerName: customerName.trim(),
      phone: phone.trim(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    notifyTelegramBackend('created', newBooking);
    showToast(t.bookingSuccess, 'success');
    return { ok: true, booking: newBooking };
  };

  const cancelBooking = (bookingId) => {
    let target = null;
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          target = { ...b, status: 'cancelled' };
          return target;
        }
        return b;
      })
    );
    if (target) notifyTelegramBackend('cancelled', target);
    showToast(t.cancelled, 'info');
  };

  return (
    <SettingsContext.Provider
      value={{
        language,
        setLanguage,
        t,
        searchQuery,
        setSearchQuery,
        barbers,
        services,
        favorites,
        toggleFavorite,
        bookings,
        getAvailableSlots,
        createBooking,
        cancelBooking,
        toast,
        showToast,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
