/**
 * Build API endpoint URLs using VITE_API_URL in production (Vercel -> Render)
 * and relative /api proxy paths during local Vite development.
 */
const rawBase = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const API_BASE = rawBase.endsWith('/api') ? rawBase.slice(0, -4) : rawBase;

export function buildApiUrl(endpoint) {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return API_BASE ? `${API_BASE}/api${path}` : `/api${path}`;
}

export async function apiRequest(endpoint, options = {}) {
  const url = buildApiUrl(endpoint);
  try {
    const res = await fetch(url, options);
    if (API_BASE || res.ok || res.status === 404 || res.status === 400) {
      return res;
    }
  } catch (err) {
    if (API_BASE) return null;
  }

  // Local development fallback when Vite proxy is bypassed
  if (!API_BASE) {
    const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    try {
      return await fetch(`http://localhost:5000/api${path}`, options);
    } catch (e2) {
      return null;
    }
  }
  return null;
}
