'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import GovernmentCellPhoneArticle from './GovernmentCellPhoneArticle';

export default function GovernmentCellPhoneClient() {
  return (
    <>
      <Navbar />
      <main>
        <GovernmentCellPhoneArticle />
      </main>
      <Footer />
    </>
  );
}
