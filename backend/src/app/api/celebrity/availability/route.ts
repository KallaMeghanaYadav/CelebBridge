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

async function myCelebrityId(supabase: SupabaseClient, userId: string) {
  const { data } = await supabase.from('celebrities').select('id').eq('user_id', userId).maybeSingle();
  return data?.id as string | undefined;
}

// GET: saved availability, shaped like the frontend calendar: { "2026-12-25": ["10:00 AM - 12:00 PM"] }
export async function GET() {
  try {
    const session = await requireRole('celebrity');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase, profile } = session;

    const id = await myCelebrityId(supabase, profile.id);
    if (!id) return fail('No celebrity profile is linked to this account.', 404);

    const { data, error } = await supabase
      .from('celebrity_availability')
      .select('date, slots')
      .eq('celebrity_id', id)
      .order('date');

    if (error) {
      console.error('Fetch availability error:', error);
      return fail('Unable to retrieve availability.', 500);
    }

    const availability = Object.fromEntries((data ?? []).map((r) => [r.date, r.slots]));
    return ok({ availability });
  } catch (error) {
    console.error('Availability API error:', error);
    return fail('Something went wrong.', 500);
  }
}

// PUT { date: "YYYY-MM-DD", slots: [...] }  (empty slots removes that date)
export async function PUT(request: Request) {
  try {
    const session = await requireRole('celebrity');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase, profile } = session;

    const body = await readJson(request);
    if (!body) return fail('Invalid JSON body.', 400);

    const { date, slots } = body;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
      return fail('date must be a valid YYYY-MM-DD date.', 400);
    }
    if (!Array.isArray(slots) || slots.some((s) => typeof s !== 'string' || !SLOTS.includes(s))) {
      return fail('slots must be an array of valid time slots.', 400);
    }

    const id = await myCelebrityId(supabase, profile.id);
    if (!id) return fail('No celebrity profile is linked to this account.', 404);

    const result =
      slots.length === 0
        ? await supabase.from('celebrity_availability').delete().eq('celebrity_id', id).eq('date', date)
        : await supabase
            .from('celebrity_availability')
            .upsert({ celebrity_id: id, date, slots: [...new Set(slots)] });

    if (result.error) {
      console.error('Save availability error:', result.error);
      return fail('Unable to save availability.', 500);
    }

    return ok({ message: 'Availability saved.', date, slots });
  } catch (error) {
    console.error('Save availability API error:', error);
    return fail('Something went wrong.', 500);
  }
}
