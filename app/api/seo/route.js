import { NextResponse } from 'next/server';
import prisma from '../../libs/prismadb';

export async function GET() {
  try {
    const seoData = await prisma.seo.findMany({
      orderBy: { id: 'asc' },
    });

    return NextResponse.json({ success: true, data: seoData });
  } catch (error) {
    console.error('Error fetching SEO data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch SEO data' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, description } = body;

    if (!title || !description) {
      return NextResponse.json(
        { success: false, error: 'Title and description are required' },
        { status: 400 }
      );
    }

    const seoData = await prisma.seo.create({
      data: {
        title,
        description,
      },
    });

    return NextResponse.json({ success: true, data: seoData }, { status: 201 });
  } catch (error) {
    console.error('Error creating SEO data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create SEO data' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    const deleted = await prisma.seo.delete({ where: { id } });
    return NextResponse.json({ success: true, data: deleted });
  } catch (error) {
    console.error('Error deleting SEO data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete SEO data' },
      { status: 500 }
    );
  }
}
