'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import TotalWirelessGuide from './TotalWirelessGuide';

export default function TotalWirelessGuideClient() {
  return (
    <>
      <Navbar />
      <main>
        <TotalWirelessGuide />
      </main>
      <Footer />
    </>
  );
}
