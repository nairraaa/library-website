import { NextResponse } from 'next/server';
import { getDetailBuku } from '@/lib/actions';

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const book = await getDetailBuku(id);
    
    if (!book) {
      return NextResponse.json(
        { success: false, message: 'Book not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      data: book
    });
  } catch (error) {
    console.error('Error in GET /api/books/[id]:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
