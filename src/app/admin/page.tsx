'use client';

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Mail, 
  Briefcase, 
  Plus, 
  Trash2, 
  Edit, 
  ExternalLink, 
  LayoutDashboard, 
  ChevronRight, 
  X,
  PlusCircle,
  Lock,
  AlertCircle
} from 'lucide-react';
import { Property, ContactInquiry, JobApplication } from '@/lib/types';
import styles from './admin.module.css';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'properties' | 'inquiries' | 'applications'>('overview');
  const [data, setData] = useState<{
    properties: Property[];
    inquiries: ContactInquiry[];
    applications: JobApplication[];
    stats: {
      totalProperties: number;
      totalInquiries: number;
      totalApplications: number;
    };
  } | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Authorization State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Property Form State
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formPropId, setFormPropId] = useState('');
  const [propForm, setPropForm] = useState({
    title: '',
    type: 'plots-villas' as Property['type'],
    price: '',
    location: '',
    description: '',
    image: '',
    beds: '',
    baths: '',
    area: '',
    status: 'For Sale' as Property['status'],
    featuresString: ''
  });

  const verifyAndFetch = async (token: string) => {
    setLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ passcode: token })
      });
      const json = await res.json();
      if (res.ok) {
        setData(json);
        setIsAuthenticated(true);
        sessionStorage.setItem('nkp_admin_passcode', token);
      } else {
        setAuthError(json.error || 'Access Denied. Invalid Passcode.');
        sessionStorage.removeItem('nkp_admin_passcode');
      }
    } catch (err) {
      console.error(err);
      setAuthError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminData = async () => {
    const token = sessionStorage.getItem('nkp_admin_passcode') || '';
    setLoading(true);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ passcode: token })
      });
      const json = await res.json();
      if (res.ok) {
        setData(json);
      }
    } catch (err) {
      console.error('Failed to load admin stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem('nkp_admin_passcode');
    if (saved) {
      verifyAndFetch(saved);
    } else {
      setLoading(false);
    }
  }, []);

  const showAlert = (type: 'success' | 'error', message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  // Property CRUD actions
  const handleEditClick = (prop: Property) => {
    setIsEditing(true);
    setFormPropId(prop.id);
    setPropForm({
      title: prop.title,
      type: prop.type,
      price: prop.price,
      location: prop.location,
      description: prop.description,
      image: prop.image,
      beds: prop.beds !== undefined ? String(prop.beds) : '',
      baths: prop.baths !== undefined ? String(prop.baths) : '',
      area: prop.area || '',
      status: prop.status || 'For Sale',
      featuresString: prop.features.join(', ')
    });
    setShowForm(true);
  };

  const handleAddNewClick = () => {
    setIsEditing(false);
    setFormPropId('');
    setPropForm({
      title: '',
      type: 'plots-villas',
      price: '',
      location: '',
      description: '',
      image: '',
      beds: '',
      baths: '',
      area: '',
      status: 'For Sale',
      featuresString: ''
    });
    setShowForm(true);
  };

  const handlePropFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setPropForm({
      ...propForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!propForm.title || !propForm.price || !propForm.location || !propForm.description || !propForm.image) {
      showAlert('error', 'All primary fields (Title, Price, Location, Image, Description) are required.');
      return;
    }

    const payload = {
      ...propForm,
      beds: propForm.beds ? Number(propForm.beds) : '',
      baths: propForm.baths ? Number(propForm.baths) : '',
      features: propForm.featuresString.split(',').map(f => f.trim()).filter(Boolean)
    };

    try {
      const token = sessionStorage.getItem('nkp_admin_passcode') || '';
      const url = isEditing 
        ? `/api/properties/${formPropId}?passcode=${encodeURIComponent(token)}` 
        : `/api/properties?passcode=${encodeURIComponent(token)}`;
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        showAlert('success', `Property ${isEditing ? 'updated' : 'added'} successfully!`);
        setShowForm(false);
        fetchAdminData();
      } else {
        const errData = await res.json();
        showAlert('error', errData.error || 'Failed to save property.');
      }
    } catch (err) {
      console.error(err);
      showAlert('error', 'Server error. Please try again.');
    }
  };

  const handleDeleteProperty = async (id: string) => {
    if (!confirm('Are you sure you want to delete this property?')) return;

    try {
      const token = sessionStorage.getItem('nkp_admin_passcode') || '';
      const res = await fetch(`/api/properties/${id}?passcode=${encodeURIComponent(token)}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        showAlert('success', 'Property deleted successfully!');
        fetchAdminData();
      } else {
        showAlert('error', 'Failed to delete property.');
      }
    } catch (err) {
      console.error(err);
      showAlert('error', 'Server error. Please try again.');
    }
  };

  const formatCategoryName = (type: string) => {
    switch (type) {
      case 'plots-villas': return 'Plots & Villas';
      case 'high-rise': return 'High-Rise';
      case 'residential': return 'Residential';
      case 'developer-partnership': return 'Partnership';
      default: return type;
    }
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const setError = (msg: string) => {
    if (msg) showAlert('error', msg);
  };

  if (!isAuthenticated) {
    return (
      <section className={styles.loginSection}>
        <div className={styles.loginCard}>
          <div className={styles.loginIconWrapper}>
            <Lock size={32} />
          </div>
          <h2 className={styles.loginTitle}>Admin Portal</h2>
          <p className={styles.loginDesc}>Enter the private passcode to unlock listings and inbox submissions.</p>

          <form onSubmit={(e) => { e.preventDefault(); verifyAndFetch(passcode); }} className={styles.loginForm}>
            {authError && (
              <div className={styles.loginErrorMsg}>
                <AlertCircle size={16} />
                <span>{authError}</span>
              </div>
            )}
            <div>
              <label htmlFor="passcode" className={styles.passcodeLabel}>Admin Passcode</label>
              <input
                id="passcode"
                type="password"
                placeholder="••••••••"
                className={styles.passcodeInput}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required
                autoFocus
              />
            </div>
            <button type="submit" className={styles.loginButton} disabled={loading}>
              {loading ? 'Unlocking...' : 'Unlock Access'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.dashboard}>
      <div className="container">
        
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>NKP Admin Portal</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Manage property listings, view client inquiries, and inspect job applications.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
              className="btn-secondary" 
              style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} 
              onClick={() => {
                sessionStorage.removeItem('nkp_admin_passcode');
                setIsAuthenticated(false);
                setPasscode('');
                setData(null);
              }}
            >
              Log Out
            </button>
            {activeTab === 'properties' && !showForm && (
              <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }} onClick={handleAddNewClick}>
                <Plus size={14} style={{ marginRight: '0.25rem' }} /> Add Property
              </button>
            )}
          </div>
        </div>

        {/* Stats Summary cards */}
        {data && (
          <div className={styles.statsGrid}>
            <div className={styles.statCard} onClick={() => setActiveTab('properties')} style={{ cursor: 'pointer' }}>
              <div className={styles.statContent}>
                <span className={styles.statNum}>{data.stats.totalProperties}</span>
                <span className={styles.statLabel}>Active Properties</span>
              </div>
              <div className={styles.statIcon}>
                <Building2 size={24} />
              </div>
            </div>

            <div className={styles.statCard} onClick={() => setActiveTab('inquiries')} style={{ cursor: 'pointer' }}>
              <div className={styles.statContent}>
                <span className={styles.statNum}>{data.stats.totalInquiries}</span>
                <span className={styles.statLabel}>Client Inquiries</span>
              </div>
              <div className={styles.statIcon}>
                <Mail size={24} />
              </div>
            </div>

            <div className={styles.statCard} onClick={() => setActiveTab('applications')} style={{ cursor: 'pointer' }}>
              <div className={styles.statContent}>
                <span className={styles.statNum}>{data.stats.totalApplications}</span>
                <span className={styles.statLabel}>Job Applications</span>
              </div>
              <div className={styles.statIcon}>
                <Briefcase size={24} />
              </div>
            </div>
          </div>
        )}

        {/* Tab Controls */}
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'overview' ? styles.activeTab : ''}`}
            onClick={() => { setActiveTab('overview'); setShowForm(false); }}
          >
            Overview
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'properties' ? styles.activeTab : ''}`}
            onClick={() => { setActiveTab('properties'); }}
          >
            Properties Manager
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'inquiries' ? styles.activeTab : ''}`}
            onClick={() => { setActiveTab('inquiries'); setShowForm(false); }}
          >
            Form Inquiries ({data?.inquiries.length || 0})
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'applications' ? styles.activeTab : ''}`}
            onClick={() => { setActiveTab('applications'); setShowForm(false); }}
          >
            Job Applicants ({data?.applications.length || 0})
          </button>
        </div>

        {alert && (
          <div className={`${styles.alert} ${alert.type === 'success' ? styles.alertSuccess : styles.alertError}`}>
            {alert.message}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-secondary)' }}>
            Fetching portal data...
          </div>
        ) : (
          <>
            {/* 1. OVERVIEW TAB */}
            {activeTab === 'overview' && data && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div className={styles.contentCard}>
                  <h2 className={styles.cardTitle} style={{ marginBottom: '1.5rem' }}>Recent Client Inquiries</h2>
                  {data.inquiries.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)' }}>No inquiries received yet.</p>
                  ) : (
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th className={styles.th}>Name</th>
                          <th className={styles.th}>Email</th>
                          <th className={styles.th}>Subject</th>
                          <th className={styles.th}>Date</th>
                          <th className={styles.th}>Details</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.inquiries.slice(0, 3).map((inq) => (
                          <tr key={inq.id} className={styles.rowHover}>
                            <td className={styles.td}>{inq.name}</td>
                            <td className={styles.td}>{inq.email}</td>
                            <td className={styles.td}>{inq.subject}</td>
                            <td className={styles.td}>{formatDate(inq.timestamp)}</td>
                            <td className={styles.td}>
                              <button 
                                className={styles.editBtn}
                                onClick={() => setActiveTab('inquiries')}
                              >
                                View Message
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>

                <div className={styles.contentCard}>
                  <h2 className={styles.cardTitle} style={{ marginBottom: '1.5rem' }}>Recent Job Applications</h2>
                  {data.applications.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)' }}>No career applications submitted yet.</p>
                  ) : (
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th className={styles.th}>Applicant</th>
                          <th className={styles.th}>Position</th>
                          <th className={styles.th}>Resume</th>
                          <th className={styles.th}>Date</th>
                          <th className={styles.th}>Details</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.applications.slice(0, 3).map((app) => (
                          <tr key={app.id} className={styles.rowHover}>
                            <td className={styles.td}>
                              <div>
                                <div style={{ fontWeight: 600 }}>{app.name}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{app.email}</div>
                              </div>
                            </td>
                            <td className={styles.td}>{app.position}</td>
                            <td className={styles.td}>
                              <a href={app.resumeUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--primary-color)' }}>
                                Link <ExternalLink size={12} />
                              </a>
                            </td>
                            <td className={styles.td}>{formatDate(app.timestamp)}</td>
                            <td className={styles.td}>
                              <button 
                                className={styles.editBtn}
                                onClick={() => setActiveTab('applications')}
                              >
                                Review
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {/* 2. PROPERTIES MANAGER TAB (CRUD) */}
            {activeTab === 'properties' && data && (
              <div className={styles.contentCard}>
                {showForm ? (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '2rem' }}>
                      <h2 className={styles.cardTitle}>{isEditing ? 'Edit Property Listing' : 'Add New Property Listing'}</h2>
                      <button onClick={() => setShowForm(false)} style={{ color: 'var(--text-secondary)' }}>
                        <X size={20} />
                      </button>
                    </div>

                    <form onSubmit={handleSaveProperty}>
                      <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                          <label className={styles.label}>Property Title *</label>
                          <input 
                            type="text" 
                            name="title" 
                            required 
                            placeholder="e.g. Luxury 4 BHK Villa"
                            className={styles.input} 
                            value={propForm.title} 
                            onChange={handlePropFormChange}
                          />
                        </div>

                        <div className={styles.formGrid} style={{ gridTemplateColumns: '1fr 1fr', margin: 0, padding: 0 }}>
                          <div className={styles.formGroup}>
                            <label className={styles.label}>Type *</label>
                            <select 
                              name="type" 
                              required 
                              className={styles.select} 
                              value={propForm.type} 
                              onChange={handlePropFormChange}
                            >
                              <option value="plots-villas">Plots & Villas</option>
                              <option value="high-rise">High-Rise Apartments</option>
                              <option value="residential">Residential</option>
                              <option value="developer-partnership">Developer Partnership</option>
                            </select>
                          </div>
                          
                          <div className={styles.formGroup}>
                            <label className={styles.label}>Status *</label>
                            <select 
                              name="status" 
                              required 
                              className={styles.select} 
                              value={propForm.status} 
                              onChange={handlePropFormChange}
                            >
                              <option value="For Sale">For Sale</option>
                              <option value="For Rent">For Rent</option>
                              <option value="Sold">Sold</option>
                            </select>
                          </div>
                        </div>

                        <div className={styles.formGroup}>
                          <label className={styles.label}>Price *</label>
                          <input 
                            type="text" 
                            name="price" 
                            required 
                            placeholder="e.g. ₹5.5 Crores"
                            className={styles.input} 
                            value={propForm.price} 
                            onChange={handlePropFormChange}
                          />
                        </div>

                        <div className={styles.formGroup}>
                          <label className={styles.label}>Location *</label>
                          <input 
                            type="text" 
                            name="location" 
                            required 
                            placeholder="e.g. DLF Phase 1, Gurgaon"
                            className={styles.input} 
                            value={propForm.location} 
                            onChange={handlePropFormChange}
                          />
                        </div>

                        <div className={styles.formGroup}>
                          <label className={styles.label}>Image URL *</label>
                          <input 
                            type="url" 
                            name="image" 
                            required 
                            placeholder="e.g. https://images.unsplash.com/..."
                            className={styles.input} 
                            value={propForm.image} 
                            onChange={handlePropFormChange}
                          />
                        </div>

                        <div className={styles.formGrid} style={{ gridTemplateColumns: '1fr 1fr 1fr', margin: 0, padding: 0 }}>
                          <div className={styles.formGroup}>
                            <label className={styles.label}>Beds (Optional)</label>
                            <input 
                              type="number" 
                              name="beds" 
                              placeholder="e.g. 4"
                              className={styles.input} 
                              value={propForm.beds} 
                              onChange={handlePropFormChange}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.label}>Baths (Optional)</label>
                            <input 
                              type="number" 
                              name="baths" 
                              placeholder="e.g. 5"
                              className={styles.input} 
                              value={propForm.baths} 
                              onChange={handlePropFormChange}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.label}>Area (e.g. 4500 sqft)</label>
                            <input 
                              type="text" 
                              name="area" 
                              placeholder="e.g. 3,500 sqft"
                              className={styles.input} 
                              value={propForm.area} 
                              onChange={handlePropFormChange}
                            />
                          </div>
                        </div>

                        <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                          <label className={styles.label}>Amenities & Highlights (comma separated list)</label>
                          <input 
                            type="text" 
                            name="featuresString" 
                            placeholder="e.g. Private Pool, Near Metro, Home Automation, 3 Car Parking"
                            className={styles.input} 
                            value={propForm.featuresString} 
                            onChange={handlePropFormChange}
                          />
                        </div>

                        <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                          <label className={styles.label}>Property Description *</label>
                          <textarea 
                            name="description" 
                            required 
                            placeholder="Detailed description of the property features and location benefits..."
                            className={styles.textarea} 
                            value={propForm.description} 
                            onChange={handlePropFormChange}
                          />
                        </div>
                      </div>

                      <div className={styles.formActions}>
                        <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>
                          Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                          {isEditing ? 'Update Listing' : 'Publish Listing'}
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                      <h2 className={styles.cardTitle}>Properties Portfolio</h2>
                    </div>

                    {data.properties.length === 0 ? (
                      <p style={{ color: 'var(--text-secondary)' }}>No properties in database. Click Add Property to seed one!</p>
                    ) : (
                      <table className={styles.table}>
                        <thead>
                          <tr>
                            <th className={styles.th}>Image</th>
                            <th className={styles.th}>Title</th>
                            <th className={styles.th}>Type</th>
                            <th className={styles.th}>Location</th>
                            <th className={styles.th}>Price</th>
                            <th className={styles.th}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.properties.map((prop) => (
                            <tr key={prop.id} className={styles.rowHover}>
                              <td className={styles.td}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={prop.image} alt={prop.title} style={{ width: '64px', height: '48px', objectFit: 'cover', borderRadius: '4px' }} />
                              </td>
                              <td className={styles.td} style={{ fontWeight: 600 }}>{prop.title}</td>
                              <td className={styles.td}>
                                <span className={`${styles.badge} ${styles.badgePrimary}`}>{formatCategoryName(prop.type)}</span>
                              </td>
                              <td className={styles.td}>{prop.location}</td>
                              <td className={styles.td} style={{ color: 'var(--primary-color)', fontWeight: 700 }}>{prop.price}</td>
                              <td className={styles.td}>
                                <div className={styles.actionCell}>
                                  <button onClick={() => handleEditClick(prop)} className={styles.editBtn} style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                    <Edit size={14} /> Edit
                                  </button>
                                  <button onClick={() => handleDeleteProperty(prop.id)} className={styles.deleteBtn} style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                    <Trash2 size={14} /> Delete
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 3. CONTACT FORM INQUIRIES TAB */}
            {activeTab === 'inquiries' && data && (
              <div className={styles.contentCard}>
                <h2 className={styles.cardTitle} style={{ marginBottom: '1.5rem' }}>Client Inquiry Inbox</h2>
                {data.inquiries.length === 0 ? (
                  <p style={{ color: 'var(--text-secondary)' }}>Inbox is empty.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {data.inquiries.map((inq) => (
                      <div key={inq.id} style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
                          <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Inquiry Details</span>
                            <h3 style={{ fontSize: '1.2rem', color: 'var(--secondary-color)', fontWeight: 800, marginTop: '0.2rem' }}>{inq.subject}</h3>
                          </div>
                          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{formatDate(inq.timestamp)}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                          <div>
                            <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>From:</span> {inq.name}
                          </div>
                          <div>
                            <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>Email:</span> <a href={`mailto:${inq.email}`} style={{ color: 'var(--primary-color)' }}>{inq.email}</a>
                          </div>
                        </div>
                        <div className={styles.detailBox}>
                          <div className={styles.detailTitle}>Message Body</div>
                          <div className={styles.detailText}>{inq.message}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. CAREER APPLICATIONS TAB */}
            {activeTab === 'applications' && data && (
              <div className={styles.contentCard}>
                <h2 className={styles.cardTitle} style={{ marginBottom: '1.5rem' }}>Job Application Review</h2>
                {data.applications.length === 0 ? (
                  <p style={{ color: 'var(--text-secondary)' }}>No career submissions yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {data.applications.map((app) => (
                      <div key={app.id} style={{ border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
                          <div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Position Applied</span>
                            <h3 style={{ fontSize: '1.2rem', color: 'var(--secondary-color)', fontWeight: 800, marginTop: '0.2rem' }}>{app.position}</h3>
                          </div>
                          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{formatDate(app.timestamp)}</span>
                        </div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                          <div>
                            <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>Applicant:</span> {app.name}
                          </div>
                          <div>
                            <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>Email:</span> <a href={`mailto:${app.email}`} style={{ color: 'var(--primary-color)' }}>{app.email}</a>
                          </div>
                          <div>
                            <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>Phone:</span> <a href={`tel:${app.phone}`} style={{ color: 'var(--primary-color)' }}>{app.phone}</a>
                          </div>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                          <span style={{ fontWeight: 700, color: 'var(--text-secondary)', fontSize: '0.9rem', marginRight: '0.5rem' }}>Resume link:</span>
                          <a href={app.resumeUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--primary-color)', fontWeight: 600, fontSize: '0.9rem' }}>
                            View Resume File <ExternalLink size={14} />
                          </a>
                        </div>

                        {app.coverLetter && (
                          <div className={styles.detailBox}>
                            <div className={styles.detailTitle}>Cover Letter</div>
                            <div className={styles.detailText}>{app.coverLetter}</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
