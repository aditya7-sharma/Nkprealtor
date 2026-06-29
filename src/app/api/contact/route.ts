import { NextResponse } from 'next/server';
import { saveInquiry } from '@/lib/db';
import { ContactInquiry } from '@/lib/types';

export const revalidate = 0;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Basic Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields (Name, Email, Subject, Message) are required' },
        { status: 400 }
      );
    }

    const newInquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      name,
      email,
      subject,
      message,
      timestamp: new Date().toISOString(),
    };

    saveInquiry(newInquiry);

    return NextResponse.json(newInquiry, { status: 201 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to save contact inquiry' }, { status: 500 });
  }
}
