import React from 'react';

import { useDictionary } from '../i18n';

const HowItWorks: React.FC = () => {
  const t = useDictionary('en');

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-ink mb-8">
          {t('howItWorks.title')}
        </h2>

        {/* Sequence strip - the genuine numbered steps */}
        <ol className="space-y-2 text-base text-mist">
          <li className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal text-alabaster flex items-center justify-center text-sm font-bold">1</span>
            {t('howItWorks.steps.1')}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal text-alabaster flex items-center justify-center text-sm font-bold">2</span>
            {t('howItWorks.steps.2')}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal text-alabaster flex items-center justify-center text-sm font-bold">3</span>
            {t('howItWorks.steps.3')}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal text-alabaster flex items-center justify-center text-sm font-bold">4</span>
            {t('howItWorks.steps.4')}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal text-alabaster flex items-center justify-center text-sm font-bold">5</span>
            {t('howItWorks.steps.5')}
          </li>
          <li className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-teal text-alabaster flex items-center justify-center text-sm font-bold">6</span>
            {t('howItWorks.steps.6')}
          </li>
        </ol>

        {/* Honest note */}
        <div className="mt-8 pt-8 border-t border-line">
          <p className="text-sm text-mist">
            {t('howItWorks.note')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;