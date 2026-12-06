import { NextResponse } from 'next/server';
import prisma from '../../../libs/prismadb';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const featuredProduct = await prisma.featuredProducts.findUnique({ where: { id } });
    if (!featuredProduct) {
      return NextResponse.json({ success: false, error: 'Featured product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: featuredProduct });
  } catch (error) {
    console.error('Error fetching featured product:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch featured product' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, image, description } = body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (image !== undefined) updateData.image = image;
    if (description !== undefined) updateData.description = description;

    const featuredProduct = await prisma.featuredProducts.update({
      where: { id },
      data: updateData,
    });
    return NextResponse.json({ success: true, data: featuredProduct });
  } catch (error) {
    console.error('Error updating featured product:', error);
    if (error.code === 'P2025') {
      return NextResponse.json({ success: false, error: 'Featured product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: false, error: 'Failed to update featured product' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await prisma.featuredProducts.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'Featured product deleted successfully' });
  } catch (error) {
    console.error('Error deleting featured product:', error);
    if (error.code === 'P2025') {
      return NextResponse.json({ success: false, error: 'Featured product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: false, error: 'Failed to delete featured product' }, { status: 500 });
  }
}
