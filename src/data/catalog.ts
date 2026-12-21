import type {
  CategoryId,
  Collaboration,
  ContactChannel,
  FitType,
  OrderRecord,
  Product,
} from '../types';

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Вся коллекция' },
  { id: 'tees', label: 'Футболки' },
  { id: 'hoodies', label: 'Худи' },
  { id: 'sweatshirts', label: 'Свитшоты' },
  { id: 'zip', label: 'Зип-худи' },
  { id: 'longsleeves', label: 'Лонгсливы' },
];

export const FIT_FILTERS: { id: FitType; label: string }[] = [
  { id: 'all', label: 'Любая посадка' },
  { id: 'boxy', label: 'Boxy' },
  { id: 'oversize', label: 'Oversize' },
  { id: 'regular', label: 'Regular' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'kroj-boxy-300-graphite',
    name: 'Футболка Крой 300',
    category: 'tees',
    categoryLabel: 'Футболки',
    fit: 'boxy',
    fitLabel: 'Boxy',
    price: 4900,
    densityGsm: 300,
    composition: '100% длинноволокнистый хлопок пенье',
    summary:
      'Флагманская архитектурная футболка с плотным двойным воротом 28 мм и чистой линией плеча.',
    details: [
      'Предварительная декатировка — полотно не садится после стирки',
      'Усиленный плечевой шов киперной лентой',
      'Плотная посадка, держит геометрию без просветов',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'graphite', name: 'Графит', hex: '#232221', image: '/images/hero-tee-unfolded.jpg' },
      { id: 'chalk', name: 'Мел', hex: '#ECE9E2', image: '/images/tee-bone.jpg' },
      { id: 'olive', name: 'Минеральная олива', hex: '#63685E', image: '/images/tee-olive.jpg' },
    ],
    isFeatured: true,
  },
  {
    id: 'kroj-chalk-tee-300',
    name: 'Футболка Мел 300',
    category: 'tees',
    categoryLabel: 'Футболки',
    fit: 'oversize',
    fitLabel: 'Oversize',
    price: 5100,
    densityGsm: 300,
    composition: '100% чесаный хлопок, матовое переплетение',
    summary:
      'Свободная удлинённая посадка в тёплом меловом оттенке. Не просвечивает и сохраняет форму рукава.',
    details: [
      'Спущенное плечо и расширенный рукав до середины бицепса',
      'Ворот из плотной рибаны с эластаном 5%',
      'Ферментная стирка полотна для мягкой матовой фактуры',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'chalk', name: 'Мел', hex: '#ECE9E2', image: '/images/tee-bone.jpg' },
      { id: 'graphite', name: 'Графит', hex: '#232221', image: '/images/hero-tee-unfolded.jpg' },
      { id: 'olive', name: 'Минеральная олива', hex: '#63685E', image: '/images/tee-olive.jpg' },
    ],
  },
  {
    id: 'kroj-olive-tee-320',
    name: 'Футболка Минерал 320',
    category: 'tees',
    categoryLabel: 'Футболки',
    fit: 'boxy',
    fitLabel: 'Boxy',
    price: 5400,
    densityGsm: 320,
    composition: '100% тяжёлый хлопок двойной крутки',
    summary:
      'Максимальная плотность в линейке футболок. Чёткий квадратный силуэт и глубокий минеральный цвет.',
    details: [
      'Сверхплотный джерси 320 г/м² с выраженной структурой',
      'Двойная отстрочка по низу и рукавам',
      'Стойкое реактивное крашение без выцветания',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'olive', name: 'Минеральная олива', hex: '#63685E', image: '/images/tee-olive.jpg' },
      { id: 'graphite', name: 'Графит', hex: '#232221', image: '/images/hero-tee-unfolded.jpg' },
      { id: 'chalk', name: 'Мел', hex: '#ECE9E2', image: '/images/tee-bone.jpg' },
    ],
  },
  {
    id: 'kroj-hoodie-monolith-480',
    name: 'Худи Монолит 480',
    category: 'hoodies',
    categoryLabel: 'Худи',
    fit: 'oversize',
    fitLabel: 'Oversize',
    price: 11800,
    densityGsm: 480,
    composition: '90% хлопок, 10% полиэстер, футер-петля',
    summary:
      'Структурное худи без шнурков с двойным капюшоном, который держит объём в покое и на ветру.',
    details: [
      'Диагональный футер 480 г/м² без начёса — не скатывается',
      'Скрытые боковые карманы в рельефных швах',
      'Плотные манжеты и пояс из кашкорсе 520 г/м²',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'graphite', name: 'Графит', hex: '#252423', image: '/images/hoodie-graphite.jpg' },
      { id: 'obsidian', name: 'Обсидиан', hex: '#1B1B1B', image: '/images/zip-hoodie-black.jpg' },
    ],
    isFeatured: true,
  },
  {
    id: 'kroj-sweatshirt-stone-440',
    name: 'Свитшот Бетон 440',
    category: 'sweatshirts',
    categoryLabel: 'Свитшоты',
    fit: 'boxy',
    fitLabel: 'Boxy',
    price: 9400,
    densityGsm: 440,
    composition: '100% тяжёлый хлопковый футер-петля',
    summary:
      'Короткий архитектурный свитшот в оттенке тёплого бетона с широкой горловиной и чётким объёмом в плечах.',
    details: [
      'Укороченная линия пояса — идеально сочетается с базовой футболкой',
      'Отсутствие лишних швов на груди и спине',
      'Мягкая внутренняя петля для круглогодичной носки',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'stone', name: 'Тёплый бетон', hex: '#CFC8BC', image: '/images/sweatshirt-stone.jpg' },
      { id: 'graphite', name: 'Графит', hex: '#252423', image: '/images/hoodie-graphite.jpg' },
    ],
  },
  {
    id: 'kroj-zip-obsidian-480',
    name: 'Зип-худи Обсидиан 480',
    category: 'zip',
    categoryLabel: 'Зип-худи',
    fit: 'boxy',
    fitLabel: 'Boxy',
    price: 12900,
    densityGsm: 480,
    composition: '92% хлопок, 8% полиэстер, тяжёлый футер',
    summary:
      'Зип-худи с потайной планкой и металлической двухзамковой молнией YKK Excella матового никеля.',
    details: [
      'Двухсторонняя молния позволяет регулировать посадку снизу',
      'Двойной стоячий капюшон без шнурков',
      'Глубокие прорезные карманы с усиленной закрепкой',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { id: 'obsidian', name: 'Обсидиан', hex: '#1B1B1B', image: '/images/zip-hoodie-black.jpg' },
      { id: 'graphite', name: 'Графит', hex: '#252423', image: '/images/hoodie-graphite.jpg' },
    ],
  },
  {
    id: 'kroj-longsleeve-ash-310',
    name: 'Лонгслив Пепел 310',
    category: 'longsleeves',
    categoryLabel: 'Лонгсливы',
    fit: 'regular',
    fitLabel: 'Regular',
    price: 6200,
    densityGsm: 310,
    composition: '100% длинноволокнистый хлопок пенье',
    summary:
      'Тяжёлый лонгслив с чёткими манжетами и сбалансированной посадкой для многослойных образов и самостоятельной носки.',
    details: [
      'Держит форму рукава и не растягивается в локтях',
      'Анатомическая пройма без заломов под пиджаком или курткой',
      'Плотная горловина 26 мм с двойной отстрочкой',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'ash', name: 'Пепельный', hex: '#9A9994', image: '/images/longsleeve-ash.jpg' },
      { id: 'graphite', name: 'Графит', hex: '#232221', image: '/images/hero-tee-unfolded.jpg' },
    ],
  },
  {
    id: 'kroj-regular-base-280',
    name: 'Футболка База 280',
    category: 'tees',
    categoryLabel: 'Футболки',
    fit: 'regular',
    fitLabel: 'Regular',
    price: 4400,
    densityGsm: 280,
    composition: '100% органический хлопок пенье',
    summary:
      'Спокойная классическая посадка чуть легче флагмана — создана для повседневного ритма и первого слоя.',
    details: [
      'Плечо на естественной линии, прямой крой по корпусу',
      'Шёлковистая обработка поверхности без катышков',
      'Дышащее полотно 280 г/м² для тёплой погоды и офиса',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'graphite', name: 'Графит', hex: '#232221', image: '/images/hero-tee-unfolded.jpg' },
      { id: 'chalk', name: 'Мел', hex: '#ECE9E2', image: '/images/tee-bone.jpg' },
      { id: 'olive', name: 'Минеральная олива', hex: '#63685E', image: '/images/tee-olive.jpg' },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    title: 'Отбор полотна 300–480 г/м²',
    description:
      'Работаем напрямую с турецкими и португальскими фабриками. Каждую партию хлопка тестируем на усадку и скручивание шва до раскроя.',
  },
  {
    title: 'Собственная лаборатория кроя',
    description:
      'Конструируем лекала в Москве: проверяем баланс плеча, высоту ворота и посадку на 12 типах фигур, пока вещь не сидит идеально без натяжения.',
  },
  {
    title: 'Контроль каждого шва вручную',
    description:
      'Усиленный воротник с двойной отстрочкой, ровная плотность стежка и финальная отпарка перед упаковкой в плотный матовый кофр.',
  },
];

