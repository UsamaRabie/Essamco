/**
 * Demo catalogue built from the packs that actually appear in the reference.
 *
 * A pack photograph may serve a family of the same product (regular and
 * concentrated, or two sizes), and never a different product. Where the reference
 * has no pack for a product, that product is not in the catalogue: a card showing
 * someone else's bottle, or a placeholder bottle, is worse than a shorter grid.
 */
const PACK = {
  p1: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961600/essamco/hgapgmto3axecgflzkaj.jpg',
  p2: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961601/essamco/ksgpfjvbfupfmhnenmbl.jpg',
  p3: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961601/essamco/jpzutbropkttvaguxqve.jpg',
  p4: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961602/essamco/ymavdnrbnnqc6xbqq4hy.jpg',
  p5: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961603/essamco/qre95or7lw6u4q45rryd.jpg',
  p6: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961604/essamco/i3z1rwu8a883mboevggt.jpg',
  p7: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961604/essamco/zzfdr0vjzrskzjmcbwzb.jpg',
  p8: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961605/essamco/tceyczev4ltmyxtzhjw0.jpg',
  p9: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961606/essamco/fpbphvo4relwvvqefd8c.jpg',
  p10: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961606/essamco/tcg2taat4tr5nt9lpbov.jpg',
  p11: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796961607/essamco/l4bh5pr6o3ldiin964lw.jpg',
};

