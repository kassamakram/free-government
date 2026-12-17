'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import XfinityPhoneDealsArticle from './XfinityPhoneDealsArticle';

export default function XfinityPhoneDealsClient() {
  return (
    <>
      <Navbar />
      <main>
        <XfinityPhoneDealsArticle />
      </main>
      <Footer />
    </>
  );
}
