
import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';

// GET: Fetch reviews for the logged-in celebrity
export async function GET() {
  const session = await requireRole('celebrity');

  if (session.error) {
    return fail(session.error.message, session.error.status);
  }

  const { supabase, profile } = session;

  // Find the celebrity record linked to this account
  const { data: celebrity, error: celebrityError } = await supabase
    .from('celebrities')
    .select('id')
    .eq('user_id', profile.id)
    .maybeSingle();

  if (celebrityError || !celebrity) {
    console.error('Celebrity lookup error:', celebrityError);
    return fail('Celebrity profile not found.', 404);
  }

  // Fetch reviews belonging to this celebrity
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('celebrity_id', celebrity.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Fetch celebrity reviews error:', error);
    return fail('Unable to load celebrity reviews.', 500);
  }

  const reviews = (data || []).map((review) => ({
    ...review,
    comment: review.review_text,
  }));

  return ok({ reviews });
}
