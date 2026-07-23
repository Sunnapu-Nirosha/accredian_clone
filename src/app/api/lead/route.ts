import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // In a real application, you would save this to a database (e.g. Prisma, Supabase, MongoDB)
    // or send it to a CRM / email service.
    // For this assignment, we will just log it and return a success response to mock the API integration.
    console.log('Received lead capture submission:', body);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json(
      { message: 'Lead captured successfully', success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing lead:', error);
    return NextResponse.json(
      { message: 'Failed to process lead', success: false },
      { status: 500 }
    );
  }
}
