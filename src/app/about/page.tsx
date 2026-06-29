import React from 'react';
import Link from 'next/link';
import { Check, Smile, ClipboardList, Headphones, Users, Target, Eye, Home, Layers, Trees, Handshake } from 'lucide-react';
import styles from './about.module.css';

export default function About() {
  return (
    <>
      {/* Banner */}
      <section className="page-header-banner">
        <div className="container">
          <h1 className="page-header-title">About Us</h1>
          <p className="page-header-subtitle">
            NKP Realtors LLP is a premier real estate partnership firm founded by three highly experienced professionals.
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <div className="container breadcrumbs-content">
          <Link href="/">Home</Link>
          <span className="breadcrumbs-separator">/</span>
          <span className="breadcrumbs-active">About</span>
        </div>
      </div>

      {/* Who We Are Section */}
      <section className="section">
        <div className="container">
          <div className={styles.gridWhoWeAre}>
            <div>
              <span className="section-tag">Who We Are</span>
              <h2 className="section-title">NKP Realtors LLP is a partnership firm founded by three experienced professionals</h2>
              <p className="section-desc">
                NKP Realtors LLP is a partnership firm founded by three experienced professionals: <strong>Manjeet Singh</strong>, <strong>Pankaj Ahuja</strong>, and <strong>Inder Preet Singh</strong>. With over two decades in the real estate industry, our team possesses the skills and knowledge necessary to navigate the complexities of the market.
              </p>

              <ul className={styles.bullets}>
                <li className={styles.bulletItem}>
                  <Check size={20} className={styles.checkIcon} />
                  <span>From cozy apartments to luxurious villas, we have listings to suit every lifestyle and budget.</span>
                </li>
                <li className={styles.bulletItem}>
                  <Check size={20} className={styles.checkIcon} />
                  <span>Invest in prime plots and upscale villas with the assurance of quality and value.</span>
                </li>
                <li className={styles.bulletItem}>
                  <Check size={20} className={styles.checkIcon} />
                  <span>Experience modern living in high-rise apartments that offer stunning views and top-notch amenities.</span>
                </li>
              </ul>
            </div>

            {/* Collage Renders */}
            <div className={styles.collageContainer}>
              <div className={styles.collageImg1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800"
                  alt="Modern House Design"
                />
              </div>
              <div className={styles.collageImg2}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=500"
                  alt="Modern Living Room"
                />
              </div>
              <div className={styles.collageImg3}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=500"
                  alt="Kitchen Setup"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counters Section */}
      <section className={styles.counterSection}>
        <div className="container">
          <div className={styles.counterGrid}>
            <div className={styles.counterCard}>
              <Smile size={36} className={styles.counterIcon} />
              <span className={styles.counterNumber}>232</span>
              <span className={styles.counterLabel}>Happy Clients</span>
            </div>

            <div className={styles.counterCard}>
              <ClipboardList size={36} className={styles.counterIcon} />
              <span className={styles.counterNumber}>521</span>
              <span className={styles.counterLabel}>Projects</span>
            </div>

            <div className={styles.counterCard}>
              <Headphones size={36} className={styles.counterIcon} />
              <span className={styles.counterNumber}>1463</span>
              <span className={styles.counterLabel}>Hours Of Support</span>
            </div>

            <div className={styles.counterCard}>
              <Users size={36} className={styles.counterIcon} />
              <span className={styles.counterNumber}>15</span>
              <span className={styles.counterLabel}>Hard Workers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section">
        <div className="container">
          <div className={styles.gridMissionVision}>
            <div className={styles.missionImgWrapper}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
                alt="Workspace Meeting"
              />
            </div>

            <div>
              <div className={styles.mvBox}>
                <h3 className={styles.mvTitle}>
                  <Target size={24} style={{ color: 'var(--primary-color)' }} />
                  Our Mission
                </h3>
                <p className={styles.mvText}>
                  Our mission is to provide clients with comprehensive real estate solutions that meet their needs and exceed their expectations. We focus on building long-lasting relationships based on trust and transparency.
                </p>
              </div>

              <div className={styles.mvBox}>
                <h3 className={styles.mvTitle}>
                  <Eye size={24} style={{ color: 'var(--primary-color)' }} />
                  Our Vision
                </h3>
                <p className={styles.mvText}>
                  To be a leading real estate firm recognized for our integrity, expertise, and client-centric approach, helping clients achieve their real estate goals.
                </p>
              </div>

              {/* Offerings Grid */}
              <div className={styles.offeringsContainer}>
                <div className={styles.offeringCard}>
                  <div className={styles.offeringHeader}>
                    <Home size={18} className={styles.offeringIcon} />
                    <h4 className={styles.offeringTitle}>Residential Properties</h4>
                  </div>
                  <p className={styles.offeringDesc}>
                    From cozy apartments to luxurious villas, we have listings to suit every lifestyle and budget.
                  </p>
                </div>

                <div className={styles.offeringCard}>
                  <div className={styles.offeringHeader}>
                    <Trees size={18} className={styles.offeringIcon} />
                    <h4 className={styles.offeringTitle}>Plots & Villas</h4>
                  </div>
                  <p className={styles.offeringDesc}>
                    Invest in prime plots and upscale villas with the assurance of quality and value.
                  </p>
                </div>

                <div className={styles.offeringCard}>
                  <div className={styles.offeringHeader}>
                    <Layers size={18} className={styles.offeringIcon} />
                    <h4 className={styles.offeringTitle}>High-Rise Apartments</h4>
                  </div>
                  <p className={styles.offeringDesc}>
                    Experience modern living in high-rise apartments that offer stunning views and top-notch amenities.
                  </p>
                </div>

                <div className={styles.offeringCard}>
                  <div className={styles.offeringHeader}>
                    <Handshake size={18} className={styles.offeringIcon} />
                    <h4 className={styles.offeringTitle}>Developer Partnerships</h4>
                  </div>
                  <p className={styles.offeringDesc}>
                    We have established partnerships with reputable developers in the Gurgaon market, ensuring that our clients receive the best value-for-money deals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
