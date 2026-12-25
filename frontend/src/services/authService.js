import { apiRequest } from './api';

export const authService = {
  sendOtp: (mobile) => apiRequest('/auth/otp/send', { method: 'POST', body: JSON.stringify({ mobile }) }),
  verifyOtp: (mobile, otp) => apiRequest('/auth/otp/verify', { method: 'POST', body: JSON.stringify({ mobile, otp }) }),
  loginHospital: (payload) => apiRequest('/auth/hospital/login', { method: 'POST', body: JSON.stringify(payload) }),
  loginAdmin: (payload) => apiRequest('/auth/admin/login', { method: 'POST', body: JSON.stringify(payload) })
};
