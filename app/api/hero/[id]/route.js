import { NextResponse } from 'next/server';
import prisma from '../../../libs/prismadb';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const heroImage = await prisma.hero.findUnique({ where: { id } });
    if (!heroImage) {
      return NextResponse.json({ success: false, error: 'Hero image not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: heroImage });
  } catch (error) {
    console.error('Error fetching hero image:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch hero image' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { image } = body;

    const updated = await prisma.hero.update({
      where: { id },
      data: {
        ...(image && { image }),
      },
    });
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating hero image:', error);
    if (error.code === 'P2025') {
      return NextResponse.json({ success: false, error: 'Hero image not found' }, { status: 404 });
    }
    return NextResponse.json({ success: false, error: 'Failed to update hero image' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await prisma.hero.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'Hero image deleted successfully' });
  } catch (error) {
    console.error('Error deleting hero image:', error);
    if (error.code === 'P2025') {
      return NextResponse.json({ success: false, error: 'Hero image not found' }, { status: 404 });
    }
    return NextResponse.json({ success: false, error: 'Failed to delete hero image' }, { status: 500 });
  }
}


