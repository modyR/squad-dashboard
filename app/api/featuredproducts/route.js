import { NextResponse } from 'next/server';
import prisma from '../../libs/prismadb';

export async function GET() {
  try {
    const featuredProducts = await prisma.featuredProducts.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: featuredProducts });
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch featured products' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, image, description } = body;

    if (!title || !image || !description) {
      return NextResponse.json(
        { success: false, error: 'Title, image, and description are required' },
        { status: 400 }
      );
    }

    const featuredProduct = await prisma.featuredProducts.create({
      data: {
        title,
        image,
        description,
      },
    });

    return NextResponse.json({ success: true, data: featuredProduct }, { status: 201 });
  } catch (error) {
    console.error('Error creating featured product:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create featured product' },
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

    const deleted = await prisma.featuredProducts.delete({ where: { id } });
    return NextResponse.json({ success: true, data: deleted });
  } catch (error) {
    console.error('Error deleting featured product:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete featured product' },
      { status: 500 }
    );
  }
}
