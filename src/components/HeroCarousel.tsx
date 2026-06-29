'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import styles from './HeroCarousel.module.css';

const slides = [
  {
    id: 1,
    subtitle: 'Plots & Villas',
    title: 'QUALITY VALUE',
    description: 'Invest in prime residential plots and luxury villas in Gurgaon, customized to match your elite standards of modern living.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1920',
    link: '/properties?category=plots-villas',
  },
  {
    id: 2,
    subtitle: 'High-Rise Apartments',
    title: 'MODERN COMFORT',
    description: 'Experience spectacular skyline views and world-class amenities in our premium high-rise residences along Golf Course Road.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1920',
    link: '/properties?category=high-rise',
  },
  {
    id: 3,
    subtitle: 'Developer Partnerships',
    title: 'ELITE INVESTMENTS',
    description: 'Partner with top-tier developers for exclusive access to pre-launch commercial and residential investment opportunities.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920',
    link: '/properties?category=developer-partnership',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className={styles.hero}>
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.slide} ${index === current ? styles.activeSlide : ''}`}
        >
          {/* Zooming background image */}
          <div
            className={styles.backgroundImage}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className={styles.overlay} />
          
          <div className="container">
            <div className={styles.contentContainer}>
              <span className={styles.subtitle}>{slide.subtitle}</span>
              <h1 className={styles.title}>
                {slide.title.split(' ')[0]}{' '}
                <span className={styles.titleHighlight}>
                  {slide.title.split(' ').slice(1).join(' ')}
                </span>
              </h1>
              <p className={styles.description}>{slide.description}</p>
              <div className={styles.btnGroup}>
                <Link href={slide.link} className="btn-primary">
                  Explore Listings <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
                </Link>
                <Link href="/contact" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)', backgroundColor: 'rgba(255,255,255,0.05)' }}>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Nav Controls */}
      <button className={`${styles.navButton} ${styles.prevButton}`} onClick={prevSlide} aria-label="Previous Slide">
        <ChevronLeft size={24} />
      </button>
      <button className={`${styles.navButton} ${styles.nextButton}`} onClick={nextSlide} aria-label="Next Slide">
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className={styles.indicators}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === current ? styles.activeDot : ''}`}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
