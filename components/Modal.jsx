'use client';

import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, content, linkUrl, linkText }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="modalcover open" 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal">
        <button 
          className="closemodal" 
          onClick={onClose} 
          aria-label="Close dialog"
          type="button"
        >
          <X size={20} />
        </button>

        <h2 id="modalTitle">{title}</h2>

        <div className="modal-body-content">
          {typeof content === 'string' ? (
            <p>{content}</p>
          ) : (
            content
          )}
        </div>

        {linkUrl && (
          <div className="modal-cta-row">
            <a 
              className="btn dark" 
              href={linkUrl} 
              target="_blank" 
              rel={/^https?:\/\//i.test(linkUrl) && !linkUrl.includes('freephonewirelesszone.com') ? 'nofollow noopener noreferrer' : 'noopener noreferrer'}
            >
              <span>{linkText || 'Visit official page'}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
