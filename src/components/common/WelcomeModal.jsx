import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import './WelcomeModal.css';

const STORAGE_KEY = 'chefify_discover_seen';

const SLIDES = [
  {
    id: 1,
    image: '/images/visily-image-93.png',
    alt: 'Discover delicious recipes on Chefify',
  },
  {
    id: 2,
    image: '/images/visily-image-130.png',
    alt: 'Step-by-step cooking guides',
  },
  {
    id: 3,
    image: '/images/visily-image-93.png',
    alt: 'Join the Chefify community',
  },
];

export default function WelcomeModal() {
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem(STORAGE_KEY);
    // Show modal if user hasn't seen it, or always show during development for testing
    if (!hasSeen || import.meta.env.DEV) {
      const timer = setTimeout(() => setVisible(true), 400);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    sessionStorage.setItem(STORAGE_KEY, 'true');
    setVisible(false);
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      setActiveIndex(activeIndex + 1);
    } else {
      handleClose();
    }
  };

  const handleDot = (index) => {
    setActiveIndex(index);
  };

  if (!visible) return null;

  return (
    <div
      className="discover-modal__backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label="Discover Chefify"
    >
      <div className="discover-modal">
        <button
          className="discover-modal__close"
          onClick={handleClose}
          aria-label="Close"
        >
          <X />
        </button>

        <h2 className="discover-modal__title">Discover Chefify</h2>
        <p className="discover-modal__subtitle">
          Easy and delicious cooking instructions right here. Start exploring now!
        </p>

        <div className="discover-modal__carousel">
          <img
            key={activeIndex}
            src={SLIDES[activeIndex].image}
            alt={SLIDES[activeIndex].alt}
            className="discover-modal__carousel-img"
          />
        </div>

        <div className="discover-modal__dots" role="tablist">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              className={`discover-modal__dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => handleDot(index)}
              aria-label={`Go to slide ${index + 1}`}
              role="tab"
              aria-selected={index === activeIndex}
            />
          ))}
        </div>

        <div className="discover-modal__actions">
          <button className="discover-modal__next" onClick={handleNext}>
            {activeIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          </button>

          <button className="discover-modal__skip" onClick={handleClose}>
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
