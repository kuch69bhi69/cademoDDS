import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

export const metadata = {
  title: 'DDS & Associates - Chartered Accountants in Ahmedabad',
  description: 'Trusted Chartered Accountants in Ahmedabad providing Income Tax Filing, GST Registration, Audit, Compliance, and Financial Advisory services.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-white">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
