export interface Property {
  id: string;
  title: string;
  type: 'plots-villas' | 'high-rise' | 'residential' | 'developer-partnership';
  price: string;
  location: string;
  description: string;
  image: string;
  features: string[];
  beds?: number;
  baths?: number;
  area?: string;
  status?: 'For Sale' | 'For Rent' | 'Sold';
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export interface JobApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  coverLetter: string;
  resumeUrl: string;
  timestamp: string;
}
