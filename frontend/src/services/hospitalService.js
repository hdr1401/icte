import { apiRequest } from './api';
export const hospitalService = {
  register: (data) => apiRequest('/hospitals/register', { method: 'POST', body: JSON.stringify(data) }),
  listDoctors: () => apiRequest('/doctors')
};
