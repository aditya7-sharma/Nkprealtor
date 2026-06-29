import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        {/* About section */}
        <div className={styles.footerLogoSec}>
          <div className={styles.footerLogo}>
            <svg
              className={styles.logoIcon}
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <div className={styles.logoText}>
              <span>NKP</span>
              <span className={styles.logoSubtext}>REALTORS</span>
            </div>
          </div>
          <p className={styles.footerDesc}>
            NKP Realtors LLP is a premier partnership firm in Gurgaon, founded by experienced professionals dedicated to offering quality and value in real estate listings, plots, villas, and high-rise residences.
          </p>
        </div>

        {/* Address section */}
        <div>
          <h4 className={styles.footerTitle}>Address</h4>
          <ul className={styles.footerList}>
            <li className={styles.footerItem}>
              <MapPin size={20} className={styles.footerIcon} />
              <span>
                10 A, Paschim Marg,<br />
                DLF Phase 1, Sector 26A,<br />
                Gurgaon, Haryana - 122002
              </span>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className={styles.footerTitle}>Contact</h4>
          <ul className={styles.footerList}>
            <li className={styles.footerItem}>
              <Phone size={18} className={styles.footerIcon} />
              <a href="tel:+917836008900" className={styles.footerLink}>
                +91 7836008900
              </a>
            </li>
            <li className={styles.footerItem}>
              <Mail size={18} className={styles.footerIcon} />
              <a href="mailto:nkprealtors@gmail.com" className={styles.footerLink}>
                nkprealtors@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Opening Hours & Socials */}
        <div>
          <h4 className={styles.footerTitle}>Opening Hours</h4>
          <ul className={styles.footerList} style={{ marginBottom: '1.5rem' }}>
            <li className={styles.footerItem}>
              <Clock size={18} className={styles.footerIcon} />
              <span>
                Mon-Sat: 10:30AM - 07:30PM<br />
                Wednesday: Closed
              </span>
            </li>
          </ul>
          <div className={styles.socialIcons}>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
              <Twitter size={18} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={styles.footerBottom}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '1rem' }}>
          <p>© Copyright <strong>NKP REALTORS</strong>. All Rights Reserved</p>
          <p>
            Designed by{' '}
            <a href="#" className={styles.designerLink}>
              Sujan Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
