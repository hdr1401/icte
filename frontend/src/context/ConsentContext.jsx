import React, { createContext, useContext, useState } from 'react';

const ConsentContext = createContext(null);

const INITIAL_CONSENTS = [
  {
    id: 'cns-1',
    patientId: 'MED-2026-00001',
    patientName: 'Rahul Sharma',
    hospitalName: 'Apollo Multispeciality Hospital',
    purpose: 'Cardiology Consultation',
    duration: '30 Days',
    status: 'GRANTED',
    requestedAt: '2026-12-14 09:00 AM'
  },
  {
    id: 'cns-2',
    patientId: 'MED-2026-00001',
    patientName: 'Rahul Sharma',
    hospitalName: 'Fortis Care Heart Institute',
    purpose: 'Pulmonology Follow-up',
    duration: '7 Days',
    status: 'AWAITING_CONSENT',
    requestedAt: '2026-12-24 02:30 PM'
  }
];

export const ConsentProvider = ({ children }) => {
  const [consents, setConsents] = useState(INITIAL_CONSENTS);

  const requestConsent = (req) => {
    setConsents((prev) => [
      { ...req, id: `cns-${Date.now()}`, requestedAt: new Date().toLocaleString() },
      ...prev
    ]);
  };

  const updateConsentStatus = (id, status) => {
    setConsents((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  return (
    <ConsentContext.Provider value={{ consents, requestConsent, updateConsentStatus }}>
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => useContext(ConsentContext);
