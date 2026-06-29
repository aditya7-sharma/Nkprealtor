import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Bed, Bath, Maximize, Shield, Star, Award } from 'lucide-react';
import HeroCarousel from '@/components/HeroCarousel';
import { getProperties } from '@/lib/db';
import styles from './page.module.css';

export const revalidate = 0; // Disable caching to fetch updated properties on every request

export default async function Home() {
  const properties = getProperties().slice(0, 3); // Get first 3 properties for featured section

  const formatCategoryName = (type: string) => {
    switch (type) {
      case 'plots-villas': return 'Plots & Villas';
      case 'high-rise': return 'High-Rise';
      case 'residential': return 'Residential';
      case 'developer-partnership': return 'Partnership';
      default: return type;
    }
  };

  return (
    <>
      {/* Hero Slider */}
      <HeroCarousel />

      {/* Featured Properties */}
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className="section-tag">Featured Properties</span>
              <h2 className="section-title">Our Premium Listings</h2>
              <p className="section-desc">
                Explore a handpicked selection of top-tier residential units, luxury plots, and high-rise apartments in Gurgaon.
              </p>
            </div>
            <Link href="/properties" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              View All Properties <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.propertiesGrid}>
            {properties.map((prop) => (
              <div key={prop.id} className={styles.propertyCard}>
                <div className={styles.imageWrapper}>
                  <div className={styles.typeBadge}>{formatCategoryName(prop.type)}</div>
                  {prop.status && <div className={styles.statusBadge}>{prop.status}</div>}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className={styles.propertyImage}
                  />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.price}>{prop.price}</div>
                  <h3 className={styles.cardTitle}>{prop.title}</h3>
                  <div className={styles.location}>
                    <MapPin size={14} style={{ color: 'var(--primary-color)' }} />
                    <span>{prop.location}</span>
                  </div>
                  
                  <div className={styles.details}>
                    {prop.beds !== undefined && (
                      <div className={styles.detailItem}>
                        <Bed size={16} style={{ color: 'var(--text-light)' }} />
                        <span>{prop.beds} Beds</span>
                      </div>
                    )}
                    {prop.baths !== undefined && (
                      <div className={styles.detailItem}>
                        <Bath size={16} style={{ color: 'var(--text-light)' }} />
                        <span>{prop.baths} Baths</span>
                      </div>
                    )}
                    {prop.area && (
                      <div className={styles.detailItem}>
                        <Maximize size={16} style={{ color: 'var(--text-light)' }} />
                        <span>{prop.area}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">The NKP Realtors Standard</h2>
          <p className="section-desc" style={{ margin: '0 auto 3rem auto' }}>
            We bring two decades of real estate wisdom, offering transparent dealings and access to the finest properties in the region.
          </p>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <Shield size={32} />
              </div>
              <h3 className={styles.featureTitle}>Uncompromised Trust</h3>
              <p className={styles.featureDesc}>
                We prioritize transparent negotiations, clear property titles, and client-centric consulting to protect your investments.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <Star size={32} />
              </div>
              <h3 className={styles.featureTitle}>Quality & Value</h3>
              <p className={styles.featureDesc}>
                We screen and select projects based on architectural quality, location potential, developer credibility, and market value.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>
                <Award size={32} />
              </div>
              <h3 className={styles.featureTitle}>20+ Years Expertise</h3>
              <p className={styles.featureDesc}>
                Our founders bring a wealth of industry intelligence to help you navigate complexities and make highly profitable decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={`container ${styles.ctaContainer}`}>
          <h2 className={styles.ctaTitle}>Ready to Secure Your Next Big Investment?</h2>
          <p className={styles.ctaDesc}>
            Let our experienced partners guide you in finding premium plots, luxury villas, and high-rise apartments tailored to your vision.
          </p>
          <Link href="/contact" className="btn-primary" style={{ backgroundColor: 'white', color: 'var(--secondary-color)', boxShadow: '0 4px 14px rgba(255,255,255,0.2)' }}>
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
