/**
 * الإعلانات الافتراضية (Demo) — تُعرض عند غياب إعلانات حقيقية نشطة
 * البيانات مأخوذة من المجلد: /مجلد اعلان افتراضي
 * والصور تُقدّم من public/default-ads
 */

export interface DefaultAd {
  id: string;
  title: string;
  description: string;
  phone: string;
  address: string;
  target_url: string;
  images: string[];
  video?: string;
}

export const defaultAdInfo = {
  title: 'ورشة الأندلس للألمنيوم',
  description: 'ورشة الأندلس المتميزة للألمنيوم في تشكيلات الألمنيوم',
  phone: '774279104',
  address: 'تعر مفرق ماوية',
};

export const defaultAdImages = [
  '/default-ads/1733915820749.jpg',
  '/default-ads/1734264532321.jpg',
  '/default-ads/IMG-20241204-WA0005.jpg',
  '/default-ads/IMG-20241204-WA0006.jpg',
];

export function createDefaultAd(location: string): DefaultAd {
  return {
    id: `default-${location}`,
    title: defaultAdInfo.title,
    description: defaultAdInfo.description,
    phone: defaultAdInfo.phone,
    address: defaultAdInfo.address,
    target_url: `tel:${defaultAdInfo.phone}`,
    images: defaultAdImages,
  };
}

export function getDefaultAdForLocation(location: string): DefaultAd {
  return createDefaultAd(location);
}
