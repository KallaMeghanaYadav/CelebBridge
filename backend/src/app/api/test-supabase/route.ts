
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();

    // Check Supabase connectivity and authentication availability.
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      return NextResponse.json(
        {
          success: false,
          message: 'Supabase connection test failed.',
          error: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'CelebBridge backend is connected to Supabase.',
      authenticated: Boolean(data.session),
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to connect to Supabase. Check your configuration.',
      },
      { status: 500 }
    );
  }
}
