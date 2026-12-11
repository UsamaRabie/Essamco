require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Brand = require('./models/Brand');
const Product = require('./models/Product');
const Inquiry = require('./models/Inquiry');
const Admin = require('./models/Admin');

const categories = [
  {
    name: 'Home Care',
    nameAr: 'العناية المنزلية',
    slug: 'home-care',
    description: 'Everyday soaps, dishwashing liquids and floor care for the home.',
    descriptionAr: 'صابون سائل يومي وسوائل غسيل الأطباق والعناية بالأرضيات للمنزل.',
    icon: 'Home',
    image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957454/xvwtijrmhhtlgbgo62nl.jpg',
    order: 1,
  },
  {
    name: 'Laundry Care',
    nameAr: 'العناية بالغسيل',
    slug: 'laundry-care',
    description: 'Detergents, stain removers and softeners for hand and machine washing.',
    descriptionAr: 'منظفات ومزيلات بقع ومنعمات للغسيل اليدوي والآلي.',
    icon: 'Shirt',
    image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957455/sfvmjgn4n5gzutemea5x.jpg',
    order: 2,
  },
  {
    name: 'Surface Care',
    nameAr: 'العناية بالأسطح',
    slug: 'surface-care',
    description: 'Floor fresheners, glass cleaners and air fresheners for every room.',
    descriptionAr: 'معطرات أرضيات ومنظفات زجاج ومعطرات جو لكل غرفة.',
    icon: 'Spray',
    image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957456/vejzigdylosxyvqiqhur.jpg',
    order: 3,
  },
  {
    name: 'Disinfection & Hygiene',
    nameAr: 'التطهير والنظافة',
    slug: 'disinfection-hygiene',
    description: 'Chlorine and quaternary disinfectants for clinics, kitchens and washrooms.',
    descriptionAr: 'مطهرات كلور وأمونيوم رباعي للعيادات والمطابخ والحمامات.',
    icon: 'Shield',
    image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957454/xfdsecsusxjwxkbu7bbh.jpg',
    order: 4,
  },
  {
    name: 'Soap Noodles & Semi-Finished',
    nameAr: 'نودلز الصابون والمنتجات نصف المصنعة',
    slug: 'soap-noodles',
    description: 'Bases and concentrates for private label production and repackaging.',
    descriptionAr: 'قواعد ومركزات لإنتاج العلامة الخاصة وإعادة التعبئة.',
    icon: 'Layers',
    image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957455/ktdeaqr1wymxb4lr8dmr.jpg',
    order: 5,
  },
  {
    name: 'Car Care',
    nameAr: 'العناية بالسيارات',
    slug: 'car-care',
    description: 'Car shampoos, dressings and wheel cleaners for wash bays and workshops.',
    descriptionAr: 'شامبوهات سيارات وملمعات ومنظفات عجلات لصالات الغسيل والورش.',
    icon: 'Car',
    image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957453/xy2u5mxgejtrv2cz7upw.jpg',
    order: 6,
  },
];

const brands = [
  {
    name: 'Brillant',
    nameAr: 'بريليانت',
    slug: 'brillant',
    tagline: 'Colour safe cleaning for clothes and surfaces',
    taglineAr: 'تنظيف آمن على الألوان للملابس والأسطح',
    logo: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/rymthyi4ab7webrgrc4s.jpg',
    description: 'Brillant covers stain removers, glass cleaners, multipurpose liquids and perfumed hand wash.',
    descriptionAr: 'بريليانت تشمل مزيلات البقع ومنظفات الزجاج والسوائل متعددة الاستخدامات وصابون الأيدي المعطر.',
    color: '#1f3161',
    order: 1,
  },
  {
    name: 'SaVon',
    nameAr: 'سافون',
    slug: 'savon',
    tagline: 'Gentle hand care for every washroom',
    taglineAr: 'عناية لطيفة باليدين لكل حمام',
    logo: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957452/crucn98tkl1dhl1lkgp0.jpg',
    description: 'SaVon makes foaming hand soaps and refills for hotels, offices and hospitals.',
    descriptionAr: 'سافون تنتج صابون الأيدي الرغوي وعبوات إعادة التعبئة للفنادق والمكاتب والمستشفيات.',
    color: '#4b5563',
    order: 2,
  },
  {
    name: 'Whiff',
    nameAr: 'ويف',
    slug: 'whiff',
    tagline: 'Scents that stay in the room',
    taglineAr: 'عطور تدوم في المكان',
    logo: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957452/eevypzrq8wok3rnenfj4.jpg',
    description: 'Whiff produces air fresheners, fabric fresheners and scented conditioners.',
    descriptionAr: 'ويف تنتج معطرات الجو ومعطرات الأقمشة ومنعمات بروائح تدوم.',
    color: '#6b7280',
    order: 3,
  },
  {
    name: 'Power 3',
    nameAr: 'باور 3',
    slug: 'power',
    tagline: 'The everyday workhorse for home and workshop',
    taglineAr: 'العلامة اليومية للمنزل والورشة',
    logo: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957451/im76pledzvvctx93d5xi.jpg',
    description: 'Power 3 covers liquid soaps, dishwashing, floor fresheners, chlorine and car care.',
    descriptionAr: 'باور 3 تشمل الصابون السائل وغسيل الأطباق ومعطرات الأرضيات والكلور والعناية بالسيارات.',
    color: '#1f3161',
    order: 4,
  },
];

