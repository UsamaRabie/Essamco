import { Product, Category, Brand, InquirySubmission, InquiryRecord, ContactSubmission, ContactRecord } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// PUBLIC API
export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch categories');
    const data = await res.json();
    return data.data || [];
  } catch (err) {
    console.warn('[API Client] Backend offline or unavailable for categories', err);
    return [];
  }
}

export async function fetchBrands(): Promise<Brand[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/brands`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch brands');
    const data = await res.json();
    return data.data || [];
  } catch (err) {
    console.warn('[API Client] Backend offline or unavailable for brands', err);
    return [];
  }
}

export async function fetchProducts(category?: string, brand?: string, search?: string): Promise<Product[]> {
  try {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (brand && brand !== 'all') params.append('brand', brand);
    if (search && search.trim() !== '') params.append('search', search.trim());

    // The API caps a page at 100 items, so page through it instead of silently
    // showing only the first page once the catalogue grows past that.
    const PAGE_SIZE = 100;
    const MAX_PAGES = 10;
    const collected: Product[] = [];

    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const pageParams = new URLSearchParams(params);
      pageParams.set('page', String(page));
      pageParams.set('limit', String(PAGE_SIZE));

      const res = await fetch(`${API_BASE_URL}/products?${pageParams.toString()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      const batch: Product[] = data.data || [];
      collected.push(...batch);

      const pages = data.pagination?.pages ?? 1;
      if (batch.length < PAGE_SIZE || page >= pages) break;
    }

    return collected;
  } catch (err) {
    console.warn('[API Client] Backend offline or unavailable for products fetch', err);
    return [];
  }
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(slug)}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    return json.success ? json.data : null;
  } catch (err) {
    console.warn('[API Client] Failed to fetch product by slug:', err);
    return null;
  }
}

