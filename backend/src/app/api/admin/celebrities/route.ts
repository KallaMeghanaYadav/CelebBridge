import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';

export const CATEGORIES = ['Actor', 'Actress', 'Singer', 'Dancer', 'Influencer'];
const AVAILABILITY = ['Available', 'Unavailable', 'Contact for availability'];

// GET: all celebrities including Inactive (?status=Inactive to filter)
export async function GET(request: Request) {
  try {
    const session = await requireRole('admin');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase } = session;

    const status = new URL(request.url).searchParams.get('status');
    let query = supabase.from('celebrities').select('*').order('created_at', { ascending: false });
    if (status) query = query.eq('status', status);

    const { data: celebrities, error } = await query;
    if (error) {
      console.error('Admin celebrities error:', error);
      return fail('Unable to retrieve celebrities.', 500);
    }
    return ok({ count: celebrities.length, celebrities });
  } catch (error) {
    console.error('Admin celebrities API error:', error);
    return fail('Something went wrong.', 500);
  }
}

// POST: add a celebrity. Optional userId links it to an existing celebrity login.
export async function POST(request: Request) {
  try {
    const session = await requireRole('admin');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase } = session;

    const body = await readJson(request);
    if (!body) return fail('Invalid JSON body.', 400);

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (!name) return fail('name is required.', 400);
    if (!CATEGORIES.includes(body.category as string)) return fail('Invalid celebrity category.', 400);
    if (body.availability !== undefined && !AVAILABILITY.includes(body.availability as string)) {
      return fail('Invalid availability value.', 400);
    }

    const row: Record<string, unknown> = { name, category: body.category, status: 'Active' };
    for (const f of ['image_url', 'location', 'experience', 'price', 'availability', 'description']) {
      if (body[f] !== undefined) row[f] = body[f];
    }
    if (typeof body.userId === 'string' && body.userId) row.user_id = body.userId;

    const { data: celebrity, error } = await supabase.from('celebrities').insert(row).select().single();
    if (error) {
      console.error('Admin create celebrity error:', error);
      return fail('Unable to create celebrity.', 500);
    }

    // Keep the linked login's role consistent.
    if (row.user_id) {
      await supabase.from('profiles').update({ role: 'celebrity' }).eq('id', row.user_id as string);
    }

    return ok({ message: 'Celebrity created.', celebrity }, 201);
  } catch (error) {
    console.error('Admin create celebrity API error:', error);
    return fail('Something went wrong.', 500);
  }
}
