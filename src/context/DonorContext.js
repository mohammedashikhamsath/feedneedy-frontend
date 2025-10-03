import React, { createContext, useContext, useState } from 'react';

// Create the context
const DonorContext = createContext();

// Custom hook to use context
export const useDonor = () => useContext(DonorContext);

// Context provider component
export const DonorProvider = ({ children }) => {
  const [donorName, setDonorName] = useState(''); // Initialize as blank or use default

  return (
    <DonorContext.Provider value={{ donorName, setDonorName }}>
      {children}
    </DonorContext.Provider>
  );
};
