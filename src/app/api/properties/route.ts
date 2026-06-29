import { NextResponse } from 'next/server';
import { getProperties, saveProperty } from '@/lib/db';
import { Property } from '@/lib/types';
import { isAuthorized } from '@/lib/auth';

export const revalidate = 0; // Disable static optimizations to run dynamically

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let properties = getProperties();

    if (category && category !== 'all') {
      properties = properties.filter((p) => p.type === category);
    }

    if (search) {
      const query = search.toLowerCase();
      properties = properties.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.location.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    return NextResponse.json(properties);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch properties' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authorized = isAuthorized(request.url, request.headers);
    if (!authorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    // Basic Validation
    const { title, type, price, location, description, image, features } = body;
    if (!title || !type || !price || !location || !description || !image) {
      return NextResponse.json({ error: 'All primary fields are required' }, { status: 400 });
    }

    const newProperty: Property = {
      id: `prop-${Date.now()}`,
      title,
      type,
      price,
      location,
      description,
      image,
      features: Array.isArray(features) ? features : [],
      beds: body.beds ? Number(body.beds) : undefined,
      baths: body.baths ? Number(body.baths) : undefined,
      area: body.area || undefined,
      status: body.status || 'For Sale',
    };

    saveProperty(newProperty);

    return NextResponse.json(newProperty, { status: 201 });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to create property' }, { status: 500 });
  }
}
