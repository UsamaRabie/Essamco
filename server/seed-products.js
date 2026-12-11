/**
 * Demo catalogue built from the packs that actually appear in the reference:
 * twelve pack photographs, extended into families by size and scent the way the
 * reference does, so every card shows a pack that exists.
 */
const PACK = {
  p1: '/images/ref/products/p1.png',
  p2: '/images/ref/products/p2.png',
  p3: '/images/ref/products/p3.png',
  p4: '/images/ref/products/p4.png',
  p5: '/images/ref/products/p5.png',
  p6: '/images/ref/products/p6.png',
  p7: '/images/ref/products/p7.png',
  p8: '/images/ref/products/p8.png',
  p9: '/images/ref/products/p9.png',
  p10: '/images/ref/products/p10.png',
  p11: '/images/ref/products/p11.png',
  handwash: '/images/ref/products/handwash.png',
  // Real product photographs already in the repo, used where the reference has no
  // crop for that product. One product per photograph unless it is the same family.
  glass: '/images/products/glass-cleaner.jpg',
  air: '/images/products/air-freshener.jpg',
  jerrycan: '/images/products/disinfectant-jerrycan.jpg',
  car: '/images/products/car-shampoo.jpg',
  wheel: '/images/products/wheel-cleaner.jpg',
  laundry: '/images/products/laundry-detergent.jpg',
  descaler: '/images/products/descaler.jpg',
  degreaser: '/images/products/industrial-degreaser.jpg',
};

const base = {
  specifications: {
    phLevel: 'Neutral (7.0 - 8.0)',
    dilution: 'Ready to use',
    color: 'Clear',
    fragrance: 'Fresh',
    density: '1.02 - 1.05 g/cm³',
  },
  packSizes: ['1 L', '4 L', '20 L'],
  variants: ['Original'],
  variantsAr: ['الأصلي'],
  isFeatured: false,
};

// Arabic pack sizes are derived from the English ones so the two lists can never
// drift apart, and the dashboard can still override them product by product.
const sizeWords = [
  [/^(\d+(?:\.\d+)?)\s*L$/i, (n) => `${n} لتر`],
  [/^(\d+(?:\.\d+)?)\s*kg$/i, (n) => `${n} كجم`],
  [/^(\d+(?:\.\d+)?)\s*L\s*trigger spray$/i, (n) => `بخاخ ${n} لتر`],
  [/^(\d+(?:\.\d+)?)\s*L\s*bottle$/i, (n) => `عبوة ${n} لتر`],
  [/^(\d+(?:\.\d+)?)\s*L\s*canister$/i, (n) => `عبوة ${n} لتر`],
  [/^(\d+(?:\.\d+)?)\s*L\s*jerrycan$/i, (n) => `جالون ${n} لتر`],
  [/^(\d+(?:\.\d+)?)\s*kg\s*sack$/i, (n) => `شيكارة ${n} كجم`],
  [/^1\s*tonne$/i, () => 'طن'],
];

const toArabicSize = (size) => {
  const text = String(size).trim();
  for (const [pattern, render] of sizeWords) {
    const match = text.match(pattern);
    if (match) return render(match[1]);
  }
  return text;
};

// Arabic for the specification values. Numbers, ratios and units stay as they are;
// the words around them are translated so the Arabic page reads as Arabic.
const specPhrases = [
  ['Ready to use / 1:10 to 1:50', 'جاهز للاستخدام / 1:10 إلى 1:50'],
  ['Ready to use', 'جاهز للاستخدام'],
  ['in a foam lance', 'بماكينة الرغوة'],
  ['for floors', 'للأرضيات'],
  ['in the drum', 'في حلة الغسالة'],
  ['Neutral', 'متعادل'],
  ['Alkaline', 'قلوي'],
  ['Acidic', 'حمضي'],
  ['Clear', 'شفاف'],
  ['Amber', 'كهرماني'],
  ['Yellow', 'أصفر'],
  ['Green', 'أخضر'],
  ['Blue', 'أزرق'],
  ['White', 'أبيض'],
  ['Lemon', 'ليمون'],
  ['Citrus', 'حمضيات'],
  ['Fresh', 'منعش'],
  ['Floral', 'زهري'],
  ['Pine', 'صنوبر'],
  ['Low', 'خفيف'],
  ['None', 'بدون'],
  ['Unscented', 'بدون عطر'],
  ['g/cm³', 'جم/سم³'],
  [' / ', ' / '],
  [' - ', ' - '],
];

