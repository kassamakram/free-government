'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import SafeLinkWirelessArticle from './SafeLinkWirelessArticle';

export default function SafeLinkWirelessClient() {
  return (
    <>
      <Navbar />
      <main>
        <SafeLinkWirelessArticle />
      </main>
      <Footer />
    </>
  );
}