export const COLLABORATIONS: Collaboration[] = [
  {
    id: 'buro-modul',
    partner: 'Бюро Модуль',
    sector: 'Архитектурная студия',
    year: '2025',
    garment: 'Футболки Boxy 300 и свитшоты Бетон 440',
    quantity: '340 изделий',
    density: '300 / 440 г/м²',
    summary:
      'Разработали униформу для архитекторов и выездного надзора на стройках: плотный хлопок, скрытые карманы и вышивка тон в тон.',
    outcome: 'Повторный тираж через 4 месяца после первой поставки.',
  },
  {
    id: 'zerno-roasters',
    partner: 'Зерно Ростерс',
    sector: 'Обжарщики и сеть кофеен',
    year: '2025',
    garment: 'Тяжёлые футболки Графит 320',
    quantity: '620 изделий',
    density: '320 г/м²',
    summary:
      'Создали износостойкие футболки для бариста, выдерживающие ежедневную стирку при 40 °C без потери глубины цвета и формы ворота.',
    outcome: 'Средний срок службы изделия в сменах — более 14 месяцев.',
  },
  {
    id: 'tseh-9',
    partner: 'Цех 9',
    sector: 'Галерея современного дизайна',
    year: '2024',
    garment: 'Лимитированная капсула: худи и лонгсливы',
    quantity: '250 изделий',
    density: '310 / 480 г/м²',
    summary:
      'Сшили выставочную капсулу без кричащего брендинга: минималистичные жаккардовые ярлыки внутри и индивидуальная нумерация.',
    outcome: 'Весь тираж распродан за первые 9 дней работы выставки.',
  },
  {
    id: 'sloy-label',
    partner: 'Слой',
    sector: 'Независимый музыкальный лейбл',
    year: '2024',
    garment: 'Зип-худи Обсидиан и футболки Мел',
    quantity: '480 изделий',
    density: '300 / 480 г/м²',
    summary:
      'Перевели артистов с типового промо-мерча на полноценный тяжёлый трикотаж с выверенной посадкой oversize.',
    outcome: '98% положительных отзывов слушателей по качеству ткани.',
  },
];

