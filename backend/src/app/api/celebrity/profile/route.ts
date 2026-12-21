import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';

const EDITABLE = ['name', 'image_url', 'location', 'experience', 'price', 'availability', 'description'] as const;
const AVAILABILITY = ['Available', 'Unavailable', 'Contact for availability'];

export async function GET() {
  try {
    const session = await requireRole('celebrity');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase, profile } = session;

    const { data: celebrity, error } = await supabase
      .from('celebrities')
      .select('*')
      .eq('user_id', profile.id)
      .maybeSingle();

    if (error) {
      console.error('Celebrity profile error:', error);
      return fail('Unable to retrieve profile.', 500);
    }
    if (!celebrity) return fail('No celebrity profile is linked to this account.', 404);

    return ok({ celebrity });
  } catch (error) {
    console.error('Celebrity profile API error:', error);
    return fail('Something went wrong.', 500);
  }
}

// PUT: celebrity edits their own profile (category/status are admin-only)
export async function PUT(request: Request) {
  try {
    const session = await requireRole('celebrity');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase, profile } = session;

    const body = await readJson(request);
    if (!body) return fail('Invalid JSON body.', 400);

    const update: Record<string, unknown> = {};
    for (const field of EDITABLE) {
      if (Object.prototype.hasOwnProperty.call(body, field)) update[field] = body[field];
    }
    if (Object.keys(update).length === 0) return fail('No valid fields provided.', 400);

    if (update.availability !== undefined && !AVAILABILITY.includes(update.availability as string)) {
      return fail('Invalid availability value.', 400);
    }

    const { data: celebrity, error } = await supabase
      .from('celebrities')
      .update(update)
      .eq('user_id', profile.id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Update celebrity profile error:', error);
      return fail('Unable to update profile.', 500);
    }
    if (!celebrity) return fail('No celebrity profile is linked to this account.', 404);

    return ok({ message: 'Profile updated.', celebrity });
  } catch (error) {
    console.error('Update celebrity profile API error:', error);
    return fail('Something went wrong.', 500);
  }
}
