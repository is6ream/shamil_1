/**
 * Тексты главной (макет v2, docs/design/landing-v2) — одна точка правки.
 *
 * Юридические данные сюда не входят: они в lib/organization.ts.
 *
 * Правило проекта (CLAUDE.md, «Правила по контенту»): хадисы
 * и религиозные тексты не публикуются без выверки имамом. Формулировки
 * ниже взяты из макета как есть — не редактировать и не «улучшать».
 *
 * Плейсхолдеры макета в квадратных скобках ([ГОД], [S] м², [район…])
 * текстом для вёрстки не являются: неизвестное — `null` с TODO,
 * и компоненты такое значение не выводят.
 */

/** Якоря секций: шапка, мобильное меню и аккордеон ссылаются на них. */
export const SECTION_IDS = {
  hero: "home-hero",
  interview: "o-proekte",
  stageAmounts: "home-stage-amounts",
  donate: "donate",
  about: "o-proekte",
  construction: "hod-stroitelstva",
  route: "route",
  reports: "otchety",
  share: "podelitsya",
  requisites: "rekvizity",
  contacts: "kontakty",
} as const;

export interface NavItem {
  readonly id: string;
  readonly label: string;
}

/** Пункты навигации шапки в порядке макета. */
export const NAV_ITEMS: readonly NavItem[] = [
  { id: SECTION_IDS.construction, label: "Ход строительства" },
  { id: SECTION_IDS.route, label: "Как добраться" },
  { id: SECTION_IDS.reports, label: "Отчёты" },
  { id: SECTION_IDS.requisites, label: "Реквизиты" },
  { id: SECTION_IDS.contacts, label: "Контакты" },
];

export const BRAND = {
  name: "Мечеть Шамиль",
  tagline: "Сбор на строительство · Уфа",
} as const;

export const HERO = {
  badge: "Идёт сбор на строительство",
  title: "В Уфе строится мечеть «Шамиль»",
  lede:
    "Мечеть на 500 молящихся в Уфе. Каждое пожертвование — садака джария: награда за неё " +
    "записывается, пока в стенах мечети совершается поклонение.",
  ledeShort: "Мечеть на 500 молящихся в Уфе. Каждое пожертвование — садака джария.",
  trust: [
    "Официальная религиозная организация",
    "Отчёт по каждому этапу",
    "Комиссия уже включена",
  ],
  /** TODO(заказчик): рендер или фото мечети — `public/brand/render.webp`. */
  renderUrl: null as string | null,
  renderCaption: "Рендер мечети «Шамиль»",
  helpButton: "Помочь",
} as const;

export const COLLECTED = {
  label: "Собрано",
  updatedPrefix: "Обновлено",
  /** Бэкенд недоступен: цифры появятся через несколько секунд, «0 ₽» не пишем. */
  pending: "Обновляем данные сбора — цифры появятся через минуту",
} as const;

/**
 * Блок активного этапа на первом экране. Юридически этап — наглядность,
 * а не отдельное назначение средств: по оферте всё идёт на строительство
 * мечети в целом. Поэтому «Текущий этап», а не «деньги пойдут на …».
 */
export const ACTIVE_GOAL = {
  eyebrow: "Текущий этап",
  otherAmount: "Другая сумма",
  presetsLabel: "Пожертвовать на этап",
  /** Подпись шкалы для скринридера: «Собрано на этап «На бетон»». */
  progressLabel: (title: string) => `Собрано на этап «${title}»`,
  emptyValueText: "Пока не собрано ничего, сбор открыт",
  note: "Все пожертвования направляются на строительство мечети «Шамиль».",
  offerLink: "Оферта",
} as const;

export const STATS = {
  collected: "собрано на стройку",
  donations: "пожертвований",
  regions: "регионов и стран",
} as const;

export interface ProjectFact {
  readonly value: string | null;
  readonly unit?: string;
  readonly label: string | null;
}

