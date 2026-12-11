'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Modal from '../../components/Modal';
import GovernmentHotspotDeviceGuideTopProvidersEligibility from './GovernmentHotspotDeviceGuideTopProvidersEligibility';

export default function ProviderClient() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    title: '',
    content: null,
  });

  const handleOpenPolicyModal = (policyKey) => {
    const pol = policiesData[policyKey];
    if (!pol) return;

    setModalState({
      isOpen: true,
      title: pol.title,
      content: <p>{pol.body}</p>,
    });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleScrollToPrograms = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/#programs';
    }
  };

  return (
    <>
      <Navbar onOpenPrograms={handleScrollToPrograms} />
      <main>
        <GovernmentHotspotDeviceGuideTopProvidersEligibility/>
      </main>
      <Footer
        onOpenPrograms={handleScrollToPrograms}
        onOpenPolicyModal={handleOpenPolicyModal}
      />
      <Modal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        title={modalState.title}
      >
        {modalState.content}
      </Modal>
    </>
  );
}
