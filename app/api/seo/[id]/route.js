import { NextResponse } from 'next/server';
import prisma from '../../../libs/prismadb';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const seoData = await prisma.seo.findUnique({ where: { id } });
    if (!seoData) {
      return NextResponse.json({ success: false, error: 'SEO data not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: seoData });
  } catch (error) {
    console.error('Error fetching SEO data:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch SEO data' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, description } = body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;

    const seoData = await prisma.seo.update({
      where: { id },
      data: updateData,
    });
    return NextResponse.json({ success: true, data: seoData });
  } catch (error) {
    console.error('Error updating SEO data:', error);
    if (error.code === 'P2025') {
      return NextResponse.json({ success: false, error: 'SEO data not found' }, { status: 404 });
    }
    return NextResponse.json({ success: false, error: 'Failed to update SEO data' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await prisma.seo.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'SEO data deleted successfully' });
  } catch (error) {
    console.error('Error deleting SEO data:', error);
    if (error.code === 'P2025') {
      return NextResponse.json({ success: false, error: 'SEO data not found' }, { status: 404 });
    }
    return NextResponse.json({ success: false, error: 'Failed to delete SEO data' }, { status: 500 });
  }
}
