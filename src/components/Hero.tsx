import React from 'react';
import { useDictionary } from '../i18n';
import Logo from './Logo';
import Button from './Button';

const Hero: React.FC = () => {
  const t = useDictionary('en');

  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-alabaster">
      {/* Background teal band - business section equivalent */}
      <div
        className="absolute inset-0 bg-teal-deep"
      />

      {/* Sun animation */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-12 bg-ochre rounded-full shadow-md animate-sun-rise"
        aria-hidden="true"
      />

      {/* Arch-masked rooftop image */}
      <div className="relative">
        <img
          src="/img/hero-rooftop.webp"
          alt="Indian home rooftop with solar panels at sunrise"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[420px] transform"
          style={{
            objectFit: 'cover',
            borderRadius: '0 0 var(--radius-full) var(--radius-full)',
            transform: 'scaleX(-1)',
          }}
        />
        {/* Arch mask overlay - teal gradient to alabaster */}
        <div className="absolute inset-0 bg-gradient-to-t from-teal/20 via-transparent to-transparent" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 text-center">
        <Logo variant="lockup" className="mb-6 w-24" />
        <h1 className="text-5xl font-bold text-ink mb-4">
          {t('hero.h1')}
        </h1>
        <p className="text-lg text-mist mb-8 max-w-2xl mx-auto leading-relaxed">
          {t('hero.subline')}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="primary" className="flex-1">
            {t('hero.cta1')}
          </Button>
          <Button variant="secondary" className="flex-1">
            {t('hero.cta2')}
          </Button>
        </div>
        {/* Three facts */}
        <div className="flex flex-wrap justify-center gap-4 mt-8 pt-8 border-t border-line">
          <div className="flex items-center gap-2 text-sm">
            {t('hero.fact1')}
          </div>
          <div className="flex items-center gap-2 text-sm">
            {t('hero.fact2')}
          </div>
          <div className="flex items-center gap-2 text-sm">
            {t('hero.fact3')}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