const toArabicSpec = (value) => {
  let out = String(value);
  for (const [en, ar] of specPhrases) {
    out = out.split(en).join(ar);
  }
  return out;
};

const make = (o) => {
  const merged = { ...base, ...o };
  if (!Array.isArray(merged.packSizesAr)) {
    merged.packSizesAr = (merged.packSizes || []).map(toArabicSize);
  }
  if (!merged.specificationsAr) {
    merged.specificationsAr = Object.fromEntries(
      Object.entries(merged.specifications || {}).map(([k, v]) => [k, toArabicSpec(v)])
    );
  }
  return merged;
};

const products = [
  // HOME CARE
  make({
    name: 'Power 3 Liquid Soap', nameAr: 'صابون سائل Power 3',
    slug: 'power-3-liquid-soap', category: 'home-care', brand: 'power',
    description: 'Everyday liquid soap for all household purposes, cutting through cooking grease on dishes, counters and floors while staying gentle on the hands.',
    descriptionAr: 'صابون سائل للاستخدام اليومي في كل أغراض المنزل، يذيب دهون الطهي عن الأطباق والأسطح والأرضيات ويظل لطيفاً على اليدين.',
    features: ['Cuts cooking grease without soaking', 'Rinses clear on dishes and surfaces', 'Gentle on hands for daily use', 'Works in cold and hard water'],
    featuresAr: ['يذيب دهون الطهي دون نقع', 'يُشطف بسهولة عن الأطباق والأسطح', 'لطيف على اليدين للاستخدام اليومي', 'فعّال في الماء البارد والعسر'],
    specifications: { phLevel: '7.0 - 8.0', dilution: 'Ready to use', color: 'White', fragrance: 'Lemon', density: '1.02 g/cm³' },
    variants: ['Original', 'Lemon', 'Lavender'], variantsAr: ['الأصلي', 'ليمون', 'لافندر'],
    image: PACK.p1, isFeatured: true,
  }),
  make({
    name: 'Power 3 Green Liquid Soap', nameAr: 'صابون سائل Power 3 الأخضر',
    slug: 'power-3-green-liquid-soap', category: 'home-care', brand: 'power',
    description: 'Green liquid soap for all household purposes, with a fresh herbal scent and a formula that lifts grease from pots and pans quickly.',
    descriptionAr: 'صابون سائل أخضر لكل أغراض المنزل برائحة أعشاب منعشة وتركيبة ترفع الدهون عن الأواني بسرعة.',
    features: ['Fast grease lift on pots and pans', 'Fresh herbal fragrance', 'Safe on coated cookware', 'Economical dilution for refill packs'],
    featuresAr: ['رفع سريع للدهون عن الأواني', 'رائحة أعشاب منعشة', 'آمن على الأواني المطلية', 'تخفيف اقتصادي لعبوات إعادة التعبئة'],
    specifications: { phLevel: '7.5 - 8.5', dilution: 'Ready to use', color: 'Green', fragrance: 'Herbal', density: '1.03 g/cm³' },
    variants: ['Herbal', 'Eucalyptus', 'Mint'], variantsAr: ['أعشاب', 'أوكالبتوس', 'نعناع'],
    image: PACK.p2,
  }),
  make({
    name: 'Power 3 Yellow Liquid Soap', nameAr: 'صابون سائل Power 3 الأصفر',
    slug: 'power-3-yellow-liquid-soap', category: 'home-care', brand: 'power',
    description: 'Household dishwashing liquid in the yellow pack, a lemon-scented formula that removes oil and food residue and leaves glassware clear.',
    descriptionAr: 'سائل غسيل أطباق منزلي بالعبوة الصفراء برائحة الليمون يزيل الزيوت وبقايا الطعام ويترك الأكواب لامعة.',
    features: ['Lemon scent that lingers lightly', 'Cuts oil without a second wash', 'Leaves no film on glassware', 'Foams well in a sink or bowl'],
    featuresAr: ['رائحة ليمون خفيفة تدوم', 'يزيل الزيوت من غسلة واحدة', 'لا يترك طبقة على الزجاج', 'رغوة غنية في الحوض أو الوعاء'],
    specifications: { phLevel: '7.0 - 8.0', dilution: 'Ready to use', color: 'Yellow', fragrance: 'Lemon', density: '1.02 g/cm³' },
    variants: ['Lemon', 'Orange'], variantsAr: ['ليمون', 'برتقال'],
    image: PACK.p4,
  }),
  make({
    name: 'Power 3 Dishwashing Liquid', nameAr: 'سائل غسيل الأطباق Power 3',
    slug: 'power-3-dishwashing-liquid', category: 'home-care', brand: 'power',
    description: 'Concentrated dishwashing liquid in a trigger pack for the sink side, a little goes a long way on greasy plates and pans.',
    descriptionAr: 'سائل غسيل أطباق مركز في عبوة ببخاخ للاستخدام بجانب الحوض، كمية قليلة تكفي للأطباق الدهنية.',
    features: ['Concentrated, so a small pour covers a full sink', 'Trigger pack for direct dosing', 'Cuts baked-on grease after a short soak', 'Gentle on hands with regular use'],
    featuresAr: ['مركز، كمية قليلة تكفي حوضاً كاملاً', 'عبوة ببخاخ لتوزيع مباشر', 'يزيل الدهون الملتصقة بعد نقع قصير', 'لطيف على اليدين مع الاستخدام المتكرر'],
    specifications: { phLevel: '7.5 - 8.5', dilution: 'Ready to use', color: 'Green', fragrance: 'Lime', density: '1.04 g/cm³' },
    image: PACK.p5,
  }),

  // LAUNDRY CARE
  make({
    name: 'Brillant Colored Clothing Stain Remover', nameAr: 'بريليانت مزيل بقع الملابس الملونة',
    slug: 'brillant-colored-stain-remover', category: 'laundry-care', brand: 'brillant',
    description: 'Stain remover for coloured clothing that lifts food, oil and grass marks without fading the dye, for use before the main wash.',
    descriptionAr: 'مزيل بقع للملابس الملونة يزيل آثار الطعام والزيوت والعشب دون إبهات اللون، يُستخدم قبل الغسيل الأساسي.',
    features: ['Colour safe on cottons and blends', 'Works on food, oil and grass stains', 'Apply before washing, no soaking overnight', 'Rinses out completely'],
    featuresAr: ['آمن على الألوان في القطن والخلطات', 'فعّال على بقع الطعام والزيوت والعشب', 'يُستخدم قبل الغسيل دون نقع ليلاً', 'يُشطف بالكامل'],
    specifications: { phLevel: '6.5 - 7.5', dilution: 'Ready to use', color: 'Blue', fragrance: 'Fresh', density: '1.01 g/cm³' },
    variants: ['Original', 'Oxygen Boost'], variantsAr: ['الأصلي', 'أوكسجين'],
    image: PACK.p9, isFeatured: true,
  }),
  make({
    name: 'Brillant Multipurpose Liquid', nameAr: 'بريليانت سائل متعدد الاستخدامات',
    slug: 'brillant-multipurpose-liquid', category: 'laundry-care', brand: 'brillant',
    description: 'Five litre multipurpose liquid for laundries and housekeeping teams, diluting for pre-soak, hand wash and surface cleaning.',
    descriptionAr: 'سائل متعدد الاستخدامات بخمسة لترات لفرق المغسلة والتدبير المنزلي، يُخفف للنقع والغسيل اليدوي وتنظيف الأسطح.',
    features: ['One drum covers pre-soak, hand wash and surfaces', 'Dilutes up to 1:20', 'Low foam for front-loading machines', 'Available in a 5 L pack with a handle'],
    featuresAr: ['عبوة واحدة تكفي للنقع والغسيل اليدوي والأسطح', 'يُخفف حتى ١:٢٠', 'رغوة منخفضة للغسالات الأمامية', 'متوفر بعبوة ٥ لتر بمقبض'],
    specifications: { phLevel: '7.0 - 8.0', dilution: '1:10 to 1:20', color: 'White', fragrance: 'Soap', density: '1.02 g/cm³' },
    packSizes: ['5 L', '20 L', '200 L'],
    image: PACK.p11,
  }),
  make({
    name: 'Power 3 Laundry Liquid Soap', nameAr: 'صابون سائل Power 3 للغسيل',
    slug: 'power-3-laundry-liquid-soap', category: 'laundry-care', brand: 'power',
    description: 'Liquid soap for hand and machine washing, lifting body oils and dust from everyday cottons while keeping the fabric soft.',
    descriptionAr: 'صابون سائل للغسيل اليدوي والآلي يزيل زيوت الجسم والأتربة عن القطن اليومي ويحافظ على نعومة القماش.',
    features: ['Works by hand or in a machine', 'Keeps cottons soft without a separate softener', 'Rinses clear in hard water', 'Fragrance stays through drying'],
    featuresAr: ['يعمل يدوياً أو في الغسالة', 'يحافظ على نعومة القطن دون منعّم منفصل', 'يُشطف بالكامل في الماء العسر', 'تدوم الرائحة بعد التجفيف'],
    specifications: { phLevel: '7.5 - 8.5', dilution: 'Ready to use', color: 'White', fragrance: 'Cotton Fresh', density: '1.03 g/cm³' },
    variants: ['Cotton Fresh', 'Rose', 'Unscented'], variantsAr: ['انتعاش القطن', 'ورد', 'بدون عطر'],
    image: PACK.laundry,
  }),
  make({
    name: 'Brillant Descaler', nameAr: 'بريليانت مزيل الترسبات',
    slug: 'brillant-descaler', category: 'laundry-care', brand: 'brillant',
    description: 'Acid descaler for washing machines, kettles and water lines, dissolving the limescale that dulls fabric and blocks heating elements.',
    descriptionAr: 'مزيل ترسبات حمضي للغسالات والغلايات وخطوط المياه، يذيب الكلس الذي يبهت القماش ويسد سخانات المياه.',
    features: ['Dissolves limescale in one cycle', 'Protects the heating element', 'Rinses clean, no residue on fabric', 'Also for kettles and water lines'],
    featuresAr: ['يذيب الكلس في دورة واحدة', 'يحمي سخان الغسالة', 'يُشطف دون بقايا على القماش', 'للغلايات وخطوط المياه أيضاً'],
    specifications: { phLevel: '1.5 - 2.5', dilution: '1:10 in the drum', color: 'Clear', fragrance: 'None', density: '1.08 g/cm³' },
    image: PACK.descaler,
  }),
  make({
    name: 'Power 3 Floor Freshener', nameAr: 'معطر أرضيات Power 3',
    slug: 'power-3-floor-freshener', category: 'surface-care', brand: 'power',
    description: 'Antibacterial floor freshener for tiled and hard floors, leaving a clean scent and a surface that dries without streaks.',
    descriptionAr: 'معطر أرضيات مضاد للبكتيريا للأرضيات البلاط والصلبة، يترك رائحة نظيفة وسطحاً يجف دون خطوط.',
    features: ['Antibacterial action on hard floors', 'Dries without streaks or film', 'Safe on tiles, stone and vinyl', 'Fragrance carries through the room'],
    featuresAr: ['فعالية مضادة للبكتيريا على الأرضيات الصلبة', 'يجف دون خطوط أو طبقة', 'آمن على البلاط والحجر والفينيل', 'رائحة تنتشر في المكان'],
    specifications: { phLevel: '7.0 - 8.0', dilution: '1:40 in water', color: 'Silver', fragrance: 'Floral', density: '1.01 g/cm³' },
    variants: ['Floral', 'Lavender', 'Pine'], variantsAr: ['زهري', 'لافندر', 'صنوبر'],
    image: PACK.p3, isFeatured: true,
  }),
  make({
    name: 'Brillant Glass Cleaner', nameAr: 'بريليانت منظف الزجاج',
    slug: 'brillant-glass-cleaner', category: 'surface-care', brand: 'brillant',
    description: 'Spray glass cleaner for windows, mirrors and glass partitions, cutting fingerprints and dust without leaving a haze.',
    descriptionAr: 'منظف زجاج بالبخاخ للنوافذ والمرايا والقواطع الزجاجية، يزيل آثار الأصابع والأتربة دون أي ضباب.',
    features: ['Streak free on glass and mirrors', 'Cuts fingerprints and light grease', 'No ammonia smell', 'Safe on tinted and coated glass'],
    featuresAr: ['دون خطوط على الزجاج والمرايا', 'يزيل آثار الأصابع والدهون الخفيفة', 'بدون رائحة أمونيا', 'آمن على الزجاج الملون والمطلي'],
    specifications: { phLevel: '8.0 - 9.0', dilution: 'Ready to use', color: 'Blue', fragrance: 'Fresh', density: '1.00 g/cm³' },
    image: PACK.glass,
  }),
  make({
    name: 'Power 3 Air Freshener Spray', nameAr: 'معطر جو Power 3',
    slug: 'power-3-air-freshener-spray', category: 'surface-care', brand: 'power',
    description: 'Air freshener spray for washrooms, corridors and reception areas, with several scents and a fine mist that settles quickly.',
    descriptionAr: 'معطر جو بالبخاخ للحمامات والممرات والاستقبال، بعدة روائح ورذاذ ناعم يستقر سريعاً.',
    features: ['Fine mist, no wet surfaces', 'Several scents for different areas', 'Long lasting in closed rooms', 'Trigger pack for spot use'],
    featuresAr: ['رذاذ ناعم دون بلل الأسطح', 'عدة روائح لتناسب كل مكان', 'ثبات طويل في الأماكن المغلقة', 'عبوة ببخاخ للاستخدام الموضعي'],
    specifications: { phLevel: '6.5 - 7.5', dilution: 'Ready to use', color: 'Clear', fragrance: 'Multiple', density: '0.99 g/cm³' },
    variants: ['Royal Orchid', 'Sea Breeze', 'Citrus'], variantsAr: ['أوركيد ملكي', 'نسيم البحر', 'حمضيات'],
    image: PACK.air,
  }),
  make({
    name: 'Power 3 Clor', nameAr: 'كلور Power 3',
    slug: 'power-3-clor', category: 'surface-care', brand: 'power',
    description: 'Chlorine bleach for whitening, disinfecting and stain removal on hard surfaces and white fabrics.',
    descriptionAr: 'كلور للتبييض والتطهير وإزالة البقع عن الأسطح الصلبة والأقمشة البيضاء.',
    features: ['Whitens and disinfects in one step', 'Removes mould from grout and tiles', 'Works on white cottons only', 'Available in a 1 L and 4 L pack'],
    featuresAr: ['يبيض ويطهر في خطوة واحدة', 'يزيل العفن عن الفواصل والبلاط', 'للقطن الأبيض فقط', 'متوفر بعبوة ١ لتر و٤ لتر'],
    specifications: { phLevel: '12.0 - 13.0', dilution: '1:10 in water', color: 'Clear', fragrance: 'Chlorine', density: '1.10 g/cm³' },
    image: PACK.p8, isFeatured: true,
  }),

  // DISINFECTION & HYGIENE
  make({
    name: 'Power 3 Clor Disinfectant', nameAr: 'كلور Power 3 المطهر',
    slug: 'power-3-clor-disinfectant', category: 'disinfection-hygiene', brand: 'power',
    description: 'Hospital grade chlorine disinfectant for floors, drains and washrooms, diluted for routine disinfection rounds.',
    descriptionAr: 'مطهر كلور بمستوى المستشفيات للأرضيات والبالوعات والحمامات، يُخفف لجولات التطهير اليومية.',
    features: ['Hospital grade at the diluted rate', 'For floors, drains and washroom surfaces', 'Clear dilution chart on the label', 'Bulk pack for facility teams'],
    featuresAr: ['بمستوى المستشفيات عند التخفيف', 'للأرضيات والبالوعات وأسطح الحمامات', 'جدول تخفيف واضح على العبوة', 'عبوة كبيرة لفرق المنشآت'],
    specifications: { phLevel: '12.0 - 13.0', dilution: '1:10 to 1:50', color: 'Clear', fragrance: 'Chlorine', density: '1.10 g/cm³' },
    image: PACK.jerrycan,
  }),
  make({
    name: 'Brillant Glass and Surface Sanitiser', nameAr: 'بريليانت مطهر الزجاج والأسطح',
    slug: 'brillant-glass-surface-sanitiser', category: 'disinfection-hygiene', brand: 'brillant',
    description: 'Spray sanitiser for glass and hard surfaces in food preparation and clinical areas, leaving no film behind.',
    descriptionAr: 'بخاخ مطهر للزجاج والأسطح الصلبة في مناطق تحضير الطعام والعيادات، لا يترك أي طبقة.',
    features: ['Food area safe at the label rate', 'No film on stainless or glass', 'Fast contact time', 'Fits routine cleaning rounds'],
    featuresAr: ['آمن في مناطق الطعام بالمعدل الموصى به', 'لا يترك طبقة على الاستانلس أو الزجاج', 'زمن تلامس قصير', 'مناسب لجولات النظافة اليومية'],
    specifications: { phLevel: '7.0 - 8.0', dilution: 'Ready to use', color: 'Blue', fragrance: 'Fresh', density: '1.00 g/cm³' },
    image: PACK.p10,
  }),
  make({
    name: 'Power 3 Concentrated Dishwashing Liquid', nameAr: 'سائل غسيل الأطباق المركز Power 3',
    slug: 'power-3-concentrated-dishwashing', category: 'disinfection-hygiene', brand: 'power',
    description: 'Concentrated dishwashing liquid in the green tub for kitchen teams, washing dishes and all other items at a low dose.',
    descriptionAr: 'سائل غسيل أطباق مركز في العبوة الخضراء لفرق المطابخ، يغسل الأطباق وكل الأواني بجرعة منخفضة.',
    features: ['Low dose for high volume kitchens', 'Cuts grease at lower temperatures', 'Tub pack with a wide lid for dosing', 'Rinses clear for towel drying'],
    featuresAr: ['جرعة منخفضة للمطابخ عالية الحجم', 'يزيل الدهون في درجات حرارة أقل', 'عبوة بغطاء واسع لتسهيل الجرعات', 'يُشطف بالكامل للتجفيف بالمنشفة'],
    specifications: { phLevel: '8.0 - 9.0', dilution: '1:5 to 1:20', color: 'Green', fragrance: 'Lime', density: '1.05 g/cm³' },
    packSizes: ['4 kg', '20 kg'],
    image: PACK.p5,
  }),

  // SOAP NOODLES & SEMI FINISHED
  make({
    name: 'Soap Noodles Base', nameAr: 'نودلز الصابون الأساسية',
    slug: 'soap-noodles-base', category: 'soap-noodles', brand: 'essamco',
    description: 'Pale soap noodles for private label bar and liquid production, a neutral base that takes fragrance and colour well.',
    descriptionAr: 'نودلز صابون فاتحة لإنتاج الصابون بالعلامة الخاصة، قاعدة متعادلة تستقبل العطر واللون بسهولة.',
    features: ['Neutral base for bar and liquid lines', 'Takes fragrance and colour evenly', 'Consistent moisture batch to batch', 'Supplied in 25 kg sacks'],
    featuresAr: ['قاعدة متعادلة لخطوط القوالب والسوائل', 'تستقبل العطر واللون بالتساوي', 'رطوبة ثابتة من دفعة لأخرى', 'تُورد في شكائر ٢٥ كجم'],
    specifications: { phLevel: '9.5 - 10.5', dilution: 'For manufacturing', color: 'Pale Cream', fragrance: 'Unscented', density: '0.90 g/cm³' },
    packSizes: ['25 kg sack', '1 tonne'],
    image: PACK.p7,
  }),
  make({
    name: 'Semi Finished Liquid Concentrate', nameAr: 'مركز سائل نصف مصنّع',
    slug: 'semi-finished-liquid-concentrate', category: 'soap-noodles', brand: 'essamco',
    description: 'Concentrated base for diluting into finished household liquids under your own brand, supplied in drums.',
    descriptionAr: 'قاعدة مركزة تُخفف إلى سوائل منزلية نهائية بعلامتك التجارية، تُورد في براميل.',
    features: ['Dilute to your own strength', 'Neutral colour so your dye decides the finish', 'Stable in storage for twelve months', '20 L and 200 L supply'],
    featuresAr: ['يُخفف حسب القوة المطلوبة', 'لون متعادل ليتحكم صبغك في النتيجة', 'ثابت في التخزين لاثني عشر شهراً', 'توريد ٢٠ لتر و٢٠٠ لتر'],
    specifications: { phLevel: '7.5 - 8.5', dilution: '1:5 to 1:15', color: 'Pale', fragrance: 'Unscented', density: '1.04 g/cm³' },
    packSizes: ['20 L', '200 L'],
    image: PACK.handwash,
  }),
  make({
    name: 'Floor Care Concentrate', nameAr: 'مركز العناية بالأرضيات',
    slug: 'floor-care-concentrate', category: 'soap-noodles', brand: 'essamco',
    description: 'Concentrated floor care base for repackaging or diluting, with a neutral scent that accepts your own fragrance.',
    descriptionAr: 'قاعدة مركزة للعناية بالأرضيات لإعادة التعبئة أو التخفيف، برائحة متعادلة تقبل عطرك الخاص.',
    features: ['Repack or dilute', 'Accepts your own fragrance', 'No streak on sealed floors', 'Supplied in 20 L drums'],
    featuresAr: ['إعادة تعبئة أو تخفيف', 'يقبل العطر الخاص بك', 'دون خطوط على الأرضيات المعالجة', 'يُورد في براميل ٢٠ لتر'],
    specifications: { phLevel: '7.0 - 8.0', dilution: '1:20 to 1:60', color: 'Pale', fragrance: 'Unscented', density: '1.01 g/cm³' },
    packSizes: ['20 L', '200 L'],
    image: PACK.p3,
  }),
  make({
    name: 'Liquid Soap Base', nameAr: 'قاعدة الصابون السائل',
    slug: 'liquid-soap-base', category: 'soap-noodles', brand: 'essamco',
    description: 'Clear liquid soap base for hand wash and dish lines, ready for thickening, colour and fragrance at your plant.',
    descriptionAr: 'قاعدة صابون سائل شفافة لخطوط غسيل اليدين والأطباق، جاهزة للتكثيف واللون والعطر في مصنعك.',
    features: ['Clear base, easy to colour', 'Thickens with standard salt curve', 'Consistent viscosity batch to batch', '20 L drum supply'],
    featuresAr: ['قاعدة شفافة سهلة التلوين', 'تتكاثف بمنحنى الملح المعتاد', 'لزوجة ثابتة من دفعة لأخرى', 'توريد براميل ٢٠ لتر'],
    specifications: { phLevel: '7.5 - 8.5', dilution: 'For manufacturing', color: 'Clear', fragrance: 'Unscented', density: '1.03 g/cm³' },
    packSizes: ['20 L', '200 L'],
    image: PACK.p2,
  }),

  // CAR CARE
  make({
    name: 'Power 3 Industrial Degreaser', nameAr: 'باور 3 مزيل شحوم صناعي',
    slug: 'power-3-industrial-degreaser', category: 'disinfection-hygiene', brand: 'power',
    description: 'Heavy duty alkaline degreaser for workshop floors, engine bays and kitchen canopies, cutting baked-on oil at low dilution.',
    descriptionAr: 'مزيل شحوم قلوي شديد القوة لأرضيات الورش وحجرات المحركات وشفاطات المطابخ، يذيب الزيوت المحروقة بتركيز منخفض.',
    features: ['Cuts baked-on oil at 1:20', 'Works in hard water', 'Safe on concrete and steel', 'Low foam for scrubber driers'],
    featuresAr: ['يذيب الزيت المحروق عند ١:٢٠', 'يعمل في الماء العسر', 'آمن على الخرسانة والصلب', 'رغوة منخفضة لماكينات التنظيف'],
    specifications: { phLevel: '12.0 - 13.0', dilution: '1:20 for floors', color: 'Amber', fragrance: 'Low', density: '1.10 g/cm³' },
    packSizes: ['4 L', '20 L', '200 L'],
    image: PACK.degreaser,
  }),
  make({
    name: 'Power 3 Car Shampoo', nameAr: 'شامبو سيارات Power 3',
    slug: 'power-3-car-shampoo', category: 'car-care', brand: 'power',
    description: 'High foam car shampoo that lifts road film without stripping wax, leaving a slick finish that makes the next wash easier.',
    descriptionAr: 'شامبو سيارات عالي الرغوة يزيل طبقات الطريق دون إزالة الشمع ويترك لمسة ناعمة تسهل الغسلة التالية.',
    features: ['Thick clinging foam lifts dirt before the mitt', 'Wax and sealant safe', 'Works in hard water', 'Rinses clear without spots'],
    featuresAr: ['رغوة كثيفة تفكك الأتربة قبل الإسفنجة', 'آمن على الشمع وطبقات الحماية', 'يعمل في المياه العسرة', 'يُشطف دون آثار مياه'],
    specifications: { phLevel: '7.5 - 8.5', dilution: '1:50 hand wash / 1:100 foam lance', color: 'Green', fragrance: 'Fresh Citrus', density: '1.03 g/cm³' },
    image: PACK.car, isFeatured: true,
  }),
  make({
    name: 'Power 3 Tyre and Trim Dressing', nameAr: 'باور 3 ملمع الإطارات والبلاستيك',
    slug: 'power-3-tyre-trim-dressing', category: 'car-care', brand: 'power',
    description: 'Spray dressing for tyres and exterior trim, restoring a deep satin finish that holds through rain and dust.',
    descriptionAr: 'بخاخ تلميع للإطارات والبلاستيك الخارجي يعيد لمسة ساتان عميقة تصمد أمام المطر والأتربة.',
    features: ['Satin finish, not greasy', 'Holds through rain and dust', 'Spray pack for quick application', 'Safe on rubber and unpainted trim'],
    featuresAr: ['لمسة ساتان غير دهنية', 'تصمد أمام المطر والأتربة', 'عبوة بخاخ لتطبيق سريع', 'آمن على المطاط والبلاستيك غير المدهون'],
    specifications: { phLevel: '6.5 - 7.5', dilution: 'Ready to use', color: 'Clear', fragrance: 'Low', density: '0.95 g/cm³' },
    image: PACK.p6,
  }),
  make({
    name: 'Power 3 Wheel and Bug Remover', nameAr: 'باور 3 مزيل أتربة العجلات والحشرات',
    slug: 'power-3-wheel-bug-remover', category: 'car-care', brand: 'power',
    description: 'Trigger spray that softens brake dust and bug residue before contact washing, so the paint is not scrubbed.',
    descriptionAr: 'بخاخ يلين غبار الفرامل وبقايا الحشرات قبل الغسيل اليدوي، لحماية الدهان من الفرك.',
    features: ['Softens brake dust in a minute', 'Dissolves bug residue from the bumper', 'Trigger pack for spot work', 'Rinses without staining'],
    featuresAr: ['يلين غبار الفرامل في دقيقة', 'يذيب بقايا الحشرات عن الصادم', 'عبوة ببخاخ للعمل الموضعي', 'يُشطف دون تلطيخ'],
    specifications: { phLevel: '8.0 - 9.0', dilution: 'Ready to use', color: 'Green', fragrance: 'Citrus', density: '1.01 g/cm³' },
    image: PACK.wheel,
  }),
  make({
    name: 'Power 3 Concentrated Car Wash', nameAr: 'باور 3 شامبو سيارات مركز',
    slug: 'power-3-concentrated-car-wash', category: 'car-care', brand: 'power',
    description: 'Concentrated car wash for wash bays, dosed through a foam lance and used across a full shift.',
    descriptionAr: 'شامبو سيارات مركز لصالات الغسيل، يُجرع عبر ماكينة الرغوة ويكفي وردية كاملة.',
    features: ['Dose through a foam lance', 'One drum covers a full shift', 'Lifts traffic film at 1:100', 'Low foam residue in the pit'],
    featuresAr: ['يُجرع عبر ماكينة الرغوة', 'برميل واحد يكفي وردية كاملة', 'يزيل طبقات الطريق عند ١:١٠٠', 'بقايا رغوة منخفضة في الحوض'],
    specifications: { phLevel: '7.5 - 8.5', dilution: '1:100 in a foam lance', color: 'Green', fragrance: 'Fresh', density: '1.04 g/cm³' },
    packSizes: ['20 L', '200 L'],
    image: PACK.car,
  }),
];

module.exports = products;
