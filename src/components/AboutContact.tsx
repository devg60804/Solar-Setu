import React from 'react';
import { useDictionary } from '../i18n';
import Button from './Button';

const AboutContact: React.FC = () => {
  const t = useDictionary('en');

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-ink mb-6">
            {t('about.title')}
          </h2>
          <p className="text-base text-mist leading-relaxed">
            {t('about.story')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          <div className="bg-alabaster rounded-lg p-6 border">
            <h3 className="text-xl font-bold text-teal mb-3">
              {t('contact.ayush')}
            </h3>
            <p className="text-base text-ink mb-2">
              {t('contact.ayushPhone')}
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                aria-label="WhatsApp Ayush Sharma"
              >
                {t('common.enquiry')}
              </Button>
            </div>
          </div>

          <div className="bg-alabaster rounded-lg p-6 border">
            <h3 className="text-xl font-bold text-teal mb-3">
              {t('contact.dev')}
            </h3>
            <p className="text-base text-ink mb-2">
              {t('contact.devPhone')}
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                aria-label="WhatsApp Dev Gupta"
              >
                {t('common.enquiry')}
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-line">
          <p className="text-sm text-mist">
            {t('contact.serviceAreas')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutContact;