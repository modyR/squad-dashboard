import { NextResponse } from 'next/server';
import prisma from '../../../libs/prismadb';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const ourClientImage = await prisma.ourClients.findUnique({ where: { id } });
    if (!ourClientImage) {
      return NextResponse.json({ success: false, error: 'Our client image not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: ourClientImage });
  } catch (error) {
    console.error('Error fetching our client image:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch our client image' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { image } = body;

    const updated = await prisma.ourClients.update({
      where: { id },
      data: {
        ...(image && { image }),
      },
    });
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating our client image:', error);
    if (error.code === 'P2025') {
      return NextResponse.json({ success: false, error: 'Our client image not found' }, { status: 404 });
    }
    return NextResponse.json({ success: false, error: 'Failed to update our client image' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await prisma.ourClients.delete({ where: { id } });
    return NextResponse.json({ success: true, message: 'Our client image deleted successfully' });
  } catch (error) {
    console.error('Error deleting our client image:', error);
    if (error.code === 'P2025') {
      return NextResponse.json({ success: false, error: 'Our client image not found' }, { status: 404 });
    }
    return NextResponse.json({ success: false, error: 'Failed to delete our client image' }, { status: 500 });
  }
}
