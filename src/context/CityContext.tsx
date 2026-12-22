import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CityContextProps {
  city: string | undefined;
  setCity: (city: string) => void;
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
}

const CityContext = createContext<CityContextProps | undefined>(undefined);

export const CityProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [city, setCity] = useState<string | undefined>(undefined);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');

  return (
    <CityContext.Provider value={{ city, setCity, language, setLanguage }}>
      {children}
    </CityContext.Provider>
  );
};

export const useCity = (): CityContextProps => useContext(CityContext)!;

export default CityContext;