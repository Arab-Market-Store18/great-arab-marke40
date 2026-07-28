// lib/data/categories.ts

export interface SubCategory {
  id: string;
  name: string;
  icon: string;
  subCategories?: SubCategory[];
}

export interface MainCategory {
  id: string;
  name: string;
  icon: string;
  subCategories: SubCategory[];
}

export const categoriesData: MainCategory[] = [
  {
    id: '1',
    name: 'المنتجات',
    icon: 'package',
    subCategories: [
      {
        id: '3',
        name: 'الصحة والرعاية الطبية',
        icon: 'hospital',
        subCategories: [
          { id: '3-1', name: 'المستشفيات والمراكز الطبية', icon: 'building-2' },
          { id: '3-2', name: 'العيادات الطبية', icon: 'stethoscope' },
          { id: '3-3', name: 'الصيدليات', icon: 'pill' },
          { id: '3-4', name: 'المختبرات ومراكز الأشعة', icon: 'microscope' },
          { id: '3-5', name: 'مراكز التجميل الطبي', icon: 'sparkles' },
        ]
      },
      {
        id: '4',
        name: 'التجميل والعناية الشخصية',
        icon: 'sparkles',
        subCategories: [
          { id: '4-1', name: 'العناية بالبشرة', icon: 'droplet' },
          { id: '4-2', name: 'مستحضرات التجميل', icon: 'paintbrush-2' },
          { id: '4-3', name: 'العناية بالشعر', icon: 'scissors' },
          { id: '4-4', name: 'العطور', icon: 'flower' },
          { id: '4-5', name: 'العناية بالأظافر', icon: 'brush' },
          { id: '4-6', name: 'العناية بالجسم', icon: 'droplet' },
          { id: '4-7', name: 'إزالة الشعر', icon: 'razor' },
          { id: '4-8', name: 'أدوات التجميل', icon: 'wrench' },
          { id: '4-9', name: 'منتجات طبيعية وعضوية', icon: 'leaf' },
          { id: '4-10', name: 'صالونات التجميل', icon: 'scissors' },
          { id: '4-11', name: 'منتجات العناية الشخصية', icon: 'user' },
          { id: '4-12', name: 'مستلزمات الأطفال والعناية بهم', icon: 'baby' },
        ]
      },
      {
        id: '5',
        name: 'المطاعم والكافتيريات',
        icon: 'utensils',
        subCategories: [
          { id: '5-1', name: 'مطاعم', icon: 'utensils' },
          { id: '5-2', name: 'وجبات سريعة', icon: 'burger' },
          { id: '5-3', name: 'مقاهي وكوفي شوب', icon: 'coffee' },
          { id: '5-4', name: 'محلات عصائر وآيس كريم', icon: 'glass-water' },
          { id: '5-5', name: 'محلات حلويات ومعجنات', icon: 'cake' },
        ]
      },
      {
        id: '6',
        name: 'محلات مواد غذائية',
        icon: 'shopping-cart',
        subCategories: [
          { id: '6-1', name: 'سوبر ماركت وبقالات', icon: 'store' },
          { id: '6-2', name: 'محامص ومكسرات', icon: 'bean' },
          { id: '6-3', name: 'محلات خضروات وفواكه', icon: 'apple' },
          { id: '6-4', name: 'محلات لحوم ودواجن', icon: 'meat' },
          { id: '6-5', name: 'مخابز وأفران', icon: 'bread' },
        ]
      },
      {
        id: '7',
        name: 'الأثاث والديكور',
        icon: 'armchair',
        subCategories: [
          { id: '7-1', name: 'أثاث منزلي', icon: 'armchair' },
          { id: '7-2', name: 'أثاث مكتبي', icon: 'building' },
          { id: '7-3', name: 'مفروشات ومنسوجات', icon: 'tv' },
          { id: '7-4', name: 'الديكور والإضاءة', icon: 'lamp' },
        ]
      },
      {
        id: '8',
        name: 'السيارات والمركبات',
        icon: 'car',
        subCategories: [
          { id: '8-1', name: 'معارض سيارات', icon: 'car' },
          { id: '8-2', name: 'قطع غيار واكسسوارات', icon: 'settings' },
          { id: '8-3', name: 'خدمات سيارات', icon: 'wrench' },
          { id: '8-4', name: 'دراجات نارية', icon: 'bike' },
        ]
      },
      {
        id: '9',
        name: 'العقارات',
        icon: 'building',
        subCategories: [
          { id: '9-1', name: 'عقارات للبيع', icon: 'tag' },
          { id: '9-2', name: 'عقارات للإيجار', icon: 'key' },
          { id: '9-3', name: 'خدمات عقارية', icon: 'handshake' },
        ]
      },
      {
        id: '10',
        name: 'السياحة والسفر',
        icon: 'plane',
        subCategories: [
          { id: '10-1', name: 'وكالات سفر وسياحة', icon: 'briefcase' },
          { id: '10-2', name: 'حجوزات فنادق', icon: 'building' },
          { id: '10-3', name: 'تأشيرات سفر', icon: 'passport' },
        ]
      },
      {
        id: '11',
        name: 'الزراعة',
        icon: 'tractor',
        subCategories: [
          { id: '11-1', name: 'معدات زراعية', icon: 'tractor' },
          { id: '11-2', name: 'بذور وأسمدة ومبيدات', icon: 'sprout' },
          { id: '11-3', name: 'مشاتل ونباتات زينة', icon: 'flower' },
        ]
      },
      {
        id: '12',
        name: 'التعليم والتدريب',
        icon: 'graduation-cap',
        subCategories: [
          { id: '12-1', name: 'مراكز تدريب وتأهيل', icon: 'presentation' },
          { id: '12-2', name: 'دروس تقوية', icon: 'book' },
          { id: '12-3', name: 'مكتبات ومستلزمات مدرسية', icon: 'book-open' },
        ]
      },
      {
        id: '13',
        name: 'تاجر جملة',
        icon: 'warehouse',
        subCategories: [
          { id: '13-1', name: 'تجارة مواد بناء بالجملة', icon: 'building' },
          { id: '13-2', name: 'تجارة مواد غذائية بالجملة', icon: 'package' },
          { id: '13-3', name: 'تجارة ملابس بالجملة', icon: 'shirt' },
          { id: '13-4', name: 'تجارة إلكترونيات بالجملة', icon: 'laptop' },
        ]
      },
      {
        id: '14',
        name: 'الرياضة والترفيه',
        icon: 'dumbbell',
        subCategories: [
          { id: '14-1', name: 'ملابس رياضية', icon: 'shirt' },
          { id: '14-2', name: 'أحذية رياضية', icon: 'shoe' },
          { id: '14-3', name: 'معدات رياضية', icon: 'dumbbell' },
          { id: '14-4', name: 'ألعاب خارجية', icon: 'camp' },
        ]
      },
      {
        id: '15',
        name: 'الخدمات المالية',
        icon: 'wallet',
        subCategories: [
          { id: '15-1', name: 'بنوك', icon: 'building' },
          { id: '15-2', name: 'تحويل أموال', icon: 'send' },
          { id: '15-3', name: 'استثمار', icon: 'trending-up' },
          { id: '15-4', name: 'تأمين', icon: 'shield' },
        ]
      },
    ]
  },
  {
    id: '2',
    name: 'الخدمات',
    icon: 'briefcase',
    subCategories: [
      {
        id: '16',
        name: 'الخدمات الصحية والطبية',
        icon: 'heart-pulse',
        subCategories: [
          { id: '16-1', name: 'خدمات الإسعاف', icon: 'ambulance' },
          { id: '16-2', name: 'خدمات الرعاية المنزلية', icon: 'home' },
          { id: '16-3', name: 'خدمات التمريض', icon: 'nursing' },
          { id: '16-4', name: 'خدمات العلاج الطبيعي المنزلي', icon: 'physiotherapy' },
        ]
      },
      {
        id: '17',
        name: 'خدمات هندسية ومقاولات',
        icon: 'hard-hat',
        subCategories: [
          { id: '17-1', name: 'مقاولات بناء وتشطيب', icon: 'construction' },
          { id: '17-2', name: 'استشارات هندسية ومعمارية', icon: 'blueprint' },
          { id: '17-3', name: 'ترميم وصيانة المباني', icon: 'maintenance' },
          { id: '17-4', name: 'تصميم وديكور داخلي', icon: 'palette' },
        ]
      },
      {
        id: '18',
        name: 'خدمات قانونية',
        icon: 'scale',
        subCategories: [
          { id: '18-1', name: 'استشارات قانونية', icon: 'scale' },
          { id: '18-2', name: 'محاماة', icon: 'gavel' },
          { id: '18-3', name: 'عقود ونزاعات', icon: 'file' },
        ]
      },
      {
        id: '19',
        name: 'خدمات مالية ومحاسبية',
        icon: 'calculator',
        subCategories: [
          { id: '19-1', name: 'محاسبة', icon: 'calculator' },
          { id: '19-2', name: 'ضرائب', icon: 'receipt' },
          { id: '19-3', name: 'رواتب', icon: 'users' },
          { id: '19-4', name: 'استشارات مالية', icon: 'piggy-bank' },
        ]
      },
      {
        id: '20',
        name: 'خدمات تجارية وتسويق',
        icon: 'megaphone',
        subCategories: [
          { id: '20-1', name: 'تسويق إلكتروني', icon: 'megaphone' },
          { id: '20-2', name: 'دراسات جدوى', icon: 'file-search' },
          { id: '20-3', name: 'استشارات تجارية', icon: 'briefcase' },
        ]
      },
      {
        id: '21',
        name: 'خدمات لوجستية ونقل',
        icon: 'truck',
        subCategories: [
          { id: '21-1', name: 'نقل وشحن', icon: 'truck' },
          { id: '21-2', name: 'تخزين', icon: 'warehouse' },
          { id: '21-3', name: 'خدمات طرق', icon: 'road' },
        ]
      },
      {
        id: '22',
        name: 'خدمات فنية',
        icon: 'camera',
        subCategories: [
          { id: '22-1', name: 'تصوير فوتوغرافي', icon: 'camera' },
          { id: '22-2', name: 'تصميم جرافيك', icon: 'palette' },
          { id: '22-3', name: 'إنتاج فني', icon: 'film' },
        ]
      },
      {
        id: '23',
        name: 'خدمات شخصية',
        icon: 'user',
        subCategories: [
          { id: '23-1', name: 'استشارات شخصية', icon: 'user' },
          { id: '23-2', name: 'تدريب شخصي', icon: 'dumbbell' },
          { id: '23-3', name: 'خدمات استشارية', icon: 'handshake' },
        ]
      },
      {
        id: '24',
        name: 'خدمات المناسبات والحفلات',
        icon: 'party',
        subCategories: [
          { id: '24-1', name: 'تنسيق حفلات', icon: 'party' },
          { id: '24-2', name: 'خدمات طعام', icon: 'utensils' },
          { id: '24-3', name: 'ديكور حفلات', icon: 'palette' },
        ]
      },
    ]
  }
];