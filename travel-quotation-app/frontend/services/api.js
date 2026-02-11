const API_BASE = 'http://localhost:4000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(payload.message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const api = {
  listClients: () => request('/clients'),
  listPackages: () => request('/packages'),
  createPackage: (data) => request('/packages', { method: 'POST', body: JSON.stringify(data) }),
  updatePackage: (id, data) => request(`/packages/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  listQuotations: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/quotations${qs ? `?${qs}` : ''}`);
  },
  createQuotation: (data) => request('/quotations', { method: 'POST', body: JSON.stringify(data) }),
  updateQuotation: (id, data) => request(`/quotations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteQuotation: (id) => request(`/quotations/${id}`, { method: 'DELETE' }),
  getQuotationPdfUrl: (id) => `${API_BASE}/quotations/${id}/pdf`,
};
