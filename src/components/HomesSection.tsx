import React, { useState } from 'react';
import { useCity } from '../context/CityContext';
import { useConfig } from '../config-provider';
import { useDictionary } from '../i18n';
import openWhatsApp from '../hooks/useWhatsApp';
import Button from './Button';
import Input from './Input';

const HomesSection: React.FC = () => {
  const { city } = useCity();
  const config = useConfig();
  const t = useDictionary('en');
  const [, setEstimate] = useState<{
    name: string;
    mobile: string;
    city: string;
    discom: string;
    monthlyBill: number;
    roofType: string;
    plan: string;
    message: string;
    yearlyGeneration: number;
    yearlySaving: number;
    subsidy: number;
    units: number;
    kW: number;
  } | null>(null);

  // Calculate estimator math
  const calculateEstimate = (bill: number) => {
    const avgTariff = config.estimator.avgTariff;
    const unitsPerKW = config.estimator.unitsPerKW;
    const yearlyGenerationPerKW = config.estimator.yearlyGenerationPerKW;

    const units = Math.ceil(bill / avgTariff);
    const kW = Math.ceil(units / unitsPerKW);
    const yearlyGeneration = kW * yearlyGenerationPerKW;
    const yearlySaving = yearlyGeneration * avgTariff;

    // Find applicable subsidy tier
    let subsidy = 0;
    config.subsidies
      .sort((a, b) => a.kW - b.kW)
      .reverse()
      .forEach((tier) => {
        if (kW >= tier.kW) {
          subsidy = tier.amount;
        }
      });

    return { units, kW, yearlyGeneration, yearlySaving, subsidy };
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const nameInput = form.elements.namedItem('name') as HTMLInputElement;
    const mobileInput = form.elements.namedItem('mobile') as HTMLInputElement;
    const citySelect = form.elements.namedItem('city-select') as HTMLSelectElement;
    const billInput = form.elements.namedItem('monthlyBill') as HTMLInputElement;
    const roofSelect = form.elements.namedItem('roof-type') as HTMLSelectElement;
    const planSelect = form.elements.namedItem('plan-select') as HTMLSelectElement;
    const messageInput = form.elements.namedItem('message') as HTMLTextAreaElement;
    const consentInput = form.elements.namedItem('consent') as HTMLInputElement;

    const name = nameInput.value.trim();
    const mobile = mobileInput.value.trim();
    const selectedCity = citySelect.value;
    const discomConfig = config.cities[selectedCity];
    const discom = discomConfig ? discomConfig.discom : 'JVVNL';
    const bill = parseFloat(billInput.value) || 0;
    const roofType = roofSelect.value;
    const plan = planSelect.value;
    const message = messageInput.value.trim();
    const consent = consentInput.checked;

    if (!name || !mobile || !consent) {
      alert(t('errors.consentRequired'));
      return;
    }

    if (bill <= 0) {
      alert('Please enter a valid monthly bill');
      return;
    }

    const { units, kW, yearlyGeneration, yearlySaving, subsidy } = calculateEstimate(bill);

    setEstimate({
      name,
      mobile,
      city: selectedCity,
      discom,
      monthlyBill: bill,
      roofType,
      plan,
      message,
      yearlyGeneration,
      yearlySaving,
      subsidy,
      units,
      kW,
    });

    // Fire-and-forget: open WhatsApp with estimate
    const msg = `*Solar Estimate for ${selectedCity}*%0A
*Name:* ${name}%0A
*Mobile:* ${mobile}%0A
*Monthly Bill:* ₹${bill}%0A
*System Size:* ${kW} kW%0A
*Annual Generation:* ${yearlyGeneration} kWh%0A
*Yearly Saving:* ₹${yearlySaving}%0A
*Subsidy:* ₹${subsidy}%0A
*Roof Type:* ${roofType}%0A
*Plan:* ${plan}%0A
*Message:* ${message || 'No additional message'}`;
    openWhatsApp(mobile.startsWith('+91') ? mobile : `+91${mobile}`, msg);
  };

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-ink mb-6">
          {t('homes.title')}
        </h2>
        <p className="text-base text-mist mb-10 leading-relaxed">
          {t('homes.subtitle')}
        </p>

        <div className="mb-10 bg-mist rounded-lg p-6">
          <p className="text-sm text-ink">
            {t('homes.subsidy')}
          </p>
        </div>

        <div className="space-y-8">
          <div className="bg-alabaster rounded-lg p-8 border">
            <h3 className="text-2xl font-bold text-teal mb-6">
              {t('homes.plans.subsidyAssisted')}
            </h3>
            <dl className="space-y-4">
              <dt className="font-medium text-ink">
                {t('homes.plans.features.siteSurvey')}
              </dt>
              <dd className="text-mist">Free site survey by our local team</dd>
            </dl>
          </div>

          <div className="bg-teal-deep rounded-lg p-8">
            <h3 className="text-2xl font-bold text-alabaster mb-6">
              {t('homes.plans.premiumExpress')}
            </h3>
            <dl className="space-y-4">
              <dt className="font-medium text-alabaster">
                {t('homes.plans.features.priorityScheduling')}
              </dt>
              <dd className="text-mist">Priority scheduling and faster execution</dd>
            </dl>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" className="px-6 py-3">
            {t('homes.plans.compare')}
          </Button>
        </div>

        <div className="mt-12 bg-alabaster rounded-lg p-8 border">
          <h3 className="text-2xl font-bold text-teal mb-6">
            {t('homes.estimator.title')}
          </h3>
          <p className="text-base text-mist mb-6">
            {t('homes.estimator.description')}
          </p>
          <form
            className="space-y-4 max-w-lg"
            onSubmit={(e) => handleSubmit(e)}
          >
            <Input
              type="text"
              id="name"
              name="name"
              label={t('forms.name')}
              placeholder="Your full name"
              required
            />
            <Input
              type="tel"
              id="mobile"
              name="mobile"
              label={t('forms.mobile')}
              placeholder="+91 XXXXXXXXXX"
              required
            />
            <div className="space-y-1">
              <label htmlFor="city-select" className="block text-sm font-medium text-ink">
                {t('forms.city')}
              </label>
              <select
                id="city-select"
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
              id="monthlyBill"
              name="monthlyBill"
              label={t('forms.monthlyBill')}
              placeholder="Average monthly bill (₹)"
              required
            />
            <div className="space-y-2">
              <label htmlFor="roof-type" className="block text-sm font-medium text-ink">
                {t('homes.estimator.form.roofType')}
              </label>
              <select
                id="roof-type"
                className="w-full rounded-[4px] border border-line px-3 py-2 text-base bg-alabaster text-ink"
              >
                <option value="flat">Flat roof</option>
                <option value="sloped">Sloped roof</option>
                <option value="terrace">Terrace</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="plan-select" className="block text-sm font-medium text-ink">
                {t('homes.estimator.form.plan')}
              </label>
              <select
                id="plan-select"
                className="w-full rounded-[4px] border border-line px-3 py-2 text-base bg-alabaster text-ink"
              >
                <option value="homes-subsidy-assisted">
                  {t('homes.plans.subsidyAssisted')}
                </option>
                <option value="homes-premium-express">
                  {t('homes.plans.premiumExpress')}
                </option>
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="consent" className="block text-sm font-medium text-ink">
                {t('forms.consent')}
              </label>
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                className="w-4 h-4 rounded bg-teal cursor-pointer"
                defaultChecked
              />
            </div>
            <Button
              type="submit"
              variant="primary"
            >
              {t('homes.estimator.submit')}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HomesSection;
