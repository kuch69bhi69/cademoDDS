'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import InquiryForm from '@/components/InquiryForm';

function InquiryContent() {
  const searchParams = useSearchParams();
  const service = searchParams.get('service') || '';

  return (
    <>
      {/* Hero */}
      <section className="gradient-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--gold)' }}>
            Get Started
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Submit Your Inquiry
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Fill in your details and our team will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <InquiryForm preselectedService={service} />

          {/* Info below form */}
          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-xl bg-gray-50">
              <svg className="w-8 h-8 mx-auto mb-3" style={{ color: 'var(--navy)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--navy)' }}>Quick Response</h4>
              <p className="text-xs text-gray-500">We respond within 24 hours</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gray-50">
              <svg className="w-8 h-8 mx-auto mb-3" style={{ color: 'var(--navy)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--navy)' }}>100% Confidential</h4>
              <p className="text-xs text-gray-500">Your data is secure with us</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gray-50">
              <svg className="w-8 h-8 mx-auto mb-3" style={{ color: 'var(--navy)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--navy)' }}>Free Consultation</h4>
              <p className="text-xs text-gray-500">First consultation is on us</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function InquiryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <InquiryContent />
    </Suspense>
  );
}
