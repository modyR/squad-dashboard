import prisma from '../../libs/prismadb';

export async function GET(req) {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        order: 'asc'
      }
    });
    return new Response(JSON.stringify(categories), { status: 200 });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch categories' }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { title, description, slug, clientLogo, order } = await req.json();

    if (!title || !slug) {
      return new Response(JSON.stringify({ error: 'Title and slug are required' }), { status: 400 });
    }

    const category = await prisma.category.create({
      data: {
        title,
        description: description || '',
        slug,
        order: parseInt(order) || 0,
        ...(clientLogo && { clientLogo })
      }
    });
    return new Response(JSON.stringify({ message: 'Category created successfully', category }), {
      status: 201,
    });
  } catch (error) {
    console.error('Error creating category:', error);
    return new Response(JSON.stringify({ error: 'Failed to create category' }), { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id');
    if (!id) return new Response(JSON.stringify({ error: 'ID is required' }), { status: 400 });

    const { title, description, slug, clientLogo, order } = await req.json();

    const updatedCategory = await prisma.category.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(slug && { slug }),
        ...(order !== undefined && { order: parseInt(order) || 0 }),
        ...(clientLogo !== undefined && { clientLogo })
      },
    });
    return new Response(JSON.stringify({ message: 'Category updated successfully', updatedCategory }), {
      status: 200,
    });
  } catch (error) {
    console.error('Error updating category:', error);
    return new Response(JSON.stringify({ error: 'Failed to update category' }), { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id');
    if (!id) return new Response(JSON.stringify({ error: 'ID is required' }), { status: 400 });

    const deletedCategory = await prisma.category.delete({ where: { id } });
    return new Response(JSON.stringify({ message: 'Category deleted successfully', deletedCategory }), {
      status: 200,
    });
  } catch (error) {
    console.error('Error deleting category:', error);
    return new Response(JSON.stringify({ error: 'Failed to delete category' }), { status: 500 });
  }
}




