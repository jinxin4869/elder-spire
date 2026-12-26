import { useCallback, useState } from 'react';
import { sfx } from '../audio/sfx.js';

/**
 * Manages mutually exclusive application modals (deck, analytics, compendium, titles).
 */
export function useModals() {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = useCallback((modalName) => {
    sfx.click();
    setActiveModal(modalName);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  return {
    activeModal,
    isOpen: (name) => activeModal === name,
    openModal,
    closeModal,
  };
}
