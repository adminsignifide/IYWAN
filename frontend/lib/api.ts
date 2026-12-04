const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
const API_INTERNAL = process.env.API_INTERNAL_URL || 'http://localhost:4000';

export function apiUrl(path: string) {
  return `${API_INTERNAL}/api${path}`;
}

export function mediaUrl(url?: string | null) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  return `${API_INTERNAL}${url}`;
}

// Client-safe variant: derives the API origin from NEXT_PUBLIC_API_URL
export function assetUrl(url?: string | null) {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  const base = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api').replace(/\/api\/?$/, '');
  return `${base}${url}`;
}

export async function apiGet<T = any>(path: string, revalidate = 60): Promise<T | null> {
  try {
    const res = await fetch(apiUrl(path), { next: { revalidate } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function getSettings(): Promise<Record<string, any>> {
  const data = await apiGet<{ settings: Record<string, any> }>('/settings');
  return data?.settings || {};
}

export async function getActiveTheme() {
  return apiGet('/themes/active');
}

export async function getNav(location = 'HEADER') {
  const data = await apiGet<{ menus: any[] }>('/navigation');
  return (data?.menus || []).find((m) => m.location === location) || null;
}
