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

const products = require('./seed-products');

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

  content.infoPages = [
    {
      slug: 'packaging',
      title: 'Packaging & Private Label Formats',
      titleAr: 'التعبئة وأشكال التصنيع للغير',
      intro:
        'Every product leaves the factory in a container that suits how it will be used: a trigger bottle for spot work, a jerrycan for a wash bay, a drum for a production line. These are the formats we stock and the ones we tool for.',
      introAr:
        'كل منتج يخرج من المصنع في عبوة تناسب طريقة استخدامه: بخاخ للعمل الموضعي، وجالون لصالة الغسيل، وبرميل لخط إنتاج. هذه هي الأشكال المتوفرة لدينا وتلك التي نصمم لها.',
      image: '/images/ref/private-label/moq.jpg',
      sections: [
        { title: 'Stock formats', titleAr: 'الأشكال الجاهزة', body: 'Trigger sprays at 500 ml and 1 L, bottles at 1 L and 4 L, jerrycans at 20 L and drums at 200 L, plus 25 kg sacks and one tonne bulk bags for powders.', bodyAr: 'بخاخات 500 مل و1 لتر، عبوات 1 لتر و4 لتر، جالونات 20 لتر وبراميل 200 لتر، وشكائر 25 كجم وأكياس طن للمساحيق.' },
        { title: 'Custom tooling', titleAr: 'قوالب مخصصة', body: 'We tool for bottle shapes, closure types and label layouts when the volume justifies it, usually from 5,000 units per run.', bodyAr: 'نصنع قوالب لأشكال العبوات وأنواع الأغطية وتخطيط الملصقات عندما يبرر الحجم ذلك، عادة من 5,000 وحدة للدفعة.' },
        { title: 'Documentation', titleAr: 'المستندات', body: 'Every batch ships with a certificate of analysis, and safety data sheets are provided in Arabic and English for the full range.', bodyAr: 'كل دفعة تُشحن بشهادة تحليل، وتُقدم صحائف بيانات السلامة بالعربية والإنجليزية لكل المنتجات.' },
      ],
    },
    {
      slug: 'faq',
      title: 'Frequently Asked Questions',
      titleAr: 'الأسئلة الشائعة',
      intro: 'The questions our sales desk answers most often about ordering, minimums, delivery and private label.',
      introAr: 'أكثر ما يسأل عنه مكتب المبيعات حول الطلب والحد الأدنى والتسليم والتصنيع للغير.',
      image: '/images/ref/institutional/safety-docs.jpg',
      sections: [
        { title: 'What is the minimum order?', titleAr: 'ما هو الحد الأدنى للطلب؟', body: 'One pallet for stock products, which is around 24 jerrycans or 12 drums depending on the pack. Private label runs start at 5,000 units.', bodyAr: 'طبليه واحدة للمنتجات الجاهزة، أي نحو 24 جالوناً أو 12 برميلاً حسب العبوة. أما التصنيع للغير فيبدأ من 5,000 وحدة.' },
        { title: 'How long does delivery take?', titleAr: 'كم يستغرق التسليم؟', body: 'Stock orders leave the factory within three working days. Production runs take two to three weeks depending on the pack and the label.', bodyAr: 'طلبات المخزون تخرج من المصنع خلال ثلاثة أيام عمل. دفعات الإنتاج تستغرق من أسبوعين إلى ثلاثة حسب العبوة والملصق.' },
        { title: 'Can you produce under our brand?', titleAr: 'هل تنتجون تحت علامتنا التجارية؟', body: 'Yes. We formulate, fill and label under your brand, and the formulation stays yours for the life of the agreement.', bodyAr: 'نعم. نصمم التركيبة ونعبئ ونلصق باسم علامتك، وتبقى التركيبة ملكك طوال مدة الاتفاق.' },
        { title: 'Do you supply safety data sheets?', titleAr: 'هل توفرون صحائف بيانات السلامة؟', body: 'Every product ships with an SDS in Arabic and English, and a certificate of analysis per batch.', bodyAr: 'كل منتج يُشحن مع صحيفة بيانات سلامة بالعربية والإنجليزية، وشهادة تحليل لكل دفعة.' },
      ],
    },
    {
      slug: 'blog',
      title: 'Notes from the Factory',
      titleAr: 'ملاحظات من المصنع',
      intro: 'Short pieces on dilution, dosing and getting more out of a drum than the label promises.',
      introAr: 'مقالات قصيرة عن التخفيف والجرعات وكيف تحصل على أكثر مما يعد به الملصق.',
      image: '/images/ref/hero/plant.jpg',
      sections: [
        { title: 'Dilution is the cheapest saving in the building', titleAr: 'التخفيف أرخص وسيلة توفير في المبنى', body: 'A dosing station that holds the ratio within five percent usually saves more in a month than switching supplier does in a year. Most overuse comes from hand pouring.', bodyAr: 'محطة جرعات تحافظ على النسبة في حدود خمسة بالمئة توفر في شهر أكثر مما يوفره تغيير المورد في سنة. أغلب الاستهلاك الزائد يأتي من الصب اليدوي.' },
        { title: 'What a certificate of analysis actually tells you', titleAr: 'ما تخبرك به شهادة التحليل فعلاً', body: 'It is a record of the batch you received, not a promise about the next one. Ask for the batch number on the drum to match it.', bodyAr: 'هي سجل للدفعة التي استلمتها، وليست وعداً عن الدفعة القادمة. اطلب رقم الدفعة على البرميل لمطابقتها.' },
        { title: 'Storage that keeps a drum usable to the last litre', titleAr: 'تخزين يبقي البرميل صالحاً حتى آخر لتر', body: 'Out of direct sun, off a concrete floor, lid closed and labelled with the opening date. A drum stored on its side in the sun loses its fragrance first.', bodyAr: 'بعيداً عن الشمس المباشرة، وعلى رف لا على الأرض، والغطاء مغلق ومكتوب عليه تاريخ الفتح. البرميل المخزن على جانبه في الشمس يفقد عطره أولاً.' },
      ],
    },
    {
      slug: 'careers',
      title: 'Work at Essamco',
      titleAr: 'اعمل في عصامكو',
      intro: 'We hire chemists, production operators and sales engineers from the Fayoum area and further afield.',
      introAr: 'نوظف كيميائيين ومشغلي إنتاج ومهندسي مبيعات من منطقة الفيوم وخارجها.',
      image: '/images/ref/institutional/bulk-packaging.jpg',
      sections: [
        { title: 'Production operator', titleAr: 'مشغل إنتاج', body: 'Filling and packaging lines, three shifts. Experience with liquid filling is useful but we train.', bodyAr: 'خطوط التعبئة والتغليف، ثلاث ورديات. الخبرة في تعبئة السوائل مفيدة ونوفر التدريب.' },
        { title: 'Laboratory chemist', titleAr: 'كيميائي مختبر', body: 'Formulation and quality control. A chemistry degree and two years in detergents or disinfectants.', bodyAr: 'التركيب ومراقبة الجودة. بكالوريوس كيمياء وسنتان في المنظفات أو المطهرات.' },
        { title: 'Sales engineer, Delta', titleAr: 'مهندس مبيعات، الدلتا', body: 'Field visits to laundries, hotels and factories, with a company car. Arabic and English required.', bodyAr: 'زيارات ميدانية للمغاسل والفنادق والمصانع، مع سيارة الشركة. يلزم العربية والإنجليزية.' },
      ],
    },
  ];
  content.markModified('infoPages');

  content.privateLabel = {
    ...(content.privateLabel?.toObject?.() || {}),
    heroEyebrow: 'Contract Chemical Manufacturing & OEM Bottling',
    heroEyebrowAr: 'تصنيع كيميائي وتعبئة وتغليف OEM',
    heroTitle: 'Private Label & Contract Chemical Manufacturing',
    heroTitleAr: 'خدمات التصنيع لحساب الغير (Private Label)',
    heroText: 'From chemical formulation and fragrance design to automated bottling and packaging, we bring our certified industrial production standards to your brand.',
    heroTextAr: 'من التركيبة الكيميائية الدقيقة وحتى العبوة النهائية الجاهزة للرف، نضع خبراتنا ومصانعنا الحديثة ومختبراتنا في خدمة خط إنتاجك وعلامتك التجارية.',
    breadcrumbHome: 'Home',
    breadcrumbHomeAr: 'الرئيسية',
    breadcrumbCurrent: 'Private Label & OEM',
    breadcrumbCurrentAr: 'التصنيع للغير',
    detailsButton: 'View Full Details & Photos',
    detailsButtonAr: 'عرض التفاصيل والصور',
    formSubject: 'Private Label & OEM Contract Manufacturing Inquiry',
    formSubjectAr: 'خدمات التصنيع للغير وعقود OEM',
  };
  content.markModified('privateLabel');

  content.contactPage = {
    ...(content.contactPage?.toObject?.() || {}),
    title: 'Ready to discuss a supply partnership',
    titleAr: 'جاهز لمناقشة شراكة توريد',
    subtitle: 'Have a project in mind? We\'re ready to help.',
    subtitleAr: 'هل لديك مشروع في ذهنك؟ نحن مستعدون للمساعدة.',
    homeCrumb: 'Home',
    homeCrumbAr: 'الرئيسية',
    currentCrumb: 'Contact Us',
    currentCrumbAr: 'تواصل معنا',
    phoneLabel: 'Phone',
    phoneLabelAr: 'الهاتف',
    emailLabel: 'Email',
    emailLabelAr: 'البريد الإلكتروني',
    addressLabel: 'Address',
    addressLabelAr: 'العنوان',
    nameLabel: 'Full Name',
    nameLabelAr: 'الاسم بالكامل',
    namePlaceholder: 'e.g. Ahmed Mostafa',
    namePlaceholderAr: 'مثال: أحمد مصطفى',
    emailFieldLabel: 'Email Address',
    emailFieldLabelAr: 'البريد الإلكتروني',
    emailPlaceholder: 'you@company.com',
    emailPlaceholderAr: 'you@company.com',
    phoneFieldLabel: 'Phone Number',
    phoneFieldLabelAr: 'رقم الهاتف',
    phonePlaceholder: '+20 100 000 0000',
    phonePlaceholderAr: '+20 100 000 0000',
    companyLabel: 'Company Name',
    companyLabelAr: 'اسم الشركة',
    companyPlaceholder: 'e.g. Nile Hotels Group',
    companyPlaceholderAr: 'مثال: مجموعة فنادق النيل',
    messageLabel: 'Message',
    messageLabelAr: 'رسالتك',
    messagePlaceholder: 'Tell us what you need — product type, quantity, or any details that help us prepare your quote.',
    messagePlaceholderAr: 'أخبرنا بما تحتاجه — نوع المنتج، الكمية، أو أي تفاصيل تساعدنا في تجهيز عرض السعر.',
    submitText: 'Send Request',
    submitTextAr: 'إرسال الطلب',
    successText: 'Thank you — your request has been received. Our team will get back to you shortly.',
    successTextAr: 'شكرًا لك — تم استلام طلبك وسيتواصل معك فريقنا قريبًا.',
    errorText: 'Could not send your message.',
    errorTextAr: 'تعذر إرسال الرسالة.',
    requiredText: 'Please fill in the required fields.',
    requiredTextAr: 'يرجى إكمال الحقول المطلوبة.',
  };
  content.markModified('contactPage');

  content.about = {
    ...(content.about?.toObject?.() || {}),
    title: 'Who We Are',
    titleAr: 'من نحن',
    intro:
      'Essamco — The International Company for Chemicals — is a multi-activity industrial manufacturer specializing in advanced chemical products, detergents, and industrial disinfectants. The company was founded in 1997 under Investment Incentives Law No. 8 of 1997. As the business grew, Essamco established a new production branch for powder laundry detergents, shower gel, and select personal care products. High-quality products delivered on schedule and at competitive prices remain the key factors behind the company\'s continuous growth.',
    introAr:
      'عصامكو — الشركة الدولية للكيماويات — شركة صناعية متعددة الأنشطة متخصصة في تصنيع المنتجات الكيميائية المتقدمة والمنظفات والمطهرات الصناعية. تأسست الشركة عام 1997 وفقًا لقانون الحوافز الاستثمارية رقم 8 لسنة 1997. ومع نمو الأعمال أنشأت عصامكو فرعًا إنتاجيًا جديدًا للمنظفات البودرة وغسول الجسم وبعض منتجات العناية الشخصية. وتبقى المنتجات عالية الجودة التي تُسلَّم في موعدها وبأسعار تنافسية هي العوامل الأساسية وراء النمو المستمر للشركة.',
    image: '/images/facilities/factory-tanks.jpg',
    visionEyebrow: 'our',
    visionEyebrowAr: 'رؤيتنا',
    visionTitle: 'Vision',
    visionTitleAr: 'الرؤية',
    visionText: "Continuous growth and expansion across our fields of activity remain the company's core objective.",
    visionTextAr: 'النمو والتوسع المستمر في مجالات نشاطنا يبقيان الهدف الأساسي للشركة.',
    missionEyebrow: 'our',
    missionEyebrowAr: 'رسالتنا',
    missionTitle: 'Mission',
    missionTitleAr: 'الرسالة',
    missionText: 'To be a leading company in the chemical manufacturing industry, producing innovative, advanced products of the highest quality.',
    missionTextAr: 'أن نكون شركة رائدة في صناعة الكيماويات، ننتج منتجات مبتكرة ومتقدمة بأعلى جودة.',
    standardsTitle: 'Certified Standards',
    standardsTitleAr: 'معايير معتمدة',
    standardsSubtitle: 'ISO 9001 · ISO 14001 · ISO 45001',
    standardsSubtitleAr: 'أيزو 9001 · أيزو 14001 · أيزو 45001',
    principlesTitle: 'Our Principles',
    principlesTitleAr: 'مبادئنا',
    principlesSubtitle: 'The principles that guide everything we manufacture.',
    principlesSubtitleAr: 'المبادئ التي توجه كل ما ننتجه.',
    principles: [
      { title: 'Value of the Individual', titleAr: 'قيمة الفرد', desc: 'Success happens at every level — starting with the individual, our customers, suppliers, and teams.', descAr: 'النجاح يبدأ من الفرد: موظفينا، عملائنا، موردينا وفرق العمل، في كل مستوى.' },
      { title: 'Innovation & Progress', titleAr: 'الابتكار والتقدم', desc: 'We stay ahead through flexibility and continuous modernization in how we work.', descAr: 'نتقدم بالمرونة والتحديث المستمر في طريقة عملنا.' },
      { title: 'Product Quality', titleAr: 'جودة المنتج', desc: 'Commitment to quality through function, value, durability, and availability.', descAr: 'التزام بالجودة من خلال الفعالية والقيمة والمتانة والتوافر.' },
      { title: 'Efficiency & Practicality', titleAr: 'الكفاءة والعملية', desc: 'We deliver the best solutions as a core principle and service.', descAr: 'نقدم أفضل الحلول كمبدأ أساسي وخدمة.' },
      { title: 'Ethics & Equality', titleAr: 'الأخلاق والمساواة', desc: 'We hold ourselves to ethical standards with our employees, customers, and the wider community.', descAr: 'نلتزم بالمعايير الأخلاقية مع موظفينا وعملائنا والمجتمع.' },
      { title: 'Practical, Fast Solutions', titleAr: 'حلول عملية وسريعة', desc: 'Speed and practicality guide how we move and solve problems.', descAr: 'السرعة والعملية هما دليلنا في الحركة وحل المشكلات.' },
      { title: 'Leadership', titleAr: 'الريادة', desc: 'Making our company a leader in its field.', descAr: 'أن نجعل شركتنا رائدة في مجالها.' },
      { title: 'Precision', titleAr: 'الدقة', desc: 'Discipline and accuracy in every detail, delivered exactly on time.', descAr: 'انضباط ودقة في كل تفصيل، وفي الموعد تمامًا.' },
      { title: 'Achievement & Success', titleAr: 'الإنجاز والنجاح', desc: "We've built our success on professionalism and satisfaction at every level of our work.", descAr: 'بنينا نجاحنا على الاحترافية والرضا في كل مستوى من عملنا.' },
      { title: 'Work & Dedication', titleAr: 'العمل والتفاني', desc: 'We believe the key to success is hard work and genuine effort.', descAr: 'نؤمن أن مفتاح النجاح هو العمل الجاد والجهد الصادق.' },
    ],
  };
  content.markModified('about');

  content.productDetail = {
    ...(content.productDetail?.toObject?.() || {}),
    showSpecs: true,
    showFeatures: true,
    showPackaging: true,
  };
  content.markModified('productDetail');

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
        image: '/images/ref/institutional/safety-docs.jpg',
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
        image: '/images/ref/institutional/bulk-packaging.jpg',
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
        image: '/images/ref/institutional/sds-folders.jpg',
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
        image: '/images/ref/private-label/formulation.jpg',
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
        image: '/images/ref/private-label/branding.jpg',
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
        image: '/images/ref/private-label/moq.jpg',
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

  content.hero = {
    ...(content.hero?.toObject?.() || {}),
    image: '/images/ref/hero/plant.jpg',
  };
  content.markModified('hero');

  content.retail = {
    ...(content.retail?.toObject?.() || {}),
    title: 'Retail Products',
    titleAr: 'منتجات التجزئة',
    subtitle: 'Everyday categories for home, laundry, surfaces and more.',
    subtitleAr: 'فئات يومية للمنزل والغسيل والأسطح وغيرها.',
    cards: [
      { slug: 'home-care', title: 'Home Care', titleAr: 'العناية المنزلية', image: '/images/ref/categories/home-care.jpg' },
      { slug: 'laundry-care', title: 'Laundry Care', titleAr: 'العناية بالغسيل', image: '/images/ref/categories/laundry.jpg' },
      { slug: 'surface-care', title: 'Surface Care', titleAr: 'العناية بالأسطح', image: '/images/ref/categories/surface.jpg' },
      { slug: 'disinfection-hygiene', title: 'Disinfection & Hygiene', titleAr: 'التطهير والنظافة', image: '/images/ref/categories/disinfection.jpg' },
      { slug: 'soap-noodles', title: 'Soap Noodles & Semi-Finished', titleAr: 'نودلز الصابون والمنتجات نصف المصنعة', image: '/images/ref/categories/soap-noodles.jpg' },
      { slug: 'car-care', title: 'Car Care', titleAr: 'العناية بالسيارات', image: '/images/ref/categories/car-care.jpg' },
    ],
  };
  content.markModified('retail');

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
  content.whyChooseUs.image = '/images/ref/institutional/bulk-packaging.jpg';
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
