'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import MotorolaPhone from './MotorolaPhone';

export default function MotorolaPhoneClient() {
  return (
    <>
      <Navbar />
      <main>
        <MotorolaPhone />
      </main>
      <Footer />
    </>
  );
}
