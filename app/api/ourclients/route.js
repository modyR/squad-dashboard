import { NextResponse } from 'next/server';
import prisma from '../../libs/prismadb';

export async function GET() {
  try {
    const ourClients = await prisma.ourClients.findMany({
      orderBy: { id: 'asc' },
    });

    return NextResponse.json({ success: true, data: ourClients });
  } catch (error) {
    console.error('Error fetching our clients images:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch our clients images' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { image } = body;

    if (!image) {
      return NextResponse.json(
        { success: false, error: 'Image URL is required' },
        { status: 400 }
      );
    }

    const created = await prisma.ourClients.create({ data: { image } });

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error('Error creating our clients image:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create our clients image' },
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

    const deleted = await prisma.ourClients.delete({ where: { id } });
    return NextResponse.json({ success: true, data: deleted });
  } catch (error) {
    console.error('Error deleting our clients image:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete our clients image' },
      { status: 500 }
    );
  }
}
