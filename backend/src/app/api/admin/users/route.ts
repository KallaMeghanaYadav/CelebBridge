import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';

const ROLES = ['user', 'celebrity', 'admin'];

// GET /api/admin/users?role=user&search=john
export async function GET(request: Request) {
  try {
    const session = await requireRole('admin');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase } = session;

    const params = new URL(request.url).searchParams;
    const role = params.get('role');
    const search = params.get('search')?.trim();

    if (role && !ROLES.includes(role)) return fail('Invalid role.', 400);

    let query = supabase
      .from('profiles')
      .select('id, role, name, email, phone, status, created_at')
      .order('created_at', { ascending: false });
    if (role) query = query.eq('role', role);
    if (search) {
      // strip characters that have meaning in PostgREST filter syntax
      const term = search.replace(/[,()%*\\]/g, '');
      if (term) query = query.or(`name.ilike.%${term}%,email.ilike.%${term}%`);
    }

    const { data: users, error } = await query;
    if (error) {
      console.error('Admin users error:', error);
      return fail('Unable to retrieve users.', 500);
    }

    return ok({ count: users.length, users });
  } catch (error) {
    console.error('Admin users API error:', error);
    return fail('Something went wrong.', 500);
  }
}