export const ABOUT = {
  eyebrow: "О проекте",
  title: "Дом для махалли и для следующих поколений",
  /**
   * TODO(заказчик): 2–3 предложения от Усмана — кто инициатор, где участок,
   * почему району нужна мечеть и что в ней будет (намазы, уроки Корана для
   * детей и взрослых, ифтары). До ответа абзац не выводится.
   */
  text: null as string | null,
  /** TODO(заказчик): эскиз фасада — `public/brand/facade.webp`. */
  facadeUrl: null as string | null,
  facadeCaption: "Эскиз фасада",
  facts: [
    { value: "500", label: "молящихся вмещает мечеть" },
    /** TODO(заказчик): год планируемого открытия. */
    { value: null, label: "планируемое открытие" },
    /** TODO(заказчик): район, улица, дом. */
    { value: "г. Уфа", label: null },
    /** TODO(заказчик): площадь и здания комплекса (мечеть, тахаратхана…). */
    { value: null, unit: "м²", label: null },
  ] as readonly ProjectFact[],
} as const;

export const CONSTRUCTION = {
  eyebrow: "Ход строительства",
  title: "Куда идут пожертвования",
  status: {
    done: "Выполнено",
    current: "Идёт сейчас",
    upcoming: "Впереди",
  },
  videoCaption: "Видео с объекта",
  videoPlayLabel: "Смотреть видео со стройки",
  galleryLink: "Все фото и видео со стройки",
} as const;

/**
 * Видео со стройки. Не грузится до клика: сначала постер, по клику —
 * `<video controls autoplay>`.
 *
 * TODO(заказчик): файл видео и постер в `public/media/`.
 */
export const CONSTRUCTION_VIDEO = {
  posterUrl: null as string | null,
  src: null as string | null,
} as const;

/**
 * Хадис для полосы во всю ширину.
 *
 * TODO(имам): выверка текста и источника перед публикацией.
 */
export const HADITH_BAND = {
  arabic: "مَنْ بَنَى مَسْجِدًا يَبْتَغِي بِهِ وَجْهَ اللَّهِ بَنَى اللَّهُ لَهُ مِثْلَهُ فِي الْجَنَّةِ",
  translation: "«Кто построит мечеть ради Аллаха, тому Аллах построит дом в Раю»",
  source: "Сахих аль-Бухари, Сахих Муслим",
} as const;

export const DONATION_FORM = {
  title: "Поддержать строительство",
  presetsLegend: "Быстрый выбор суммы",
  customAmountLabel: "Сумма пожертвования, ₽",
  methodLegend: "Способ оплаты",
  // СБП первым: нулевая комиссия для плательщика и оплата в два тапа.
  methods: [
    { id: "sbp", label: "СБП", hint: null, isWide: false },
    { id: "card", label: "Банковская карта", hint: null, isWide: false },
    { id: "sberpay", label: "SberPay", hint: null, isWide: false },
    { id: "tpay", label: "T-Pay", hint: null, isWide: false },
    {
      id: "transfer",
      label: "Перевод по реквизитам",
      hint: null,
      isWide: true,
    },
  ],
  anonymous: "Анонимно",
  anonymousPlaceholder: "Аноним",
  nameLabel: "Имя",
  namePlaceholder: "Ваше имя",
  // Не «телефон для чека»: чек ККТ не формируем (решение 20.09.2026).
  phoneLabel: "Телефон (необязательно)",
  phonePlaceholder: "Телефон (необязательно)",
  consentPrefix: "Я даю согласие на",
  consentData: "обработку персональных данных",
  consentJoin: "и",
  consentTerms: "условия публичной оферты",
  submit: "Пожертвовать",
  submitting: "Отправляем…",
  success: "Джазакаллаху хайран! Переходим на страницу оплаты…",
  commission: "Комиссия платёжных агентов уже включена",
  unknownError: "Что-то пошло не так. Попробуйте ещё раз.",
} as const;

export const REGIONS = {
  title: "География поддержки",
} as const;

