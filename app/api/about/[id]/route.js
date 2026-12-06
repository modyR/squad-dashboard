import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    
    const aboutData = await prisma.about.findUnique({
      where: { id }
    });

    if (!aboutData) {
      return NextResponse.json(
        { success: false, error: 'About data not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: aboutData
    });
  } catch (error) {
    console.error('Error fetching about data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch about data' 
      },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { 
      mainImage, 
      whatWeDoImage, 
      whatWeDoTitle, 
      whatWeDoDescription,
      aboutUsImage,
      aboutUsTitle,
      aboutUsDescription
    } = body;

    const updateData = {};
    if (mainImage !== undefined) updateData.mainImage = mainImage;
    if (whatWeDoImage !== undefined) updateData.whatWeDoImage = whatWeDoImage;
    if (whatWeDoTitle !== undefined) updateData.whatWeDoTitle = whatWeDoTitle;
    if (whatWeDoDescription !== undefined) updateData.whatWeDoDescription = whatWeDoDescription;
    if (aboutUsImage !== undefined) updateData.aboutUsImage = aboutUsImage;
    if (aboutUsTitle !== undefined) updateData.aboutUsTitle = aboutUsTitle;
    if (aboutUsDescription !== undefined) updateData.aboutUsDescription = aboutUsDescription;

    const aboutData = await prisma.about.update({
      where: { id },
      data: updateData
    });

    return NextResponse.json({
      success: true,
      data: aboutData
    });
  } catch (error) {
    console.error('Error updating about data:', error);
    
    if (error.code === 'P2025') {
      return NextResponse.json(
        { success: false, error: 'About data not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to update about data' 
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    await prisma.about.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: 'About data deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting about data:', error);
    
    if (error.code === 'P2025') {
      return NextResponse.json(
        { success: false, error: 'About data not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to delete about data' 
      },
      { status: 500 }
    );
  }
}
