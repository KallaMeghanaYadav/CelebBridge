import { getSession } from '@/lib/auth';
import { fail, ok } from '@/lib/http';

// GET: current user + role (frontend calls this on load to restore the session)
export async function GET() {
  try {
    const { profile } = await getSession();
    if (!profile) return fail('Not logged in.', 401);
    return ok({ user: profile });
  } catch (error) {
    console.error('Me API error:', error);
    return fail('Something went wrong.', 500);
  }
}
