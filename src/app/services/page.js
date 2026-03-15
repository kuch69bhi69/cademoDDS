import Link from 'next/link';

export const metadata = {
  title: 'Our Services - DDS & Associates Chartered Accountants',
  description: 'Comprehensive CA services including Income Tax Filing, GST Registration, Statutory Audit, Internal Audit, Company Compliance, and Financial Advisory.',
};

const services = [
  {
    title: 'Income Tax Filing',
    description: 'Expert income tax return filing for individuals, HUFs, partnerships, and companies. We ensure maximum deductions, timely filing, and full compliance with the latest tax regulations.',
    features: ['ITR-1 to ITR-7 Filing', 'Tax Planning & Optimization', 'Advance Tax Calculation', 'Capital Gains Computation', 'NRI Tax Returns', 'Tax Notice Handling'],
    icon: '📋',
  },
  {
    title: 'GST Registration & Filing',
    description: 'End-to-end GST compliance solutions from registration to monthly filing, annual returns, and audit. We keep your business GST-compliant with zero hassle.',
    features: ['New GST Registration', 'GSTR-1 & GSTR-3B Filing', 'Annual Return (GSTR-9)', 'GST Audit', 'E-Way Bill Management', 'GST Refund Claims'],
    icon: '📊',
  },
  {
    title: 'Statutory Audit',
    description: 'Comprehensive statutory audit services for private & public limited companies, LLPs, and other entities as required under the Companies Act and other statutes.',
    features: ['Company Audit', 'LLP Audit', 'Tax Audit (44AB)', 'Bank Audit', 'Co-operative Society Audit', 'Trust Audit'],
    icon: '🔍',
  },
  {
    title: 'Internal Audit',
    description: 'Risk-based internal audit framework to strengthen your internal controls, improve operational efficiency, and ensure compliance with organizational policies.',
    features: ['Risk Assessment', 'Process Review', 'Internal Control Evaluation', 'Compliance Testing', 'Management Reporting', 'Follow-up Audits'],
    icon: '🛡️',
  },
  {
    title: 'Company Compliance',
    description: 'Complete corporate compliance management including annual filings, board meeting procedures, and regulatory requirements for private and public companies.',
    features: ['Annual ROC Filing', 'Board Meeting Compliance', 'Director KYC', 'Share Transfer', 'Company Incorporation', 'LLP Registration'],
    icon: '🏢',
  },
  {
    title: 'Financial Advisory',
    description: 'Strategic financial advisory services for business growth, restructuring, and investment planning. We help you make informed financial decisions.',
    features: ['Business Valuation', 'Project Finance', 'Merger & Acquisition', 'Working Capital Management', 'Investment Advisory', 'Startup Advisory'],
    icon: '📈',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--gold)' }}>
            Our Expertise
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Professional CA Services
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Comprehensive chartered accountancy services designed to keep your business compliant and growing.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:direction-rtl' : ''}`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <span className="text-5xl mb-6 block">{service.icon}</span>
                  <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--navy)' }}>
                    {service.title}
                  </h2>
                  <p className="text-gray-500 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link
                    href={`/inquiry?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center px-6 py-3 rounded-xl text-white font-semibold transition-all hover:opacity-90"
                    style={{ background: 'var(--navy)' }}
                  >
                    Inquire About {service.title}
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="rounded-2xl p-8" style={{ background: 'var(--gray-light)' }}>
                    <h4 className="font-semibold mb-4" style={{ color: 'var(--navy)' }}>What&apos;s Included:</h4>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-gray-600">
                          <svg className="w-5 h-5 mr-3 flex-shrink-0" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-gray-300 mb-10 text-lg">
            Book a free consultation with our expert CAs and we&apos;ll guide you through the best options for your needs.
          </p>
          <Link
            href="/inquiry"
            className="inline-flex items-center px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
            style={{ background: 'var(--gold)', color: 'white' }}
          >
            Book Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
