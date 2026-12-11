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
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957447/u05vo5iuumy6uxqdaorv.jpg',
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957449/nppneez8fi4hmgeitclb.jpg',
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957448/fetsjezkkmlrxomtkrjw.jpg',
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957449/nwwtsscbbgfaqloglmc5.jpg',
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957446/mqxxu52vthefe8wrhhmp.jpg',
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957448/dkutwwuxyhx60re823bx.jpg',
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957446/nxrrpn8rm5mxzsl3lxat.jpg',
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957450/ujadzvvpfk5bqbf7kmay.jpg',
  'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957445/nzkq8onzhe8l4l3fxeje.jpg',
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
    image: b.logo || 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957439/gv1hiymzabdprz7akdpb.png',
  }));

  const { writeSiteContent } = require('./seed-content');
  await writeSiteContent(brandItems);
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
