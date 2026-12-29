// این فایل به‌صورت خودکار از localPeaks در mehike-pwa/index.html تولید شده است.
// برای بازتولید: node scripts/extract-peaks.mjs
// دستی ویرایش نکنید؛ منبع اصلی داده، اپ MeHike است.
const peaks = [
  {
    "id": "local-zakhe",
    "name": "زاخه",
    "aliases": [
      "زاخه",
      "زاغه",
      "زاخا",
      "zaxa"
    ],
    "city": "بانه کردستان",
    "lat": 35.9891,
    "lon": 46.072,
    "elev": 2738,
    "type": "peak",
    "address": "بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ مختصات قلهٔ کوه زاغه در GeoNames",
    "elevSource": "GeoNames",
    "note": "در منابع محلی ارتفاع‌های ۲۷۲۵ تا ۲۷۴۰ متر هم دیده می‌شود؛ اگر ارتفاع تابلوی قله را می‌دانی، بعد از انتخاب اصلاحش کن."
  },
  {
    "id": "local-babos",
    "name": "بابوس",
    "aliases": [
      "بابوس",
      "بابس",
      "babus",
      "babas"
    ],
    "city": "بانه کردستان",
    "lat": 35.9824,
    "lon": 45.9597,
    "elev": 2322,
    "type": "peak",
    "address": "شرق بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames؛ تابلوی قله ۲۳۲۰ متر",
    "note": ""
  },
  {
    "id": "local-arbaba",
    "name": "اربابا (آربابا)",
    "aliases": [
      "اربابا",
      "آربابا",
      "آرببا",
      "ارببا",
      "ئاربه‌با",
      "arbaba"
    ],
    "city": "بانه کردستان",
    "lat": 35.9661,
    "lon": 45.8882,
    "elev": 2220,
    "type": "peak",
    "address": "جنوب بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ مختصات GeoNames",
    "elevSource": "منابع محلی بانه",
    "note": "مختصات نقطهٔ ثبت‌شدهٔ کوه است و ممکن است چند صد متر با بلندترین نقطه فاصله داشته باشد؛ ارتفاع مبنا ۲۲۲۰ متر گرفته شده است."
  },
  {
    "id": "local-doge",
    "name": "دوگه",
    "aliases": [
      "دوگه",
      "دوگا",
      "دوگ",
      "شاخ دوگا",
      "doge",
      "duga"
    ],
    "city": "بانه کردستان",
    "lat": 35.9233,
    "lon": 46.0008,
    "elev": 2289,
    "type": "peak",
    "address": "بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ مختصات شاخ دوگا در GeoNames",
    "elevSource": "تابلوی قلهٔ دوگه",
    "note": "GeoNames برای شاخ دوگا ارتفاع ۲۱۷۴ متر ثبت کرده، اما تابلوی قله ۲۲۸۹ متر است؛ ارتفاع تابلو مبنا قرار گرفت و مختصات تقریبی است."
  },
  {
    "id": "local-baneh-0",
    "name": "کلکه‌جار",
    "aliases": [
      "کلکه‌جار",
      "کلکه جار",
      "کلکجار",
      "kalakajar"
    ],
    "city": "بانه کردستان",
    "lat": 35.90243,
    "lon": 46.11767,
    "elev": 2820,
    "type": "peak",
    "address": "ننور، نزدیک هفتاش، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "ترک GPS کوهنوردان ۲۸۲۵ تا ۲۸۴۰ متر ثبت کرده؛ عدد ۲۸۲۰ تقریبی است."
  },
  {
    "id": "local-baneh-1",
    "name": "دیزه بدر",
    "aliases": [
      "دیزه بدر",
      "jabal dayzah badar"
    ],
    "city": "بانه کردستان",
    "lat": 35.86505,
    "lon": 46.08467,
    "elev": 2780,
    "type": "peak",
    "address": "ننور، نزدیک برویش‌کانی، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "نام فارسی از صورت لاتین برگردانده شده و در منبع فارسی تأیید نشد."
  },
  {
    "id": "local-baneh-2",
    "name": "حجره فقیران",
    "aliases": [
      "حجره فقیران",
      "حجره فقیره"
    ],
    "city": "بانه کردستان",
    "lat": 35.8592,
    "lon": 46.0797,
    "elev": 2760,
    "type": "peak",
    "address": "شرق ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "ارتفاع از گره قله در OpenStreetMap است."
  },
  {
    "id": "local-baneh-3",
    "name": "دروازه",
    "aliases": [
      "دروازه",
      "darvazeh"
    ],
    "city": "بانه کردستان",
    "lat": 35.896,
    "lon": 46.0678,
    "elev": 2648,
    "type": "peak",
    "address": "ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "تابلوی قله",
    "note": "GeoNames ارتفاع ۲۶۷۳ متر ثبت کرده؛ مبنا تابلوی قله است."
  },
  {
    "id": "local-baneh-4",
    "name": "درینه",
    "aliases": [
      "درینه",
      "darineh"
    ],
    "city": "بانه کردستان",
    "lat": 35.98889,
    "lon": 46.07056,
    "elev": 2611,
    "type": "peak",
    "address": "شرق بانه، ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-5",
    "name": "بیان",
    "aliases": [
      "بیان",
      "bayan"
    ],
    "city": "بانه کردستان",
    "lat": 36.0877,
    "lon": 45.9348,
    "elev": 2521,
    "type": "peak",
    "address": "نزدیک وزنه و گردنه خان، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "نزدیک مرز شهرستان؛ با احتیاط بررسی شود."
  },
  {
    "id": "local-baneh-6",
    "name": "برد سور",
    "aliases": [
      "برد سور",
      "بردسور",
      "bard sur"
    ],
    "city": "بانه کردستان",
    "lat": 35.8742,
    "lon": 46.0218,
    "elev": 2472,
    "type": "peak",
    "address": "ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-7",
    "name": "کله‌گم",
    "aliases": [
      "کله‌گم",
      "کله گم"
    ],
    "city": "بانه کردستان",
    "lat": 35.83635,
    "lon": 46.02388,
    "elev": 2460,
    "type": "peak",
    "address": "ننور، نزدیک سرتازین، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-8",
    "name": "کانی طلا",
    "aliases": [
      "کانی طلا"
    ],
    "city": "بانه کردستان",
    "lat": 35.8942,
    "lon": 46.0367,
    "elev": 2450,
    "type": "peak",
    "address": "ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "منبع دیگر حدود ۲۵۸۰ متر گفته؛ اختلاف زیاد است."
  },
  {
    "id": "local-baneh-9",
    "name": "کانی پری",
    "aliases": [
      "کانی پری",
      "کانی پرا"
    ],
    "city": "بانه کردستان",
    "lat": 36.004,
    "lon": 46.0943,
    "elev": 2422,
    "type": "peak",
    "address": "نزدیک زاخه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "منبع دیگر ۲۵۰۵ متر گفته است."
  },
  {
    "id": "local-baneh-10",
    "name": "بابلاده",
    "aliases": [
      "بابلاده"
    ],
    "city": "بانه کردستان",
    "lat": 35.9646,
    "lon": 46.0434,
    "elev": 2370,
    "type": "peak",
    "address": "نزدیک زاخه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-11",
    "name": "برده کل",
    "aliases": [
      "برده کل"
    ],
    "city": "بانه کردستان",
    "lat": 36.1093,
    "lon": 45.8286,
    "elev": 2334,
    "type": "peak",
    "address": "شمال بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-12",
    "name": "ماهی سرخ",
    "aliases": [
      "ماهی سرخ"
    ],
    "city": "بانه کردستان",
    "lat": 35.9721,
    "lon": 46.0447,
    "elev": 2318,
    "type": "peak",
    "address": "ننور، نزدیک دوسینه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-13",
    "name": "سورکیو",
    "aliases": [
      "سورکیو",
      "سورکوه",
      "سوورکیو",
      "surkiw"
    ],
    "city": "بانه کردستان",
    "lat": 35.8789,
    "lon": 45.72102,
    "elev": 2250,
    "type": "peak",
    "address": "مرز بانه و عراق، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "منابع فارسی ۲۲۲۹ متر گفته‌اند."
  },
  {
    "id": "local-baneh-14",
    "name": "کانی سیف",
    "aliases": [
      "کانی سیف"
    ],
    "city": "بانه کردستان",
    "lat": 35.9226,
    "lon": 46.0407,
    "elev": 2248,
    "type": "peak",
    "address": "ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-15",
    "name": "برابر",
    "aliases": [
      "برابر"
    ],
    "city": "بانه کردستان",
    "lat": 35.9702,
    "lon": 46.0569,
    "elev": 2228,
    "type": "peak",
    "address": "ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-16",
    "name": "دوزین",
    "aliases": [
      "دوزین",
      "dowzin"
    ],
    "city": "بانه کردستان",
    "lat": 36.0268,
    "lon": 45.8875,
    "elev": 2122,
    "type": "peak",
    "address": "شمال شهر بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-17",
    "name": "کانی اسبی",
    "aliases": [
      "کانی اسبی"
    ],
    "city": "بانه کردستان",
    "lat": 35.9293,
    "lon": 46.0421,
    "elev": 2122,
    "type": "peak",
    "address": "ننور، محدوده کانی سیف، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-18",
    "name": "دربند",
    "aliases": [
      "دربند"
    ],
    "city": "بانه کردستان",
    "lat": 36.0732,
    "lon": 45.8265,
    "elev": 2109,
    "type": "peak",
    "address": "شمال بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-19",
    "name": "نهنی",
    "aliases": [
      "نهنی",
      "nahni"
    ],
    "city": "بانه کردستان",
    "lat": 35.8564,
    "lon": 45.9618,
    "elev": 2077,
    "type": "peak",
    "address": "جنوب بانه، ارتفاعات مرزی، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-20",
    "name": "کانی هلزان",
    "aliases": [
      "کانی هلزان"
    ],
    "city": "بانه کردستان",
    "lat": 35.9311,
    "lon": 45.957,
    "elev": 2070,
    "type": "peak",
    "address": "نمشیر، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-21",
    "name": "سس نی",
    "aliases": [
      "سس نی",
      "سه س نی",
      "ses ni"
    ],
    "city": "بانه کردستان",
    "lat": 35.9237,
    "lon": 45.9648,
    "elev": 2050,
    "type": "peak",
    "address": "جنوب بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-22",
    "name": "زرد",
    "aliases": [
      "زرد"
    ],
    "city": "بانه کردستان",
    "lat": 36.0026,
    "lon": 45.9272,
    "elev": 2045,
    "type": "peak",
    "address": "شرق شهر بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-23",
    "name": "برده مگ",
    "aliases": [
      "برده مگ"
    ],
    "city": "بانه کردستان",
    "lat": 36.0951,
    "lon": 45.8686,
    "elev": 2038,
    "type": "peak",
    "address": "شمال بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": ""
  },
  {
    "id": "local-baneh-24",
    "name": "کوته رش",
    "aliases": [
      "کوته رش",
      "کوته‌رش",
      "کتار رش",
      "kuteh rash"
    ],
    "city": "بانه کردستان",
    "lat": 35.8481,
    "lon": 46.1425,
    "elev": 2700,
    "type": "peak",
    "address": "مرز بانه و سقز، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست؛ منابع قدیمی ۲۸۴۲ متر گفته‌اند."
  },
  {
    "id": "local-baneh-25",
    "name": "وزنه",
    "aliases": [
      "وزنه",
      "وازنه",
      "vazneh"
    ],
    "city": "بانه کردستان",
    "lat": 36.0743,
    "lon": 45.9554,
    "elev": 2715,
    "type": "peak",
    "address": "گردنه خان، مرز بانه و سقز، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست و برای مختصات آن دو نقطه متفاوت گزارش شده است."
  },
  {
    "id": "local-baneh-26",
    "name": "پیر بداغ",
    "aliases": [
      "پیر بداغ",
      "پیربلاغ"
    ],
    "city": "بانه کردستان",
    "lat": 36.0619,
    "lon": 46.0144,
    "elev": 2667,
    "type": "peak",
    "address": "گردنه خان، مرز بانه و سقز، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-27",
    "name": "گرده‌کوه",
    "aliases": [
      "گرده‌کوه",
      "گرده کوه"
    ],
    "city": "بانه کردستان",
    "lat": 36.0327,
    "lon": 46.0547,
    "elev": 2643,
    "type": "peak",
    "address": "مرز احتمالی بانه و سقز، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-28",
    "name": "لیس",
    "aliases": [
      "لیس",
      "leys"
    ],
    "city": "بانه کردستان",
    "lat": 36.139,
    "lon": 45.8457,
    "elev": 2512,
    "type": "peak",
    "address": "شمال بانه، سمت سقز و سردشت، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-29",
    "name": "پیر خدر",
    "aliases": [
      "پیر خدر"
    ],
    "city": "بانه کردستان",
    "lat": 36.0907,
    "lon": 46.0615,
    "elev": 2419,
    "type": "peak",
    "address": "شمال‌شرق بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-30",
    "name": "خان احمد",
    "aliases": [
      "خان احمد"
    ],
    "city": "بانه کردستان",
    "lat": 35.9513,
    "lon": 46.1155,
    "elev": 2308,
    "type": "peak",
    "address": "شرق ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "مرز شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-31",
    "name": "خاش خاش",
    "aliases": [
      "خاش خاش"
    ],
    "city": "بانه کردستان",
    "lat": 35.9803,
    "lon": 46.1505,
    "elev": 2352,
    "type": "peak",
    "address": "شرق ننور، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "مرز شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-32",
    "name": "کره سوته",
    "aliases": [
      "کره سوته"
    ],
    "city": "بانه کردستان",
    "lat": 36.1532,
    "lon": 45.9522,
    "elev": 2348,
    "type": "peak",
    "address": "شمال بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-33",
    "name": "غضب",
    "aliases": [
      "غضب"
    ],
    "city": "بانه کردستان",
    "lat": 36.056,
    "lon": 46.0466,
    "elev": 2330,
    "type": "peak",
    "address": "مرز بانه و سقز، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-34",
    "name": "چشمه سفید",
    "aliases": [
      "چشمه سفید"
    ],
    "city": "بانه کردستان",
    "lat": 36.0807,
    "lon": 46.0024,
    "elev": 2290,
    "type": "peak",
    "address": "گردنه خان، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-35",
    "name": "شاخ قلا",
    "aliases": [
      "شاخ قلا"
    ],
    "city": "بانه کردستان",
    "lat": 36.1123,
    "lon": 45.9938,
    "elev": 2231,
    "type": "peak",
    "address": "شمال بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-36",
    "name": "برده بشکه",
    "aliases": [
      "برده بشکه"
    ],
    "city": "بانه کردستان",
    "lat": 36.0838,
    "lon": 46.0573,
    "elev": 2200,
    "type": "peak",
    "address": "شمال‌شرق بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-baneh-37",
    "name": "سنگ زرد",
    "aliases": [
      "سنگ زرد"
    ],
    "city": "بانه کردستان",
    "lat": 36.1086,
    "lon": 45.7741,
    "elev": 2143,
    "type": "peak",
    "address": "شمال‌غرب بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "مرز سردشت باید بررسی شود."
  },
  {
    "id": "local-baneh-38",
    "name": "شهید",
    "aliases": [
      "شهید"
    ],
    "city": "بانه کردستان",
    "lat": 36.0998,
    "lon": 46.0538,
    "elev": 2112,
    "type": "peak",
    "address": "شمال‌شرق بانه، بانه، کردستان",
    "source": "پایگاه محلی MeHike؛ GeoNames",
    "elevSource": "GeoNames",
    "note": "شهرستان قطعی نیست."
  },
  {
    "id": "local-clara-0",
    "name": "پرژال",
    "aliases": [
      "پرژال",
      "پەڕەژاڵ",
      "perejal"
    ],
    "city": "بانه کردستان",
    "lat": 35.8481,
    "lon": 46.1425,
    "elev": 2714,
    "type": "peak",
    "address": "مرز ایران و عراق، توده کوته رش، بانه، کردستان",
    "source": "پایگاه محلی MeHike",
    "elevSource": "ترک GPS / منابع محلی",
    "note": "مختصات تقریبی است (۱ تا ۲ کیلومتر خطا)؛ ارتفاع از ترک GPS کوهنوردان."
  },
  {
    "id": "local-clara-1",
    "name": "گردنه خان",
    "aliases": [
      "گردنه خان",
      "گەردەنەی خان",
      "gardaneh khan"
    ],
    "city": "بانه کردستان",
    "lat": 36.0528,
    "lon": 45.9689,
    "elev": 2034,
    "type": "peak",
    "address": "جاده بانه به سقز، بانه، کردستان",
    "source": "پایگاه محلی MeHike",
    "elevSource": "ترک GPS / منابع محلی",
    "note": "این گردنه است، نه قله؛ ارتفاع تقریبی ۲۰۱۶ تا ۲۰۳۴ متر."
  },
  {
    "id": "local-unloc-0",
    "name": "کونه‌مار",
    "aliases": [
      "کونه‌مار",
      "کونە مار",
      "kune mar"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2651,
    "type": "peak",
    "address": "محدوده یال دروازه",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع تابلوی قله؛ مختصات دقیق هنوز ثبت نشده است."
  },
  {
    "id": "local-unloc-1",
    "name": "کانی سپی",
    "aliases": [
      "کانی سپی",
      "کانی سفید"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2268,
    "type": "peak",
    "address": "منطقه سیروان/بانه",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع تابلوی قله؛ ممکن است همان چشمه سفید باشد، قطعی نیست."
  },
  {
    "id": "local-unloc-2",
    "name": "نظر (هیلانه هه‌ڵۆ)",
    "aliases": [
      "نظر (هیلانه هه‌ڵۆ)",
      "نەزەر",
      "هێلانە هەڵۆ",
      "آشیانه عقاب"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2100,
    "type": "peak",
    "address": "یال خوری‌آباد تا دوگه",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "مختصات دقیق هنوز ثبت نشده است."
  },
  {
    "id": "local-unloc-3",
    "name": "شاخ رش قول‌استر",
    "aliases": [
      "شاخ رش قول‌استر",
      "شاخەڕەشی قوڵەستێر"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2330,
    "type": "peak",
    "address": "روستای قول‌استر، ننور",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع منابع محلی؛ ترک GPS عدد پایین‌تری نشان داده و مختصات قطعی نیست."
  },
  {
    "id": "local-unloc-4",
    "name": "کونه‌گرگ",
    "aliases": [
      "کونه‌گرگ",
      "کونە گورگ"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2143,
    "type": "peak",
    "address": "بانه",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع تابلوی قله؛ مختصات دقیق هنوز ثبت نشده است."
  },
  {
    "id": "local-unloc-5",
    "name": "قلا رش",
    "aliases": [
      "قلا رش",
      "قەڵاڕەش",
      "رشه قلات"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2370,
    "type": "peak",
    "address": "نزدیک شهر بانه",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع تابلوی قله؛ مختصات دقیق هنوز ثبت نشده است."
  },
  {
    "id": "local-unloc-6",
    "name": "سرتون",
    "aliases": [
      "سرتون",
      "سەرتوون"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2633,
    "type": "peak",
    "address": "شمال‌شرق ساوان",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع تابلوی قله؛ مختصات منتشرشده با ارتفاع نمی‌خواند و قطعی نیست."
  },
  {
    "id": "local-unloc-7",
    "name": "ممه‌ل خان",
    "aliases": [
      "ممه‌ل خان",
      "مەمەڵی خان",
      "محمدعلی خان"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2663,
    "type": "peak",
    "address": "محدوده گردنه خان",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع ترک GPS؛ مختصات دقیق هنوز ثبت نشده است."
  },
  {
    "id": "local-unloc-8",
    "name": "کلیله‌چوت",
    "aliases": [
      "کلیله‌چوت",
      "کلیلەچەوت"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2588,
    "type": "peak",
    "address": "محدوده تونل گردنه خان",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع تابلوی قله و ترک GPS؛ مختصات دقیق هنوز ثبت نشده است."
  },
  {
    "id": "local-unloc-9",
    "name": "توراسه",
    "aliases": [
      "توراسه",
      "تەوراسە",
      "ته‌وراسه"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": 2510,
    "type": "peak",
    "address": "گردنه قرج‌دابان",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "فقط یک منبع محلی؛ هنوز تأیید نشده است."
  },
  {
    "id": "local-unloc-10",
    "name": "هموند",
    "aliases": [
      "هموند",
      "هەمەوەند",
      "همه‌وند"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": null,
    "type": "peak",
    "address": "محدوده صدبر و نژو، شمال بانه",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "وجود قله تأیید شده ولی ارتفاع و مختصات منتشر نشده است."
  },
  {
    "id": "local-unloc-11",
    "name": "کونه‌پنیر",
    "aliases": [
      "کونه‌پنیر",
      "کونە پنیر"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": null,
    "type": "peak",
    "address": "پشت روستای نژو",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "ارتفاع و مختصات منتشر نشده است."
  },
  {
    "id": "local-unloc-12",
    "name": "شانشین",
    "aliases": [
      "شانشین",
      "شاه‌نشین"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": null,
    "type": "peak",
    "address": "نامشخص",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "قله‌ای با این نام در بانه در منابع پیدا نشد؛ شاه‌نشین‌های ثبت‌شده در چهل‌چشمه و سنندج‌اند."
  },
  {
    "id": "local-unloc-13",
    "name": "شاخ رش میک",
    "aliases": [
      "شاخ رش میک",
      "شاخەڕەشی میک"
    ],
    "city": "بانه کردستان",
    "lat": null,
    "lon": null,
    "elev": null,
    "type": "peak",
    "address": "روستای میک، شهرستان سقز",
    "source": "پایگاه محلی MeHike",
    "elevSource": "تابلوی قله / منابع محلی",
    "note": "روستای میک در شهرستان سقز است و داده‌ای از قله پیدا نشد."
  }
];

// MeHike Telegram Bot — Cloudflare Worker, zero dependencies.
// Env: BOT_TOKEN (required), WEBHOOK_SECRET (optional but recommended).
// Weather data: Open-Meteo forecast API. Peak data: src/peaks.js (from MeHike PWA).

const PAGE_SIZE = 10;

const HOURLY_VARS = [
  "temperature_2m", "apparent_temperature", "relative_humidity_2m",
  "precipitation_probability", "precipitation", "rain", "snowfall",
  "weather_code", "pressure_msl", "surface_pressure", "cloud_cover",
  "visibility", "wind_speed_10m", "wind_direction_10m", "wind_gusts_10m",
  "freezing_level_height", "cape", "uv_index",
];

// ---------- helpers ----------
const fa = (n, digits = 0) =>
  n == null || Number.isNaN(Number(n))
    ? "—"
    : Number(n).toLocaleString("fa-IR", { maximumFractionDigits: digits, minimumFractionDigits: digits });

const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** نرمال‌سازی نام فارسی/کُردی برای جست‌وجو: آ→ا، ي/ك عربی، ZWNJ، حروف کُردی سورانی و... */
function normalize(text = "") {
  return String(text)
    .replace(/[يىئێ]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ةە]/g, "ه")
    .replace(/[آأإ]/g, "ا")
    .replace(/[ؤۆ]/g, "و")
    .replace(/ڕ/g, "ر")
    .replace(/ڵ/g, "ل")
    .replace(/ڤ/g, "ف")
    .replace(/[‌‍]/g, " ")
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/^(کوه|قله|شاخ)\s+/, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function sortedPeaks() {
  return [...peaks].sort((a, b) => (b.elev ?? -1) - (a.elev ?? -1));
}

/** جست‌وجو: تطابق دقیق نام/نام مستعار در اولویت است؛ وگرنه تطابق بخشی. */
function searchPeaks(query) {
  const q = normalize(query);
  if (!q) return [];
  const names = (p) => [p.name, ...(p.aliases || [])].map(normalize);
  const exact = peaks.filter((p) => names(p).includes(q));
  if (exact.length) return exact;
  if (q.length < 3) return [];
  return peaks
    .filter((p) => names(p).some((n) => n.includes(q) || q.includes(n)))
    .sort((a, b) => (b.elev ?? -1) - (a.elev ?? -1));
}

function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

/** پیشنهاد نزدیک‌ترین نام‌ها وقتی چیزی پیدا نشد. */
function suggestions(query, limit = 5) {
  const q = normalize(query);
  return peaks
    .map((p) => ({ p, d: Math.min(...[p.name, ...(p.aliases || [])].map((n) => editDistance(q, normalize(n)))) }))
    .filter((x) => x.d <= Math.max(1, Math.floor(q.length / 3)))
    .sort((a, b) => a.d - b.d)
    .slice(0, limit)
    .map((x) => x.p);
}

function compass(deg) {
  if (deg == null || Number.isNaN(Number(deg))) return "—";
  const dirs = ["شمال", "شمال‌شرقی", "شرق", "جنوب‌شرقی", "جنوب", "جنوب‌غربی", "غرب", "شمال‌غربی"];
  return dirs[Math.round(Number(deg) / 45) % 8];
}

function weatherText(code) {
  const map = { 0: "آسمان صاف", 1: "عمدتاً صاف", 2: "نیمه‌ابری", 3: "ابری", 45: "مه", 48: "مه یخ‌زده", 51: "نم‌نم باران", 53: "نم‌نم باران", 55: "نم‌نم شدید", 56: "نم‌نم یخ‌زده", 57: "نم‌نم یخ‌زده", 61: "باران خفیف", 63: "باران", 65: "باران شدید", 66: "باران یخ‌زده", 67: "باران یخ‌زده شدید", 71: "برف خفیف", 73: "برف", 75: "برف شدید", 77: "دانه برف", 80: "رگبار خفیف", 81: "رگبار", 82: "رگبار شدید", 85: "رگبار برف", 86: "رگبار برف شدید", 95: "رعدوبرق", 96: "رعدوبرق و تگرگ", 97: "رعدوبرق شدید", 99: "رعدوبرق و تگرگ شدید" };
  return map[code] || "نامشخص";
}

/** سطح هشدار رعدوبرق از کد وضعیت هوا و CAPE — بدون درصد ساختگی (مثل اپ MeHike). */
function thunderLevel(code, cape) {
  if ([95, 96, 97, 99].includes(code)) return "⚠️ هشدار بالا (مدل رعدوبرق نشان می‌دهد)";
  if (cape >= 1000) return "ناپایداری بالا";
  if (cape >= 500) return "ناپایداری متوسط";
  return "نشانهٔ برجسته‌ای نیست";
}

/** شاخص خطر شفاف، با همان آستانه‌های اپ MeHike. h = مقادیر یک ساعت. */
function risk(h) {
  let score = 0;
  const reasons = [];
  const { gust, feels, vis, prob, snow, precip, code, cape } = h;

  if (gust >= 80) { score += 38; reasons.push(`تندباد بسیار شدید: ${fa(gust)} کیلومتر بر ساعت`); }
  else if (gust >= 60) { score += 28; reasons.push(`تندباد شدید: ${fa(gust)} کیلومتر بر ساعت`); }
  else if (gust >= 45) { score += 18; reasons.push(`تندباد قابل توجه: ${fa(gust)} کیلومتر بر ساعت`); }
  else if (gust >= 30) { score += 8; reasons.push(`باد نسبتاً قوی: تندباد ${fa(gust)} کیلومتر بر ساعت`); }

  if (feels <= -25) { score += 30; reasons.push(`سرمای احساسی بسیار شدید: ${fa(feels)} درجه`); }
  else if (feels <= -15) { score += 20; reasons.push(`سرمای احساسی شدید: ${fa(feels)} درجه`); }
  else if (feels <= -5) { score += 10; reasons.push(`دمای احساسی زیر صفر: ${fa(feels)} درجه`); }

  if (vis != null && vis < 200) { score += 25; reasons.push(`دید بسیار کم: حدود ${fa(vis)} متر`); }
  else if (vis != null && vis < 1000) { score += 15; reasons.push(`دید محدود: حدود ${fa(vis)} متر`); }
  else if (vis != null && vis < 5000) { score += 6; reasons.push(`کاهش دید: حدود ${fa(vis / 1000, 1)} کیلومتر`); }

  if ([95, 96, 97, 99].includes(code)) { score += 35; reasons.push("مدل وضعیت رعدوبرق نشان می‌دهد"); }
  else if (cape >= 1000) { score += 14; reasons.push(`ناپایداری جوی بالا: CAPE ${fa(cape)}`); }
  else if (cape >= 500) { score += 7; reasons.push(`ناپایداری جوی متوسط: CAPE ${fa(cape)}`); }

  if (snow >= 2) { score += 18; reasons.push(`برف قابل توجه در یک ساعت: ${fa(snow, 1)} سانتی‌متر`); }
  else if (snow > 0) { score += 8; reasons.push(`احتمال بارش برف: ${fa(snow, 1)} سانتی‌متر در ساعت`); }
  if (prob >= 70 && precip > 0) { score += 10; reasons.push(`احتمال بارش بالا: ${fa(prob)}٪`); }
  else if (prob >= 40) { score += 5; reasons.push(`احتمال بارش: ${fa(prob)}٪`); }

  score = Math.min(100, Math.round(score));
  if (!reasons.length)
    reasons.push("در دادهٔ این ساعت عامل خطر برجسته‌ای دیده نمی‌شود؛ این به معنی امن‌بودن قطعی مسیر نیست.");
  const level = score >= 75 ? "خیلی بالا 🔴" : score >= 50 ? "بالا 🟠" : score >= 25 ? "متوسط 🟡" : "کم 🟢";
  return { score, level, reasons };
}

/** پیشنهاد کوتاه تجهیزات بر اساس شرایط ساعت جاری. */
function gearSuggestions(h, peak) {
  const items = ["🔦 چراغ پیشانی و باتری اضافه", "🗺️ نقشه/ترک آفلاین + پاوربانک", "💧 آب کافی و خوراکی پرانرژی اضافه"];
  if (h.feels <= 10) items.push("🧥 لایهٔ پایهٔ گرم + لایهٔ میانی + کاپشن پر/الیاف");
  if (h.feels <= -5) items.push("🧤 دستکش دولایه و دستکش اضافهٔ خشک، کلاه گرم و بالاکلاوا 🧣", "🧦 جوراب پشمی اضافه");
  if (h.feels <= -15) items.push("🥶 کاپشن پر سنگین و شلوار گرم دولایه");
  if (h.gust >= 35) items.push(`🌬️ بادگیر/گورتکس کاملاً ضدباد + محافظ صورت (تندباد تا ${fa(h.gust)} km/h)`);
  if (h.prob >= 30 || h.rain > 0) items.push(`🌧️ پوشش ضدآب کامل و کاور کوله (احتمال بارش ${fa(h.prob)}٪)`);
  if (h.snow > 0 || h.temp <= 0) items.push("🥾 کفش مناسب برف و گتر");
  if (h.snow > 0) items.push("🧊 بررسی کرامپون/یخ‌شکن و باتوم بر اساس شیب و یخ‌زدگی مسیر");
  if (h.vis != null && h.vis < 1000) items.push(`🌫️ آمادگی ناوبری در دید کم (دید حدود ${fa(h.vis)} متر) + قطب‌نما 🧭`);
  if (h.uv >= 4) items.push(`🕶️ عینک آفتابی کوهستان و ضدآفتاب (UV ${fa(h.uv, 1)})`);
  if (peak?.elev >= 3500) items.push("🏔️ برنامهٔ هم‌هوایی و زمان برگشت مشخص");
  return items;
}

// ---------- Open-Meteo ----------
function forecastUrl(peak) {
  const p = new URLSearchParams({
    latitude: String(peak.lat),
    longitude: String(peak.lon),
    hourly: HOURLY_VARS.join(","),
    forecast_days: "7",
    timezone: "Asia/Tehran",
    wind_speed_unit: "kmh",
  });
  if (peak.elev != null) p.set("elevation", String(peak.elev));
  return `https://api.open-meteo.com/v1/forecast?${p}`;
}

/** ساعت جاری به وقت تهران به صورت "YYYY-MM-DDTHH" برای پیدا کردن شاخص در دادهٔ ساعتی. */
function tehranHourKey(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const get = (t) => parts.find((x) => x.type === t)?.value;
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}`;
}

/** تاریخ تهران + offset روز، به صورت YYYY-MM-DD و برچسب فارسی (روز هفته + تاریخ شمسی). */
function tehranDate(offset = 0, now = new Date()) {
  const base = new Date(now.getTime() + offset * 86400000);
  const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit" }).format(base);
  const label = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { timeZone: "Asia/Tehran", weekday: "long", day: "numeric", month: "long" }).format(base);
  return { iso, label };
}
const DAY_WORDS = { "امروز": 0, "فردا": 1, "پس فردا": 2, "پسفردا": 2 };

const num = (v) => (v == null || Number.isNaN(Number(v)) ? null : Number(v));
const agg = (arr, fn) => {
  const vals = arr.map(num).filter((v) => v != null);
  return vals.length ? fn(...vals) : null;
};
const sum = (arr) => {
  const vals = arr.map(num).filter((v) => v != null);
  return vals.length ? vals.reduce((a, b) => a + b, 0) : null;
};

/** ساخت متن تحلیل هوا از پاسخ Open-Meteo. هیچ عددی ساخته نمی‌شود؛ مقدار گمشده «—» است. */
function formatAnalysis(peak, forecast, now = new Date(), dayOffset = 0) {
  const h = forecast?.hourly;
  if (!h?.time?.length) throw new Error("دادهٔ ساعتی پیش‌بینی خالی است");
  const target = tehranDate(dayOffset, now);
  const dayIdxAll = h.time.map((t, idx) => (t.startsWith(target.iso) ? idx : -1)).filter((x) => x >= 0);
  if (!dayIdxAll.length) throw new Error("برای روز انتخاب‌شده داده‌ای در پیش‌بینی نیست");
  let i;
  if (dayOffset === 0) {
    const key = tehranHourKey(now);
    i = h.time.findIndex((t) => t.slice(0, 13) >= key);
    if (i === -1 || !h.time[i].startsWith(target.iso)) i = dayIdxAll[dayIdxAll.length - 1];
  } else {
    // روز آینده: بدترین ساعت بازهٔ صعود (۶ تا ۱۸) مبنای شاخص خطر و تجهیزات است.
    const daytime = dayIdxAll.filter((idx) => { const hh = Number(h.time[idx].slice(11, 13)); return hh >= 6 && hh <= 18; });
    const hourVals = (idx) => ({
      gust: num(h.wind_gusts_10m?.[idx]), feels: num(h.apparent_temperature?.[idx]),
      vis: num(h.visibility?.[idx]), prob: num(h.precipitation_probability?.[idx]),
      snow: num(h.snowfall?.[idx]), precip: num(h.precipitation?.[idx]),
      code: num(h.weather_code?.[idx]), cape: num(h.cape?.[idx]),
    });
    i = daytime.reduce((best, idx) => (risk(hourVals(idx)).score > risk(hourVals(best)).score ? idx : best), daytime[0] ?? dayIdxAll[0]);
  }
  const v = (name, idx = i) => num(h[name]?.[idx]);
  const date = h.time[i].slice(0, 10);
  const todayIdx = h.time.map((t, idx) => (t.startsWith(date) ? idx : -1)).filter((x) => x >= 0);
  const pick = (name) => todayIdx.map((idx) => h[name]?.[idx]);

  const cur = {
    temp: v("temperature_2m"), feels: v("apparent_temperature"),
    wind: v("wind_speed_10m"), gust: v("wind_gusts_10m"), dir: v("wind_direction_10m"),
    prob: v("precipitation_probability"), precip: v("precipitation"),
    rain: v("rain"), snow: v("snowfall"), vis: v("visibility"),
    pressure: v("surface_pressure"), pressureMsl: v("pressure_msl"),
    freezing: v("freezing_level_height"), cape: v("cape"), code: v("weather_code"),
    cloud: v("cloud_cover"), humidity: v("relative_humidity_2m"), uv: v("uv_index"),
  };
  const r = risk(cur);
  const snowline = cur.freezing == null ? null : Math.max(0, Math.round((cur.freezing - 300) / 100) * 100);
  const visText = cur.vis == null ? "—" : cur.vis < 1000 ? `حدود ${fa(cur.vis)} متر` : `${fa(cur.vis / 1000, 1)} کیلومتر`;
  const todayThunder = pick("weather_code").some((c) => [95, 96, 97, 99].includes(num(c)));

  const nextHours = [];
  const hourList = dayOffset === 0
    ? Array.from({ length: 6 }, (_, k) => i + k).filter((idx) => idx < h.time.length)
    : todayIdx.filter((idx) => [6, 9, 12, 15, 18].includes(Number(h.time[idx].slice(11, 13))));
  for (const idx of hourList) {
    nextHours.push(
      `🕐 ${fa(Number(h.time[idx].slice(11, 13)))}:۰۰ — ${weatherText(v("weather_code", idx))}، ` +
      `${fa(v("temperature_2m", idx), 1)}° (احساسی ${fa(v("apparent_temperature", idx), 1)}°) · ` +
      `باد ${fa(v("wind_speed_10m", idx))} / تندباد ${fa(v("wind_gusts_10m", idx))} km/h · ` +
      `بارش ${fa(v("precipitation_probability", idx))}٪` +
      (v("snowfall", idx) > 0 ? ` · برف ${fa(v("snowfall", idx), 1)} cm` : "")
    );
  }

  const lines = [
    `🏔️ <b>${esc(peak.name)}</b>${peak.elev != null ? ` — ${fa(peak.elev)} متر` : " — ارتفاع نامشخص"}`,
    peak.address ? `📍 ${esc(peak.address)}` : "",
    `🗓️ روز صعود: <b>${esc(target.label)}</b> (${esc(date)})` + (dayOffset === 0 ? ` · ساعت ${fa(Number(h.time[i].slice(11, 13)))}:۰۰ (وقت تهران)` : ` · مبنا: بدترین ساعت بازهٔ ۶ تا ۱۸ (ساعت ${fa(Number(h.time[i].slice(11, 13)))}:۰۰)`),
    "",
    `☁️ وضعیت: <b>${weatherText(cur.code)}</b> (کد مدل ${fa(cur.code)})`,
    `🌡️ دمای قله: <b>${fa(cur.temp, 1)}°C</b> · احساسی: <b>${fa(cur.feels, 1)}°C</b>`,
    `💨 باد: <b>${fa(cur.wind)} km/h</b> از ${compass(cur.dir)} · تندباد: <b>${fa(cur.gust)} km/h</b>`,
    `🌧️ احتمال بارش: <b>${fa(cur.prob)}٪</b> · مجموع آن ساعت: ${fa(cur.precip, 1)} mm (باران ${fa(cur.rain, 1)} mm / برف ${fa(cur.snow, 1)} cm)`,
    `👁️ دید افقی: <b>${visText}</b>${cur.vis != null && cur.vis < 1000 ? " (احتمال مه)" : ""}`,
    `🧭 فشار سطح قله: ${fa(cur.pressure)} hPa (سطح دریا: ${fa(cur.pressureMsl)} hPa)`,
    `❄️ خط انجماد: <b>${fa(cur.freezing)} متر</b>${snowline != null ? ` · برآورد تقریبی خط برف: حدود ${fa(snowline)} متر` : ""}`,
    `⚡ رعدوبرق: <b>${thunderLevel(cur.code, cur.cape)}</b> (CAPE: ${fa(cur.cape)} J/kg)`,
    `☁️ پوشش ابر: ${fa(cur.cloud)}٪ · رطوبت: ${fa(cur.humidity)}٪ · UV: ${fa(cur.uv, 1)}`,
    "",
    `⚠️ <b>شاخص خطر ${dayOffset === 0 ? "این ساعت" : "بدترین ساعت روز صعود"}: ${fa(r.score)} از ۱۰۰ — ${r.level}</b>`,
    ...r.reasons.map((x) => `• ${esc(x)}`),
    "",
    `📅 <b>خلاصهٔ روز صعود</b> (برآورد مدل):`,
    `• دما: کمینه ${fa(agg(pick("temperature_2m"), Math.min), 1)}° تا بیشینه ${fa(agg(pick("temperature_2m"), Math.max), 1)}° · احساسی تا ${fa(agg(pick("apparent_temperature"), Math.min), 1)}°`,
    `• بیشینهٔ تندباد: ${fa(agg(pick("wind_gusts_10m"), Math.max))} km/h · بیشینهٔ احتمال بارش: ${fa(agg(pick("precipitation_probability"), Math.max))}٪`,
    `• مجموع بارش آن روز: ${fa(sum(pick("precipitation")), 1)} mm · برف: ${fa(sum(pick("snowfall")), 1)} cm · کمینهٔ دید: ${agg(pick("visibility"), Math.min) == null ? "—" : fa(agg(pick("visibility"), Math.min) / 1000, 1) + " km"}`,
    todayThunder ? `• ⚠️ مدل برای آن روز وضعیت رعدوبرق نشان می‌دهد.` : `• بیشینهٔ CAPE آن روز: ${fa(agg(pick("cape"), Math.max))} J/kg`,
    "",
    `⏭️ <b>${dayOffset === 0 ? "ساعت‌های آینده" : "ساعت‌های روز صعود"}:</b>`,
    ...nextHours,
    "",
    `🎒 <b>پیشنهاد تجهیزات:</b>`,
    ...gearSuggestions(cur, peak).map((x) => `• ${x}`),
  ];
  if (peak.note) lines.push("", `ℹ️ ${esc(peak.note)}`);
  lines.push(
    "",
    `منبع داده: Open-Meteo (پیش‌بینی مدل عددی، برآوردی) · ارتفاع مبنا: ${peak.elev != null ? fa(peak.elev) + " متر" : "نامشخص"}${peak.elevSource ? ` (${esc(peak.elevSource)})` : ""}`,
    `⚠️ این تحلیل جایگزین بررسی مسیر، تجربه و تصمیم‌گیری در محل نیست.`
  );
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function formatNoCoords(peak) {
  return [
    `🏔️ <b>${esc(peak.name)}</b>${peak.elev != null ? ` — ${fa(peak.elev)} متر` : " — ارتفاع نامشخص"}`,
    peak.address ? `📍 ${esc(peak.address)}` : "",
    "",
    `⚠️ برای این قله هنوز مختصات دقیق (GPS) ثبت نشده است؛ بدون مختصات، تحلیل هوای قله انجام نمی‌شود و عددی حدس زده نمی‌شود.`,
    peak.note ? `ℹ️ ${esc(peak.note)}` : "",
    peak.elevSource ? `منبع ارتفاع: ${esc(peak.elevSource)}` : "",
    "",
    `اگر ترک GPS یا مختصات قله را داری، به کلارا بده تا به پایگاه MeHike اضافه شود.`,
  ].filter(Boolean).join("\n");
}

// ---------- keyboards / texts ----------
const btn = (text, callback_data) => ({ text, callback_data });
const mainKeyboard = () => ({
  inline_keyboard: [
    [btn("🏔️ قله‌های بانه", "menu:baneh")],
    [btn("🔍 جست‌وجوی قله", "menu:search"), btn("ℹ️ راهنما", "menu:help")],
  ],
});
const backKeyboard = () => ({ inline_keyboard: [[btn("🏔️ قله‌های بانه", "menu:baneh"), btn("🏠 منوی اصلی", "menu:home")]] });

function peakListPage(page = 0) {
  const all = sortedPeaks();
  const pages = Math.ceil(all.length / PAGE_SIZE);
  const p = Math.min(Math.max(0, page), pages - 1);
  const slice = all.slice(p * PAGE_SIZE, (p + 1) * PAGE_SIZE);
  const rows = slice.map((peak) => [
    btn(
      `${peak.lat != null ? "🏔️" : "⚠️"} ${peak.name}${peak.elev != null ? ` — ${fa(peak.elev)} م` : ""}`,
      `peak:${peak.id}`
    ),
  ]);
  const nav = [];
  if (p > 0) nav.push(btn("⬅️ قبلی", `page:${p - 1}`));
  nav.push(btn(`${fa(p + 1)} / ${fa(pages)}`, "noop"));
  if (p < pages - 1) nav.push(btn("بعدی ➡️", `page:${p + 1}`));
  rows.push(nav, [btn("🏠 منوی اصلی", "menu:home")]);
  const text =
    `🏔️ <b>قله‌های بانه</b> (${fa(all.length)} قله، مرتب‌شده بر اساس ارتفاع)\n` +
    `برای دیدن تحلیل هوا روی قله بزن. ⚠️ یعنی هنوز مختصات دقیق ندارد و تحلیل هوا ممکن نیست.`;
  return { text, reply_markup: { inline_keyboard: rows } };
}

const WELCOME =
  `سلام! 👋 به ربات <b>MeHike</b> خوش آمدی 🏔️\n\n` +
  `اینجا می‌توانی هوای قله‌های بانه را ببینی: دما و دمای احساسی قله، باد و تندباد، احتمال بارش و برف، دید، خط انجماد، هشدار رعدوبرق، شاخص خطر و پیشنهاد تجهیزات.\n\n` +
  `نام قله را همین‌جا بنویس (مثلاً «زاخه»)، بعد روز صعود را انتخاب کن. می‌توانی بنویسی «زاخه فردا» تا مستقیم تحلیل فردا بیاید.`;

const HELP =
  `ℹ️ <b>راهنمای ربات MeHike</b>\n\n` +
  `• /start — شروع و منوی اصلی\n` +
  `• /baneh — فهرست قله‌های بانه\n` +
  `• /search نام قله — جست‌وجوی قله (مثلاً: /search زاخه)\n` +
  `• /help — همین راهنما\n\n` +
  `می‌توانی نام قله را بدون دستور هم بنویسی؛ نام‌های فارسی و کُردی و املاهای مختلف (آ/ا، ي/ك عربی) شناخته می‌شوند.\n\n` +
  `📡 دادهٔ هوا از Open-Meteo می‌آید و برآورد مدل عددی است، نه اندازه‌گیری روی قله. شاخص خطر شفاف محاسبه می‌شود و دلیل‌هایش زیر آن نوشته شده است. برای رعدوبرق درصد ساختگی نمایش داده نمی‌شود؛ فقط سطح هشدار بر اساس کد وضعیت هوا و CAPE است.\n\n` +
  `⚠️ قله‌هایی که هنوز مختصات دقیق ندارند با ⚠️ مشخص‌اند؛ برای آن‌ها تحلیل هوا انجام نمی‌شود.\n\n` +
  `این ربات جایگزین بررسی مسیر و تصمیم‌گیری در محل نیست. صعود امن! 🥾`;

const SEARCH_PROMPT =
  `🔍 نام قله را بنویس؛ مثلاً: زاخه، کلکه‌جار، اربابا، قلا رش\n` +
  `یا دستور: /search زاخه`;

// ---------- Telegram ----------
async function tg(env, fetchImpl, method, payload) {
  const res = await fetchImpl(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Telegram ${method} HTTP ${res.status}`);
  return res.json().catch(() => ({}));
}
const send = (env, f, chatId, text, reply_markup) =>
  tg(env, f, "sendMessage", { chat_id: chatId, text, parse_mode: "HTML", ...(reply_markup ? { reply_markup } : {}) });

/** انتخاب روز صعود: امروز تا ۶ روز آینده. */
function dayPicker(peak, now = new Date()) {
  const rows = [];
  for (let d = 0; d < 7; d += 2) {
    const row = [];
    for (const off of [d, d + 1]) {
      if (off > 6) break;
      const { label } = tehranDate(off, now);
      const prefix = off === 0 ? "امروز · " : off === 1 ? "فردا · " : "";
      row.push(btn(`📅 ${prefix}${label}`, `peakday:${peak.id}:${off}`));
    }
    rows.push(row);
  }
  rows.push([btn("🏔️ قله‌های بانه", "menu:baneh"), btn("🏠 منوی اصلی", "menu:home")]);
  return {
    text: `🏔️ <b>${esc(peak.name)}</b>${peak.elev != null ? ` — ${fa(peak.elev)} متر` : ""}\n\n📅 <b>روز صعود را انتخاب کن:</b>`,
    reply_markup: { inline_keyboard: rows },
  };
}

async function sendPeak(env, f, chatId, peak, now, dayOffset = null) {
  if (peak.lat == null || peak.lon == null) {
    await send(env, f, chatId, formatNoCoords(peak), backKeyboard());
    return;
  }
  if (dayOffset == null) {
    const dp = dayPicker(peak, now);
    await send(env, f, chatId, dp.text, dp.reply_markup);
    return;
  }
  await send(env, f, chatId, `⏳ در حال دریافت پیش‌بینی هوای ${esc(peak.name)}…`);
  try {
    const res = await f(forecastUrl(peak));
    if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);
    const forecast = await res.json();
    const kb = { inline_keyboard: [
      [btn("📅 تغییر روز صعود", `peak:${peak.id}`)],
      [btn("🏔️ قله‌های بانه", "menu:baneh"), btn("🏠 منوی اصلی", "menu:home")],
    ] };
    await send(env, f, chatId, formatAnalysis(peak, forecast, now, dayOffset), kb);
  } catch (err) {
    await send(env, f, chatId,
      `❌ دریافت پیش‌بینی هوا برای ${esc(peak.name)} انجام نشد. چند لحظه دیگر دوباره تلاش کن.\n(${esc(err.message)})`,
      backKeyboard());
  }
}

async function handleSearch(env, f, chatId, query, now) {
  let dayOffset = null;
  let cleaned = String(query).trim();
  for (const [word, off] of Object.entries(DAY_WORDS)) {
    if (cleaned.endsWith(" " + word)) { dayOffset = off; cleaned = cleaned.slice(0, -word.length).trim(); break; }
  }
  query = cleaned;
  const q = normalize(query);
  if (["بانه", "قله های بانه"].includes(q)) {
    const { text, reply_markup } = peakListPage(0);
    await send(env, f, chatId, text, reply_markup);
    return;
  }
  const matches = searchPeaks(query);
  if (matches.length === 1) {
    await sendPeak(env, f, chatId, matches[0], now, dayOffset);
  } else if (matches.length > 1) {
    const rows = matches.slice(0, 20).map((p) => [
      btn(`${p.lat != null ? "🏔️" : "⚠️"} ${p.name}${p.elev != null ? ` — ${fa(p.elev)} م` : ""}`, `peak:${p.id}`),
    ]);
    rows.push([btn("🏠 منوی اصلی", "menu:home")]);
    await send(env, f, chatId,
      `🔍 برای «${esc(query)}» ${fa(matches.length)} نتیجه پیدا شد؛ قلهٔ درست را انتخاب کن:`,
      { inline_keyboard: rows });
  } else {
    const sug = suggestions(query);
    const rows = sug.map((p) => [btn(`🏔️ ${p.name}${p.elev != null ? ` — ${fa(p.elev)} م` : ""}`, `peak:${p.id}`)]);
    rows.push([btn("🏔️ قله‌های بانه", "menu:baneh"), btn("🏠 منوی اصلی", "menu:home")]);
    await send(env, f, chatId,
      `🤔 قله‌ای با نام «${esc(query)}» در پایگاه MeHike پیدا نشد.\n` +
      `فعلاً فقط قله‌های بانه پوشش داده می‌شوند. املای نام را بررسی کن` +
      (sug.length ? `؛ شاید منظورت یکی از این‌هاست:` : `؛ مثلاً بنویس: زاخه، کلکه‌جار، اربابا.`),
      { inline_keyboard: rows });
  }
}

/** پردازش یک آپدیت تلگرام. fetchImpl و now برای تست قابل تزریق‌اند. */
async function handleUpdate(update, env, { fetchImpl = fetch, now = new Date() } = {}) {
  const f = fetchImpl;

  if (update?.callback_query) {
    const cq = update.callback_query;
    const chatId = cq.message?.chat?.id;
    const data = cq.data || "";
    await tg(env, f, "answerCallbackQuery", { callback_query_id: cq.id }).catch(() => {});
    if (!chatId) return;
    const edit = async (text, reply_markup) => {
      try {
        await tg(env, f, "editMessageText", {
          chat_id: chatId, message_id: cq.message.message_id, text, parse_mode: "HTML", reply_markup,
        });
      } catch { await send(env, f, chatId, text, reply_markup); }
    };
    if (data === "menu:home") await edit(WELCOME, mainKeyboard());
    else if (data === "menu:help") await edit(HELP, backKeyboard());
    else if (data === "menu:search") await send(env, f, chatId, SEARCH_PROMPT);
    else if (data === "menu:baneh") { const p = peakListPage(0); await edit(p.text, p.reply_markup); }
    else if (data.startsWith("page:")) { const p = peakListPage(Number(data.slice(5)) || 0); await edit(p.text, p.reply_markup); }
    else if (data.startsWith("peakday:")) {
      const [, id, off] = data.split(":");
      const peak = peaks.find((x) => x.id === id);
      const dayOffset = Math.min(6, Math.max(0, Number(off) || 0));
      if (peak) await sendPeak(env, f, chatId, peak, now, dayOffset);
      else await send(env, f, chatId, "این قله در پایگاه پیدا نشد.", backKeyboard());
    }
    else if (data.startsWith("peak:")) {
      const peak = peaks.find((x) => x.id === data.slice(5));
      if (peak) await sendPeak(env, f, chatId, peak, now);
      else await send(env, f, chatId, "این قله در پایگاه پیدا نشد.", backKeyboard());
    }
    return; // noop و بقیه: فقط answerCallbackQuery
  }

  const msg = update?.message;
  if (!msg?.chat?.id) return;
  const chatId = msg.chat.id;
  const text = (msg.text || "").trim();
  if (!text) {
    await send(env, f, chatId, "فقط متن می‌فهمم 🙂 نام قله را بنویس یا /help را بزن.", mainKeyboard());
    return;
  }
  const [rawCmd, ...rest] = text.split(/\s+/);
  const cmd = rawCmd.split("@")[0].toLowerCase(); // پشتیبانی از /start@BotName در گروه
  const arg = rest.join(" ").trim();

  if (cmd === "/start") await send(env, f, chatId, WELCOME, mainKeyboard());
  else if (cmd === "/help") await send(env, f, chatId, HELP, backKeyboard());
  else if (cmd === "/baneh") { const p = peakListPage(0); await send(env, f, chatId, p.text, p.reply_markup); }
  else if (cmd === "/search") {
    if (arg) await handleSearch(env, f, chatId, arg, now);
    else await send(env, f, chatId, SEARCH_PROMPT);
  } else if (text.startsWith("/")) {
    await send(env, f, chatId, "این دستور را نمی‌شناسم. /help را بزن یا نام قله را بنویس.", mainKeyboard());
  } else {
    await handleSearch(env, f, chatId, text, now);
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "GET") {
      return new Response("MeHike Telegram bot is running. 🏔️", { status: 200 });
    }
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    if (!env?.BOT_TOKEN) return new Response("BOT_TOKEN is not configured", { status: 500 });
    if (env.WEBHOOK_SECRET) {
      const given = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
      if (given !== env.WEBHOOK_SECRET) return new Response("Unauthorized", { status: 401 });
    }
    let update;
    try { update = await request.json(); }
    catch { return new Response("Bad Request", { status: 400 }); }
    // پاسخ سریع به تلگرام؛ پردازش در پس‌زمینه ادامه پیدا می‌کند.
    const work = handleUpdate(update, env).catch((err) => console.error("handleUpdate failed:", err));
    if (ctx?.waitUntil) ctx.waitUntil(work);
    else await work;
    return new Response("OK", { status: 200 });
  },
};
