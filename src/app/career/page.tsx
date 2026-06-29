'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Send, CheckCircle2, AlertCircle, Briefcase, MapPin, DollarSign, Clock } from 'lucide-react';
import styles from './career.module.css';

const openPositions = [
  {
    id: 'pos-1',
    title: 'Senior Property Consultant',
    location: 'DLF Phase 1, Gurgaon',
    type: 'Full-Time',
    compensation: '₹8,00,000 - ₹12,0,000 / year + commissions',
    description: 'Looking for a seasoned consultant with 4+ years experience in premium Gurgaon markets. Must possess stellar networking abilities and deep knowledge of high-end villas.'
  },
  {
    id: 'pos-2',
    title: 'Real Estate Sales Executive',
    location: 'Sector 54, Golf Course Road',
    type: 'Full-Time',
    compensation: '₹5,00,000 - ₹8,00,000 / year + commissions',
    description: 'Responsible for conducting client site visits, generating leads, and coordinating sales closings for luxury high-rise properties. Strong communication skills are vital.'
  },
  {
    id: 'pos-3',
    title: 'Client Relations Manager',
    location: 'Cyber City Hub, Gurgaon',
    type: 'Full-Time',
    compensation: '₹6,00,000 - ₹9,00,000 / year',
    description: 'Maintain relationships with HNIs and developer partners. Manage corporate accounts and resolve customer inquiries. Experience in luxury banking/hospitality is a plus.'
  }
];

export default function Career() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    resumeUrl: '',
    coverLetter: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    // Client validation
    if (!formData.name || !formData.email || !formData.phone || !formData.position || !formData.resumeUrl) {
      setError('Please fill in all required fields (Name, Email, Phone, Position, Resume URL).');
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/career', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          position: '',
          resumeUrl: '',
          coverLetter: ''
        });
      } else {
        setError(data.error || 'Failed to submit application.');
      }
    } catch (err) {
      console.error(err);
      setError('Network error. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Banner */}
      <section className="page-header-banner">
        <div className="container">
          <h1 className="page-header-title">Careers</h1>
          <p className="page-header-subtitle">
            Join a progressive team of real estate experts. Build your future with NKP Realtors.
          </p>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <div className="container breadcrumbs-content">
          <Link href="/">Home</Link>
          <span className="breadcrumbs-separator">/</span>
          <span className="breadcrumbs-active">Career</span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.careerGrid}>
            
            {/* Open Positions */}
            <div className={styles.introSec}>
              <div>
                <span className="section-tag">Grow With Us</span>
                <h2 className="section-title" style={{ fontSize: '2rem' }}>Current Opportunities</h2>
                <p className="section-desc" style={{ fontSize: '1rem' }}>
                  We are constantly looking for talented, self-motivated professionals to join our real estate consulting firm. Explore our open positions and send your details.
                </p>
              </div>

              <div className={styles.jobList}>
                {openPositions.map((job) => (
                  <div key={job.id} className={styles.jobCard}>
                    <h3 className={styles.jobTitle}>{job.title}</h3>
                    <div className={styles.jobMeta}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <MapPin size={12} /> {job.location}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={12} /> {job.type}
                      </span>
                    </div>
                    <p className={styles.jobDesc}>{job.description}</p>
                    <div style={{ marginTop: '1rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                      Salary range: <span style={{ color: 'var(--secondary-color)' }}>{job.compensation}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Form */}
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Apply Today</h2>
              <p className={styles.formDesc}>
                Provide your professional details and resume URL below to apply for your desired role.
              </p>

              {success ? (
                <div className={styles.successMessage}>
                  <CheckCircle2 size={48} />
                  <h3 className={styles.successTitle}>Application Submitted!</h3>
                  <p>
                    Thank you for applying. The NKP Realtors hiring board will review your profile and contact you shortly.
                  </p>
                  <button className="btn-secondary" onClick={() => setSuccess(false)} style={{ marginTop: '1rem' }}>
                    Apply for another position
                  </button>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  {error && (
                    <div className={styles.errorMessage}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertCircle size={18} />
                        {error}
                      </span>
                    </div>
                  )}

                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      className={styles.input}
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="e.g. rahul@example.com"
                      className={styles.input}
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone" className={styles.label}>Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="e.g. +91 9876543210"
                      className={styles.input}
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="position" className={styles.label}>Desired Position *</label>
                    <select
                      id="position"
                      name="position"
                      required
                      className={styles.select}
                      value={formData.position}
                      onChange={handleChange}
                    >
                      <option value="">Select a role</option>
                      {openPositions.map(pos => (
                        <option key={pos.id} value={pos.title}>{pos.title}</option>
                      ))}
                      <option value="General Inquiry">General Application / Other</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="resumeUrl" className={styles.label}>Resume Link (Google Drive, Dropbox, etc.) *</label>
                    <input
                      type="url"
                      id="resumeUrl"
                      name="resumeUrl"
                      required
                      placeholder="e.g. https://drive.google.com/..."
                      className={styles.input}
                      value={formData.resumeUrl}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="coverLetter" className={styles.label}>Short Cover Letter (Optional)</label>
                    <textarea
                      id="coverLetter"
                      name="coverLetter"
                      placeholder="Tell us about yourself and why you fit this role..."
                      className={styles.textarea}
                      value={formData.coverLetter}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`btn-primary ${styles.submitBtn}`}
                  >
                    <Send size={16} style={{ marginRight: '0.5rem' }} />
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
