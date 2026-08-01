export type MediaItem = {
  src: string;
  type: "image" | "video";
  title: string;
  category: "campaign" | "identity" | "product" | "extension" | "digital";
  alt: string;
  position: string;
  usage: "desktop" | "mobile" | "both";
  poster?: string;
};

const path = (file: string) => `${import.meta.env.BASE_URL}media/${encodeURIComponent(file).replace(/%2F/g, "/")}`;

export const media = {
  campaignHero: {
    src: path("photo_1405-05-06 13.04.28.jpeg"), type: "image", title: "کمپین اصلی KAI",
    category: "campaign", alt: "کمپین نوشیدنی‌های KAI در فضای روشن کنار استخر", position: "center 54%", usage: "both",
  },
  productLineup: {
    src: path("photo_1405-05-06 13.04.36.jpeg"), type: "image", title: "خانواده محصولات KAI",
    category: "product", alt: "چیدمان کامل نوشیدنی‌های رنگی KAI در معماری روشن", position: "center 58%", usage: "both",
  },
  cookieDark: {
    src: path("photo_1405-05-06 13.04.40.jpeg"), type: "image", title: "کوکی شکلات تلخ",
    category: "product", alt: "کوکی شکلاتی تیره روی پارچه گرم", position: "center 48%", usage: "both",
  },
  cookieChip: {
    src: path("photo_1405-05-06 13.04.42.jpeg"), type: "image", title: "کوکی شکلاتی",
    category: "product", alt: "کوکی با تکه‌های شکلات روی پارچه کرم", position: "center 50%", usage: "both",
  },
  cookieLight: {
    src: path("photo_1405-05-06 13.04.43.jpeg"), type: "image", title: "کوکی روشن",
    category: "product", alt: "کوکی روشن روی زمینه گرم و خنثی", position: "center 52%", usage: "both",
  },
  campaignBoard: {
    src: path("photo_1405-05-06 13.04.46.jpeg"), type: "image", title: "سیستم کمپین",
    category: "campaign", alt: "برد صورتی با مجموعه اجراهای خلاقانه کمپین KAI", position: "center", usage: "both",
  },
  merchSquare: {
    src: path("photo_1405-05-06 13.04.52.jpeg"), type: "image", title: "اکستنشن برند",
    category: "extension", alt: "قاب موبایل و استیکرهای KAI", position: "center", usage: "both",
  },
  storeConcept: {
    src: path("photo_1405-05-06 13.04.54.jpeg"), type: "image", title: "فضای KAI",
    category: "campaign", alt: "کانسپت سورئال فروشگاه KAI", position: "center 45%", usage: "desktop",
  },
  strawberry: {
    src: path("photo_1405-05-06 13.04.57.jpeg"), type: "image", title: "کمپین فصلی",
    category: "campaign", alt: "کمپین محصول توت‌فرنگی KAI روی زمینه صورتی", position: "center", usage: "both",
  },
  skyDrinks: {
    src: path("photo_1405-05-06 13.04.59.jpeg"), type: "image", title: "نوشیدنی‌های KAI",
    category: "campaign", alt: "دو نوشیدنی KAI در قاب آسمان آبی", position: "center 42%", usage: "both",
  },
  campaignMotion: {
    src: path("IMG_4700.MP4"), type: "video", title: "کمپین طعم‌های KAI",
    category: "campaign", alt: "محصولات صبحانه و نوشیدنی KAI در فضای روشن کنار آب", position: "center", usage: "both",
    poster: path("IMG_4700-poster.png"),
  },
  sunlightDrinks: {
    src: path("photo_1405-05-06 13.05.02.jpeg"), type: "image", title: "کیفیت محصول",
    category: "product", alt: "سه نوشیدنی یخی KAI در نور آفتاب", position: "center 54%", usage: "mobile",
  },
  manifesto: {
    src: path("photo_1405-05-06 13.05.04.jpeg"), type: "image", title: "مانیفست KAI",
    category: "identity", alt: "مانیفست هویت KAI با نشانه بزرگ امپرسند", position: "center", usage: "both",
  },
  packaging: {
    src: path("photo_1405-05-06 13.05.07.jpeg"), type: "image", title: "بسته‌بندی و منو",
    category: "identity", alt: "ارائه طراحی منو و بسته‌بندی KAI", position: "center", usage: "desktop",
  },
  stickers: {
    src: path("photo_1405-05-06 13.05.10.jpeg"), type: "image", title: "بیان بصری",
    category: "identity", alt: "مجموعه استیکرهای تصویری KAI", position: "center", usage: "both",
  },
  merchPack: {
    src: path("photo_1405-05-06 13.05.12.jpeg"), type: "image", title: "بسته محصول KAI",
    category: "extension", alt: "قاب موبایل و بسته‌بندی KAI", position: "center 48%", usage: "both",
  },
  digital: {
    src: path("photo_1405-05-06 13.05.15.jpeg"), type: "image", title: "تجربه دیجیتال",
    category: "digital", alt: "نمونه رابط کاربری موبایل KAI", position: "center top", usage: "both",
  },
  heroVideo: {
    src: path("IMG_4527.MP4"), type: "video", title: "فیلم کمپین اصلی",
    category: "campaign", alt: "حرکت در فضای کمپین نوشیدنی‌های KAI", position: "center 54%", usage: "desktop",
    poster: path("photo_1405-05-06 13.04.28.jpeg"),
  },
  identityVideo: {
    src: path("IMG_4519.MP4"), type: "video", title: "ساخت نشانه",
    category: "identity", alt: "فرایند ساخت نشانه امپرسند KAI", position: "center", usage: "both",
    poster: path("photo_1405-05-06 13.05.04.jpeg"),
  },
  lineupVideo: {
    src: path("IMG_4532.MP4"), type: "video", title: "فیلم خانواده محصولات",
    category: "product", alt: "نمایش نوشیدنی‌های رنگی KAI", position: "center", usage: "both",
    poster: path("photo_1405-05-06 13.04.36.jpeg"),
  },
  revealVideo: {
    src: path("IMG_4515.MP4"), type: "video", title: "رونمایی محصول",
    category: "extension", alt: "رونمایی قاب موبایل KAI", position: "center", usage: "both",
    poster: path("photo_1405-05-06 13.04.52.jpeg"),
  },
  casesVideo: {
    src: path("IMG_4533.MP4"), type: "video", title: "تنوع محصولات",
    category: "extension", alt: "تنوع قاب‌های موبایل KAI", position: "center", usage: "both",
    poster: path("photo_1405-05-06 13.05.12.jpeg"),
  },
  caseCloseVideo: {
    src: path("IMG_4534.MP4"), type: "video", title: "جزئیات محصول",
    category: "extension", alt: "نمای نزدیک قاب شفاف KAI با جزئیات قهوه", position: "center", usage: "mobile",
    poster: path("photo_1405-05-06 13.05.12.jpeg"),
  },
  inHandVideo: {
    src: path("IMG_4540.MOV"), type: "video", title: "محصول در دست",
    category: "extension", alt: "قاب KAI در دست", position: "center", usage: "both",
    poster: path("photo_1405-05-06 13.04.52.jpeg"),
  },
} satisfies Record<string, MediaItem>;
