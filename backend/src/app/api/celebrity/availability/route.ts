
import type { SupabaseClient } from '@supabase/supabase-js';
import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';

const SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
];

// Get the logged-in celebrity's ID and name
async function myCelebrityInfo(
  supabase: SupabaseClient,
  userId: string
) {
  const { data, error } = await supabase
    .from('celebrities')
    .select('id, name')
    .eq('user_id', userId)
    .maybeSingle();

  if (error || !data) return null;

  return {
    id: data.id as string,
    name: data.name as string,
  };
}

// GET: saved availability
export async function GET() {
  try {
    const session = await requireRole('celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { supabase, profile } = session;

    const celebrity = await myCelebrityInfo(supabase, profile.id);

    if (!celebrity) {
      return fail('No celebrity profile is linked to this account.', 404);
    }

    const { data, error } = await supabase
      .from('celebrity_availability')
      .select('date, slots, celebrity_name')
      .eq('celebrity_id', celebrity.id)
      .order('date');

    if (error) {
      console.error('Fetch availability error:', error);
      return fail('Unable to retrieve availability.', 500);
    }

    const availability = Object.fromEntries(
      (data ?? []).map((r) => [r.date, r.slots])
    );

    return ok({ availability });

  } catch (error) {
    console.error('Availability API error:', error);
    return fail('Something went wrong.', 500);
  }
}

// PUT: save celebrity availability
export async function PUT(request: Request) {
  try {
    const session = await requireRole('celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { supabase, profile } = session;

    const body = await readJson(request);

    if (!body) {
      return fail('Invalid JSON body.', 400);
    }

    const { date, slots } = body;

    if (
      typeof date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      Number.isNaN(Date.parse(date))
    ) {
      return fail('date must be a valid YYYY-MM-DD date.', 400);
    }

    if (
      !Array.isArray(slots) ||
      slots.some(
        (s) => typeof s !== 'string' || !SLOTS.includes(s)
      )
    ) {
      return fail('slots must be an array of valid time slots.', 400);
    }

    const celebrity = await myCelebrityInfo(supabase, profile.id);

    if (!celebrity) {
      return fail('No celebrity profile is linked to this account.', 404);
    }

    const result =
      slots.length === 0
        ? await supabase
            .from('celebrity_availability')
            .delete()
            .eq('celebrity_id', celebrity.id)
            .eq('date', date)
        : await supabase
            .from('celebrity_availability')
            .upsert({
              celebrity_id: celebrity.id,
              celebrity_name: celebrity.name,
              date,
              slots: [...new Set(slots)],
            });

    if (result.error) {
      console.error('Save availability error:', result.error);
      return fail('Unable to save availability.', 500);
    }

    return ok({
      message: 'Availability saved.',
      celebrity_name: celebrity.name,
      date,
      slots,
    });

  } catch (error) {
    console.error('Save availability API error:', error);
    return fail('Something went wrong.', 500);
  }
}