export const CARE_TABS = [
  {
    id: 'wash',
    label: 'Стирка',
    points: [
      'Стирайте при 30 °C на деликатном режиме, вывернув изделие наизнанку.',
      'Используйте мягкий жидкий гель без оптических отбеливателей.',
      'Отжим до 800 оборотов сохраняет плотность рибаны и гладкость поверхности.',
    ],
  },
  {
    id: 'dry',
    label: 'Сушка',
    points: [
      'Сушите горизонтально или на широких плечиках вдали от батарей.',
      'Избегайте машинной сушки — она ускоряет износ любого длинноволокнистого хлопка.',
      'После стирки слегка расправьте линию плеч и ворот руками.',
    ],
  },
  {
    id: 'iron',
    label: 'Уход и пар',
    points: [
      'Отпаривайте вертикально или гладьте с изнанки при средней температуре.',
      'Плотный хлопок 300+ г/м² расправляется под собственным весом уже за 10 минут на плечиках.',
    ],
  },
];

export const INITIAL_ORDERS: Record<string, OrderRecord> = {
  'KR-2408': {
    id: 'KR-2408',
    date: '14 сентября 2026',
    itemsSummary: 'Футболка Крой 300 (Графит, L) и Свитшот Бетон 440 (L)',
    status: 'Гарантия активна — действует бесплатная замена швов и ворота',
    warrantyUntil: '14 сентября 2027',
  },
  'KR-1930': {
    id: 'KR-1930',
    date: '2 ноября 2026',
    itemsSummary: 'Худи Монолит 480 (Графит, M)',
    status: 'Гарантия активна — доступен бесплатный обмен размера или ремонт',
    warrantyUntil: '2 ноября 2027',
  },
};

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@kroj_studio',
    responseTime: 'Отвечаем за 5–10 минут',
    actionLabel: 'Открыть чат в Telegram',
    href: 'https://t.me/kroj_studio',
    inputLabel: 'Ваш Telegram',
    inputPlaceholder: '@username',
    description: 'Самый быстрый способ уточнить замеры, попросить живое фото ткани или оформить обмен.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+7 (999) 412-30-00',
    responseTime: 'Отвечаем за 10 минут',
    actionLabel: 'Написать в WhatsApp',
    href: 'https://wa.me/79994123000',
    inputLabel: 'Номер WhatsApp',
    inputPlaceholder: '+7 (999) 000-00-00',
    description: 'Удобно для согласования курьерской доставки, примерки и корпоративных тиражей.',
  },
  {
    id: 'vk',
    label: 'VK',
    handle: 'vk.com/kroj_wear',
    responseTime: 'Отвечаем за 15 минут',
    actionLabel: 'Перейти в сообщения VK',
    href: 'https://vk.com/kroj_wear',
    inputLabel: 'Ссылка или ник в VK',
    inputPlaceholder: 'vk.com/id...',
    description: 'Публикуем процесс пошива новых партий, живые замеры и анонсы дропов.',
  },
  {
    id: 'phone',
    label: 'Телефон',
    handle: '+7 (495) 412-30-00',
    responseTime: 'Ежедневно с 10:00 до 21:00',
    actionLabel: 'Позвонить в студию',
    href: 'tel:+74954123000',
    inputLabel: 'Номер для обратного звонка',
    inputPlaceholder: '+7 (999) 000-00-00',
    description: 'Соединим напрямую с технологом или менеджером шоурума в Москве.',
  },
  {
    id: 'form',
    label: 'Заявка здесь',
    handle: 'hello@kroj.studio',
    responseTime: 'Пришлём ответ в течение часа',
    actionLabel: 'Написать на почту',
    href: 'mailto:hello@kroj.studio',
    inputLabel: 'Телефон или почта',
    inputPlaceholder: 'name@example.com',
    description: 'Если не хочется переходить в мессенджеры — оставьте запрос прямо в форме ниже.',
  },
];

export function formatRub(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} ₽`;
}
