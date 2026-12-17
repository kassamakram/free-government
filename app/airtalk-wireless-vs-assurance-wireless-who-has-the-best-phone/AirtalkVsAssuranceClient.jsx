'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AirtalkVsAssuranceArticle from './AirtalkVsAssuranceArticle';

export default function AirtalkVsAssuranceClient() {
  return (
    <>
      <Navbar />
      <main>
        <AirtalkVsAssuranceArticle />
      </main>
      <Footer />
    </>
  );
}
