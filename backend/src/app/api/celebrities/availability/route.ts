
import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { fail } from '@/lib/http';

export async function GET(request: Request) {
  try {
    const session = await requireRole('user', 'celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { supabase } = session;

    const { searchParams } = new URL(request.url);
    const celebrityId = searchParams.get('celebrityId');

    if (!celebrityId) {
      return fail('Celebrity ID is required.', 400);
    }

    // Verify that the selected celebrity exists
    const { data: celebrity, error: celebrityError } = await supabase
      .from('celebrities')
      .select('id')
      .eq('id', celebrityId)
      .eq('status', 'Active')
      .maybeSingle();

    if (celebrityError) {
      console.error('Celebrity lookup error:', celebrityError);
      return fail('Unable to verify celebrity.', 500);
    }

    if (!celebrity) {
      return fail('Celebrity not found.', 404);
    }

    // Get availability saved by this celebrity
    const { data, error } = await supabase
      .from('celebrity_availability')
      .select('date, slots')
      .eq('celebrity_id', celebrityId)
      .order('date', { ascending: true });

    if (error) {
      console.error('Fetch availability error:', error);
      return fail('Unable to retrieve celebrity availability.', 500);
    }

    const availability = Object.fromEntries(
      (data ?? []).map((item) => [item.date, item.slots])
    );

    return NextResponse.json({
      success: true,
      availability,
    });

  } catch (error) {
    console.error('Public availability API error:', error);
    return fail('Something went wrong while retrieving availability.', 500);
  }
}
