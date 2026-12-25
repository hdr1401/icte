import { apiRequest } from './api';
export const medicalRecordService = {
  create: (data) => apiRequest('/records', { method: 'POST', body: JSON.stringify(data) }),
  listByPatient: (patientId) => apiRequest(`/records/patient/${patientId}`)
};
