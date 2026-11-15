const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
let csrfToken = null;

export async function apiRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const xsrfCookie = document.cookie.split('; ').find((item) => item.startsWith('XSRF-TOKEN='));
  const xsrfToken = csrfToken || (xsrfCookie ? decodeURIComponent(xsrfCookie.slice('XSRF-TOKEN='.length)) : null);
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(method !== 'GET' && xsrfToken ? { 'X-XSRF-TOKEN': xsrfToken } : {}), ...options.headers },
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      message = body.detail || body.message || body.error || message;
    } catch { /* Keep the status message when the server returned no JSON body. */ }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  if (response.status === 204) return null;
  return response.json();
}

export async function fetchCsrfToken() {
  const result = await apiRequest('/auth/csrf');
  csrfToken = result.token;
}

export const jsonBody = (value) => JSON.stringify(value);
