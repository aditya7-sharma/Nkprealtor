import { NextResponse } from 'next/server';
import { getProperties, saveProperty, deleteProperty } from '@/lib/db';
import { Property } from '@/lib/types';
import { isAuthorized } from '@/lib/auth';

export const revalidate = 0;

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const authorized = isAuthorized(request.url, request.headers);
    if (!authorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const properties = getProperties();
    const existing = properties.find((p) => p.id === id);

    if (!existing) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }

    const updatedProperty: Property = {
      ...existing,
      title: body.title ?? existing.title,
      type: body.type ?? existing.type,
      price: body.price ?? existing.price,
      location: body.location ?? existing.location,
      description: body.description ?? existing.description,
      image: body.image ?? existing.image,
      features: Array.isArray(body.features) ? body.features : existing.features,
      beds: body.beds !== undefined ? (body.beds === '' ? undefined : Number(body.beds)) : existing.beds,
      baths: body.baths !== undefined ? (body.baths === '' ? undefined : Number(body.baths)) : existing.baths,
      area: body.area !== undefined ? body.area : existing.area,
      status: body.status ?? existing.status,
    };

    saveProperty(updatedProperty);

    return NextResponse.json(updatedProperty);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to update property' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const authorized = isAuthorized(request.url, request.headers);
    if (!authorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const deleted = deleteProperty(id);

    if (!deleted) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Property deleted successfully' });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to delete property' }, { status: 500 });
  }
}
