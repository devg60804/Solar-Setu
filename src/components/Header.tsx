import React from 'react';
import { useCity } from '../context/CityContext';
import { config } from '../config/site';
import openWhatsApp from '../hooks/useWhatsApp';
import Logo from './Logo';
import Button from './Button';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  className = '',
}) => {
  const { language, setLanguage, city } = useCity();
  const discom = city && config.cities[city]?.discom || 'JVVNL';

  return (
    <header className={`flex items-center justify-between py-4 px-6 ${className}`}>
      <div className="flex items-center gap-4">
        <Logo variant="lockup" />
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          className="flex items-center gap-1 text-sm text-teal hover:text-teal-deep"
        >
          {language === 'en' ? 'हिं' : 'EN'}
        </button>

        <span className="text-xs text-mist font-medium">
          {discom}
        </span>

        <Button
          variant="ghost"
          className="text-sm py-1 px-2"
          onClick={() =>
            openWhatsApp(
              config.contacts[0].phone,
              'Hello Surya Setu, I want to chat about rooftop solar'
            )
          }
          aria-label="Chat on WhatsApp"
        >
          WhatsApp
        </Button>
      </div>
    </header>
  );
};

export default Header;