export async function submitInquiry(inquiry: InquirySubmission): Promise<{ success: boolean; message: string; data?: unknown }> {
  try {
    const res = await fetch(`${API_BASE_URL}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry),
    });
    return await res.json();
  } catch (err) {
    console.error('[API Client Error submitting inquiry]', err);
    return {
      success: false,
      message: 'Failed to communicate with API server. Please check that backend server is running.',
    };
  }
}

export async function submitContact(contact: ContactSubmission): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/inquiries/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contact),
    });
    return await res.json();
  } catch (err) {
    console.error('[API Client Error submitting contact]', err);
    return {
      success: false,
      message: 'Failed to send message to backend server.',
    };
  }
}

export interface InquiriesResult {
  /** True only when the API answered and every page was read. */
  ok: boolean;
  data: InquiryRecord[];
  /** The total the API reported, or null when nothing could be read. */
  total: number | null;
  message?: string;
}

export async function fetchInquiriesResult(token?: string): Promise<InquiriesResult> {
  try {
    if (!token) return { ok: false, data: [], total: null, message: 'No admin session.' };
    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
    };

    // The API answers one page at a time (50 by default), so a single request
    // hid every lead past the newest page from the dashboard and capped its
    // counter. Page through the whole inbox instead.
    const PAGE_SIZE = 100;
    const MAX_PAGES = 50;
    const collected: InquiryRecord[] = [];
    let total: number | null = null;

    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const res = await fetch(`${API_BASE_URL}/inquiries?page=${page}&limit=${PAGE_SIZE}`, {
        headers,
        cache: 'no-store',
      });
      if (res.status === 401) {
        console.warn('[API Client] Unauthorized to fetch inquiries (token invalid or expired)');
        if (typeof window !== 'undefined') {
          localStorage.removeItem('essamco_admin_token');
          localStorage.removeItem('essamco_admin_user');
        }
        return { ok: false, data: collected, total: null, message: 'The admin session expired.' };
      }
      if (!res.ok) {
        console.warn('[API Client] fetchInquiries returned status:', res.status);
        return { ok: false, data: collected, total: null, message: `The API answered ${res.status}.` };
      }
      const data = await res.json();
      const batch: InquiryRecord[] = data.data || [];
      collected.push(...batch);
      if (page === 1 && typeof data.pagination?.total === 'number') total = data.pagination.total;
      const pages = data.pagination?.pages ?? 1;
      if (batch.length < PAGE_SIZE || page >= pages) break;
    }

    return { ok: true, data: collected, total: total ?? collected.length };
  } catch (err) {
    console.warn('[API Client fetch inquiries error]', err);
    return { ok: false, data: [], total: null, message: 'The API could not be reached.' };
  }
}

export async function fetchInquiries(token?: string): Promise<InquiryRecord[]> {
  return (await fetchInquiriesResult(token)).data;
}

export async function fetchContacts(token?: string): Promise<ContactRecord[]> {
  try {
    if (!token) return [];
    const headers: Record<string, string> = { Authorization: `Bearer ${token}` };
    const PAGE_SIZE = 100;
    const MAX_PAGES = 50;
    const collected: ContactRecord[] = [];

    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const res = await fetch(`${API_BASE_URL}/inquiries/contact?page=${page}&limit=${PAGE_SIZE}`, {
        headers,
        cache: 'no-store',
      });
      if (res.status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('essamco_admin_token');
          localStorage.removeItem('essamco_admin_user');
        }
        return collected;
      }
      if (!res.ok) return collected;
      const data = await res.json();
      const batch: ContactRecord[] = data.data || [];
      collected.push(...batch);
      const pages = data.pagination?.pages ?? 1;
      if (batch.length < PAGE_SIZE || page >= pages) break;
    }
    return collected;
  } catch (err) {
    console.warn('[API Client] failed to fetch contact messages', err);
    return [];
  }
}

export async function updateContactStatus(
  id: string,
  status: ContactRecord['status'],
  token: string
): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/inquiries/contact/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to update the message status' };
  }
}

export async function deleteContact(id: string, token: string): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/inquiries/contact/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to delete the message' };
  }
}

// ADMIN & AUTHENTICATION API
export async function adminLogin(email: string, password: string): Promise<{ success: boolean; token?: string; admin?: unknown; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return await res.json();
  } catch (err) {
    console.error('[Admin Login Error]', err);
    return { success: false, message: 'Could not connect to server for authentication.' };
  }
}

export async function getAdminProfile(token: string): Promise<{ success: boolean; data?: unknown }> {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err) {
    return { success: false };
  }
}

// CLOUDINARY IMAGE UPLOADER API
export async function uploadImageToCloudinary(file: File, token: string): Promise<{ success: boolean; url?: string; message?: string }> {
  try {
    const formData = new FormData();
    formData.append('image', file);

    const res = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Cloudinary upload failed');
    }

    return {
      success: true,
      url: data.url,
    };
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error uploading image to Cloudinary';
    console.error('[Upload to Cloudinary Error]', msg);
    return {
      success: false,
      message: msg,
    };
  }
}

// ADMIN PRODUCT CRUD
export async function createProduct(product: Partial<Product>, token: string): Promise<{ success: boolean; data?: Product; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(product),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to create product' };
  }
}

export async function updateProduct(id: string, product: Partial<Product>, token: string): Promise<{ success: boolean; data?: Product; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(product),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to update product' };
  }
}

export async function deleteProduct(id: string, token: string): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to delete product' };
  }
}

// ADMIN CATEGORY & BRAND CRUD
export async function createCategory(data: Partial<Category>, token: string): Promise<{ success: boolean; data?: Category; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to create category' };
  }
}

export async function updateCategory(id: string, data: Partial<Category>, token: string): Promise<{ success: boolean; data?: Category; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to update category' };
  }
}

export async function deleteCategory(id: string, token: string): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to delete category' };
  }
}

export async function updateBrand(id: string, data: Partial<Brand>, token: string): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/brands/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to update brand' };
  }
}

// ADMIN INQUIRY MANAGEMENT
export async function updateInquiryStatus(id: string, status: string, token: string): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/inquiries/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to update status' };
  }
}

export async function deleteInquiry(id: string, token: string): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to delete inquiry' };
  }
}

// SITE CONTENT & HOMEPAGE SECTIONS
// Every page view asks for the site content from several places (the page itself, the
// navbar, the quote modal). They share one request per page: the cache is keyed by the
// current path, so simultaneous callers on the same page cost one GET, and a
// navigation asks for a fresh copy - an admin who saves a label sees it on the next
// click rather than in twenty seconds.
let siteContentCache: { key: string; value: Promise<any> } | null = null;

export function fetchSiteContent(): Promise<any> {
  const key = typeof window !== 'undefined' ? window.location.pathname : 'server';
  if (!siteContentCache || siteContentCache.key !== key) {
    siteContentCache = {
      key,
      value: (async () => {
        try {
          const res = await fetch(`${API_BASE_URL}/site-content`, { cache: 'no-store' });
          const json = await res.json();
          return json.success ? json.data : null;
        } catch (err) {
          console.error('Failed to fetch site content:', err);
          return null;
        }
      })(),
    };
  }
  return siteContentCache.value;
}

export async function updateSiteContent(data: any, token: string): Promise<{ success: boolean; message?: string; data?: any }> {
  try {
    const res = await fetch(`${API_BASE_URL}/site-content`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Failed to update site content' };
  }
}


// Store the newsletter address for real instead of only confirming it in the UI.
export async function subscribeNewsletter(email: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    return res.ok;
  } catch (err) {
    console.warn('[API Client] Backend offline or unavailable for newsletter', err);
    return false;
  }
}

// Invalidate the token on the server as well as clearing it in the browser, so a
// copied token cannot be replayed for the rest of its lifetime.
export async function logoutAdmin(token: string): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (err) {
    console.warn('[API Client] Backend offline or unavailable for logout', err);
  }
}
