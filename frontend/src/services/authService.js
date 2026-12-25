import { api } from "./api.js";
export const requestPatientOtp = phone => api.post("/auth/patient/otp", { phone });
export const verifyPatientOtp = (phone, otp) => api.post("/auth/patient/verify", { phone, otp });
