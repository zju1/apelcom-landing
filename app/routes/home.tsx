"use client";

import { useEffect, useRef, useState } from "react";
import type { Route } from "./+types/home";
import { motion, AnimatePresence } from "framer-motion";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Apel Commerce — интернет-магазин на iOS, Android, Web и Telegram" },
    {
      name: "description",
      content:
        "Готовая платформа для запуска интернет-магазина на четырёх каналах сразу. Один каталог, одна админ-панель, запуск за 14 дней.",
    },
  ];
}

type Lang = "ru" | "uz";

const dict = {
  ru: {
    nav: { features: "Возможности", showcase: "Интерфейс", pricing: "Тарифы", faq: "Вопросы", contact: "Связаться" },
    hero: {
      pill: "Платформа №1 для онлайн-торговли в Узбекистане",
      title1: "Запустите интернет-магазин",
      title2: "за 14 дней.",
      title3: "На всех платформах сразу.",
      desc: "iOS, Android, Web и Telegram Mini App. Один каталог, одна админ-панель, четыре канала продаж — без разработки с нуля.",
      cta1: "Открыть демо",
      cta2: "Получить расчёт",
      trust: "Без обязательств · Демо за 30 секунд · Поддержка на русском и узбекском",
    },
    proof: {
      label: "Уже работают на платформе",
      logos: ["Samarqand Foods", "Toshkent Market", "Bukhara Bazaar", "Andijan Plus", "Fergana Mall"],
    },
    pain: {
      eyebrow: "Проблема",
      title: "Запустить интернет-магазин — это месяцы разработки и десятки тысяч долларов.",
      desc: "Большинство платформ дают только сайт. Чтобы продавать в приложениях и Telegram — нужна отдельная команда, отдельный бюджет, отдельные сроки. Каждый канал — это новый проект с нуля.",
    },
    solution: {
      eyebrow: "Решение",
      title: "Один продукт. Все каналы. Сразу.",
      desc: "Apel Commerce объединяет iOS, Android, Web и Telegram в одну платформу с единой админ-панелью. Запускаетесь сразу везде, где есть ваш клиент.",
      bullets: [
        ["14 дней", "от подписания договора до боевого запуска"],
        ["−68%", "стоимости по сравнению с разработкой с нуля"],
        ["4 в 1", "один каталог, четыре канала, одна админ-панель"],
      ] as [string, string][],
    },
    showcaseOrders: {
      eyebrow: "Управление заказами",
      title: "Все заказы — на одном экране",
      desc: "Фильтры по статусу, поиск, обработка оплат и доставки в одном интерфейсе. Никаких таблиц в Excel.",
      points: [
        "Статусы: новый → в работе → доставка → завершён",
        "Поиск по ID, клиенту, дате, сумме",
        "Интеграция с курьерскими службами и POS",
        "Уведомления клиенту на каждом этапе",
      ],
      url: "admin.apelcommerce.uz/orders",
      fragTitle: "Новый заказ",
      fragSub: "#A-1284 · 248 500 UZS",
      fragTime: "2 секунды назад",
    },
    showcaseAdmin: {
      eyebrow: "Каталог и товары",
      title: "Каталог, который любят менеджеры",
      desc: "Категории и подкатегории, массовая загрузка, гибкие цены, остатки на складе. Всё в одном месте.",
      points: [
        "Drag & drop структура категорий",
        "Загрузка фото пачкой и автообрезка",
        "Гибкие скидки и спецпредложения",
        "Учёт остатков по складам",
      ],
      url: "admin.apelcommerce.uz/catalog",
      fragLabel: "Товаров в каталоге",
      fragValue: "1 284",
      fragTrend: "+18% за неделю",
    },
    showcaseClient: {
      eyebrow: "Клиентское приложение",
      title: "Интерфейс, который продаёт",
      desc: "Быстрая загрузка, понятная корзина, оплата в два касания. Дизайн уровня Wildberries и Ozon.",
      points: [
        "Покупка в 2 касания",
        "Push-уведомления и персонализация",
        "Отзывы, рейтинги, рекомендации",
        "Apple Pay, Click, Payme, Uzcard (скоро)",
      ],
      url: "shop.apelcommerce.uz",
    },
    features: {
      eyebrow: "Возможности",
      title: "Всё нужное для онлайн-магазина — из коробки",
      items: [
        ["Аналитика в реальном времени", "Продажи, конверсия, поведение клиентов, источники трафика."],
        ["Маркетинговые инструменты", "Промокоды, скидки, рассылки, реферальные программы."],
        ["Многосклад", "Учёт остатков по нескольким точкам и складам."],
        ["Платёжные интеграции", "Click, Payme, Uzcard, Humo и Apple Pay (скоро)."],
        ["Доставка и логистика", "Yandex Go, BTS, Express24 и собственный курьер."],
        ["API и вебхуки", "Открытый API для интеграций с 1С, Bitrix, AmoCRM."],
      ] as [string, string][],
    },
    roi: {
      eyebrow: "ROI",
      title: "Сколько вы экономите с Apel Commerce",
      compareLeft: "Разработка с нуля",
      compareRight: "Apel Commerce",
      rows: [
        ["iOS приложение", "$8 000 – 15 000", "Включено"],
        ["Android приложение", "$8 000 – 15 000", "Включено"],
        ["Веб-платформа", "$5 000 – 12 000", "Включено"],
        ["Telegram Mini App", "$3 000 – 7 000", "Включено"],
        ["Админ-панель", "$10 000 – 20 000", "Включено"],
        ["Сроки запуска", "6–12 месяцев", "14 дней"],
      ] as [string, string, string][],
      footerLeft: "От $34 000",
      footerRight: "От $3 100",
      save: "Экономия $30 900",
    },
    testimonial: {
      quote: "За две недели запустили магазин на всех платформах. То, что раньше требовало команду из 6 разработчиков и год работы, теперь работает у нас в продакшне — и продаёт.",
      author: "Алишер Файзуллаев",
      role: "Основатель, Apel Commerce",
    },
    pricing: {
      eyebrow: "Тарифы",
      title: "Прозрачная цена. Без скрытых платежей.",
      mobile: { title: "Мобильные приложения", sub: "iOS + Android", price: "$2 000", items: ["Нативные iOS и Android", "Push-уведомления", "Платежи и доставка", "Техническая поддержка"] },
      bundle: { title: "Все каналы продаж", sub: "Mobile + Web + Telegram — экономия 23%", price: "$3 100", was: "$4 000", save: "−$900", badge: "Популярный", items: ["Мобильные приложения (iOS + Android)", "Веб-платформа", "Telegram Mini App", "Единая админ-панель", "Все интеграции включены", "Приоритетная поддержка", "Бесплатные обновления (1 год)"] },
      web: { title: "Веб-решения", sub: "Web + Telegram", price: "$2 000", items: ["Адаптивный веб-сайт", "Telegram Mini App", "Платежи и доставка", "Техническая поддержка"] },
      cta: "Выбрать",
      note: "Все цены — единоразовый платёж. Хостинг и поддержка первого года включены.",
    },
    faq: {
      eyebrow: "Частые вопросы",
      title: "Ответы на главные вопросы",
      items: [
        ["Сколько занимает запуск?", "Стандартный запуск — 14 рабочих дней с момента подписания договора. Включает настройку всех четырёх каналов, миграцию каталога и обучение команды."],
        ["Я смогу управлять магазином сам?", "Да. Админ-панель устроена так, что не требует программистов. Если умеете пользоваться Instagram — справитесь и здесь. Плюс мы проводим обучение."],
        ["Что с обновлениями?", "Первый год обновления бесплатные. Дальше — по подписке от $50/месяц или единоразово при выходе крупных версий."],
        ["Кому принадлежит код и данные?", "Вам. Мы предоставляем платформу, но ваши товары, заказы и клиенты — ваши. По запросу выгружаем всю базу."],
        ["Какие платежи поддерживаете?", "Click, Payme, Uzcard, Humo. Apple Pay и зарубежные карты — в разработке (запуск Q2 2026)."],
        ["Что если нужно что-то нестандартное?", "Базовый функционал покрывает 95% задач. Кастомизации обсуждаем индивидуально — от $500 за фичу."],
      ] as [string, string][],
    },
    finalCta: {
      title: "Готовы запустить магазин за 14 дней?",
      desc: "Покажем демо, рассчитаем смету под вашу нишу. Без обязательств.",
      btn1: "Открыть демо",
      btn2: "Связаться",
    },
    footer: {
      tagline: "Платформа №1 для интернет-магазинов в Узбекистане.",
      contacts: "Контакты",
      socials: "Соцсети",
      product: "Продукт",
      copy: "© {year} Apel Commerce",
      made: "Ташкент · Узбекистан",
    },
    modal: {
      title: "Поговорим",
      desc: "Выберите удобный канал — ответим в течение часа.",
      labels: { phone: "Телефон", telegram: "Telegram", instagram: "Instagram" },
    },
  },
  uz: {
    nav: { features: "Imkoniyatlar", showcase: "Interfeys", pricing: "Tariflar", faq: "Savollar", contact: "Aloqa" },
    hero: {
      pill: "O'zbekistonda onlayn savdo uchun №1 platforma",
      title1: "Internet-do'konni",
      title2: "14 kunda ishga tushiring.",
      title3: "Barcha platformalarda birdaniga.",
      desc: "iOS, Android, Web va Telegram Mini App. Bitta katalog, bitta admin-panel, to'rt savdo kanali — noldan ishlab chiqishsiz.",
      cta1: "Demoni ochish",
      cta2: "Hisob-kitob olish",
      trust: "Majburiyatsiz · 30 soniyada demo · Rus va o'zbek tilida qo'llab-quvvatlash",
    },
    proof: {
      label: "Platformada allaqachon ishlayotganlar",
      logos: ["Samarqand Foods", "Toshkent Market", "Bukhara Bazaar", "Andijan Plus", "Fergana Mall"],
    },
    pain: {
      eyebrow: "Muammo",
      title: "Internet-do'kon ishga tushirish — oylik ishlab chiqish va o'n minglab dollarlar.",
      desc: "Ko'p platformalar faqat sayt beradi. Ilovalar va Telegramda sotish uchun alohida jamoa, alohida byudjet, alohida muddat kerak. Har bir kanal — noldan yangi loyiha.",
    },
    solution: {
      eyebrow: "Yechim",
      title: "Bitta mahsulot. Barcha kanallar. Birdaniga.",
      desc: "Apel Commerce iOS, Android, Web va Telegramni yagona admin-panelli bitta platformaga birlashtiradi. Mijozingiz qaerda bo'lsa, o'sha yerda ishga tushasiz.",
      bullets: [
        ["14 kun", "shartnomadan jangovar ishga tushgacha"],
        ["−68%", "noldan ishlab chiqishga nisbatan tejash"],
        ["4 ta 1da", "bitta katalog, to'rt kanal, bitta admin-panel"],
      ] as [string, string][],
    },
    showcaseOrders: {
      eyebrow: "Buyurtmalarni boshqarish",
      title: "Barcha buyurtmalar — bitta ekranda",
      desc: "Status bo'yicha filtrlar, qidiruv, to'lov va yetkazib berish bitta interfeysda. Excel jadvallari kerak emas.",
      points: [
        "Statuslar: yangi → ishda → yetkazib berish → tugallandi",
        "ID, mijoz, sana, summa bo'yicha qidiruv",
        "Kuryerlar va POS bilan integratsiya",
        "Mijozga har bosqichda bildirishnoma",
      ],
      url: "admin.apelcommerce.uz/orders",
      fragTitle: "Yangi buyurtma",
      fragSub: "#A-1284 · 248 500 UZS",
      fragTime: "2 soniya oldin",
    },
    showcaseAdmin: {
      eyebrow: "Katalog va mahsulotlar",
      title: "Menejerlar yaxshi ko'radigan katalog",
      desc: "Kategoriyalar va kichik kategoriyalar, ommaviy yuklash, moslashuvchan narxlar, ombor qoldiqlari. Hammasi bitta joyda.",
      points: [
        "Drag & drop kategoriya tuzilishi",
        "Rasmlarni ommaviy yuklash va avtokesish",
        "Moslashuvchan chegirmalar va aksiyalar",
        "Omborlar bo'yicha qoldiqlar hisobi",
      ],
      url: "admin.apelcommerce.uz/catalog",
      fragLabel: "Katalogdagi mahsulotlar",
      fragValue: "1 284",
      fragTrend: "+18% haftalik",
    },
    showcaseClient: {
      eyebrow: "Mijoz ilovasi",
      title: "Sotadigan interfeys",
      desc: "Tez yuklanish, tushunarli savatcha, ikki bosishda to'lov. Wildberries va Ozon darajasidagi dizayn.",
      points: [
        "2 bosishda xarid",
        "Push-bildirishnomalar va personalizatsiya",
        "Sharhlar, reytinglar, tavsiyalar",
        "Apple Pay, Click, Payme, Uzcard (tez orada)",
      ],
      url: "shop.apelcommerce.uz",
    },
    features: {
      eyebrow: "Imkoniyatlar",
      title: "Onlayn-do'kon uchun kerakli barchasi — qutidan",
      items: [
        ["Real vaqt tahlili", "Sotuvlar, konversiya, mijozlar harakati, trafik manbalari."],
        ["Marketing vositalari", "Promokodlar, chegirmalar, xat tarqatish, referal dasturlar."],
        ["Ko'p ombor", "Bir nechta nuqta va omborlar bo'yicha qoldiqlar hisobi."],
        ["To'lov integratsiyalari", "Click, Payme, Uzcard, Humo va Apple Pay (tez orada)."],
        ["Yetkazib berish", "Yandex Go, BTS, Express24 va o'z kuryeringiz."],
        ["API va vebhuklar", "1S, Bitrix, AmoCRM bilan integratsiya uchun ochiq API."],
      ] as [string, string][],
    },
    roi: {
      eyebrow: "ROI",
      title: "Apel Commerce bilan qancha tejaysiz",
      compareLeft: "Noldan ishlab chiqish",
      compareRight: "Apel Commerce",
      rows: [
        ["iOS ilovasi", "$8 000 – 15 000", "Kiritilgan"],
        ["Android ilovasi", "$8 000 – 15 000", "Kiritilgan"],
        ["Veb-platforma", "$5 000 – 12 000", "Kiritilgan"],
        ["Telegram Mini App", "$3 000 – 7 000", "Kiritilgan"],
        ["Admin-panel", "$10 000 – 20 000", "Kiritilgan"],
        ["Ishga tushirish muddati", "6–12 oy", "14 kun"],
      ] as [string, string, string][],
      footerLeft: "$34 000 dan",
      footerRight: "$3 100 dan",
      save: "$30 900 tejash",
    },
    testimonial: {
      quote: "Ikki haftada barcha platformalarda do'konni ishga tushirdik. Ilgari 6 dasturchili jamoa va bir yil ish talab qilingan narsa endi bizning prodakshnda — va sotmoqda.",
      author: "Alisher Fayzullayev",
      role: "Asoschi, Apel Commerce",
    },
    pricing: {
      eyebrow: "Tariflar",
      title: "Shaffof narx. Yashirin to'lovlarsiz.",
      mobile: { title: "Mobil ilovalar", sub: "iOS + Android", price: "$2 000", items: ["iOS va Android uchun mahalliy ilovalar", "Push-bildirishnomalar", "To'lov va yetkazib berish", "Texnik qo'llab-quvvatlash"] },
      bundle: { title: "Barcha savdo kanallari", sub: "Mobile + Web + Telegram — 23% tejash", price: "$3 100", was: "$4 000", save: "−$900", badge: "Mashhur", items: ["Mobil ilovalar (iOS + Android)", "Veb-platforma", "Telegram Mini App", "Yagona admin-panel", "Barcha integratsiyalar", "Ustuvor qo'llab-quvvatlash", "Bepul yangilanishlar (1 yil)"] },
      web: { title: "Veb-yechimlar", sub: "Web + Telegram", price: "$2 000", items: ["Moslashuvchan veb-sayt", "Telegram Mini App", "To'lov va yetkazib berish", "Texnik qo'llab-quvvatlash"] },
      cta: "Tanlash",
      note: "Barcha narxlar — bir martalik to'lov. Birinchi yil hosting va qo'llab-quvvatlash kiritilgan.",
    },
    faq: {
      eyebrow: "Tez-tez beriladigan savollar",
      title: "Asosiy savollarga javoblar",
      items: [
        ["Ishga tushirish qancha vaqt oladi?", "Standart ishga tushirish — shartnoma imzolangandan boshlab 14 ish kuni. To'rt kanalni sozlash, katalogni ko'chirish va jamoani o'qitishni o'z ichiga oladi."],
        ["Do'konni o'zim boshqarishim mumkinmi?", "Ha. Admin-panel dasturchilarni talab qilmaydi. Agar Instagramdan foydalana olsangiz — bu yerda ham bemalol. Bundan tashqari biz o'qitamiz."],
        ["Yangilanishlar qanday?", "Birinchi yil yangilanishlar bepul. Keyin — oyiga $50 dan obuna yoki yirik versiyalar chiqqanda bir martalik."],
        ["Kod va ma'lumotlar kimga tegishli?", "Sizga. Biz platforma beramiz, lekin mahsulotlar, buyurtmalar va mijozlar — sizniki. So'rov bo'yicha barcha bazani yuklab beramiz."],
        ["Qanday to'lovlarni qo'llab-quvvatlaysiz?", "Click, Payme, Uzcard, Humo. Apple Pay va xorijiy kartalar — ishlab chiqilmoqda (Q2 2026 ishga tushiriladi)."],
        ["Standart bo'lmagan narsa kerak bo'lsa-chi?", "Asosiy funksional 95% vazifani qoplaydi. Sozlamalarni individual muhokama qilamiz — funksiya uchun $500 dan."],
      ] as [string, string][],
    },
    finalCta: {
      title: "Do'konni 14 kunda ishga tushirishga tayyormisiz?",
      desc: "Demoni ko'rsatamiz, sohaga moslab smeta hisoblaymiz. Majburiyatsiz.",
      btn1: "Demoni ochish",
      btn2: "Aloqa",
    },
    footer: {
      tagline: "O'zbekistonda internet-do'konlar uchun №1 platforma.",
      contacts: "Aloqa",
      socials: "Ijtimoiy tarmoqlar",
      product: "Mahsulot",
      copy: "© {year} Apel Commerce",
      made: "Toshkent · O'zbekiston",
    },
    modal: {
      title: "Gaplashamiz",
      desc: "Qulay kanalni tanlang — bir soat ichida javob beramiz.",
      labels: { phone: "Telefon", telegram: "Telegram", instagram: "Instagram" },
    },
  },
} as const;

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease },
};

