export default function Testimonials() {
  const testimonials = [
    {
      name: 'Ramesh Agarwal',
      role: 'Managing Director, Agarwal Textiles',
      text: 'DDS & Associates has been handling our tax and compliance for over 10 years. Their attention to detail and timely service has saved us from many potential issues. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Founder, TechStart Solutions',
      text: 'From company incorporation to GST filing, the team guided us through every step. Their proactive approach to compliance is what sets them apart from other firms.',
      rating: 5,
    },
    {
      name: 'Dr. Ketan Patel',
      role: 'Senior Surgeon, Apollo Hospital',
      text: 'As a medical professional, I needed someone trustworthy to handle my finances. Dinesh bhai and his team have been exceptional with tax planning and return filing.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--gold)' }}>
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--navy)' }}>
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="card-hover bg-gray-50 rounded-2xl p-8 relative">
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <svg className="w-12 h-12" style={{ color: 'var(--navy)' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11h4v10H0z" />
                </svg>
              </div>

              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5" style={{ color: 'var(--gold)' }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed italic text-sm">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: 'var(--navy)' }}>
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="ml-3">
                  <p className="font-semibold text-sm" style={{ color: 'var(--navy)' }}>{testimonial.name}</p>
                  <p className="text-gray-400 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
