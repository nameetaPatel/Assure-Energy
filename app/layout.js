import './globals.css';
import './energy.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import ScrollReveal from '@/components/ScrollReveal';
import LeadPopup from '@/components/LeadPopup';
import { fontVars } from '@/lib/fonts';
import { SITE } from '@/data/site';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Assure Energy System | Best Solar Power Company in Hyderabad',
    template: '%s | Assure Energy System',
  },
  description:
    'Assure Energy System, Hyderabad solar power company since 2013. On-grid, off-grid and hybrid solar, net metering, UPS, industrial batteries and solar products across Hyderabad, Tirupati and Visakhapatnam.',
  icons: { icon: '/img/logo.jpg' },
  openGraph: { siteName: SITE.name, type: 'website', images: ['/img/logo.jpg'] },
};

export const viewport = { themeColor: '#b3080c' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingButtons />
        <ScrollReveal />
        <LeadPopup />
      </body>
    </html>
  );
}
