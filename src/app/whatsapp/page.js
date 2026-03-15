import WhatsAppChat from '@/components/WhatsAppChat';

export const metadata = {
  title: 'WhatsApp Demo - DDS & Associates',
  description: 'Experience our automated WhatsApp inquiry system for instant assistance with CA services.',
};

export default function WhatsAppPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full mb-6 text-sm font-medium" style={{ background: 'rgba(37, 211, 102, 0.2)', color: '#25D366' }}>
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp Automation Demo
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Automated WhatsApp Inquiry System
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            See how clients can interact with DDS & Associates through WhatsApp automation. 
            Click on the options below to simulate the experience.
          </p>
        </div>
      </section>

      {/* Chat Section */}
      <section className="py-16" style={{ background: 'var(--gray-light)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Chat UI */}
            <div>
              <WhatsAppChat />
            </div>

            {/* Description */}
            <div className="lg:pt-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--navy)' }}>
                How It Works
              </h2>
              <div className="space-y-6">
                {[
                  {
                    step: '01',
                    title: 'Client Messages on WhatsApp',
                    desc: 'A potential client sends a message to your WhatsApp Business number.',
                  },
                  {
                    step: '02',
                    title: 'Automated Welcome & Service Menu',
                    desc: 'The bot instantly greets them and presents available services to choose from.',
                  },
                  {
                    step: '03',
                    title: 'Service-Specific Information',
                    desc: 'Based on their selection, detailed service information and next steps are shared.',
                  },
                  {
                    step: '04',
                    title: 'Lead Capture & Follow-up',
                    desc: 'Contact details are captured as a lead, and the CA team follows up personally.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex space-x-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-sm"
                      style={{ background: 'var(--navy)' }}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1" style={{ color: 'var(--navy)' }}>{item.title}</h3>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
                <h4 className="font-semibold mb-3" style={{ color: 'var(--navy)' }}>Benefits for CA Firms</h4>
                <ul className="space-y-2">
                  {[
                    '24/7 automated response to client inquiries',
                    'No missed leads — every message is captured',
                    'Professional first impression',
                    'Reduces manual follow-up work',
                    'Easy integration with existing WhatsApp Business',
                  ].map((benefit) => (
                    <li key={benefit} className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2 flex-shrink-0" style={{ color: '#25D366' }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
