import { NextResponse } from 'next/server';
import { getProperties, getInquiries, getApplications } from '@/lib/db';
import { isAuthorized, ADMIN_PASSCODE } from '@/lib/auth';

export const revalidate = 0;

export async function GET(request: Request) {
  try {
    const authorized = isAuthorized(request.url, request.headers);
    if (!authorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const properties = getProperties();
    const inquiries = getInquiries();
    const applications = getApplications();

    // Sort by newest first
    inquiries.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    applications.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    const stats = {
      totalProperties: properties.length,
      totalInquiries: inquiries.length,
      totalApplications: applications.length,
    };

    return NextResponse.json({
      properties,
      inquiries,
      applications,
      stats,
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch admin stats' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const passcode = body?.passcode;

    if (passcode !== ADMIN_PASSCODE) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const properties = getProperties();
    const inquiries = getInquiries();
    const applications = getApplications();

    inquiries.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    applications.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    const stats = {
      totalProperties: properties.length,
      totalInquiries: inquiries.length,
      totalApplications: applications.length,
    };

    return NextResponse.json({
      properties,
      inquiries,
      applications,
      stats,
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to verify admin passcode' }, { status: 500 });
  }
}
