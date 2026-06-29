'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import styles from './contact.module.css';

// Dynamically load leaflet map client-side only
const MapComponent = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div
      style={{
        height: '450px',
        width: '100%',
        backgroundColor: '#f1f5f9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '16px',
        color: 'var(--text-secondary)',
        border: '1px solid var(--border-color)',
      }}
    >
      Loading Interactive Map...
    </div>
  ),
});

function ContactContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: initialSubject,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Update subject if search params update
  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('Please fill in all fields.');
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        setError(data.error || 'Failed to send message.');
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
      {/* Testimonial Banner */}
      <section className={styles.testimonialSec}>
        <div className="container">
          <blockquote className={styles.testimonialQuote}>
            NKP Realtors made buying my home easy and stress-free. Their team was professional, knowledgeable, and truly cared about finding the right property for me. I'm grateful for their support every step of the way and highly recommend them!
          </blockquote>
          <div className={styles.testimonialAuthor}>— NKP Realtors Client</div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <div className="container breadcrumbs-content">
          <Link href="/">Home</Link>
          <span className="breadcrumbs-separator">/</span>
          <span className="breadcrumbs-active">Contact</span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Map Section */}
          <div className={styles.mapContainer}>
            <MapComponent />
          </div>

          {/* Contact details & Form */}
          <div className={styles.gridContact}>
            {/* Left Info Column */}
            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <div className={styles.iconWrapper}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className={styles.infoTitle}>Address</h3>
                  <p className={styles.infoText}>
                    10 A, Paschim Marg,<br />
                    DLF Phase 1, Sector 26A,<br />
                    Gurgaon, Haryana - 122002
                  </p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.iconWrapper}>
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className={styles.infoTitle}>Call Us</h3>
                  <p className={styles.infoText}>
                    <a href="tel:+917836008900">+91 7836008900</a>
                  </p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.iconWrapper}>
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className={styles.infoTitle}>Email Us</h3>
                  <p className={styles.infoText}>
                    <a href="mailto:nkprealtors@gmail.com">nkprealtors@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Send a Message</h2>
              <p className={styles.formDesc}>
                Whether you have property questions or investment inquiries, our partner team is ready to assist.
              </p>

              {success ? (
                <div className={styles.successMessage}>
                  <CheckCircle2 size={48} />
                  <h3 className={styles.successTitle}>Inquiry Sent Successfully!</h3>
                  <p>
                    Thank you for reaching out. A partner consultant will review your message and reply via email within 24 hours.
                  </p>
                  <button className="btn-secondary" onClick={() => setSuccess(false)} style={{ marginTop: '1rem' }}>
                    Send another message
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

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name" className={styles.label}>Your Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="e.g. Amit Kumar"
                        className={styles.input}
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="email" className={styles.label}>Your Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="e.g. amit@example.com"
                        className={styles.input}
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="subject" className={styles.label}>Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      placeholder="e.g. Villa price inquiry, Plot availability"
                      className={styles.input}
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="message" className={styles.label}>Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Tell us about your property goals or ask your question..."
                      className={styles.textarea}
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`btn-primary ${styles.submitBtn}`}
                  >
                    <Send size={16} style={{ marginRight: '0.5rem' }} />
                    {submitting ? 'Sending...' : 'Send Message'}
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

export default function Contact() {
  return (
    <Suspense fallback={<div style={{ textAlign: 'center', padding: '10rem 0' }}>Loading contact page...</div>}>
      <ContactContent />
    </Suspense>
  );
}