export const FEED = {
  title: "Последние поступления",
  allReports: "Все отчёты",
  anonymous: "Анонимное пожертвование",
  showMore: "Показать ещё",
} as const;

export const SHARE = {
  /** TODO(имам): выверка текста и источника перед публикацией. */
  quote: "«Указавшему на благое — такая же награда, как и совершившему его»",
  lede: "Расскажите о сборе близким — это тоже помощь строительству мечети.",
  whatsapp: "Поделиться в WhatsApp",
  copyLink: "Скопировать ссылку на сбор",
  copied: "Ссылка скопирована",
  native: "Поделиться",
} as const;

export const SBP_QR = {
  badge: "СБП · любой банк",
  title: "Пожертвовать по QR-коду",
  textDesktop:
    "Наведите камеру телефона на код — откроется приложение вашего банка. " +
    "Сумму укажете сами.",
  textMobile: "Нажмите кнопку — откроется приложение вашего банка. Сумму укажете сами.",
  landingInstructions: "Наведите камеру телефона на QR-код или нажмите кнопку, чтобы открыть приложение банка. Сумму укажете сами.",
  button: "Оплатить через СБП",
  note: "Система быстрых платежей · любой банк",
} as const;

/**
 * Режимы карточки доната. Пока не подключена Robokassa, по умолчанию
 * открыт QR СБП (решение 19.10.2026); после подключения — `"form"`.
 */
export const DONATION_MODES = {
  defaultMode: "qr" as "qr" | "form",
  ariaLabel: "Способ пожертвования",
  labels: { qr: "По QR-коду", form: "Через форму" },
} as const;

export const REQUISITES = {
  title: "Перевод по реквизитам",
  pending: "Уточняется",
  copied: "Скопировано",
} as const;

export const MOBILE_SECTIONS = {
  construction: "Куда идут пожертвования",
  reports: "Отчёты и поступления",
  requisites: "Реквизиты для перевода",
  share: "Поделиться сбором",
} as const;

export const FOOTER = {
  contacts: "Контакты",
  info: "Информация",
  telegramPrefix: "Telegram-канал",
  copyright: "© 2026 Мечеть «Шамиль», Уфа",
} as const;

/**
 * Баннер согласия на cookie Яндекс Метрики. Тон — разговорный, без канцелярита;
 * юридическая модель согласия — вопрос к заказчику (docs/metrika/CHECKLIST_OWNER.md).
 */
export const COOKIE_CONSENT = {
  label: "Согласие на cookie",
  text:
    "Мы используем cookie Яндекс Метрики, чтобы понимать, откуда люди узнают о сборе. " +
    "Пожертвование работает и без них.",
  more: "Подробнее",
  accept: "Принять",
  decline: "Отказаться",
} as const;

export const MOBILE_BAR = {
  of: "из",
  donate: "Пожертвовать",
} as const;

/** Служебные страницы, на которые ссылаются футер и форма. */
export const PAGES = {
  privacy: { href: "/privacy", title: "Политика обработки персональных данных" },
  cookie: { href: "/cookie", title: "Политика использования cookies" },
  consent: { href: "/soglasie", title: "Согласие на обработку персональных данных" },
  paymentTerms: { href: "/usloviya-oplaty", title: "Условия оплаты" },
  offer: { href: "/oferta", title: "Публичная оферта" },
  reports: { href: "/otchety", title: "Отчёты о расходах" },
  gallery: { href: "/galereya", title: "Фото и видео со стройки" },
} as const;

/** Заголовки и лиды страниц `/otchety` и `/galereya`. */
export const REPORTS_PAGE = {
  title: "Отчёты и поступления",
  lede:
    "Все пожертвования на строительство — время уфимское. " +
    "Отчёты о расходах по этапам появятся здесь же.",
} as const;

export const GALLERY_PAGE = {
  lede: "От заливки фундамента до купола — снимки с объекта по порядку.",
} as const;

/** Заглушка для юридических страниц до готового текста. */
export const PAGE_PENDING_TEXT = "Текст готовится и появится здесь в ближайшее время.";
