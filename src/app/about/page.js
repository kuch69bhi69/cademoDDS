import Link from 'next/link';

export const metadata = {
  title: 'About Us - DDS & Associates Chartered Accountants',
  description: 'Learn about DDS & Associates, a peer-reviewed CA firm in Ahmedabad led by CA Dinesh Shah with over 18 years of experience.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--gold)' }}>
            About Us
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Your Trusted Financial Partner
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Built on integrity, driven by expertise — serving Ahmedabad&apos;s businesses since 2005.
          </p>
        </div>
      </section>

      {/* Firm Introduction */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--navy)' }}>
                About DDS & Associates
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  DDS & Associates is a professionally managed Chartered Accountancy firm established in 2005, 
                  headquartered in the heart of Ahmedabad. We provide comprehensive financial, taxation, and 
                  advisory services to businesses of all sizes.
                </p>
                <p>
                  Our firm has been peer-reviewed by the Institute of Chartered Accountants of India (ICAI), 
                  a testament to our commitment to quality and professional ethics. We combine deep technical 
                  expertise with practical business insights to deliver solutions that matter.
                </p>
                <p>
                  Over the years, we have served 500+ clients across industries including textiles, 
                  pharmaceuticals, IT, real estate, and manufacturing, helping them navigate complex 
                  regulatory requirements and achieve their financial goals.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              {[
                { number: '2005', label: 'Year Established' },
                { number: '500+', label: 'Clients Served' },
                { number: '15+', label: 'Team Members' },
                { number: '18+', label: 'Years of Experience' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center space-x-6 p-5 rounded-xl bg-gray-50">
                  <span className="text-3xl font-bold min-w-[80px]" style={{ color: 'var(--gold)' }}>
                    {stat.number}
                  </span>
                  <span className="text-gray-600 font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner Profile */}
      <section className="py-20" style={{ background: 'var(--gray-light)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--gold)' }}>
              Leadership
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ color: 'var(--navy)' }}>
              Meet Our Founding Partner
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
              <div className="grid lg:grid-cols-3 gap-10 items-center">
                {/* Photo Placeholder */}
                <div className="flex justify-center">
                  <div className="w-48 h-48 rounded-2xl flex items-center justify-center gradient-navy">
                    <span className="text-6xl font-bold text-white">DS</span>
                  </div>
                </div>

                {/* Profile */}
                <div className="lg:col-span-2">
                  <h3 className="text-2xl font-bold mb-1" style={{ color: 'var(--navy)' }}>
                    CA Dinesh Shah
                  </h3>
                  <p className="font-medium mb-4" style={{ color: 'var(--gold)' }}>
                    B.Com, FCA, DISA (ICAI)
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    CA Dinesh Shah is the founding partner of DDS & Associates with over 18 years of 
                    professional experience in taxation, audit, and financial advisory. A Fellow Member 
                    of the Institute of Chartered Accountants of India (ICAI) and holder of DISA 
                    (Diploma in Information Systems Audit), he brings a unique blend of traditional 
                    accounting expertise and modern technology-driven solutions.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Under his leadership, the firm has grown to serve over 500 clients and has been 
                    recognized as a Peer Reviewed firm by ICAI. He is known for his hands-on approach, 
                    ethical practice, and commitment to helping businesses thrive.
                  </p>

                  {/* Credentials */}
                  <div className="flex flex-wrap gap-3">
                    {[
                      'Fellow Chartered Accountant',
                      'DISA (ICAI)',
                      'Peer Reviewer',
                      'GST Expert',
                    ].map((cred) => (
                      <span
                        key={cred}
                        className="px-4 py-2 rounded-full text-sm font-medium"
                        style={{ background: 'rgba(30, 58, 95, 0.08)', color: 'var(--navy)' }}
                      >
                        {cred}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold" style={{ color: 'var(--navy)' }}>Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Integrity',
                description: 'We uphold the highest standards of professional ethics and transparency in all our engagements.',
                icon: '⚖️',
              },
              {
                title: 'Excellence',
                description: 'We continuously invest in learning and technology to deliver best-in-class services to our clients.',
                icon: '🏆',
              },
              {
                title: 'Client Focus',
                description: 'Every client receives personalized attention with solutions tailored to their unique business needs.',
                icon: '🤝',
              },
            ].map((value) => (
              <div key={value.title} className="text-center p-8 rounded-2xl card-hover bg-gray-50">
                <span className="text-4xl mb-4 block">{value.icon}</span>
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--navy)' }}>
                  {value.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-navy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Work With Us</h2>
          <p className="text-gray-300 mb-8">
            Experience the DDS difference. Let us handle your finances while you focus on growing your business.
          </p>
          <Link
            href="/inquiry"
            className="inline-flex items-center px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
            style={{ background: 'var(--gold)', color: 'white' }}
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
