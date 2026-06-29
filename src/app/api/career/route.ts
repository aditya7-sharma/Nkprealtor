import { NextResponse } from 'next/server';
import { saveApplication } from '@/lib/db';
import { JobApplication } from '@/lib/types';

export const revalidate = 0;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, position, coverLetter, resumeUrl } = body;

    // Basic Validation
    if (!name || !email || !phone || !position || !resumeUrl) {
      return NextResponse.json(
        { error: 'Name, Email, Phone, Position, and Resume URL are required' },
        { status: 400 }
      );
    }

    const newApplication: JobApplication = {
      id: `app-${Date.now()}`,
      name,
      email,
      phone,
      position,
      coverLetter: coverLetter || '',
      resumeUrl,
      timestamp: new Date().toISOString(),
    };

    saveApplication(newApplication);

    return NextResponse.json(newApplication, { status: 201 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to process application' }, { status: 500 });
  }
}
