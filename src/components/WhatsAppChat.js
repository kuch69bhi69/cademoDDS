'use client';

import { useState, useRef, useEffect } from 'react';

const botResponses = {
  initial: {
    text: 'Welcome to DDS & Associates! 🙏\n\nHow can we help you today? Please choose an option:',
    options: [
      { id: '1', label: '📊 GST Filing' },
      { id: '2', label: '📝 Income Tax Filing' },
      { id: '3', label: '🔍 Audit Services' },
      { id: '4', label: '👤 Speak to CA' },
    ],
  },
  '1': {
    text: 'Great choice! Our GST services include:\n\n✅ GST Registration\n✅ Monthly GSTR-1 & GSTR-3B Filing\n✅ Annual Return (GSTR-9)\n✅ GST Audit\n\nWould you like to proceed?',
    options: [
      { id: '1_yes', label: '✅ Yes, I need GST help' },
      { id: 'back', label: '⬅️ Back to menu' },
    ],
  },
  '2': {
    text: 'We handle all types of Income Tax Returns:\n\n✅ Individual / HUF Returns\n✅ Business Returns (ITR-3, ITR-4)\n✅ Capital Gains\n✅ Tax Planning & Optimization\n\nWould you like to proceed?',
    options: [
      { id: '2_yes', label: '✅ Yes, file my ITR' },
      { id: 'back', label: '⬅️ Back to menu' },
    ],
  },
  '3': {
    text: 'Our Audit services include:\n\n✅ Statutory Audit\n✅ Internal Audit\n✅ Tax Audit\n✅ GST Audit\n✅ Concurrent Audit\n\nWould you like to proceed?',
    options: [
      { id: '3_yes', label: '✅ Yes, I need audit services' },
      { id: 'back', label: '⬅️ Back to menu' },
    ],
  },
  '4': {
    text: 'Sure! You can reach our CA directly:\n\n👤 CA Dinesh Shah\n📞 +91 79 2658 4000\n📧 dinesh@ddsassociates.in\n\n⏰ Office Hours: Mon-Sat, 10AM - 7PM\n\nWould you like us to call you back?',
    options: [
      { id: '4_callback', label: '📞 Request Callback' },
      { id: 'back', label: '⬅️ Back to menu' },
    ],
  },
  '1_yes': {
    text: 'Wonderful! 🎉\n\nPlease share your details and our GST expert will contact you within 2 hours:\n\n📱 Call: +91 79 2658 4000\n📧 Email: gst@ddsassociates.in\n\nOr visit our office at:\n📍 614 Sakar-5, Ashram Road, Ahmedabad\n\nThank you for choosing DDS & Associates!',
    options: [
      { id: 'back', label: '⬅️ Back to menu' },
    ],
  },
  '2_yes': {
    text: 'Excellent! 🎉\n\nPlease share your details and our tax expert will contact you within 2 hours:\n\n📱 Call: +91 79 2658 4000\n📧 Email: tax@ddsassociates.in\n\nDocuments needed:\n📄 Form 16\n📄 Bank Statements\n📄 Investment Proofs\n\nThank you for choosing DDS & Associates!',
    options: [
      { id: 'back', label: '⬅️ Back to menu' },
    ],
  },
  '3_yes': {
    text: 'Perfect! 🎉\n\nOur audit team will reach out to discuss your requirements:\n\n📱 Call: +91 79 2658 4000\n📧 Email: audit@ddsassociates.in\n\nWe typically complete audits within 15-20 working days.\n\nThank you for choosing DDS & Associates!',
    options: [
      { id: 'back', label: '⬅️ Back to menu' },
    ],
  },
  '4_callback': {
    text: 'We\'ve noted your callback request! ✅\n\nOur CA will call you back within 30 minutes during business hours.\n\n⏰ Business Hours: Mon-Sat, 10AM - 7PM\n\nIf urgent, please call directly:\n📞 +91 79 2658 4000\n\nThank you! 🙏',
    options: [
      { id: 'back', label: '⬅️ Back to menu' },
    ],
  },
  back: null, // handled specially
};

export default function WhatsAppChat() {
  const [messages, setMessages] = useState([]);
  const [currentOptions, setCurrentOptions] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    // Start chat with initial message
    const initial = botResponses.initial;
    setTimeout(() => {
      setMessages([{ type: 'bot', text: initial.text, time: getTime() }]);
      setCurrentOptions(initial.options);
    }, 500);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function getTime() {
    return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  function handleOptionClick(option) {
    // Add user message
    const userMsg = { type: 'user', text: option.label, time: getTime() };
    setMessages(prev => [...prev, userMsg]);
    setCurrentOptions([]);

    setTimeout(() => {
      if (option.id === 'back') {
        const initial = botResponses.initial;
        setMessages(prev => [...prev, { type: 'bot', text: initial.text, time: getTime() }]);
        setCurrentOptions(initial.options);
      } else {
        const response = botResponses[option.id];
        if (response) {
          setMessages(prev => [...prev, { type: 'bot', text: response.text, time: getTime() }]);
          setCurrentOptions(response.options);
        }
      }
    }, 800);
  }

  return (
    <div className="max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
      {/* Header */}
      <div className="px-4 py-3 flex items-center space-x-3 text-white" style={{ background: '#075E54' }}>
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
          <span className="text-white font-bold text-sm">DDS</span>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-sm">DDS & Associates</p>
          <p className="text-xs text-green-200">online</p>
        </div>
        <div className="flex space-x-3 opacity-70">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M15.9 14.3H15l-.3-.3c1-1.1 1.6-2.7 1.6-4.3 0-3.7-3-6.7-6.7-6.7S3 6 3 9.7s3 6.7 6.7 6.7c1.6 0 3.2-.6 4.3-1.6l.3.3v.8l5.1 5.1 1.5-1.5-5-5.2zm-6.2 0c-2.6 0-4.6-2.1-4.6-4.6s2.1-4.6 4.6-4.6 4.6 2.1 4.6 4.6-2 4.6-4.6 4.6z" />
          </svg>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 7a2 2 0 10-.001-4.001A2 2 0 0012 7zm0 2a2 2 0 10-.001 3.999A2 2 0 0012 9zm0 6a2 2 0 10-.001 3.999A2 2 0 0012 15z" />
          </svg>
        </div>
      </div>

      {/* Chat Body */}
      <div className="whatsapp-bg h-[500px] overflow-y-auto p-4 space-y-3">
        {/* Date Chip */}
        <div className="text-center">
          <span className="inline-block px-4 py-1 bg-white/80 rounded-full text-xs text-gray-600 shadow-sm">
            Today
          </span>
        </div>

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] px-4 py-2 shadow-sm ${
                msg.type === 'user' ? 'chat-bubble-sent' : 'chat-bubble-received'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{msg.text}</p>
              <p className="text-[10px] text-gray-400 text-right mt-1">{msg.time}</p>
            </div>
          </div>
        ))}

        {/* Options */}
        {currentOptions.length > 0 && (
          <div className="space-y-2 pt-2">
            {currentOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleOptionClick(option)}
                className="block w-full text-left px-4 py-3 bg-white rounded-xl shadow-sm text-sm hover:bg-gray-50 transition-colors border border-gray-100"
                style={{ color: 'var(--navy)' }}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Bar (disabled - simulation only) */}
      <div className="px-3 py-2 bg-gray-100 flex items-center space-x-2">
        <div className="flex-1 bg-white rounded-full px-4 py-2 text-sm text-gray-400">
          Select an option above...
        </div>
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ background: '#075E54' }}>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
