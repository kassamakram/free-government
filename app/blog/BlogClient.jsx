'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Blog from './Blog';

export default function BlogClient() {
  return (
    <>
      <Navbar />
      <main>
        <Blog />
      </main>
      <Footer />
    </>
  );
}
