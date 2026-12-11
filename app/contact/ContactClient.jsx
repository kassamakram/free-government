'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Contact from './Contact';

export default function ContactClient() {
  return (
    <>
      <Navbar />
      <main>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
