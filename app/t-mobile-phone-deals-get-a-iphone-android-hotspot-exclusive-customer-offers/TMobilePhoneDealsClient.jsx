'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import TMobilePhoneDealsArticle from './TMobilePhoneDealsArticle';

export default function TMobilePhoneDealsClient() {
  return (
    <>
      <Navbar />
      <main>
        <TMobilePhoneDealsArticle />
      </main>
      <Footer />
    </>
  );
}
