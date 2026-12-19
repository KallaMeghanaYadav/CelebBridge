
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();

    const { data: celebrities, error } = await supabase
      .from('celebrities')
      .select(`
        id,
        name,
        category,
        image_url,
        location,
        experience,
        price,
        availability,
        status,
        description
      `)
      .eq('status', 'Active')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Fetch celebrities error:', error);

      return NextResponse.json(
        {
          success: false,
          message: 'Unable to retrieve celebrities.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      count: celebrities.length,
      celebrities,
    });

  } catch (error) {
    console.error('Celebrities API error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong while retrieving celebrities.',
      },
      { status: 500 }
    );
  }
}
