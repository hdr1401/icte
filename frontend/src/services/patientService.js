import { apiRequest } from './api';
export const patientService = {
  register: (data) => apiRequest('/patients/register', { method: 'POST', body: JSON.stringify(data) }),
  search: (query) => apiRequest(`/hospitals/patients/search?q=${encodeURIComponent(query)}`)
};
