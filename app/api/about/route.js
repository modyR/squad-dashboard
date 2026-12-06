import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const aboutData = await prisma.about.findMany();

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

export async function POST(request) {
  try {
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

    if (!mainImage || !whatWeDoImage || !whatWeDoTitle || !whatWeDoDescription || 
        !aboutUsImage || !aboutUsTitle || !aboutUsDescription) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }

    const aboutData = await prisma.about.create({
      data: {
        mainImage,
        whatWeDoImage,
        whatWeDoTitle,
        whatWeDoDescription,
        aboutUsImage,
        aboutUsTitle,
        aboutUsDescription
      }
    });

    return NextResponse.json({
      success: true,
      data: aboutData
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating about data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to create about data' 
      },
      { status: 500 }
    );
  }
}
