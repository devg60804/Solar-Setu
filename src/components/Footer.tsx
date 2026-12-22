import React from 'react';
import { useCity } from '../context/CityContext';
import { config } from '../config/site';
import { useDictionary } from '../i18n';
import openWhatsApp from '../hooks/useWhatsApp';
import Logo from './Logo';
import Button from './Button';

const Footer: React.FC = () => {
  const { city: cityName } = useCity();
  const t = useDictionary('en');

  return (
    <footer className="bg-teal-deep text-alabaster py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Logo variant="lockup" className="mb-4" />
          <p className="text-sm text-mist">
            {t('footer.disclaimer')}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm text-mist">
            <li><a href="#homes" className="hover:text-alabaster">{t('footer.homes')}</a></li>
            <li><a href="#business" className="hover:text-alabaster">{t('footer.business')}</a></li>
            <li><a href="#how-it-works" className="hover:text-alabaster">{t('footer.howItWorks')}</a></li>
            <li><a href="#faq" className="hover:text-alabaster">{t('footer.faq')}</a></li>
            <li><a href="#contact" className="hover:text-alabaster">{t('footer.contact')}</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-mist">
            <li>{config.contacts[0].name}: {config.contacts[0].phone}</li>
            <li>{config.contacts[1].name}: {config.contacts[1].phone}</li>
            <li>Service Areas: {cityName || 'Jaipur, Kota, Gangapur City'}</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">
            Legal & Privacy
          </h3>
          <ul className="space-y-2 text-sm text-mist">
            <li><a href="/privacy" className="hover:text-alabaster">{t('footer.privacy')}</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-mist/20 text-center text-xs text-mist">
        <p>&copy; {new Date().getFullYear()} Surya Setu. All rights reserved.</p>
        <Button
          variant="ghost"
          className="text-xs py-1 px-2 mt-2"
          onClick={() =>
            openWhatsApp(
              config.contacts[0].phone,
              'Hello Surya Setu, I want to know about rooftop solar'
            )
          }
        >
          WhatsApp
        </Button>
      </div>
    </footer>
  );
};

export default Footer;