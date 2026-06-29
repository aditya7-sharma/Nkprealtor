'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search, MapPin, Bed, Bath, Maximize, X, Check, Mail, Phone, Calendar } from 'lucide-react';
import { Property } from '@/lib/types';
import styles from './properties.module.css';

function PropertiesContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Sync category filter if URL param changes
  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    async function fetchProperties() {
      setLoading(true);
      try {
        let url = '/api/properties';
        const params = new URLSearchParams();
        if (selectedCategory && selectedCategory !== 'all') {
          params.append('category', selectedCategory);
        }
        if (search) {
          params.append('search', search);
        }
        if (params.toString()) {
          url += `?${params.toString()}`;
        }
        const res = await fetch(url);
        const data = await res.json();
        if (Array.isArray(data)) {
          setProperties(data);
        }
      } catch (err) {
        console.error('Failed to load properties:', err);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(fetchProperties, 300); // debounce API call slightly for search inputs
    return () => clearTimeout(timer);
  }, [selectedCategory, search]);

  const categories = [
    { value: 'all', label: 'All Listings' },
    { value: 'plots-villas', label: 'Plots & Villas' },
    { value: 'high-rise', label: 'High-Rise Apartments' },
    { value: 'residential', label: 'Residential' },
    { value: 'developer-partnership', label: 'Developer Partnerships' },
  ];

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
      {/* Header Banner */}
      <section className="page-header-banner">
        <div className="container">
          <h1 className="page-header-title">Our Properties</h1>
          <p className="page-header-subtitle">
            Browse through our portfolio of premium real estate, residential options, and exclusive developer projects.
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <div className="container breadcrumbs-content">
          <Link href="/">Home</Link>
          <span className="breadcrumbs-separator">/</span>
          <span className="breadcrumbs-active">Properties</span>
        </div>
      </div>

      {/* Search & Filter section */}
      <section className={styles.searchFilterSec}>
        <div className="container">
          <div className={styles.searchFilterGrid}>
            {/* Search Input */}
            <div className={styles.searchBox}>
              <Search size={18} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search by title, location..."
                className={styles.searchInput}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Filter Tabs */}
            <div className={styles.filterTabs}>
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  className={`${styles.filterTab} ${selectedCategory === cat.value ? styles.activeTab : ''}`}
                  onClick={() => setSelectedCategory(cat.value)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-secondary)' }}>
              Loading properties...
            </div>
          ) : (
            <div className={styles.gridListings}>
              {properties.length === 0 ? (
                <div className={styles.noResults}>
                  <h3>No properties found matching your criteria.</h3>
                  <p style={{ marginTop: '0.5rem' }}>Try clearing filters or search keywords.</p>
                </div>
              ) : (
                properties.map((prop) => (
                  <div
                    key={prop.id}
                    className={styles.propertyCard}
                    onClick={() => setSelectedProperty(prop)}
                  >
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
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* Property Details Modal */}
      {selectedProperty && (
        <div className={styles.modalOverlay} onClick={() => setSelectedProperty(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.closeButton}
              onClick={() => setSelectedProperty(null)}
              aria-label="Close details"
            >
              <X size={20} />
            </button>
            <div className={styles.modalImageSec}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className={styles.modalImage}
              />
            </div>
            <div className={styles.modalBody}>
              <div className={styles.modalHeader}>
                <div>
                  <h2 className={styles.modalTitle}>{selectedProperty.title}</h2>
                  <div className={styles.location} style={{ fontSize: '1rem', margin: 0 }}>
                    <MapPin size={16} style={{ color: 'var(--primary-color)' }} />
                    <span>{selectedProperty.location}</span>
                  </div>
                </div>
                <div className={styles.modalPrice}>{selectedProperty.price}</div>
              </div>

              <div className={styles.modalMeta}>
                <span className="btn-secondary" style={{ pointerEvents: 'none', padding: '0.4rem 1rem', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700 }}>
                  {formatCategoryName(selectedProperty.type)}
                </span>
                {selectedProperty.beds !== undefined && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Bed size={18} /> {selectedProperty.beds} Bedrooms
                  </span>
                )}
                {selectedProperty.baths !== undefined && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Bath size={18} /> {selectedProperty.baths} Bathrooms
                  </span>
                )}
                {selectedProperty.area && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Maximize size={18} /> {selectedProperty.area}
                  </span>
                )}
              </div>

              <div>
                <h3 className={styles.modalDescTitle}>Property Description</h3>
                <p className={styles.modalDesc}>{selectedProperty.description}</p>

                {selectedProperty.features.length > 0 && (
                  <>
                    <h3 className={styles.modalDescTitle} style={{ marginTop: '2rem' }}>Amenities & Key Highlights</h3>
                    <ul className={styles.featuresList}>
                      {selectedProperty.features.map((feat, i) => (
                        <li key={i} className={styles.featureItem}>
                          <Check size={16} className={styles.featureCheck} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <div className={styles.modalFooter}>
                <Link
                  href={`/contact?subject=Inquiry for ${encodeURIComponent(selectedProperty.title)}`}
                  className="btn-primary"
                  onClick={() => setSelectedProperty(null)}
                >
                  <Mail size={16} style={{ marginRight: '0.5rem' }} />
                  Contact Partners
                </Link>
                <a
                  href="tel:+917836008900"
                  className="btn-secondary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Phone size={16} />
                  Call +91 7836008900
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function Properties() {
  return (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: '10rem 0' }}>Loading properties catalog...</div>}>
      <PropertiesContent />
    </Suspense>
  );
}
