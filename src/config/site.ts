import { Config } from '../types';

export const config: Config = {
  contacts: [
    { name: 'Ayush Sharma', phone: '+91 78789 62950', wa: '917878962950' },
    { name: 'Dev Gupta', phone: '+91 80000 28366', wa: '918000028366' },
  ],
  defaultContactIndex: 0,
  roundRobin: false,
  cities: {
    Jaipur: { name: 'Jaipur', discom: 'JVVNL' },
    Kota: { name: 'Kota', discom: 'JVVNL' },
    'Gangapur City': { name: 'Gangapur City', discom: 'JVVNL' },
    'Other Rajasthan city': { name: 'Other Rajasthan city', discom: 'DISCOM We will confirm' },
  },
  SITE_URL: 'https://www.solarsetu.in',

  estimator: {
    avgTariff: 7,
    unitsPerKW: 120,
    yearlyGenerationPerKW: 1450,
  },

  subsidies: [
    { kW: 1, amount: 30000 },
    { kW: 2, amount: 60000 },
    { kW: 3, amount: 78000 },
  ],

  services: [
    {
      id: 'homes-subsidy-assisted',
      group: 'homes',
      title: { en: 'Subsidy-Assisted', hi: 'सब्सिडी-सहायता' },
      summary: { en: 'Standard scheduling with DCR-compliant components', hi: 'मानक निर्धारण में DCR-अनुपाल घटकों के साथ' },
    },
    {
      id: 'homes-premium-express',
      group: 'homes',
      title: { en: 'Premium Express', hi: 'प्रीमियम एक्सप्रेस' },
      summary: { en: 'Faster execution, higher-efficiency modules, optional battery', hi: 'तेज़ निष्पादन, उच्च दक्षता मॉड्यूल्, वैकल्पिक बैटरी' },
    },
    {
      id: 'build-epc',
      group: 'business',
      title: { en: 'Build (EPC)', hi: 'बिल्ड (EPC)' },
      summary: { en: 'Design-supply-install for C&I rooftops', hi: 'C&I रूफटॉप के लिए डिज़ाइन-भरण-स्थापना' },
    },
    {
      id: 'advise-consulting',
      group: 'business',
      title: { en: 'Advise (Consulting)', hi: 'परामर्श (कंसल्टिंग)' },
      summary: { en: 'Energy audit, feasibility, ROI modelling', hi: 'ऊर्जा ऑडिट, क्षमता विश्लेषण, ROI मॉडलिंग' },
    },
  ],

  plans: [
    {
      id: 'basic',
      name: { en: 'Basic Plan', hi: 'बेसिक प्लान' },
      features: ['Site survey', 'Design and quote'],
      price: 'Contact for quote',
    },
    {
      id: 'premium',
      name: { en: 'Premium Plan', hi: 'प्रीमियम प्लान' },
      features: ['Priority scheduling', 'High-efficiency modules', 'Battery backup option', 'Live monitoring', 'Annual maintenance'],
      price: 'Contact for quote',
    },
  ],
};

export default config;