import prisma from '../../libs/prismadb';

export async function GET(req) {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
        color: true
      },
      orderBy: [
        { order: 'asc' },
        { createdAt: 'desc' }
      ]
    });
    return new Response(JSON.stringify(products), { 
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      meta: error.meta
    });
    return new Response(JSON.stringify({ 
      error: 'Failed to fetch products',
      details: error.message 
    }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { title, categoryId, colorId, image, order } = await req.json();
    
    if (!title || !categoryId || !colorId || !image) {
      return new Response(JSON.stringify({ error: 'Title, categoryId, colorId, and image are required' }), { status: 400 });
    }
    
    // Verify category exists
    const category = await prisma.category.findUnique({
      where: { id: categoryId }
    });
    if (!category) {
      return new Response(JSON.stringify({ error: 'Category not found' }), { status: 400 });
    }

    // Verify color exists
    const color = await prisma.color.findUnique({
      where: { id: colorId }
    });
    if (!color) {
      return new Response(JSON.stringify({ error: 'Color not found' }), { status: 400 });
    }
    
    const product = await prisma.product.create({ 
      data: { 
        title,
        categoryId,
        colorId,
        image,
        order: order !== undefined ? order : 0
      },
      include: {
        category: true,
        color: true
      }
    });
    return new Response(JSON.stringify({ message: 'Product created successfully', product }), {
      status: 201,
    });
  } catch (error) {
    console.error('Error creating product:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      meta: error.meta
    });
    return new Response(JSON.stringify({ 
      error: 'Failed to create product',
      details: error.message 
    }), { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id');
    if (!id) return new Response(JSON.stringify({ error: 'ID is required' }), { status: 400 });
 
    const { title, categoryId, colorId, image, order } = await req.json();

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (categoryId !== undefined) updateData.categoryId = categoryId;
    if (colorId !== undefined) updateData.colorId = colorId;
    if (image !== undefined) updateData.image = image;
    if (order !== undefined) updateData.order = order;

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: updateData,
      include: {
        category: true,
        color: true
      }
    });
    return new Response(JSON.stringify({ message: 'Product updated successfully', updatedProduct }), {
      status: 200,
    });
  } catch (error) {
    console.error('Error updating product:', error);
    return new Response(JSON.stringify({ error: 'Failed to update product' }), { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id');
    if (!id) return new Response(JSON.stringify({ error: 'ID is required' }), { status: 400 });

    const deletedProduct = await prisma.product.delete({ where: { id } });
    return new Response(JSON.stringify({ message: 'Product deleted successfully', deletedProduct }), {
      status: 200,
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    return new Response(JSON.stringify({ error: 'Failed to delete product' }), { status: 500 });
  }
}

