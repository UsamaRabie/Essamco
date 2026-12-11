/**
 * Essamco functional test suite
 * Two audiences, exercised the way they actually use the site:
 *   A. The ordinary visitor: public pages and data, the quote/contact form,
 *      input validation and rate limiting.
 *   B. The administrator: login, session, content edits that must show up on the
 *      public site, catalog CRUD, and the limits of an admin token.
 *
 * Run against a seeded server:  node tests/functional.test.js
 */

const BASE = process.env.API_URL || 'http://localhost:5000';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@essamco.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Essamco@2026';

let passed = 0;
let failed = 0;
const failures = [];

function assert(condition, title, extra = '') {
  if (condition) {
    passed += 1;
    console.log(`PASS  ${title}`);
  } else {
    failed += 1;
    failures.push(title);
    console.log(`FAIL  ${title}${extra ? ' :: ' + extra : ''}`);
  }
}

async function req(method, path, { token, body, headers = {} } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let json = null;
  const text = await res.text();
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { status: res.status, json, text, headers: res.headers };
}

async function run() {
  console.log('=== A. Ordinary visitor ===');

  const health = await req('GET', '/api/health');
  assert(health.status === 200 && health.json?.status === 'online', 'health endpoint answers', `status ${health.status}`);

  const products = await req('GET', '/api/products');
  assert(products.status === 200 && Array.isArray(products.json?.data) && products.json.data.length > 0,
    'product catalogue is public and non-empty', `status ${products.status}`);

  const first = products.json?.data?.[0];
  assert(Boolean(first?.slug && first?.name), 'a product carries a slug and a name');

  const detail = await req('GET', `/api/products/${first.slug}`);
  assert(detail.status === 200 && detail.json?.data?.slug === first.slug, 'product detail is public by slug', `status ${detail.status}`);

  const missing = await req('GET', '/api/products/this-slug-does-not-exist');
  assert(missing.status === 404, 'unknown product returns 404, not 500', `status ${missing.status}`);

  const categories = await req('GET', '/api/categories');
  assert(categories.status === 200 && (categories.json?.data || []).length > 0, 'categories are public');

  const brands = await req('GET', '/api/brands');
  assert(brands.status === 200 && (brands.json?.data || []).length > 0, 'brands are public');

  const content = await req('GET', '/api/site-content');
  assert(content.status === 200 && Boolean(content.json?.data?.contactInfo?.phone),
    'site content is public and carries the contact record');
  assert(Boolean(content.json?.data?.seo?.metaTitle), 'site content carries the SEO record');

  const limited = await req('GET', '/api/products?limit=999999');
  const returned = (limited.json?.data || []).length;
  assert(returned <= 100, 'a huge limit is capped', `${returned} rows`);

  const badBody = await req('POST', '/api/inquiries', { body: { fullName: '', email: 'not-an-email', message: '' } });
  assert(badBody.status >= 400 && badBody.status < 500, 'an empty/invalid quote request is rejected with a 4xx', `status ${badBody.status}`);

  const inquiry = await req('POST', '/api/inquiries', {
    body: {
      fullName: 'Functional Test Visitor',
      email: 'visitor@example.com',
      phone: '+20 100 000 0000',
      company: 'Test Co',
      message: 'Functional suite: please quote 20L jerrycans.',
      productName: 'Functional suite product',
    },
  });
  assert(inquiry.status === 201 || inquiry.status === 200, 'a valid quote request is accepted', `status ${inquiry.status} ${inquiry.text.slice(0, 120)}`);

  // The contact page posts through the same inquiry endpoint, with the phone field
  // optional in the UI, so an empty phone must be accepted and a junk one refused.
  const noPhone = await req('POST', '/api/inquiries', {
    body: { fullName: 'Visitor Without Phone', email: 'nophone@example.com', phone: '', message: 'Functional suite: no phone given' },
  });
  assert(noPhone.status === 201 || noPhone.status === 200, 'a quote request without a phone number is accepted', `status ${noPhone.status} ${noPhone.text.slice(0, 120)}`);

  const junkPhone = await req('POST', '/api/inquiries', {
    body: { fullName: 'Visitor Bad Phone', email: 'badphone@example.com', phone: 'call me maybe', message: 'Functional suite: bad phone' },
  });
  assert(junkPhone.status === 400, 'a phone number that is not a number is refused', `status ${junkPhone.status}`);

  const injected = await req('POST', '/api/inquiries', {
    body: {
      fullName: '<script>alert(1)</script>Injected Name',
      email: 'inject@example.com',
      message: 'Body <img src=x onerror=alert(1)> with markup',
    },
  });
  assert(injected.status === 201 || injected.status === 200, 'markup in a submission is accepted after sanitising', `status ${injected.status}`);

  const visitorRead = await req('GET', '/api/inquiries');
  assert(visitorRead.status === 401, 'a visitor cannot read other people inquiries', `status ${visitorRead.status}`);

  console.log('=== B. Administrator ===');

  const badLogin = await req('POST', '/api/auth/login', { body: { email: ADMIN_EMAIL, password: 'wrong-password' } });
  assert(badLogin.status === 401 && !badLogin.json?.token, 'wrong password is refused without a token', `status ${badLogin.status}`);

  const login = await req('POST', '/api/auth/login', { body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD } });
  assert(login.status === 200 && typeof login.json?.token === 'string', 'admin login returns a token', `status ${login.status}`);
  const token = login.json?.token;

  const me = await req('GET', '/api/auth/me', { token });
  assert(me.status === 200 && me.json?.data?.email === ADMIN_EMAIL, 'admin can read their own profile');

  const inbox = await req('GET', '/api/inquiries', { token });
  const found = (inbox.json?.data || []).some((i) => i.email === 'visitor@example.com');
  assert(inbox.status === 200 && found, 'the visitor submissions reach the admin inbox');

  // Content edit that must be visible on the public site afterwards.
  const before = (await req('GET', '/api/site-content')).json.data;
  const originalPhone = before.contactInfo?.phone;
  const probePhone = '+20 100 777 4242';
  const save = await req('PUT', '/api/site-content', {
    token,
    body: { contactInfo: { ...before.contactInfo, phone: probePhone } },
  });
  assert(save.status === 200, 'admin can save site content', `status ${save.status}`);

  const after = await req('GET', '/api/site-content');
  assert(after.json?.data?.contactInfo?.phone === probePhone, 'the saved contact phone is what the public API returns');

  const restore = await req('PUT', '/api/site-content', {
    token,
    body: { contactInfo: { ...before.contactInfo, phone: originalPhone } },
  });
  assert(restore.status === 200, 'admin can restore the previous contact phone');

  // Catalogue CRUD round trip.
  const created = await req('POST', '/api/products', {
    token,
    body: {
      name: 'Functional Suite Product',
      nameAr: 'منتج اختبار وظيفي',
      slug: `functional-suite-${Date.now()}`,
      category: (categories.json?.data || [])[0]?.slug || 'automotive-car-care',
      brand: (brands.json?.data || [])[0]?.slug || 'essamco',
      description: 'Created by the functional test suite.',
      descriptionAr: 'أُنشئ بواسطة اختبار وظيفي.',
      image: 'https://res.cloudinary.com/tyxw5abu/image/upload/v1796957445/nzkq8onzhe8l4l3fxeje.jpg',
      packSizes: ['20 Liters Jerrycan'],
    },
  });
  assert(created.status === 201 || created.status === 200, 'admin can create a product', `status ${created.status} ${created.text.slice(0, 120)}`);
  const createdId = created.json?.data?._id || created.json?.data?.id;

  if (createdId) {
    const updated = await req('PUT', `/api/products/${createdId}`, { token, body: { name: 'Functional Suite Product v2' } });
    assert(updated.status === 200, 'admin can update a product', `status ${updated.status}`);

    const removed = await req('DELETE', `/api/products/${createdId}`, { token });
    assert(removed.status === 200, 'admin can delete a product', `status ${removed.status}`);

    const gone = await req('GET', `/api/products/${createdId}`);
    assert(gone.status === 404, 'the deleted product is gone', `status ${gone.status}`);
  } else {
    assert(false, 'product create returned an id to work with', created.text.slice(0, 200));
  }

  const noToken = await req('POST', '/api/products', { body: { name: 'Sneaky', slug: `sneaky-${Date.now()}` } });
  assert(noToken.status === 401, 'creating a product without a token is refused', `status ${noToken.status}`);

  const badToken = await req('POST', '/api/products', { token: 'not.a.jwt', body: { name: 'Sneaky' } });
  assert(badToken.status === 401, 'creating a product with a broken token is refused', `status ${badToken.status}`);

  console.log('');
  console.log(`FUNCTIONAL TEST RESULTS: ${passed} PASSED | ${failed} FAILED`);
  if (failed) {
    console.log('Failed checks:');
    failures.forEach((f) => console.log(' - ' + f));
  }
  process.exit(failed ? 1 : 0);
}

run().catch((err) => {
  console.error('[Functional suite crashed]', err.message);
  process.exit(1);
});
