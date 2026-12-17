'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import GalaxyS10Article from './GalaxyS10Article';

export default function GalaxyS10Client() {
  return (
    <>
      <Navbar />
      <main>
        <GalaxyS10Article />
      </main>
      <Footer />
    </>
  );
}
