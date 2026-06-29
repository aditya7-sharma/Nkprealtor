import fs from 'fs';
import path from 'path';
import { Property, ContactInquiry, JobApplication } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const PROPERTIES_FILE = path.join(DATA_DIR, 'properties.json');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');
const CAREERS_FILE = path.join(DATA_DIR, 'careers.json');

// Helper to ensure data files exist
function ensureDirAndFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(PROPERTIES_FILE)) {
    const seedProperties: Property[] = [
      {
        id: 'prop-1',
        title: 'Premium 5 BHK Luxury Villa',
        type: 'plots-villas',
        price: '₹12.5 Crores',
        location: 'DLF Phase 1, Gurgaon',
        description: 'Exquisite modern 5 BHK villa featuring double-height ceilings, private swimming pool, landscaped lawn, high-end Italian marble flooring, and smart home automation.',
        image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1200',
        features: ['5 Bedrooms', '6 Bathrooms', 'Private Pool', '4 Car Parkings', 'Home Automation', 'Staff Quarter'],
        beds: 5,
        baths: 6,
        area: '5,500 sqft',
        status: 'For Sale'
      },
      {
        id: 'prop-2',
        title: 'Super Luxury Sky Apartment',
        type: 'high-rise',
        price: '₹8.75 Crores',
        location: 'Sector 54, Golf Course Road, Gurgaon',
        description: 'Breathtaking 4 BHK luxury apartment in a premium high-rise on Golf Course Road. Offers panoramic city and golf course views, VRV air conditioning, and top-tier clubhouse access.',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
        features: ['4 Bedrooms', '5 Bathrooms', 'Golf Course View', '3 Balconies', 'Clubhouse Access', '24/7 Concierge'],
        beds: 4,
        baths: 5,
        area: '4,200 sqft',
        status: 'For Sale'
      },
      {
        id: 'prop-3',
        title: 'Modern 3 BHK Residence',
        type: 'residential',
        price: '₹2.8 Crores',
        location: 'DLF Phase 3, Gurgaon',
        description: 'A beautifully designed modern 3 BHK apartment with spacious bedrooms, modular kitchen, and private terrace. Close to Cyber City and retail hubs.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
        features: ['3 Bedrooms', '3 Bathrooms', 'Near Metro', 'Modular Kitchen', 'Power Backup', 'Gated Community'],
        beds: 3,
        baths: 3,
        area: '1,850 sqft',
        status: 'For Sale'
      },
      {
        id: 'prop-4',
        title: 'Exclusive Residential Plot',
        type: 'plots-villas',
        price: '₹6.2 Crores',
        location: 'DLF Phase 2, Gurgaon',
        description: 'East-facing premium residential plot of 250 sq. yards. Located in a prime, peaceful street close to DLF Cyber City. Excellent opportunity to build your dream home.',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200',
        features: ['250 Sq. Yards', 'East Facing', 'Gated Security', 'Prime Location', 'Clear Title', 'Wide Road access'],
        area: '2,250 sqft',
        status: 'For Sale'
      },
      {
        id: 'prop-5',
        title: 'Cozy Penthouse with Roof Deck',
        type: 'high-rise',
        price: '₹5.5 Crores',
        location: 'Sector 43, Gurgaon',
        description: 'Stunning duplex penthouse featuring a private landscaped roof deck, modular kitchen, elegant light fixtures, and multi-tier security. Walkable distance to metro.',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
        features: ['3 Bedrooms', '4 Bathrooms', 'Private Roof Deck', 'Duplex Layout', 'Gym Access', '2 Car Parkings'],
        beds: 3,
        baths: 4,
        area: '3,100 sqft',
        status: 'For Sale'
      },
      {
        id: 'prop-6',
        title: 'Partner Project: M3M Skylofts',
        type: 'developer-partnership',
        price: '₹1.95 Crores onwards',
        location: 'Sector 65, Golf Course Extension Road, Gurgaon',
        description: 'Exclusive partnership development featuring high-end serviced loft suites. Integrates retail, dining, and luxury living in one architectural masterpiece.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
        features: ['1 & 2 BHK Lofts', 'Serviced Apartments', 'Double Height Ceilings', 'Retail Mall Below', 'Infinity Pool', 'High Rental Yield'],
        beds: 1,
        baths: 2,
        area: '950 sqft',
        status: 'For Sale'
      }
    ];
    fs.writeFileSync(PROPERTIES_FILE, JSON.stringify(seedProperties, null, 2), 'utf8');
  }

  if (!fs.existsSync(CONTACTS_FILE)) {
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify([], null, 2), 'utf8');
  }

  if (!fs.existsSync(CAREERS_FILE)) {
    fs.writeFileSync(CAREERS_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

export function getProperties(): Property[] {
  ensureDirAndFiles();
  const data = fs.readFileSync(PROPERTIES_FILE, 'utf8');
  return JSON.parse(data);
}

export function saveProperty(property: Property): Property {
  ensureDirAndFiles();
  const properties = getProperties();
  const idx = properties.findIndex(p => p.id === property.id);
  if (idx > -1) {
    properties[idx] = property;
  } else {
    properties.push(property);
  }
  fs.writeFileSync(PROPERTIES_FILE, JSON.stringify(properties, null, 2), 'utf8');
  return property;
}

export function deleteProperty(id: string): boolean {
  ensureDirAndFiles();
  const properties = getProperties();
  const initialLen = properties.length;
  const filtered = properties.filter(p => p.id !== id);
  if (filtered.length < initialLen) {
    fs.writeFileSync(PROPERTIES_FILE, JSON.stringify(filtered, null, 2), 'utf8');
    return true;
  }
  return false;
}

export function getInquiries(): ContactInquiry[] {
  ensureDirAndFiles();
  const data = fs.readFileSync(CONTACTS_FILE, 'utf8');
  return JSON.parse(data);
}

export function saveInquiry(inquiry: ContactInquiry): ContactInquiry {
  ensureDirAndFiles();
  const inquiries = getInquiries();
  inquiries.push(inquiry);
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(inquiries, null, 2), 'utf8');
  return inquiry;
}

export function getApplications(): JobApplication[] {
  ensureDirAndFiles();
  const data = fs.readFileSync(CAREERS_FILE, 'utf8');
  return JSON.parse(data);
}

export function saveApplication(app: JobApplication): JobApplication {
  ensureDirAndFiles();
  const applications = getApplications();
  applications.push(app);
  fs.writeFileSync(CAREERS_FILE, JSON.stringify(applications, null, 2), 'utf8');
  return app;
}
