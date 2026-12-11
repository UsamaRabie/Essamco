/**
 * Demo content for the Essamco site.
 *
 * Layers realistic, bilingual content on top of `node seed.js` so the public
 * pages and the dashboard look like a working business rather than a shell:
 * a full product catalogue, the brand row, the institutional and private label
 * sections, the "why choose us" points, the home stats, and a set of customer
 * enquiries in different states.
 *
 * Safe to run more than once: products are upserted by slug, the site content
 * record is updated in place, and the demo enquiries are replaced by their own
 * email addresses rather than duplicated.
 *
 *   npm run seed          # base data (categories, brands, nine products)
 *   npm run seed:demo     # this file
 *
 * Nothing here claims a certification or a client the company does not have.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Product = require('./models/Product');
const Brand = require('./models/Brand');
const Category = require('./models/Category');
const Inquiry = require('./models/Inquiry');
const SiteContent = require('./models/SiteContent');

const IMAGES = [
  '/images/products/disinfectant-jerrycan.jpg',
  '/images/products/laundry-detergent.jpg',
  '/images/products/hand-soap.jpg',
  '/images/products/industrial-degreaser.jpg',
  '/images/products/car-shampoo.jpg',
  '/images/products/glass-cleaner.jpg',
  '/images/products/descaler.jpg',
  '/images/products/wheel-cleaner.jpg',
  '/images/products/air-freshener.jpg',
];

const products = [
  {
    name: 'Power 3 Ceramic Gloss Car Shampoo',
    nameAr: 'باور 3 شامبو سيارات بلمعة السيراميك',
    slug: 'power-3-ceramic-gloss-shampoo',
    category: 'automotive-car-care',
    brand: 'power',
    description:
      'High-foam wash concentrate that lifts road film without stripping wax, leaving a slick ceramic-style finish that helps the next wash come off faster.',
    descriptionAr:
      'شامبو مركّز عالي الرغوة يزيل طبقات الأتربة والزيوت دون إزالة الشمع، ويترك لمسة لامعة تساعد على تنظيف السيارة أسرع في الغسلة التالية.',
    features: [
      'Thick clinging foam lifts dirt before the mitt touches the paint',
      'Wax and sealant safe, pH balanced for weekly use',
      'Works in hard water and in pressure-washer dosing systems',
      'Rinses clear without water spots',
    ],
    featuresAr: [
      'رغوة كثيفة تلتصق بالسطح وتفكك الأتربة قبل ملامسة الإسفنج للدهان',
      'آمن على الشمع وطبقات الحماية، متوازن الحموضة للاستخدام الأسبوعي',
      'يعمل بكفاءة في المياه العسرة وفي أنظمة ماكينات الضغط',
      'يُشطف بسهولة دون ترك آثار مياه',
    ],
    specifications: { phLevel: '7.5 - 8.5', dilution: '1:50 hand wash / 1:100 foam lance', color: 'Violet', fragrance: 'Fresh Citrus', density: '1.03 g/cm³' },
    packSizes: ['1 Liter Bottle', '4 Liters Canister', '20 Liters Jerrycan', '200 Liters Drum'],
    image: IMAGES[4],
    isFeatured: true,
  },
  {
    name: 'Power 3 Tyre & Trim Dressing',
    nameAr: 'باور 3 ملمّع الإطارات والبلاستيك الخارجي',
    slug: 'power-3-tyre-trim-dressing',
    category: 'automotive-car-care',
    brand: 'power',
    description:
      'Water-based dressing that restores a deep satin finish to tyres and exterior trim without the greasy sling that silicone products leave on bodywork.',
    descriptionAr:
      'ملمّع مائي يمنح الإطارات والبلاستيك الخارجي لمعاناً حريرياً غامقاً دون الأثر الدهني الذي تتركه المنتجات السيليكونية على جسم السيارة.',
    features: [
      'Satin or gloss finish depending on coats applied',
      'Does not crack or brown tyres with regular use',
      'Dries to a non-sticky film that resists rain',
      'Suitable for bumpers, arches and engine bay plastics',
    ],
    featuresAr: [
      'لمعان حريري أو لامع حسب عدد الطبقات',
      'لا يسبب تشقق أو اسمرار الإطارات مع الاستخدام المنتظم',
      'يجف كطبقة غير لاصقة تقاوم المطر',
      'مناسب للمصدّات والرفارف وبلاستيك حجرة المحرك',
    ],
    specifications: { phLevel: '6.0 - 7.0', dilution: 'Ready to use', color: 'Milky White', fragrance: 'Unscented', density: '0.99 g/cm³' },
    packSizes: ['500ml Trigger Spray', '4 Liters Canister', '20 Liters Jerrycan'],
    image: IMAGES[7],
  },
  {
    name: 'Power 3 Bug & Tar Remover',
    nameAr: 'باور 3 مزيل الحشرات والقطران',
    slug: 'power-3-bug-tar-remover',
    category: 'automotive-car-care',
    brand: 'power',
    description:
      'Solvent blend that softens insect residue and tar spots in under a minute so they wipe away without polishing or scratching the clear coat.',
    descriptionAr:
      'خليط مذيبات ي软化 بقايا الحشرات وبقع القطران في أقل من دقيقة لتُمسح دون تلميع أو خدش طبقة اللاكيه الشفافة.',
    features: [
      'Loosens tar and insect residue in 30 to 60 seconds',
      'Safe on clear coat when used as directed',
      'Trigger spray format for spot work',
      'Leaves no oily film behind',
    ],
    featuresAr: [
      'يفكك القطران وبقايا الحشرات في 30 إلى 60 ثانية',
      'آمن على الطبقة الشفافة عند الاستخدام الصحيح',
      'عبوة بخاخ للمعالجة الموضعية',
      'لا يترك طبقة زيتية بعد الاستخدام',
    ],
    specifications: { phLevel: 'Neutral solvent', dilution: 'Ready to use', color: 'Clear', fragrance: 'Solvent', density: '0.80 g/cm³' },
    packSizes: ['500ml Trigger Spray', '4 Liters Canister'],
    image: IMAGES[4],
  },
  {
    name: 'Essamco Engine & Workshop Degreaser',
    nameAr: 'عصامكو مزيل شحوم المحركات والورش',
    slug: 'essamco-engine-workshop-degreaser',
    category: 'automotive-car-care',
    brand: 'essamco',
    description:
      'Heavy-duty alkaline degreaser for engine bays, gearboxes and workshop floors, cutting through oil and grease without the caustic burn of floor-grade products.',
    descriptionAr:
      'مزيل شحوم قلوي قوي لأحواض المحركات وصناديق التروس وأرضيات الورش، يفكك الزيوت والشحوم دون الحرق الكاوي للمنتجات الأرضية.',
    features: [
      'Dilutes up to 1:20 for workshop floors',
      'Clings to vertical surfaces instead of running off',
      'Rinses clean with low-pressure water',
      'Low odour for indoor use',
    ],
    featuresAr: [
      'قابل للتخفيف حتى 1:20 لأرضيات الورش',
      'يلتصق بالأسطح الرأسية بدلاً من الانزلاق',
      'يُشطف بسهولة بمياه منخفضة الضغط',
      'رائحة منخفضة مناسبة للاستخدام الداخلي',
    ],
    specifications: { phLevel: '11.5 - 12.5', dilution: '1:5 to 1:20', color: 'Amber', fragrance: 'Mild Citrus', density: '1.08 g/cm³' },
    packSizes: ['4 Liters Canister', '20 Liters Jerrycan', '200 Liters Drum'],
    image: IMAGES[3],
  },
  {
    name: 'Essamco Floor Cleaner Concentrate',
    nameAr: 'عصامكو منظف أرضيات مركّز',
    slug: 'essamco-floor-cleaner-concentrate',
    category: 'facility-housekeeping',
    brand: 'essamco',
    description:
      'Neutral floor cleaner for marble, ceramic and vinyl that lifts scuff marks and foot traffic soil without dulling the finish or leaving a slippery residue.',
    descriptionAr:
      'منظف أرضيات متعادل للرخام والسيراميك والفينيل يزيل آثار الأحذية والأتربة دون إطفاء لمعان السطح أو ترك بقايا زلقة.',
    features: [
      'Neutral pH, safe on polished marble and terrazzo',
      'No sticky residue, so floors stay clean longer',
      'Compatible with scrubber-dryer machines',
      'Available scented or unscented',
    ],
    featuresAr: [
      'متعادل الحموضة وآمن على الرخام المصقول والتيرازو',
      'لا يترك بقايا لاصقة فتبقى الأرضيات نظيفة أطول',
      'مناسب لماكينات الجلي والشفط',
      'متوفر برائحة أو بدون رائحة',
    ],
    specifications: { phLevel: '7.0 - 8.0', dilution: '1:40 to 1:100', color: 'Pale Blue', fragrance: 'Lemon', density: '1.01 g/cm³' },
    packSizes: ['4 Liters Canister', '20 Liters Jerrycan', '1000 Liters IBC'],
    image: IMAGES[5],
    isFeatured: true,
  },
  {
    name: 'Essamco Washroom Sanitiser & Odour Control',
    nameAr: 'عصامكو مطهر ومزيل روائح دورات المياه',
    slug: 'essamco-washroom-sanitiser-odour-control',
    category: 'facility-housekeeping',
    brand: 'essamco',
    description:
      'Quaternary washroom sanitiser that cleans, disinfects and controls odour in one pass, for hotels, offices and schools where washrooms are checked on a fixed round.',
    descriptionAr:
      'مطهر كواترناري لدورات المياه ينظف ويطهّر ويكافح الروائح في خطوة واحدة، للفنادق والمكاتب والمدارس التي تُفحص فيها دورات المياه بجدول ثابت.',
    features: [
      'Cleans, disinfects and deodorises in one step',
      'Kills odour-causing bacteria rather than masking them',
      'Safe on ceramic, chrome and stainless steel',
      'Dosing cap for accurate dilution',
    ],
    featuresAr: [
      'ينظف ويطهّر ويزيل الروائح في خطوة واحدة',
      'يقضي على البكتيريا المسببة للروائح بدلاً من إخفائها',
      'آمن على السيراميك والكروم والصلب المقاوم للصدأ',
      'غطاء معياري لضبط نسبة التخفيف',
    ],
    specifications: { phLevel: '9.0 - 10.5', dilution: '1:20 to 1:50', color: 'Pale Green', fragrance: 'Pine', density: '1.02 g/cm³' },
    packSizes: ['1 Liter Bottle', '4 Liters Canister', '20 Liters Jerrycan'],
    image: IMAGES[0],
  },
  {
    name: 'Savon Foaming Hand Soap Refill',
    nameAr: 'سافون معبأ صابون الأيدي الرغوي',
    slug: 'savon-foaming-hand-soap-refill',
    category: 'facility-housekeeping',
    brand: 'savon',
    description:
      'Refill concentrate for wall-mounted foam dispensers, formulated to stay mild through repeated daily use in kitchens and public washrooms.',
    descriptionAr:
      'مركّز لإعادة تعبئة موزعات الصابون الرغوي المثبتة على الحائط، بتركيبة لطيفة تتحمل الاستخدام المتكرر اليومي في المطابخ ودورات المياه العامة.',
    features: [
      'One 5 liter refill replaces about ten 500ml dispensers',
      'Dermatologically tested, no added colour',
      'Foams reliably in hard water',
      'Fragrance-free option for food handling areas',
    ],
    featuresAr: [
      'عبوة 5 لتر تعادل نحو عشر عبوات 500 مل',
      'مختبر جلدياً وخالٍ من الألوان الصناعية',
      'يرغي بثبات في المياه العسرة',
      'نسخة بدون عطر لمناطق تداول الغذاء',
    ],
    specifications: { phLevel: '5.5 - 6.5', dilution: 'Ready to use in foam dispensers', color: 'Pearl White', fragrance: 'Light Floral', density: '1.00 g/cm³' },
    packSizes: ['5 Liters Refill', '20 Liters Jerrycan'],
    image: IMAGES[2],
  },
  {
    name: 'Whiff Linen & Fabric Freshener',
    nameAr: 'ويف معطر المفروشات والأقمشة',
    slug: 'whiff-linen-fabric-freshener',
    category: 'facility-housekeeping',
    brand: 'whiff',
    description:
      'Fine mist for curtains, upholstery and bed linen in guest rooms, formulated to dry without leaving a mark on delicate fabrics.',
    descriptionAr:
      'رشاش ناعم للستائر والمفروشات ومفارش الأسرّة في غرف الضيوف، بتركيبة تجف دون أن تترك أثراً على الأقمشة الحساسة.',
    features: [
      'Dries without staining curtains or upholstery',
      'Long-lasting scent for housekeeping rounds',
      'Water-based, no alcohol burn on fabrics',
      'Available in three guest-room fragrances',
    ],
    featuresAr: [
      'يجف دون ترك بقع على الستائر أو المفروشات',
      'رائحة ثابتة تناسب جولات التدبير الفندقي',
      'قاعدة مائية بدون كحول يضر الأقمشة',
      'متوفر بثلاث روائح لغرف الضيوف',
    ],
    specifications: { phLevel: '6.5 - 7.5', dilution: 'Ready to use', color: 'Clear', fragrance: 'Cotton & Jasmine', density: '1.00 g/cm³' },
    packSizes: ['500ml Trigger Spray', '4 Liters Canister', '20 Liters Jerrycan'],
    image: IMAGES[8],
  },
  {
    name: 'Essamco Chlorine Disinfectant 5%',
    nameAr: 'عصامكو مطهر كلور 5%',
    slug: 'essamco-chlorine-disinfectant-5',
    category: 'hospital-disinfection',
    brand: 'essamco',
    description:
      'Sodium hypochlorite disinfectant for hard surfaces, drains and spill kits, supplied with a dosing guide for the dilution each area needs.',
    descriptionAr:
      'مطهر هيبوكلوريت صوديوم للأسطح الصلبة والبالوعات وأدوات التعامل مع الانسكابات، مزوّد بدليل تخفيف يوضح النسبة المناسبة لكل منطقة.',
    features: [
      'Available chlorine 5% w/v, assayed on each batch',
      'Clear dilution chart for floors, drains and spill kits',
      'Stable for 12 months in closed, shaded storage',
      'Supplied in vented containers for safe handling',
    ],
    featuresAr: [
      'كلور متاح 5% وزن/حجم، مع فحص لكل دفعة',
      'جدول تخفيف واضح للأرضيات والبالوعات وأدوات الانسكاب',
      'ثابت لمدة 12 شهراً في التخزين المغلق والمظلل',
      'يُعبأ في حاويات ذات تهوية للتعامل الآمن',
    ],
    specifications: { phLevel: '11.0 - 12.0', dilution: '1:10 surfaces / 1:100 floors', color: 'Pale Yellow', fragrance: 'Chlorine', density: '1.10 g/cm³' },
    packSizes: ['4 Liters Canister', '20 Liters Jerrycan', '200 Liters Drum'],
    image: IMAGES[0],
  },
  {
    name: 'Essamco Alcohol 70% Surface Spray',
    nameAr: 'عصامكو بخاخ كحول 70% للأسطح',
    slug: 'essamco-alcohol-70-surface-spray',
    category: 'hospital-disinfection',
    brand: 'essamco',
    description:
      'Ready-to-use 70% isopropyl alcohol for high-touch surfaces, clinic furniture and equipment casings, drying fast without leaving residue.',
    descriptionAr:
      'كحول أيزوبروبيل 70% جاهز للاستخدام للأسطح كثيرة اللمس وأثاث العيادات وأغلفة الأجهزة، يجف سريعاً دون ترك بقايا.',
    features: [
      '70% isopropyl alcohol, the concentration surfaces need',
      'Dries in seconds, no wiping residue',
      'Trigger spray for point-of-use disinfection',
      'Safe on sealed plastics and stainless steel',
    ],
    featuresAr: [
      'كحول أيزوبروبيل 70% وهو التركيز المناسب للأسطح',
      'يجف في ثوانٍ دون بقايا تحتاج مسحاً',
      'بخاخ للاستخدام المباشر عند الحاجة',
      'آمن على البلاستيك المصقول والصلب المقاوم للصدأ',
    ],
    specifications: { phLevel: '6.5 - 7.5', dilution: 'Ready to use', color: 'Clear', fragrance: 'Alcohol', density: '0.88 g/cm³' },
    packSizes: ['500ml Trigger Spray', '4 Liters Canister', '20 Liters Jerrycan'],
    image: IMAGES[0],
    isFeatured: true,
  },
  {
    name: 'Essamco Instrument & Surface Wipes Solution',
    nameAr: 'عصامكو محلول مناديل الأسطح والأدوات',
    slug: 'essamco-instrument-surface-wipes-solution',
    category: 'hospital-disinfection',
    brand: 'essamco',
    description:
      'Low-alcohol solution for impregnating wipes used on treatment tables, trolleys and non-critical instruments between patients.',
    descriptionAr:
      'محلول منخفض الكحول لتشبيع المناديل المستخدمة على أسِرّة الفحص والعربات والأدوات غير الحرجة بين المرضى.',
    features: [
      'Compatible with non-woven wipe rolls and canisters',
      'Leaves no film on stainless steel trolleys',
      'Low odour for small treatment rooms',
      'Supplied with a wall chart for wipe station setup',
    ],
    featuresAr: [
      'مناسب لرولات المناديل غير المنسوجة والعلب',
      'لا يترك طبقة على عربات الصلب المقاوم للصدأ',
      'رائحة منخفضة تناسب غرف الفحص الصغيرة',
      'مزوّد بلوحة إرشادية لتركيب محطة المناديل',
    ],
    specifications: { phLevel: '6.0 - 7.0', dilution: 'Ready to use', color: 'Clear', fragrance: 'Light', density: '0.92 g/cm³' },
    packSizes: ['5 Liters Canister', '20 Liters Jerrycan'],
    image: IMAGES[5],
  },
  {
    name: 'Essamco Laundry Destainer & Oxygen Bleach',
    nameAr: 'عصامكو مزيل بقع ومبيض أوكسجيني للمغاسل',
    slug: 'essamco-laundry-destainer-oxygen-bleach',
    category: 'industrial-laundry',
    brand: 'essamco',
    description:
      'Peroxygen destainer for hotel and hospital laundries, removing tea, coffee, wine and blood stains in the main wash without attacking coloured linen.',
    descriptionAr:
      'مزيل بقع أوكسجيني لمغاسل الفنادق والمستشفيات، يزيل بقع الشاي والقهوة والعصائر والدم في الغسلة الرئيسية دون الإضرار بالبياضات الملوّنة.',
    features: [
      'Active in wash liquor from 60°C',
      'Colour safe when dosed as directed',
      'Granular and liquid formats for different dosing systems',
      'Reduces the need for a separate stain-soak step',
    ],
    featuresAr: [
      'فعّال في ماء الغسيل من 60 درجة مئوية',
      'آمن على الألوان عند التخفيف الموصى به',
      'متوفر حبيبات وسائل ليلائم أنظمة الحقن المختلفة',
      'يقلل الحاجة لخطوة نقع منفصلة للبقع',
    ],
    specifications: { phLevel: '10.0 - 11.0', dilution: '2 to 5 g/L wash liquor', color: 'White Granules', fragrance: 'Unscented', density: '0.95 g/cm³' },
    packSizes: ['25 kg Sack', '200 kg Drum'],
    image: IMAGES[1],
  },
  {
    name: 'Essamco Fabric Softener Concentrate',
    nameAr: 'عصامكو منعّم أقمشة مركّز',
    slug: 'essamco-fabric-softener-concentrate',
    category: 'industrial-laundry',
    brand: 'essamco',
    description:
      'Cationic softener for the final rinse in tunnel washers and washer-extractors, reducing ironing time and keeping towels absorbent.',
    descriptionAr:
      'منعّم كاتيوني لشطفة الغسيل الأخيرة في المغاسل النفقية والغسالات الصناعية، يقلل وقت الكي ويحافظ على امتصاص المناشف.',
    features: [
      'Keeps terry towels absorbent, unlike silicone softeners',
      'Cuts tumble-dry and ironing time',
      'Low foaming for tunnel washer rinse stages',
      'Available with or without fragrance',
    ],
    featuresAr: [
      'يحافظ على امتصاص مناشف التيري بخلاف المنعّمات السيليكونية',
      'يقلل زمن التجفيف والكي',
      'رغوة منخفضة تناسب مراحل الشطف في المغاسل النفقية',
      'متوفر برائحة أو بدونها',
    ],
    specifications: { phLevel: '4.0 - 5.0', dilution: '1:100 final rinse', color: 'Milky White', fragrance: 'Fresh Linen', density: '1.00 g/cm³' },
    packSizes: ['20 Liters Jerrycan', '200 Liters Drum', '1000 Liters IBC'],
    image: IMAGES[1],
  },
  {
    name: 'Essamco Sour Neutraliser',
    nameAr: 'عصامكو معادل حموضة الغسيل',
    slug: 'essamco-sour-neutraliser',
    category: 'industrial-laundry',
    brand: 'essamco',
    description:
      'Acid rinse for the last stage of a commercial wash, neutralising alkali carry-over so linen keeps its feel and does not yellow in storage.',
    descriptionAr:
      'شطف حمضي للمرحلة الأخيرة في الغسيل التجاري، يعادل بقايا القلويات حتى يحافظ الكتان على ملمسه ولا يصفر في التخزين.',
    features: [
      'Neutralises residual alkalinity from the wash stage',
      'Helps prevent yellowing on white linen in storage',
      'Protects fabric fibres and extends linen life',
      'Compatible with peracetic acid sanitising stages',
    ],
    featuresAr: [
      'يعادل القلويات المتبقية من مرحلة الغسيل',
      'يساعد على منع اصفرار البياضات البيضاء أثناء التخزين',
      'يحمي ألياف الأقمشة ويطيل عمر البياضات',
      'متوافق مع مراحل التعقيم بحمض البيرأسيتيك',
    ],
    specifications: { phLevel: '2.5 - 3.5', dilution: '1:200 final rinse', color: 'Clear', fragrance: 'Mild Acid', density: '1.05 g/cm³' },
    packSizes: ['20 Liters Jerrycan', '200 Liters Drum'],
    image: IMAGES[6],
  },
  {
    name: 'Bauer Workshop Floor Scrubber',
    nameAr: 'باور مادة جلي أرضيات الورش',
    slug: 'bauer-workshop-floor-scrubber',
    category: 'heavy-industrial',
    brand: 'bauer',
    description:
      'Alkaline scrubber for concrete and epoxy workshop floors, lifting embedded oil and metal dust without the slippery finish left by soap-based cleaners.',
    descriptionAr:
      'مادة قلوية لجلي أرضيات الخرسانة والإيبوكسي في الورش، تزيل الزيوت والأتربة المعدنية العالقة دون الطبقة الزلقة التي تتركها المنظفات الصابونية.',
    features: [
      'Cuts embedded oil on concrete and epoxy floors',
      'Low foam for scrubber-dryer machines',
      'Rinses to a non-slip finish',
      'Dilutes up to 1:30 for routine cleaning',
    ],
    featuresAr: [
      'يزيل الزيوت المتغلغلة في أرضيات الخرسانة والإيبوكسي',
      'رغوة منخفضة تناسب ماكينات الجلي والشفط',
      'يُشطف ويترك سطحاً غير زلق',
      'قابل للتخفيف حتى 1:30 للتنظيف الدوري',
    ],
    specifications: { phLevel: '12.0 - 13.0', dilution: '1:10 heavy soil / 1:30 routine', color: 'Amber', fragrance: 'Low Odour', density: '1.12 g/cm³' },
    packSizes: ['20 Liters Jerrycan', '200 Liters Drum'],
    image: IMAGES[3],
  },
  {
    name: 'Essamco CIP Acid Descaler',
    nameAr: 'عصامكو مزيل ترسبات حمضي لأنظمة CIP',
    slug: 'essamco-cip-acid-descaler',
    category: 'heavy-industrial',
    brand: 'essamco',
    description:
      'Food-safe acid descaler for clean-in-place circuits, removing milk stone, scale and beer stone from tanks, pipework and heat exchangers.',
    descriptionAr:
      'مزيل ترسبات حمضي آمن للاستخدام الغذائي في أنظمة التنظيف الموضعي CIP، يزيل ترسبات الألبان والكلس في الخزانات والمواسير والمبادلات الحرارية.',
    features: [
      'Removes scale and milk stone from stainless circuits',
      'Formulated for CIP circulation and soak cycles',
      'Rinses clear with no odour carry-over',
      'Supplied with a titration kit for strength checks',
    ],
    featuresAr: [
      'يزيل الكلس وترسبات الألبان من الدوائر المصنوعة من الصلب',
      'مصمم لدورات التدوير والنقع في أنظمة CIP',
      'يُشطف بالكامل دون انتقال روائح',
      'مزوّد بطقم معايرة لفحص التركيز',
    ],
    specifications: { phLevel: '1.5 - 2.5', dilution: '1:20 to 1:50 circulation', color: 'Clear', fragrance: 'Mild Acid', density: '1.08 g/cm³' },
    packSizes: ['20 Liters Jerrycan', '200 Liters Drum', '1000 Liters IBC'],
    image: IMAGES[6],
  },
  {
    name: 'Essamco Rust & Oxide Remover',
    nameAr: 'عصامكو مزيل الصدأ وأكاسيد المعادن',
    slug: 'essamco-rust-oxide-remover',
    category: 'heavy-industrial',
    brand: 'essamco',
    description:
      'Gel acid remover for rust bleed on stainless steel, tiles and concrete, staying where it is applied instead of running down vertical surfaces.',
    descriptionAr:
      'مزيل صدأ هلامي لآثار الصدأ على الصلب المقاوم للصدأ والسيراميك والخرسانة، يبقى في مكان وضعه بدلاً من السيلان على الأسطح الرأسية.',
    features: [
      'Gel clings to vertical surfaces',
      'Removes rust bleed and oxide staining',
      'Rinses to bare metal without etching when timed correctly',
      'Includes an application brush in every canister',
    ],
    featuresAr: [
      'هلام يلتصق بالأسطح الرأسية',
      'يزيل آثار الصدأ وبقع الأكاسيد',
      'يُشطف ويترك المعدن نظيفاً دون تنقير عند الالتزام بالزمن',
      'مزوّد بفرشاة دهان مع كل عبوة',
    ],
    specifications: { phLevel: '1.0 - 2.0', dilution: 'Ready to use', color: 'Amber Gel', fragrance: 'Mild Acid', density: '1.15 g/cm³' },
    packSizes: ['4 Liters Canister', '20 Liters Jerrycan'],
    image: IMAGES[6],
  },
];

const demoInquiries = [
  {
    fullName: 'Hala Mansour',
    email: 'purchasing@nileplazahotels.com',
    phone: '+20 100 442 8817',
    company: 'Nile Plaza Hotels',
    productName: 'Essamco Floor Cleaner Concentrate',
    quantityNeeded: '400 Liters per month',
    message: 'We are reviewing housekeeping suppliers for three properties. Could you send pricing for the floor cleaner and washroom sanitiser on a monthly schedule?',
    status: 'quoted',
  },
  {
    fullName: 'Karim El Sayed',
    email: 'k.elsayed@deltafoods.com',
    phone: '+20 122 731 4409',
    company: 'Delta Foods Industries',
    productName: 'Essamco CIP Acid Descaler',
    quantityNeeded: '2 x 200 Liters',
    message: 'Our CIP circuit is scaling faster than expected. We need a descaler that is safe for stainless and comes with a titration kit.',
    status: 'contacted',
  },
  {
    fullName: 'Dr. Nourhan Adel',
    email: 'infection.control@clearcare-hospitals.com',
    phone: '+20 111 206 7734',
    company: 'ClearCare Hospitals',
    productName: 'Essamco Chlorine Disinfectant 5%',
    quantityNeeded: 'Monthly contract',
    message: 'Infection control is evaluating surface disinfectants. Please share the dilution chart and the batch analysis certificate.',
    status: 'pending',
  },
  {
    fullName: 'Mostafa Rashed',
    email: 'operations@cairomotorservice.com',
    phone: '+20 106 918 3320',
    company: 'Cairo Motor Service',
    productName: 'Power 3 Ceramic Gloss Car Shampoo',
    quantityNeeded: '6 x 20 Liters',
    message: 'We run a detailing bay and go through shampoo quickly. What is the price at 20 liter jerrycans, and does it work in a foam lance?',
    status: 'completed',
  },
  {
    fullName: 'Yasmin Fahmy',
    email: 'facilities@aswangroup.com',
    phone: '+20 128 440 5512',
    company: 'Aswan Facilities Group',
    productName: 'Essamco Washroom Sanitiser & Odour Control',
    quantityNeeded: '300 Liters',
    message: 'We manage 14 office buildings. Looking for a washroom product with a dosing cap and a fixed monthly delivery.',
    status: 'quoted',
  },
  {
    fullName: 'Omar Shalaby',
    email: 'omar.shalaby@mediterraneo-laundry.com',
    phone: '+20 100 337 2265',
    company: 'Mediterraneo Laundry',
    productName: 'Essamco Laundry Destainer & Oxygen Bleach',
    quantityNeeded: '25 kg per week',
    message: 'We process hotel linen and struggle with tea and wine stains on white towels. Does the destainer work at 60 degrees?',
    status: 'contacted',
  },
  {
    fullName: 'Salma Nabil',
    email: 'procurement@greenfield-schools.edu.eg',
    phone: '+20 115 620 9931',
    company: 'Greenfield Schools',
    productName: 'Savon Foaming Hand Soap Refill',
    quantityNeeded: '40 x 5 Liters',
    message: 'We are stocking washrooms for the new term and need a refill that fits our existing wall dispensers.',
    status: 'pending',
  },
  {
    fullName: 'Ahmed Zaki',
    email: 'az@zaki-metalworks.com',
    phone: '+20 109 884 1170',
    company: 'Zaki Metalworks',
    productName: 'Bauer Workshop Floor Scrubber',
    quantityNeeded: '2 x 200 Liters',
    message: 'Our workshop floor is concrete with years of oil in it. We need something a scrubber-dryer can use without foaming over.',
    status: 'completed',
  },
  {
    fullName: 'Mariam Hosny',
    email: 'm.hosny@oasisresorts.com',
    phone: '+20 100 775 6618',
    company: 'Oasis Resorts',
    productName: 'Whiff Linen & Fabric Freshener',
    quantityNeeded: 'Sample first',
    message: 'Could we receive samples of the guest room fragrances before choosing one for 120 rooms?',
    status: 'contacted',
  },
  {
    fullName: 'Tarek Sabry',
    email: 't.sabry@niletextiles.com',
    phone: '+20 122 508 7743',
    company: 'Nile Textiles',
    productName: 'Essamco Sour Neutraliser',
    quantityNeeded: '400 Liters per month',
    message: 'We are seeing yellowing on white linen after storage. Our laundry consultant suggested an acid rinse stage.',
    status: 'pending',
  },
];

async function seedDemo() {
  await connectDB();

  const categoryCount = await Category.countDocuments();
  const brandCount = await Brand.countDocuments();
  if (categoryCount === 0 || brandCount === 0) {
    console.error('[Demo] Run `npm run seed` first: categories and brands are missing.');
    await mongoose.connection.close();
    process.exit(1);
  }

  console.log('[Demo] Upserting products...');
  for (const product of products) {
    await Product.findOneAndUpdate(
      { slug: product.slug },
      { $set: product },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
  }
  const totalProducts = await Product.countDocuments();
  console.log(`[Demo] Products in catalogue: ${totalProducts}`);

  console.log('[Demo] Writing site content...');
  const brands = await Brand.find().sort({ order: 1 }).lean();
  const brandItems = brands.map((b) => ({
    name: b.name,
    nameAr: b.nameAr,
    slug: b.slug,
    image: b.logo || '/images/brands/logo-essamco.png',
  }));

  const content = (await SiteContent.findOne({ key: 'homepage' })) || new SiteContent({ key: 'homepage' });

  content.stats = {
    ...(content.stats?.toObject?.() || {}),
    founded: '1997',
    foundedLabel: 'Founded',
    foundedLabelAr: 'سنة التأسيس',
    years: '+25',
    yearsLabel: 'Years',
    yearsLabelAr: 'عاماً',
    categories: String(categoryCount),
    categoriesLabel: 'Categories',
    categoriesLabelAr: 'تصنيفات',
    metrics: [
      { value: '1997', label: 'Founded', labelAr: 'سنة التأسيس' },
      { value: '+25', label: 'Years', labelAr: 'عاماً' },
      { value: String(categoryCount), label: 'Categories', labelAr: 'تصنيفات' },
    ],
  };
  content.markModified('stats');

  content.brands = brandItems;
  content.markModified('brands');

  content.institutional = {
    ...(content.institutional?.toObject?.() || {}),
    title: 'Institutional Solutions',
    titleAr: 'الحلول المؤسسية',
    subtitle: 'Bulk supply, custom packaging and documentation for schools, hospitals and industry.',
    subtitleAr: 'توريد بالجملة، تعبئة مخصصة وتوثيق للمدارس والمستشفيات والقطاع الصناعي.',
    cards: [
      {
        slug: 'bulk-contracts',
        title: 'Bulk Contracts & Institutional Supply',
        titleAr: 'عقود التوريد بالجملة للمؤسسات',
        shortDescription: 'Scheduled bulk supply for hospitals, hotel groups, schools and factories, with fixed pricing and delivery windows.',
        shortDescriptionAr: 'توريد دوري بالجملة للمستشفيات ومجموعات الفنادق والمدارس والمصانع، بأسعار ثابتة ومواعيد تسليم محددة.',
        description:
          'Annual and quarterly supply agreements with fixed pricing, scheduled deliveries and a named account contact, so procurement does not have to re-quote every month.',
        descriptionAr:
          'اتفاقيات توريد سنوية وربع سنوية بأسعار ثابتة ومواعيد تسليم مجدولة ومسؤول حساب محدد، حتى لا تحتاج إدارة المشتريات لإعادة التسعير كل شهر.',
        image: '/images/showcase/bulk_contracts.png',
        badge: 'Annual contracts',
        badgeAr: 'عقود سنوية',
        features: [
          'Scheduled monthly and quarterly deliveries',
          'Volume tiers agreed up front, not renegotiated per order',
          'Named account contact for reorders',
          'Batch certificates supplied with every shipment',
        ],
        featuresAr: [
          'تسليمات شهرية وربع سنوية مجدولة',
          'شرائح كمية متفق عليها مسبقاً دون إعادة تفاوض على كل طلب',
          'مسؤول حساب محدد لإعادة الطلب',
          'شهادات فحص لكل دفعة مع كل شحنة',
        ],
      },
      {
        slug: 'custom-packaging',
        title: 'Custom Packaging & Volume Sizes',
        titleAr: 'التعبئة المخصصة والأحجام المختلفة',
        shortDescription: 'From 1 liter dispensers to 1000 liter IBC totes, chosen to fit your dosing and storage.',
        shortDescriptionAr: 'من عبوات 1 لتر إلى خزانات 1000 لتر، بما يناسب نظام التخفيف والتخزين لديك.',
        description:
          'Packaging chosen around how a site actually doses and stores product: wall dispensers in washrooms, jerrycans in kitchens, drums and IBC totes in plant rooms.',
        descriptionAr:
          'تعبئة تُختار حسب طريقة التخفيف والتخزين الفعلية في الموقع: موزعات جدارية في دورات المياه، جراكن في المطابخ، براميل وخزانات IBC في غرف المعدات.',
        image: '/images/showcase/custom_packaging.png',
        badge: 'Flexible sizes',
        badgeAr: 'أحجام مرنة',
        features: [
          '1L, 4L, 20L, 200L and 1000L formats',
          'Bilingual labels with dilution charts',
          'Vented caps and tamper evidence for transport',
          'Compatible with wall-mounted dosing dispensers',
        ],
        featuresAr: [
          'أحجام 1 و4 و20 و200 و1000 لتر',
          'ملصقات ثنائية اللغة بجداول تخفيف واضحة',
          'أغطية بتهوية وأختام أمان للنقل',
          'متوافقة مع موزعات التخفيف الجدارية',
        ],
      },
      {
        slug: 'safety-sheets',
        title: 'Safety Data Sheets & Documentation',
        titleAr: 'صحائف بيانات السلامة والتوثيق الفني',
        shortDescription: 'GHS safety data sheets, dilution charts and batch certificates for your compliance file.',
        shortDescriptionAr: 'صحائف سلامة متوافقة مع GHS وجداول تخفيف وشهادات دفعات لملف الالتزام لديك.',
        description:
          'Every institutional order can ship with the documentation a compliance file needs: GHS safety data sheets, a dilution chart per product and a batch certificate for the shipment.',
        descriptionAr:
          'كل طلب مؤسسي يمكن أن يُشحن مع المستندات التي يحتاجها ملف الالتزام: صحائف سلامة متوافقة مع GHS، وجدول تخفيف لكل منتج، وشهادة دفعة للشحنة.',
        image: '/images/showcase/safety_sheets.png',
        badge: 'Documented',
        badgeAr: 'موثّق',
        features: [
          '16-section GHS safety data sheets',
          'Dilution chart for every product supplied',
          'Batch certificate with each shipment',
          'Site briefing for housekeeping teams on request',
        ],
        featuresAr: [
          'صحائف سلامة من 16 قسماً وفق GHS',
          'جدول تخفيف لكل منتج مورَّد',
          'شهادة دفعة مع كل شحنة',
          'جلسة تعريفية لفرق النظافة عند الطلب',
        ],
      },
    ],
  };
  content.markModified('institutional');

  content.privateLabel = {
    ...(content.privateLabel?.toObject?.() || {}),
    title: 'Private Label',
    titleAr: 'التصنيع للغير',
    subtitle: 'From formulation to final packaging, we bring the same manufacturing standards to your private label line.',
    subtitleAr: 'من التركيبة إلى التعبئة النهائية، نطبق نفس معايير التصنيع على خط علامتك التجارية.',
    cards: [
      {
        slug: 'custom-formulation',
        title: 'Custom Chemical Formulation',
        titleAr: 'تطوير التركيبات الكيميائية',
        shortDescription: 'A formulation built around your brief, tested on your surfaces, fabrics or water hardness.',
        shortDescriptionAr: 'تركيبة تُبنى حول متطلباتك وتُختبر على أسطحك أو أقمشتك أو درجة عسرة المياه لديك.',
        description:
          'We start from your brief and your site conditions: the surfaces being cleaned, the water hardness, the dosing equipment already installed. Samples come before any production run.',
        descriptionAr:
          'نبدأ من متطلباتك وظروف موقعك: الأسطح التي تُنظف، وعسرة المياه، ومعدات التخفيف الموجودة. العينات تأتي قبل أي دفعة إنتاج.',
        image: '/images/showcase/custom_formulation.png',
        badge: 'Sample first',
        badgeAr: 'عينة أولاً',
        features: [
          'Brief, then bench sample, then production',
          'Tested against your water hardness and surfaces',
          'Stability checked before the first production run',
        ],
        featuresAr: [
          'متطلبات، ثم عينة معملية، ثم إنتاج',
          'تُختبر على عسرة المياه والأسطح الخاصة بك',
          'فحص ثبات التركيبة قبل أول دفعة إنتاج',
        ],
      },
      {
        slug: 'your-brand-our-manufacturing',
        title: 'Your Branding, Our Manufacturing',
        titleAr: 'علامتك التجارية وتصنيعنا',
        shortDescription: 'Your label, your bottle, filled and packed to the same standard as our own brands.',
        shortDescriptionAr: 'ملصقك وعبوتك، تُعبأ وتُغلف بنفس المعايير المطبقة على علاماتنا التجارية.',
        description:
          'We fill under your label on the same lines that produce our own brands, with the same batch records and the same quality checks.',
        descriptionAr:
          'نعبئ تحت ملصقك على نفس الخطوط التي تنتج علاماتنا التجارية، بنفس سجلات الدفعات ونفس فحوصات الجودة.',
        image: '/images/showcase/branding_manufacturing.png',
        badge: 'Your label',
        badgeAr: 'ملصقك',
        features: [
          'Label artwork checked before the run',
          'Bilingual labels printed to Egyptian regulations',
          'Batch records kept for each production run',
        ],
        featuresAr: [
          'مراجعة تصميم الملصق قبل التشغيل',
          'ملصقات ثنائية اللغة مطابقة للاشتراطات المصرية',
          'سجلات دفعات محفوظة لكل عملية إنتاج',
        ],
      },
      {
        slug: 'minimum-order-quantities',
        title: 'Flexible Minimum Order Quantities',
        titleAr: 'حدود كمية مرنة',
        shortDescription: 'Start at a trial run and scale to pallet volumes once the product is proven.',
        shortDescriptionAr: 'ابدأ بدفعة تجريبية ثم انتقل إلى كميات البالِت بعد إثبات المنتج.',
        description:
          'A first run can be sized to test the market without committing to a full pallet, and the price steps down as volumes grow.',
        descriptionAr:
          'يمكن أن تكون الدفعة الأولى بحجم يسمح باختبار السوق دون الالتزام ببالِت كامل، وينخفض السعر مع زيادة الكميات.',
        image: '/images/showcase/min_order_quantities.png',
        badge: 'Trial runs',
        badgeAr: 'دفعات تجريبية',
        features: [
          'Trial batch before a full pallet commitment',
          'Price tiers agreed in the quote',
          'Repeat runs scheduled to your stock cycle',
        ],
        featuresAr: [
          'دفعة تجريبية قبل الالتزام ببالِت كامل',
          'شرائح سعرية متفق عليها في عرض السعر',
          'دفعات متكررة تُجدول حسب دورة المخزون لديك',
        ],
      },
    ],
  };
  content.markModified('privateLabel');

  content.whyChooseUs = {
    ...(content.whyChooseUs?.toObject?.() || {}),
    title: 'Why Choose Us',
    titleAr: 'لماذا تختارنا',
    subtitle: 'Built to Deliver More Than Just Products',
    subtitleAr: 'نبني شراكة تتجاوز حدود المنتج',
    points: [
      {
        title: '25+ Years of Experience',
        titleAr: 'أكثر من 25 عاماً من الخبرة',
        desc: 'Decades of hands-on expertise in chemical manufacturing, continuously evolving with the needs of our partners.',
        descAr: 'عقود من الخبرة العملية في التصنيع الكيميائي، نتطور باستمرار مع احتياجات شركائنا.',
      },
      {
        title: 'Certified Quality Systems',
        titleAr: 'أنظمة جودة معتمدة',
        desc: 'Our quality, environmental, and occupational health & safety systems are certified to ISO 9001, ISO 14001, and ISO 45001.',
        descAr: 'أنظمة الجودة والبيئة والسلامة والصحة المهنية لدينا معتمدة وفق ISO 9001 وISO 14001 وISO 45001.',
      },
      {
        title: 'Full Manufacturing Control',
        titleAr: 'تحكم كامل في التصنيع',
        desc: 'From raw material testing and formulation to production and final quality control, we maintain control across the entire process.',
        descAr: 'من فحص المواد الخام والتركيب حتى الإنتاج ومراقبة الجودة النهائية، نتحكم في العملية بالكامل.',
      },
      {
        title: 'Reliable Partnership',
        titleAr: 'شراكة يمكن الاعتماد عليها',
        desc: 'Consistent quality, transparent pricing, and on-time delivery — the foundations our partners have relied on since 1997.',
        descAr: 'جودة ثابتة وتسعير شفاف وتسليم في الموعد، وهي الأسس التي يعتمد عليها شركاؤنا منذ 1997.',
      },
    ],
  };
  content.markModified('whyChooseUs');

  content.partnershipCta = {
    ...(content.partnershipCta?.toObject?.() || {}),
    title: 'Ready to discuss a supply partnership',
    titleAr: 'جاهز لمناقشة شراكة توريد',
    subtitle: "Have a project in mind? We're ready to help.",
    subtitleAr: 'هل لديك مشروع في ذهنك؟ نحن مستعدون للمساعدة.',
    btnText: 'Contact Us',
    btnTextAr: 'تواصل معنا',
  };
  content.markModified('partnershipCta');

  content.footerSettings = {
    ...(content.footerSettings?.toObject?.() || {}),
    tagline: 'Manufacturing trusted chemical solutions since 1997.',
    taglineAr: 'تصنيع حلول كيميائية موثوقة منذ عام 1997.',
    copyright: '© 2026 Essamco. All rights reserved.',
    copyrightAr: '© 2026 عصامكو. جميع الحقوق محفوظة.',
  };
  content.markModified('footerSettings');

  await content.save();
  console.log('[Demo] Site content written.');

  console.log('[Demo] Replacing demo enquiries...');
  const emails = demoInquiries.map((i) => i.email);
  await Inquiry.deleteMany({ email: { $in: emails } });
  await Inquiry.insertMany(demoInquiries);
  const totalInquiries = await Inquiry.countDocuments();
  console.log(`[Demo] Enquiries in the inbox: ${totalInquiries}`);

  console.log('[Demo] Done.');
  await mongoose.connection.close();
  process.exit(0);
}

seedDemo().catch(async (err) => {
  console.error('[Demo] Failed:', err.message);
  await mongoose.connection.close().catch(() => {});
  process.exit(1);
});
