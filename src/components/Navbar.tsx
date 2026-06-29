'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Home, Info, Building2, Briefcase, Mail, LayoutDashboard } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [propertiesDropdownOpen, setPropertiesDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setPropertiesDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: Info },
    { 
      name: 'Properties', 
      href: '/properties', 
      icon: Building2,
      dropdown: [
        { name: 'All Listings', href: '/properties' },
        { name: 'Plots & Villas', href: '/properties?category=plots-villas' },
        { name: 'High-Rise Apartments', href: '/properties?category=high-rise' },
        { name: 'Residential', href: '/properties?category=residential' },
        { name: 'Developer Partnerships', href: '/properties?category=developer-partnership' }
      ]
    },
    { name: 'Career', href: '/career', icon: Briefcase },
    { name: 'Contact', href: '/contact', icon: Mail },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.navContainer}`}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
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
          </Link>

          {/* Desktop Nav */}
          <ul className={styles.navMenu}>
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.name} className={styles.navItem}>
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${isActive(link.href) ? styles.activeLink : ''}`}
                  >
                    <Icon size={16} />
                    {link.name}
                    {link.dropdown && <ChevronDown size={14} />}
                  </Link>

                  {link.dropdown && (
                    <ul className={styles.dropdownMenu}>
                      {link.dropdown.map((subItem) => (
                        <li key={subItem.name} className={styles.dropdownItem}>
                          <Link href={subItem.href} className={styles.dropdownLink}>
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
            
            {/* Dashboard Button */}
            <li>
              <Link href="/admin" className={styles.adminBtn}>
                <LayoutDashboard size={14} />
                Admin
              </Link>
            </li>
          </ul>

          {/* Mobile menu toggle */}
          <button 
            className={styles.mobileToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.drawerOpen : ''}`}>
        {navLinks.map((link) => {
          const Icon = link.icon;
          return (
            <div key={link.name}>
              {link.dropdown ? (
                <>
                  <button
                    className={`${styles.mobileNavLink} ${isActive(link.href) ? styles.mobileActiveLink : ''}`}
                    onClick={() => setPropertiesDropdownOpen(!propertiesDropdownOpen)}
                    style={{ width: '100%', textAlign: 'left' }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Icon size={18} />
                      {link.name}
                    </span>
                    <ChevronDown size={16} style={{ transform: propertiesDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  {propertiesDropdownOpen && (
                    <div className={styles.mobileDropdown}>
                      {link.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className={styles.mobileDropdownLink}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={link.href}
                  className={`${styles.mobileNavLink} ${isActive(link.href) ? styles.mobileActiveLink : ''}`}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Icon size={18} />
                    {link.name}
                  </span>
                </Link>
              )}
            </div>
          );
        })}
        
        {/* Mobile Admin Link */}
        <Link
          href="/admin"
          className={styles.mobileNavLink}
          style={{ borderBottom: 'none' }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary-color)', fontWeight: 700 }}>
            <LayoutDashboard size={18} />
            Admin Dashboard
          </span>
        </Link>
      </div>
    </>
  );
}