const base = {
specifications: {
    phLevel: 'Neutral (7.0 - 8.0)',
    dilution: 'Ready to use',
    color: 'Clear',
    fragrance: 'Fresh',
    density: '1.02 - 1.05 g/cm³',
  },
  specificationsAr: {
    phLevel: 'متعادل (7.0 - 8.0)',
    dilution: 'جاهز للاستخدام',
    color: 'شفاف',
    fragrance: 'منعش',
    density: '1.02 - 1.05 جم/سم³',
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

// One line per product for the catalogue card: written to fit the card width, so
// the card never clamps a sentence mid-word with an ellipsis.
const SHORT = {
  'power-3-liquid-soap': { en: 'Liquid soap for dishes and floors', ar: 'صابون سائل للأطباق والأرضيات' },
  'power-3-green-liquid-soap': { en: 'Herbal soap, lifts grease fast', ar: 'صابون أعشاب يذيب الدهون' },
  'power-3-dishwashing-liquid': { en: 'Dish liquid in a trigger pack', ar: 'سائل أطباق في عبوة بخاخ' },
  'brillant-colored-stain-remover': { en: 'Lifts food, oil and grass stains', ar: 'يزيل بقع الطعام والزيت' },
  'brillant-multipurpose-liquid': { en: 'Floors, tiles and surfaces in one', ar: 'للأرضيات والسيراميك والأسطح' },
  'power-3-floor-freshener': { en: 'Freshener for hard floors', ar: 'معطر أرضيات مضاد للبكتيريا' },
  'brillant-glass-cleaner': { en: 'Glass and mirror spray', ar: 'بخاخ زجاج ومرايا' },
  'power-3-clor': { en: 'Bleach for whitening and stains', ar: 'كلور للتبييض وإزالة البقع' },
  'power-3-clor-disinfectant': { en: 'Hospital grade disinfectant', ar: 'مطهر بدرجة المستشفيات' },
  'power-3-concentrated-dishwashing': { en: 'Cuts grease in one soak', ar: 'يذيب الدهون بنقعة واحدة' },
  'soap-noodles-base': { en: 'Soap noodles for private label', ar: 'نودلز صابون للعلامات الخاصة' },
  'power-3-car-shampoo': { en: 'High foam car shampoo', ar: 'شامبو عالي الرغوة' },
  'power-3-wheel-bug-remover': { en: 'Lifts brake dust and bug marks', ar: 'يزيل أتربة الفرامل والحشرات' },
  'power-3-concentrated-car-wash': { en: 'Concentrated car wash', ar: 'شامبو مركز للسيارات' },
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
  const short = SHORT[merged.slug];
  if (short) {
    merged.shortDescription = merged.shortDescription || short.en;
    merged.shortDescriptionAr = merged.shortDescriptionAr || short.ar;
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
specifications: {
      phLevel: '7.0 - 8.0',
      dilution: 'Ready to use',
      color: 'White',
      fragrance: 'Lemon',
      density: '1.02 g/cm³',
    },
    specificationsAr: {
      phLevel: '7.0 - 8.0',
      dilution: 'جاهز للاستخدام',
      color: 'أبيض',
      fragrance: 'ليمون',
      density: '1.02 جم/سم³',
    },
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
specifications: {
      phLevel: '7.5 - 8.5',
      dilution: 'Ready to use',
      color: 'Green',
      fragrance: 'Herbal',
      density: '1.03 g/cm³',
    },
    specificationsAr: {
      phLevel: '7.5 - 8.5',
      dilution: 'جاهز للاستخدام',
      color: 'أخضر',
      fragrance: 'أعشاب',
      density: '1.03 جم/سم³',
    },
    variants: ['Herbal', 'Eucalyptus', 'Mint'], variantsAr: ['أعشاب', 'أوكالبتوس', 'نعناع'],
    image: PACK.p2,
  }),
  make({
    name: 'Power 3 Dishwashing Liquid', nameAr: 'سائل غسيل الأطباق Power 3',
    slug: 'power-3-dishwashing-liquid', category: 'home-care', brand: 'power',
    description: 'Concentrated dishwashing liquid in a trigger pack for the sink side, a little goes a long way on greasy plates and pans.',
    descriptionAr: 'سائل غسيل أطباق مركز في عبوة ببخاخ للاستخدام بجانب الحوض، كمية قليلة تكفي للأطباق الدهنية.',
    features: ['Concentrated, so a small pour covers a full sink', 'Trigger pack for direct dosing', 'Cuts baked-on grease after a short soak', 'Gentle on hands with regular use'],
    featuresAr: ['مركز، كمية قليلة تكفي حوضاً كاملاً', 'عبوة ببخاخ لتوزيع مباشر', 'يزيل الدهون الملتصقة بعد نقع قصير', 'لطيف على اليدين مع الاستخدام المتكرر'],
specifications: {
      phLevel: '7.5 - 8.5',
      dilution: 'Ready to use',
      color: 'Green',
      fragrance: 'Lime',
      density: '1.04 g/cm³',
    },
    specificationsAr: {
      phLevel: '7.5 - 8.5',
      dilution: 'جاهز للاستخدام',
      color: 'أخضر',
      fragrance: 'ليمون أخضر',
      density: '1.04 جم/سم³',
    },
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
specifications: {
      phLevel: '6.5 - 7.5',
      dilution: 'Ready to use',
      color: 'Blue',
      fragrance: 'Fresh',
      density: '1.01 g/cm³',
    },
    specificationsAr: {
      phLevel: '6.5 - 7.5',
      dilution: 'جاهز للاستخدام',
      color: 'أزرق',
      fragrance: 'منعش',
      density: '1.01 جم/سم³',
    },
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
specifications: {
      phLevel: '7.0 - 8.0',
      dilution: '1:10 to 1:20',
      color: 'White',
      fragrance: 'Soap',
      density: '1.02 g/cm³',
    },
    specificationsAr: {
      phLevel: '7.0 - 8.0',
      dilution: '1:10 إلى 1:20',
      color: 'أبيض',
      fragrance: 'صابون',
      density: '1.02 جم/سم³',
    },
    packSizes: ['5 L', '20 L', '200 L'],
    image: PACK.p11,
  }),
  make({
    name: 'Power 3 Floor Freshener', nameAr: 'معطر أرضيات Power 3',
    slug: 'power-3-floor-freshener', category: 'surface-care', brand: 'power',
    description: 'Antibacterial floor freshener for tiled and hard floors, leaving a clean scent and a surface that dries without streaks.',
    descriptionAr: 'معطر أرضيات مضاد للبكتيريا للأرضيات البلاط والصلبة، يترك رائحة نظيفة وسطحاً يجف دون خطوط.',
    features: ['Antibacterial action on hard floors', 'Dries without streaks or film', 'Safe on tiles, stone and vinyl', 'Fragrance carries through the room'],
    featuresAr: ['فعالية مضادة للبكتيريا على الأرضيات الصلبة', 'يجف دون خطوط أو طبقة', 'آمن على البلاط والحجر والفينيل', 'رائحة تنتشر في المكان'],
specifications: {
      phLevel: '7.0 - 8.0',
      dilution: '1:40 in water',
      color: 'Silver',
      fragrance: 'Floral',
      density: '1.01 g/cm³',
    },
    specificationsAr: {
      phLevel: '7.0 - 8.0',
      dilution: '1:40 في الماء',
      color: 'فضي',
      fragrance: 'زهري',
      density: '1.01 جم/سم³',
    },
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
specifications: {
      phLevel: '8.0 - 9.0',
      dilution: 'Ready to use',
      color: 'Blue',
      fragrance: 'Fresh',
      density: '1.00 g/cm³',
    },
    specificationsAr: {
      phLevel: '8.0 - 9.0',
      dilution: 'جاهز للاستخدام',
      color: 'أزرق',
      fragrance: 'منعش',
      density: '1.00 جم/سم³',
    },
    image: PACK.p10,
  }),
  make({
    name: 'Power 3 Clor', nameAr: 'كلور Power 3',
    slug: 'power-3-clor', category: 'surface-care', brand: 'power',
    description: 'Chlorine bleach for whitening, disinfecting and stain removal on hard surfaces and white fabrics.',
    descriptionAr: 'كلور للتبييض والتطهير وإزالة البقع عن الأسطح الصلبة والأقمشة البيضاء.',
    features: ['Whitens and disinfects in one step', 'Removes mould from grout and tiles', 'Works on white cottons only', 'Available in a 1 L and 4 L pack'],
    featuresAr: ['يبيض ويطهر في خطوة واحدة', 'يزيل العفن عن الفواصل والبلاط', 'للقطن الأبيض فقط', 'متوفر بعبوة ١ لتر و٤ لتر'],
specifications: {
      phLevel: '12.0 - 13.0',
      dilution: '1:10 in water',
      color: 'Clear',
      fragrance: 'Chlorine',
      density: '1.10 g/cm³',
    },
    specificationsAr: {
      phLevel: '12.0 - 13.0',
      dilution: '1:10 في الماء',
      color: 'شفاف',
      fragrance: 'كلور',
      density: '1.10 جم/سم³',
    },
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
specifications: {
      phLevel: '12.0 - 13.0',
      dilution: '1:10 to 1:50',
      color: 'Clear',
      fragrance: 'Chlorine',
      density: '1.10 g/cm³',
    },
    specificationsAr: {
      phLevel: '12.0 - 13.0',
      dilution: '1:10 إلى 1:50',
      color: 'شفاف',
      fragrance: 'كلور',
      density: '1.10 جم/سم³',
    },
    image: PACK.p8,
  }),
  make({
    name: 'Power 3 Concentrated Dishwashing Liquid', nameAr: 'سائل غسيل الأطباق المركز Power 3',
    slug: 'power-3-concentrated-dishwashing', category: 'disinfection-hygiene', brand: 'power',
    description: 'Concentrated dishwashing liquid in the green tub for kitchen teams, washing dishes and all other items at a low dose.',
    descriptionAr: 'سائل غسيل أطباق مركز في العبوة الخضراء لفرق المطابخ، يغسل الأطباق وكل الأواني بجرعة منخفضة.',
    features: ['Low dose for high volume kitchens', 'Cuts grease at lower temperatures', 'Tub pack with a wide lid for dosing', 'Rinses clear for towel drying'],
    featuresAr: ['جرعة منخفضة للمطابخ عالية الحجم', 'يزيل الدهون في درجات حرارة أقل', 'عبوة بغطاء واسع لتسهيل الجرعات', 'يُشطف بالكامل للتجفيف بالمنشفة'],
specifications: {
      phLevel: '8.0 - 9.0',
      dilution: '1:5 to 1:20',
      color: 'Green',
      fragrance: 'Lime',
      density: '1.05 g/cm³',
    },
    specificationsAr: {
      phLevel: '8.0 - 9.0',
      dilution: '1:5 إلى 1:20',
      color: 'أخضر',
      fragrance: 'ليمون أخضر',
      density: '1.05 جم/سم³',
    },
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
specifications: {
      phLevel: '9.5 - 10.5',
      dilution: 'For manufacturing',
      color: 'Pale Cream',
      fragrance: 'Unscented',
      density: '0.90 g/cm³',
    },
    specificationsAr: {
      phLevel: '9.5 - 10.5',
      dilution: 'لأغراض التصنيع',
      color: 'كريمي فاتح',
      fragrance: 'بدون عطر',
      density: '0.90 جم/سم³',
    },
    packSizes: ['25 kg sack', '1 tonne'],
    image: PACK.p7,
  }),
  make({
    name: 'Power 3 Car Shampoo', nameAr: 'شامبو سيارات Power 3',
    slug: 'power-3-car-shampoo', category: 'car-care', brand: 'power',
    description: 'High foam car shampoo that lifts road film without stripping wax, leaving a slick finish that makes the next wash easier.',
    descriptionAr: 'شامبو سيارات عالي الرغوة يزيل طبقات الطريق دون إزالة الشمع ويترك لمسة ناعمة تسهل الغسلة التالية.',
    features: ['Thick clinging foam lifts dirt before the mitt', 'Wax and sealant safe', 'Works in hard water', 'Rinses clear without spots'],
    featuresAr: ['رغوة كثيفة تفكك الأتربة قبل الإسفنجة', 'آمن على الشمع وطبقات الحماية', 'يعمل في المياه العسرة', 'يُشطف دون آثار مياه'],
specifications: {
      phLevel: '7.5 - 8.5',
      dilution: '1:50 hand wash / 1:100 foam lance',
      color: 'Green',
      fragrance: 'Fresh Citrus',
      density: '1.03 g/cm³',
    },
    specificationsAr: {
      phLevel: '7.5 - 8.5',
      dilution: '1:50 غسيل يدوي / 1:100 بماكينة الرغوة',
      color: 'أخضر',
      fragrance: 'حمضيات منعشة',
      density: '1.03 جم/سم³',
    },
    image: PACK.p4, isFeatured: true,
  }),
  make({
    name: 'Power 3 Wheel and Bug Remover', nameAr: 'باور 3 مزيل أتربة العجلات والحشرات',
    slug: 'power-3-wheel-bug-remover', category: 'car-care', brand: 'power',
    description: 'Trigger spray that softens brake dust and bug residue before contact washing, so the paint is not scrubbed.',
    descriptionAr: 'بخاخ يلين غبار الفرامل وبقايا الحشرات قبل الغسيل اليدوي، لحماية الدهان من الفرك.',
    features: ['Softens brake dust in a minute', 'Dissolves bug residue from the bumper', 'Trigger pack for spot work', 'Rinses without staining'],
    featuresAr: ['يلين غبار الفرامل في دقيقة', 'يذيب بقايا الحشرات عن الصادم', 'عبوة ببخاخ للعمل الموضعي', 'يُشطف دون تلطيخ'],
specifications: {
      phLevel: '8.0 - 9.0',
      dilution: 'Ready to use',
      color: 'Green',
      fragrance: 'Citrus',
      density: '1.01 g/cm³',
    },
    specificationsAr: {
      phLevel: '8.0 - 9.0',
      dilution: 'جاهز للاستخدام',
      color: 'أخضر',
      fragrance: 'حمضيات',
      density: '1.01 جم/سم³',
    },
    image: PACK.p6,
  }),
  make({
    name: 'Power 3 Concentrated Car Wash', nameAr: 'باور 3 شامبو سيارات مركز',
    slug: 'power-3-concentrated-car-wash', category: 'car-care', brand: 'power',
    description: 'Concentrated car wash for wash bays, dosed through a foam lance and used across a full shift.',
    descriptionAr: 'شامبو سيارات مركز لصالات الغسيل، يُجرع عبر ماكينة الرغوة ويكفي وردية كاملة.',
    features: ['Dose through a foam lance', 'One drum covers a full shift', 'Lifts traffic film at 1:100', 'Low foam residue in the pit'],
    featuresAr: ['يُجرع عبر ماكينة الرغوة', 'برميل واحد يكفي وردية كاملة', 'يزيل طبقات الطريق عند ١:١٠٠', 'بقايا رغوة منخفضة في الحوض'],
specifications: {
      phLevel: '7.5 - 8.5',
      dilution: '1:100 in a foam lance',
      color: 'Green',
      fragrance: 'Fresh',
      density: '1.04 g/cm³',
    },
    specificationsAr: {
      phLevel: '7.5 - 8.5',
      dilution: '1:100 بماكينة الرغوة',
      color: 'أخضر',
      fragrance: 'منعش',
      density: '1.04 جم/سم³',
    },
    packSizes: ['20 L', '200 L'],
    image: PACK.p4,
  }),
];

module.exports = products;
