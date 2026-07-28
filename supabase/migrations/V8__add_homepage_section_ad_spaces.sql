-- إضافة مساحات إعلانية جديدة بين أقسام الوجهة الرئيسية
INSERT INTO advertisement_spaces (id, label, name, location, description, price, price_per_day, is_active, width, height, currency, display_order, available_count, booked_count)
VALUES
  (6, 'بنر الوجهة الرئيسية 1 - بين العروض والواصلات', 'بنر الوجهة الرئيسية 1', 'homepage_section_1', 'يظهر هذا الإعلان بين قسم العروض الخاصة وقسم وصل حديثاً في الوجهة الرئيسية', 0, 0, true, 1200, 300, 'SAR', 0, 3, 0),
  (7, 'بنر الوجهة الرئيسية 2 - بين الواصلات والخدمات', 'بنر الوجهة الرئيسية 2', 'homepage_section_2', 'يظهر هذا الإعلان بين قسم وصل حديثاً وقسم الخدمات في الوجهة الرئيسية', 0, 0, true, 1200, 300, 'SAR', 0, 3, 0),
  (8, 'بنر الوجهة الرئيسية 3 - بعد الخدمات', 'بنر الوجهة الرئيسية 3', 'homepage_section_3', 'يظهر هذا الإعلان بعد قسم الخدمات في الوجهة الرئيسية', 0, 0, true, 1200, 300, 'SAR', 0, 3, 0)
ON CONFLICT (id) DO UPDATE SET
  label = EXCLUDED.label,
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  price_per_day = EXCLUDED.price_per_day,
  is_active = EXCLUDED.is_active,
  width = EXCLUDED.width,
  height = EXCLUDED.height;