/* ───────────────── Helpers ───────────────── */

function LangDropdown({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const labels: Record<Lang, string> = { ru: "RU", uz: "UZ" };
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((v) => !v)} className="btn btn-ghost" aria-expanded={open}>
        {labels[lang]}
        <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M2 3.5L5 6.5L8 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-[calc(100%+6px)] min-w-full bg-white border hairline rounded-2xl z-50 overflow-hidden p-1 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.15)]"
          >
            {(["ru", "uz"] as Lang[]).map((l) => (
              <li key={l}>
                <button
                  onClick={() => { setLang(l); setOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-[13px] font-medium rounded-xl transition-colors ${
                    lang === l ? "bg-[color:var(--color-ink)] text-white" : "hover:bg-[color:var(--color-bg)]"
                  }`}
                >
                  {labels[l]}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Polished screenshot wrapper with browser chrome and halo. */
function Screenshot({
  src,
  url,
  alt,
  children,
  halo = true,
}: {
  src: string;
  url?: string;
  alt: string;
  children?: React.ReactNode;
  halo?: boolean;
}) {
  return (
    <div className="relative">
      {halo && <div className="halo" />}
      <div className="shot">
        {url && (
          <div className="shot-chrome">
            <span className="shot-chrome-dot" style={{ background: "#fc6058" }} />
            <span className="shot-chrome-dot" style={{ background: "#fdbc40" }} />
            <span className="shot-chrome-dot" style={{ background: "#34c749" }} />
            <span className="shot-chrome-url">{url}</span>
          </div>
        )}
        <img src={src} alt={alt} className="block w-full" />
      </div>
      {children}
    </div>
  );
}

function CheckIcon({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} style={style}>
      <circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.12" />
      <path d="M5 8.5L7 10.5L11 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FaqItem({ q, a, idx }: { q: string; a: string; idx: number }) {
  const [open, setOpen] = useState(idx === 0);
  return (
    <div className="border-b hairline">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-[16px] lg:text-[18px] tracking-tight">{q}</span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            open ? "bg-[color:var(--color-ink)] text-white rotate-45" : "bg-[color:var(--color-surface-2)] text-[color:var(--color-ink-soft)]"
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-12 text-[14px] leading-[1.6] text-[color:var(--color-ink-soft)]">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────────────── Page ───────────────── */

export default function Home() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("ru");
  const t = dict[lang];

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("apel-lang")) as Lang | null;
    if (saved === "ru" || saved === "uz") setLang(saved);
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("apel-lang", lang);
  }, [lang]);

  return (
    <div className="min-h-screen bg-[color:var(--color-bg)] text-[color:var(--color-ink)]">
      {/* ───── NAV ───── */}
      <header className="sticky top-0 z-40 bg-[color:var(--color-bg)]/85 backdrop-blur-xl border-b hairline">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 h-14 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg flex items-center justify-center font-display text-[13px] text-white" style={{ background: "var(--color-accent)" }}>A</span>
            <span className="font-display text-[15px] tracking-tight">Apel Commerce</span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {[
              ["#features", t.nav.features],
              ["#showcase", t.nav.showcase],
              ["#pricing", t.nav.pricing],
              ["#faq", t.nav.faq],
            ].map(([href, label]) => (
              <a key={href} href={href} className="px-3 py-1.5 rounded-full text-[13px] text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-ink)] hover:bg-[color:var(--color-surface-2)] transition-colors">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LangDropdown lang={lang} setLang={setLang} />
            <button onClick={() => setOpen(true)} className="btn btn-primary">{t.nav.contact}</button>
          </div>
        </div>
      </header>

      {/* ───── HERO ───── */}
      <section id="top" className="relative">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 pt-16 lg:pt-24 pb-12 lg:pb-16 text-center">
          <motion.a
            href="#features"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-[color:var(--color-surface)] border hairline text-[12px] font-medium text-[color:var(--color-ink-soft)] hover:border-[color:var(--color-line-strong)] transition-colors"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[color:var(--color-accent)]" />
            {t.hero.pill}
            <span aria-hidden className="text-[color:var(--color-mute)]">→</span>
          </motion.a>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="font-display text-[36px] sm:text-[52px] lg:text-[68px] leading-[1.02] tracking-[-0.04em] max-w-[860px] mx-auto"
          >
            {t.hero.title1} <span style={{ color: "var(--color-accent)" }}>{t.hero.title2}</span>
            <br />
            {t.hero.title3}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="mt-6 text-[15px] lg:text-[17px] leading-[1.55] text-[color:var(--color-ink-soft)] max-w-[580px] mx-auto"
          >
            {t.hero.desc}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            <a href="https://demo.apelcommerce.uz/" target="_blank" rel="noreferrer" className="btn btn-primary">
              {t.hero.cta1} <span aria-hidden>→</span>
            </a>
            <button onClick={() => setOpen(true)} className="btn btn-ghost">{t.hero.cta2}</button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 text-[12px] text-[color:var(--color-mute)]"
          >
            {t.hero.trust}
          </motion.div>

          {/* Hero screenshot with floating fragments */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.4 }}
            className="mt-14 lg:mt-20 relative"
          >
            <Screenshot
              src="/orders-full.png"
              url={t.showcaseOrders.url}
              alt="Apel Commerce admin"
            >
              {/* Floating fragment: new order toast */}
              <div className="frag absolute -left-4 sm:-left-10 top-[28%] w-[220px] hidden sm:block animate-[fadeIn_0.6s_ease_0.9s_both]">
                <div className="p-3.5 flex items-start gap-3">
                  <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[color:var(--color-accent-soft)] flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--color-accent)" }}>
                      <path d="M3 6h13l3 5v6a2 2 0 01-2 2h-2M3 6v11a2 2 0 002 2h2"/>
                      <circle cx="9" cy="19" r="2"/>
                      <circle cx="17" cy="19" r="2"/>
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[13px] tracking-tight">{t.showcaseOrders.fragTitle}</div>
                    <div className="text-[11px] text-[color:var(--color-ink-soft)] truncate">{t.showcaseOrders.fragSub}</div>
                    <div className="text-[10px] font-mono text-[color:var(--color-mute)] mt-1">{t.showcaseOrders.fragTime}</div>
                  </div>
                </div>
              </div>
              {/* Floating fragment: revenue stat */}
              <div className="frag absolute -right-4 sm:-right-10 bottom-[20%] w-[200px] hidden sm:block animate-[fadeIn_0.6s_ease_1.1s_both]">
                <div className="p-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[color:var(--color-mute)] mb-1">Revenue · 24h</div>
                  <div className="font-display text-[20px] tracking-tight">12 480 000 <span className="text-[12px] font-mono text-[color:var(--color-mute)]">UZS</span></div>
                  <div className="text-[11px] mt-1 flex items-center gap-1.5" style={{ color: "var(--color-success)" }}>
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 8L5 5L7 7L10 4M10 4H7M10 4V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    +24% vs прошлая неделя
                  </div>
                </div>
              </div>
            </Screenshot>
          </motion.div>
        </div>
      </section>

      {/* ───── PROOF (logo strip) ───── */}
      <section className="border-t border-b hairline bg-[color:var(--color-surface)]">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-8 lg:py-10 flex flex-col md:flex-row items-center md:items-baseline gap-5 md:gap-10">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[color:var(--color-mute)] flex-shrink-0">
            {t.proof.label}
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-3 flex-1">
            {t.proof.logos.map((logo) => (
              <span key={logo} className="font-display text-[15px] lg:text-[17px] text-[color:var(--color-ink-soft)] opacity-70 grayscale tracking-tight whitespace-nowrap">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───── PAIN → SOLUTION ───── */}
      <section className="relative">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-20 lg:py-28">
          <div className="grid grid-cols-12 gap-8 lg:gap-12">
            <motion.div {...fadeUp} className="col-span-12 lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-mute)] mb-3">{t.pain.eyebrow}</div>
              <h2 className="font-display text-[24px] lg:text-[32px] leading-[1.15] tracking-[-0.03em] text-[color:var(--color-ink-soft)]">
                {t.pain.title}
              </h2>
              <p className="mt-4 text-[14px] leading-[1.6] text-[color:var(--color-mute)] max-w-md">
                {t.pain.desc}
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="col-span-12 lg:col-span-7 lg:pl-8 lg:border-l hairline">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-accent)] mb-3">{t.solution.eyebrow}</div>
              <h2 className="font-display text-[28px] lg:text-[44px] leading-[1.05] tracking-[-0.035em]">
                {t.solution.title}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.6] text-[color:var(--color-ink-soft)] max-w-xl">
                {t.solution.desc}
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {t.solution.bullets.map(([metric, label], i) => (
                  <div key={i} className="card !p-5">
                    <div className="font-display text-[28px] tracking-tight" style={{ color: "var(--color-accent)" }}>
                      {metric}
                    </div>
                    <div className="mt-1.5 text-[12px] leading-[1.5] text-[color:var(--color-ink-soft)]">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───── SHOWCASE 1 — orders (image right) ───── */}
      <section id="showcase" className="relative bg-[color:var(--color-surface)] border-t border-b hairline">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-20 lg:py-28">
          <div className="grid grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div {...fadeUp} className="col-span-12 lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-accent)] mb-3">
                {t.showcaseOrders.eyebrow}
              </div>
              <h3 className="font-display text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.035em] mb-5">
                {t.showcaseOrders.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[color:var(--color-ink-soft)] mb-7">
                {t.showcaseOrders.desc}
              </p>
              <ul className="space-y-3">
                {t.showcaseOrders.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-[14px] leading-[1.5]">
                    <CheckIcon className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: "var(--color-accent)" }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...fadeUp} className="col-span-12 lg:col-span-7">
              <Screenshot src="/orders-full.png" url={t.showcaseOrders.url} alt={t.showcaseOrders.title} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───── SHOWCASE 2 — admin (image left) ───── */}
      <section className="relative">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-20 lg:py-28">
          <div className="grid grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div {...fadeUp} className="col-span-12 lg:col-span-7 lg:order-1 order-2">
              <Screenshot src="/admin.png" url={t.showcaseAdmin.url} alt={t.showcaseAdmin.title}>
                <div className="frag absolute -left-4 sm:-left-8 -bottom-6 w-[180px] hidden sm:block">
                  <div className="p-3.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[color:var(--color-mute)]">{t.showcaseAdmin.fragLabel}</div>
                    <div className="font-display text-[24px] tracking-tight mt-0.5">{t.showcaseAdmin.fragValue}</div>
                    <div className="text-[11px] mt-0.5" style={{ color: "var(--color-success)" }}>{t.showcaseAdmin.fragTrend}</div>
                  </div>
                </div>
              </Screenshot>
            </motion.div>
            <motion.div {...fadeUp} className="col-span-12 lg:col-span-5 lg:order-2 order-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-accent)] mb-3">
                {t.showcaseAdmin.eyebrow}
              </div>
              <h3 className="font-display text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.035em] mb-5">
                {t.showcaseAdmin.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[color:var(--color-ink-soft)] mb-7">
                {t.showcaseAdmin.desc}
              </p>
              <ul className="space-y-3">
                {t.showcaseAdmin.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-[14px] leading-[1.5]">
                    <CheckIcon className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: "var(--color-accent)" }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───── SHOWCASE 3 — client (image right) ───── */}
      <section className="relative bg-[color:var(--color-surface)] border-t border-b hairline">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-20 lg:py-28">
          <div className="grid grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div {...fadeUp} className="col-span-12 lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-accent)] mb-3">
                {t.showcaseClient.eyebrow}
              </div>
              <h3 className="font-display text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.035em] mb-5">
                {t.showcaseClient.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[color:var(--color-ink-soft)] mb-7">
                {t.showcaseClient.desc}
              </p>
              <ul className="space-y-3">
                {t.showcaseClient.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-[14px] leading-[1.5]">
                    <CheckIcon className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: "var(--color-accent)" }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div {...fadeUp} className="col-span-12 lg:col-span-7">
              <Screenshot src="/image.png" url={t.showcaseClient.url} alt={t.showcaseClient.title} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───── FEATURES grid ───── */}
      <section id="features" className="relative">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-20 lg:py-28">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-accent)] mb-3">{t.features.eyebrow}</div>
          <motion.h2 {...fadeUp} className="font-display text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.05] tracking-[-0.035em] max-w-[760px] mb-10 lg:mb-14">
            {t.features.title}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
            {t.features.items.map(([title, desc], i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease }}
                className="card group hover:border-[color:var(--color-line-strong)] transition-colors"
              >
                <div className="flex items-baseline justify-between mb-8">
                  <span className="font-mono text-[11px] tracking-[0.18em]" style={{ color: "var(--color-accent)" }}>0{i + 1}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "var(--color-accent)" }}>→</span>
                </div>
                <h3 className="font-display text-[18px] tracking-tight mb-2">{title}</h3>
                <p className="text-[13px] leading-[1.55] text-[color:var(--color-ink-soft)]">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── ROI / COMPARISON ───── */}
      <section className="relative bg-[color:var(--color-surface)] border-t border-b hairline">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-20 lg:py-28">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-accent)] mb-3">{t.roi.eyebrow}</div>
          <motion.h2 {...fadeUp} className="font-display text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.05] tracking-[-0.035em] max-w-[700px] mb-10 lg:mb-14">
            {t.roi.title}
          </motion.h2>

          <div className="overflow-hidden border hairline rounded-2xl bg-[color:var(--color-bg)]">
            {/* header row */}
            <div className="grid grid-cols-12 border-b hairline bg-[color:var(--color-surface)]">
              <div className="col-span-4 lg:col-span-6 p-4 lg:p-5"></div>
              <div className="col-span-4 lg:col-span-3 p-4 lg:p-5 border-l hairline">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[color:var(--color-mute)]">A</div>
                <div className="font-display text-[14px] lg:text-[16px] mt-1 tracking-tight">{t.roi.compareLeft}</div>
              </div>
              <div className="col-span-4 lg:col-span-3 p-4 lg:p-5 border-l hairline" style={{ background: "var(--color-accent-soft)" }}>
                <div className="text-[11px] font-mono uppercase tracking-[0.16em]" style={{ color: "var(--color-accent)" }}>B</div>
                <div className="font-display text-[14px] lg:text-[16px] mt-1 tracking-tight" style={{ color: "var(--color-accent)" }}>{t.roi.compareRight}</div>
              </div>
            </div>
            {t.roi.rows.map(([feature, a, b], i) => (
              <div key={i} className="grid grid-cols-12 border-b hairline last:border-b-0">
                <div className="col-span-4 lg:col-span-6 p-4 lg:p-5 text-[13px] lg:text-[14px]">{feature}</div>
                <div className="col-span-4 lg:col-span-3 p-4 lg:p-5 border-l hairline text-[13px] lg:text-[14px] text-[color:var(--color-ink-soft)]">
                  {a}
                </div>
                <div className="col-span-4 lg:col-span-3 p-4 lg:p-5 border-l hairline text-[13px] lg:text-[14px] font-medium flex items-center gap-2" style={{ color: "var(--color-accent)" }}>
                  <CheckIcon className="w-4 h-4 flex-shrink-0" />
                  {b}
                </div>
              </div>
            ))}
            {/* totals row */}
            <div className="grid grid-cols-12 bg-[color:var(--color-surface)]">
              <div className="col-span-4 lg:col-span-6 p-4 lg:p-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[color:var(--color-mute)] flex items-center">Итого</div>
              <div className="col-span-4 lg:col-span-3 p-4 lg:p-5 border-l hairline font-display text-[18px] lg:text-[22px] tracking-tight text-[color:var(--color-ink-soft)] line-through">
                {t.roi.footerLeft}
              </div>
              <div className="col-span-4 lg:col-span-3 p-4 lg:p-5 border-l hairline" style={{ background: "var(--color-accent-soft)" }}>
                <div className="font-display text-[18px] lg:text-[22px] tracking-tight" style={{ color: "var(--color-accent)" }}>{t.roi.footerRight}</div>
                <div className="text-[11px] font-mono mt-0.5" style={{ color: "var(--color-accent)" }}>{t.roi.save}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── TESTIMONIAL ───── */}
      <section className="relative">
        <div className="mx-auto max-w-[920px] px-5 lg:px-6 py-20 lg:py-28">
          <motion.figure {...fadeUp} className="text-center">
            <svg className="mx-auto mb-6" width="36" height="28" viewBox="0 0 36 28" fill="none" style={{ color: "var(--color-accent)" }}>
              <path d="M0 28V18C0 12 1.5 7.5 4.5 4.5C7.5 1.5 12 0 18 0V6C13.5 6 10.5 7.5 9 10.5C8.4 11.7 8.1 13.5 8.1 16H15V28H0ZM21 28V18C21 12 22.5 7.5 25.5 4.5C28.5 1.5 33 0 39 0V6C34.5 6 31.5 7.5 30 10.5C29.4 11.7 29.1 13.5 29.1 16H36V28H21Z" fill="currentColor" opacity="0.18"/>
            </svg>
            <blockquote className="font-display text-[22px] sm:text-[28px] lg:text-[34px] leading-[1.3] tracking-[-0.025em] max-w-[820px] mx-auto">
              «{t.testimonial.quote}»
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-3">
              <span className="w-10 h-10 rounded-full flex items-center justify-center font-display text-[14px] text-white" style={{ background: "var(--color-accent)" }}>
                {t.testimonial.author[0]}
              </span>
              <div className="text-left">
                <div className="font-display text-[14px] tracking-tight">{t.testimonial.author}</div>
                <div className="text-[12px] text-[color:var(--color-mute)]">{t.testimonial.role}</div>
              </div>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* ───── PRICING ───── */}
      <section id="pricing" className="relative bg-[color:var(--color-surface)] border-t border-b hairline">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-20 lg:py-28">
          <div className="text-center mb-10 lg:mb-14">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-accent)] mb-3">{t.pricing.eyebrow}</div>
            <motion.h2 {...fadeUp} className="font-display text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.05] tracking-[-0.035em] max-w-[700px] mx-auto">
              {t.pricing.title}
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-4 max-w-[1080px] mx-auto">
            {/* Mobile */}
            <motion.div {...fadeUp} className="card flex flex-col bg-[color:var(--color-bg)]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-mute)] mb-4">01 / Mobile</div>
              <h3 className="font-display text-[20px] tracking-tight mb-1">{t.pricing.mobile.title}</h3>
              <p className="text-[13px] text-[color:var(--color-mute)] mb-6">{t.pricing.mobile.sub}</p>
              <div className="font-display text-[40px] leading-none tracking-tight mb-6">{t.pricing.mobile.price}</div>
              <ul className="space-y-2.5 text-[13px] mb-7 flex-1">
                {t.pricing.mobile.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckIcon className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--color-accent)" }} />
                    <span className="text-[color:var(--color-ink-soft)]">{item}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => setOpen(true)} className="btn btn-ghost w-full">{t.pricing.cta}</button>
            </motion.div>

            {/* Bundle */}
            <motion.div
              {...fadeUp}
              className="rounded-[var(--radius-lg)] p-6 flex flex-col text-white relative shadow-[0_24px_60px_-20px_rgba(225,29,42,0.45)]"
              style={{ background: "var(--color-ink)" }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">02 / All</div>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] px-2.5 py-1 rounded-full" style={{ background: "var(--color-accent)" }}>
                  {t.pricing.bundle.badge}
                </span>
              </div>
              <h3 className="font-display text-[20px] tracking-tight mb-1">{t.pricing.bundle.title}</h3>
              <p className="text-[13px] text-white/60 mb-6">{t.pricing.bundle.sub}</p>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-display text-[40px] leading-none tracking-tight">{t.pricing.bundle.price}</span>
                <span className="font-display text-[16px] line-through text-white/40">{t.pricing.bundle.was}</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full" style={{ background: "var(--color-accent)" }}>
                  {t.pricing.bundle.save}
                </span>
              </div>
              <ul className="space-y-2.5 text-[13px] mb-7 flex-1">
                {t.pricing.bundle.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckIcon className="w-4 h-4 mt-0.5 flex-shrink-0 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => setOpen(true)} className="btn btn-primary w-full">{t.pricing.cta}</button>
            </motion.div>

            {/* Web */}
            <motion.div {...fadeUp} className="card flex flex-col bg-[color:var(--color-bg)]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-mute)] mb-4">03 / Web</div>
              <h3 className="font-display text-[20px] tracking-tight mb-1">{t.pricing.web.title}</h3>
              <p className="text-[13px] text-[color:var(--color-mute)] mb-6">{t.pricing.web.sub}</p>
              <div className="font-display text-[40px] leading-none tracking-tight mb-6">{t.pricing.web.price}</div>
              <ul className="space-y-2.5 text-[13px] mb-7 flex-1">
                {t.pricing.web.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckIcon className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--color-accent)" }} />
                    <span className="text-[color:var(--color-ink-soft)]">{item}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => setOpen(true)} className="btn btn-ghost w-full">{t.pricing.cta}</button>
            </motion.div>
          </div>
          <p className="mt-8 text-center text-[12px] text-[color:var(--color-mute)]">{t.pricing.note}</p>
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <section id="faq" className="relative">
        <div className="mx-auto max-w-[820px] px-5 lg:px-6 py-20 lg:py-28">
          <div className="text-center mb-10 lg:mb-14">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-accent)] mb-3">{t.faq.eyebrow}</div>
            <motion.h2 {...fadeUp} className="font-display text-[28px] sm:text-[36px] lg:text-[44px] leading-[1.05] tracking-[-0.035em]">
              {t.faq.title}
            </motion.h2>
          </div>
          <div className="border-t hairline">
            {t.faq.items.map(([q, a], i) => (
              <FaqItem key={i} q={q} a={a} idx={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───── FINAL CTA ───── */}
      <section className="relative">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 pb-16 lg:pb-24">
          <div className="rounded-[var(--radius-xl)] overflow-hidden relative px-6 sm:px-12 lg:px-16 py-16 lg:py-24 text-center text-white" style={{ background: "var(--color-ink)" }}>
            <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center top, rgba(225,29,42,0.30) 0%, rgba(225,29,42,0) 60%)" }} />
            <motion.h2 {...fadeUp} className="relative font-display text-[30px] sm:text-[42px] lg:text-[56px] leading-[1.05] tracking-[-0.04em] max-w-[760px] mx-auto">
              {t.finalCta.title}
            </motion.h2>
            <motion.p {...fadeUp} className="relative mt-5 text-[14px] lg:text-[16px] text-white/70 max-w-[480px] mx-auto">
              {t.finalCta.desc}
            </motion.p>
            <motion.div {...fadeUp} className="relative mt-9 flex flex-wrap items-center justify-center gap-2">
              <a href="https://demo.apelcommerce.uz/" target="_blank" rel="noreferrer" className="btn btn-primary">
                {t.finalCta.btn1} <span aria-hidden>→</span>
              </a>
              <button onClick={() => setOpen(true)} className="btn btn-on-dark">{t.finalCta.btn2}</button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───── FOOTER ───── */}
      <footer className="border-t hairline bg-[color:var(--color-surface)]">
        <div className="mx-auto max-w-[1180px] px-5 lg:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-7 h-7 rounded-lg flex items-center justify-center font-display text-[13px] text-white" style={{ background: "var(--color-accent)" }}>A</span>
                <span className="font-display text-[15px] tracking-tight">Apel Commerce</span>
              </div>
              <p className="text-[13px] text-[color:var(--color-ink-soft)] max-w-xs">{t.footer.tagline}</p>
            </div>
            <div className="col-span-6 lg:col-span-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-mute)] mb-3">{t.footer.contacts}</div>
              <ul className="space-y-1.5 text-[13px]">
                <li><a href="tel:+998990359354" className="hover:text-[color:var(--color-accent)]">+998 99 035 93 54</a></li>
                <li><a href="tel:+998901289515" className="hover:text-[color:var(--color-accent)]">+998 90 128 95 15</a></li>
              </ul>
            </div>
            <div className="col-span-6 lg:col-span-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-mute)] mb-3">{t.footer.socials}</div>
              <ul className="space-y-1.5 text-[13px]">
                <li><a href="https://www.instagram.com/apel_commerce/" target="_blank" rel="noreferrer" className="hover:text-[color:var(--color-accent)]">Instagram</a></li>
                <li><a href="https://t.me/alfayzullaev" target="_blank" rel="noreferrer" className="hover:text-[color:var(--color-accent)]">Telegram</a></li>
              </ul>
            </div>
            <div className="col-span-12 lg:col-span-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-mute)] mb-3">{t.footer.product}</div>
              <a href="https://demo.apelcommerce.uz/" target="_blank" rel="noreferrer" className="text-[13px] hover:text-[color:var(--color-accent)]">demo.apelcommerce.uz</a>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t hairline flex flex-col md:flex-row justify-between items-start md:items-center gap-2 text-[12px] text-[color:var(--color-mute)]">
            <span>{t.footer.copy.replace("{year}", String(new Date().getFullYear()))}</span>
            <span>{t.footer.made}</span>
          </div>
        </div>
      </footer>

      {/* ───── MODAL ───── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.25, ease }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[var(--radius-xl)] max-w-md w-full p-7 relative shadow-[0_24px_60px_-20px_rgba(0,0,0,0.30)]"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[color:var(--color-ink-soft)] hover:bg-[color:var(--color-surface-2)] hover:text-[color:var(--color-ink)] transition-colors"
                aria-label="Close"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              <h3 className="font-display text-[24px] tracking-tight mb-1">{t.modal.title}</h3>
              <p className="text-[13px] text-[color:var(--color-ink-soft)] mb-6">{t.modal.desc}</p>
              <ul className="space-y-1.5">
                {[
                  { label: t.modal.labels.phone, value: "+998 99 035 93 54", href: "tel:+998990359354" },
                  { label: t.modal.labels.phone, value: "+998 90 128 95 15", href: "tel:+998901289515" },
                  { label: t.modal.labels.telegram, value: "@alfayzullaev", href: "https://t.me/alfayzullaev" },
                  { label: t.modal.labels.instagram, value: "@apel_commerce", href: "https://www.instagram.com/apel_commerce/" },
                ].map((c, i) => (
                  <li key={i}>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-[color:var(--color-surface-2)] transition-colors"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[color:var(--color-mute)]">{c.label}</span>
                      <span className="text-[14px] font-medium">
                        {c.value} <span style={{ color: "var(--color-accent)" }}>→</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