// The catalogue lives in one place so `npm run seed` alone produces a working shop.
const products = require('./seed-products');

const sampleInquiries = [
  {
    fullName: 'Mohamed El-Sayed',
    email: 'm.elsayed@cairologistics.eg',
    phone: '+20 100 123 4567',
    company: 'Cairo Logistics Fleet',
    productName: 'Power 3 Hyper Foam Snow Shampoo',
    quantityNeeded: '50 x 20L Jerrycans per month',
    message: 'We operate a commercial transport fleet of 120 trucks. Need a monthly quote with delivery to 10th of Ramadan city.',
    status: 'pending',
  },
  {
    fullName: 'Dr. Tarek Mansour',
    email: 'tarek.mansour@alnoorhospital.com',
    phone: '+20 111 987 6543',
    company: 'Al-Noor Specialized Hospital',
    productName: 'Essamco Ultra Sanitize - Hospital Grade Disinfectant',
    quantityNeeded: '100 x 20L Jerrycans',
    message: 'Requesting wholesale pricing and MSDS technical approval sheets for our annual infection control tender.',
    status: 'quoted',
  },
];

async function seedDatabase() {
  try {
    const primaryUri = process.env.MONGODB_URI;
    const localUri = process.env.LOCAL_MONGODB_URI || 'mongodb://127.0.0.1:27017/essamco';
    let connected = false;

    try {
      console.log(`[Seed] Connecting to MongoDB Atlas: ${primaryUri.replace(/:[^:]*@/, ':****@')}`);
      await mongoose.connect(primaryUri, { serverSelectionTimeoutMS: 4000 });
      console.log('[Seed] Connected to Atlas successfully.');
      connected = true;
    } catch (atlasErr) {
      console.warn(`[Seed Warning] Atlas connection failed (${atlasErr.message.substring(0, 80)}...).`);
      console.log(`[Seed] Connecting to local MongoDB: ${localUri}`);
      await mongoose.connect(localUri, { serverSelectionTimeoutMS: 4000 });
      console.log('[Seed] Connected to local MongoDB successfully.');
      connected = true;
    }

    // Clear existing collections
    console.log('[Seed] Clearing existing collections...');
    await Category.deleteMany({});
    await Brand.deleteMany({});
    await Product.deleteMany({});
    await Inquiry.deleteMany({});
    await Admin.deleteMany({});

    // Create Default Admin Account
    console.log('[Seed] Creating default admin account...');
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@essamco.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Essamco@2026';
    const adminName = process.env.ADMIN_NAME || 'Essamco Superadmin';
    const admin = await Admin.create({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'superadmin',
    });
    console.log(`[Seed] Admin created: ${admin.email}`);

    // Insert Categories
    console.log('[Seed] Inserting categories...');
    const insertedCategories = await Category.insertMany(categories);
    console.log(`[Seed] Inserted ${insertedCategories.length} categories.`);

    // Insert Brands
    console.log('[Seed] Inserting brands...');
    const insertedBrands = await Brand.insertMany(brands);
    console.log(`[Seed] Inserted ${insertedBrands.length} brands.`);

    // Site content: every string and image the public pages render, so a fresh
    // install is editable from the dashboard without running the demo seed.
    console.log('[Seed] Writing site content...');
    const { writeSiteContent } = require('./seed-content');
    await writeSiteContent(
      insertedBrands.map((b) => ({ name: b.name, nameAr: b.nameAr, slug: b.slug, image: b.logo || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957439/gv1hiymzabdprz7akdpb.png' }))
    );
    console.log('[Seed] Site content written.');

    // Insert Products
    console.log('[Seed] Inserting products...');
    const insertedProducts = await Product.insertMany(products);
    console.log(`[Seed] Inserted ${insertedProducts.length} products.`);

    // Insert Sample Inquiries
    console.log('[Seed] Inserting sample customer inquiries...');
    const insertedInquiries = await Inquiry.insertMany(sampleInquiries);
    console.log(`[Seed] Inserted ${insertedInquiries.length} sample inquiries.`);

    console.log('----------------------------------------------------');
    console.log('✅ Essamco Database Seeded Successfully to MongoDB Atlas!');
    console.log('----------------------------------------------------');
  } catch (error) {
    console.error('[Seed Error]:', error);
  } finally {
    await mongoose.connection.close();
    console.log('[Seed] Database connection closed.');
    process.exit(0);
  }
}

seedDatabase();
