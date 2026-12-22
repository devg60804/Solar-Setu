import React, { useState } from 'react';
import { useDictionary } from '../i18n';
import { useCity } from '../context/CityContext';
import { useConfig } from '../config-provider';
import openWhatsApp from '../hooks/useWhatsApp';
import { Button } from './Button';
import Input from './Input';

const BusinessSection: React.FC = () => {
  const t = useDictionary('en');
  const { city } = useCity();
  const config = useConfig();
  const [serviceType, setServiceType] = useState<'build' | 'advise' | 'both'>('build');

  const handleBusinessEnquiry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const nameInput = form.elements.namedItem('biz-name') as HTMLInputElement;
    const companyInput = form.elements.namedItem('biz-company') as HTMLInputElement;
    const mobileInput = form.elements.namedItem('biz-mobile') as HTMLInputElement;
    const citySelect = form.elements.namedItem('biz-city-select') as HTMLSelectElement;
    const billInput = form.elements.namedItem('biz-monthlyBill') as HTMLInputElement;
    const messageInput = form.elements.namedItem('biz-message') as HTMLTextAreaElement;
    const consentInput = form.elements.namedItem('biz-consent') as HTMLInputElement;

    const name = nameInput.value.trim();
    const company = companyInput.value.trim();
    const mobile = mobileInput.value.trim();
    const selectedCity = citySelect.value;
    const bill = parseFloat(billInput.value) || 0;
    const message = messageInput.value.trim();
    const consent = consentInput.checked;

    if (!name || !mobile || !consent) {
      alert(t('errors.consentRequired'));
      return;
    }

    const msg = `*Commercial / Institutional Solar Enquiry*%0A
*Name:* ${name}%0A
*Company/Institution:* ${company}%0A
*Mobile:* ${mobile}%0A
*City:* ${selectedCity}%0A
*Service:* ${serviceType.toUpperCase()}%0A
*Monthly Bill:* ₹${bill}%0A
*Message:* ${message || 'No additional message'}`;

    openWhatsApp(mobile.startsWith('+91') ? mobile : `+91${mobile}`, msg);
  };

  return (
    <section className="py-16 bg-teal-deep text-alabaster">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-alabaster mb-4">
          {t('business.title')}
        </h2>
        <p className="text-base text-mist mb-12 leading-relaxed max-w-2xl">
          {t('business.buildDesc')}
        </p>

        {/* Sequence strip */}
        <div className="mb-16 grid grid-cols-2 md:grid-cols-7 gap-4 bg-teal/20 p-6 rounded-lg border border-teal">
          <div className="text-center">
            <span className="block text-xl font-bold text-ochre">01</span>
            <span className="text-xs text-mist">{t('business.enquiry')}</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold text-ochre">02</span>
            <span className="text-xs text-mist">{t('business.siteSurvey')}</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold text-ochre">03</span>
            <span className="text-xs text-mist">{t('business.designQuote')}</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold text-ochre">04</span>
            <span className="text-xs text-mist">{t('business.approvals')}</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold text-ochre">05</span>
            <span className="text-xs text-mist">{t('business.installation')}</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold text-ochre">06</span>
            <span className="text-xs text-mist">{t('business.commissioning')}</span>
          </div>
          <div className="text-center col-span-2 md:col-span-1">
            <span className="block text-xl font-bold text-ochre">07</span>
            <span className="text-xs text-mist">{t('business.om')}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Build and Advise columns */}
          <div className="space-y-8">
            <div className="bg-teal/10 rounded-lg p-6 border border-teal/30">
              <h3 className="text-2xl font-bold text-alabaster mb-4">
                {t('business.build')}
              </h3>
              <ul className="space-y-2 text-mist text-sm mb-6">
                <li>• C&I rooftop design-supply-install</li>
                <li>• Housing society projects</li>
                <li>• Institutional rooftops</li>
                <li>• O&M contracts</li>
                <li>• Performance monitoring</li>
              </ul>
              <Button
                variant="primary"
                className="bg-ochre text-ink hover:bg-ochre/90"
                onClick={() => setServiceType('build')}
              >
                Select Build (EPC)
              </Button>
            </div>

            <div className="bg-teal/10 rounded-lg p-6 border border-teal/30">
              <h3 className="text-2xl font-bold text-alabaster mb-4">
                {t('business.advise')}
              </h3>
              <ul className="space-y-2 text-mist text-sm mb-6">
                <li>• Energy audit and bill analysis</li>
                <li>• Rooftop feasibility and shadow analysis</li>
                <li>• Load and generation study</li>
                <li>• Solar design with ROI/payback modelling</li>
                <li>• DISCOM net-metering and approvals support</li>
              </ul>
              <Button
                variant="primary"
                className="bg-ochre text-ink hover:bg-ochre/90"
                onClick={() => setServiceType('advise')}
              >
                Select Consulting
              </Button>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="bg-alabaster text-ink rounded-lg p-8 border">
            <h3 className="text-2xl font-bold text-teal mb-6">
              Request Commercial Proposal ({serviceType.toUpperCase()})
            </h3>
            <form onSubmit={handleBusinessEnquiry} className="space-y-4">
              <Input
                type="text"
                id="biz-name"
                name="biz-name"
                label={t('forms.name')}
                placeholder="Authorized person name"
                required
              />
              <Input
                type="text"
                id="biz-company"
                name="biz-company"
                label="Company / Institution Name"
                placeholder="Factory / Society / Hospital name"
                required
              />
              <Input
                type="tel"
                id="biz-mobile"
                name="biz-mobile"
                label={t('forms.mobile')}
                placeholder="+91 XXXXXXXXXX"
                required
              />
              <div className="space-y-1">
                <label htmlFor="biz-city-select" className="block text-sm font-medium text-ink">
                  {t('forms.city')}
                </label>
                <select
                  id="biz-city-select"
                  className="w-full rounded-[4px] border border-line px-3 py-2 text-base bg-alabaster text-ink"
                  defaultValue={city || 'Jaipur'}
                >
                  {Object.keys(config.cities).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                type="number"
                id="biz-monthlyBill"
                name="biz-monthlyBill"
                label={t('forms.monthlyBill')}
                placeholder="Average monthly electricity bill (₹)"
                required
              />
              <div className="space-y-1">
                <label htmlFor="biz-message" className="block text-sm font-medium text-ink">
                  {t('forms.message')}
                </label>
                <textarea
                  id="biz-message"
                  name="biz-message"
                  rows={3}
                  className="w-full rounded-[4px] border border-line px-3 py-2 text-base bg-alabaster text-ink"
                  placeholder="Sanctioned load, roof area, or specific requirements..."
                />
              </div>
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="biz-consent"
                  name="biz-consent"
                  required
                  className="w-4 h-4 rounded bg-teal cursor-pointer"
                  defaultChecked
                />
                <label htmlFor="biz-consent" className="text-sm text-ink">
                  {t('forms.consent')}
                </label>
              </div>
              <Button type="submit" variant="primary" className="w-full">
                Send Enquiry on WhatsApp
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessSection;