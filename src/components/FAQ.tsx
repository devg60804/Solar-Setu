import React from 'react';
import { useDictionary } from '../i18n';

const FAQ: React.FC = () => {
  const t = useDictionary('en');

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-ink mb-8">
          {t('faq.title')}
        </h2>

        <div className="space-y-2">
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-1"
          >
            <p className="text-sm font-medium text-ink">
              Who is eligible for the PM Surya Ghar subsidy?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-2"
          >
            <p className="text-sm font-medium text-ink">
              How does net metering work?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-3"
          >
            <p className="text-sm font-medium text-ink">
              How long does the process take?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-4"
          >
            <p className="text-sm font-medium text-ink">
              Do I need NOC from the building owner?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-5"
          >
            <p className="text-sm font-medium text-ink">
              What warranty do you provide?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-6"
          >
            <p className="text-sm font-medium text-ink">
              Is maintenance included?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-7"
          >
            <p className="text-sm font-medium text-ink">
              Are there financing options?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-8"
          >
            <p className="text-sm font-medium text-ink">
              What is the difference between the two plans?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-9"
          >
            <p className="text-sm font-medium text-ink">
              What if my DISCOM is slow?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div
            className="border rounded-lg p-4 hover:bg-mist transition-colors"
            role="button"
            tabIndex={0}
            aria-expanded="false"
            aria-controls="faq-10"
          >
            <p className="text-sm font-medium text-ink">
              What happens after installation?
            </p>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="ml-auto transition-transform duration-200"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
