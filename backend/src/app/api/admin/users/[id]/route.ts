import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';

type RouteContext = { params: Promise<{ id: string }> };

const ROLES = ['user', 'celebrity', 'admin'];
const STATUSES = ['Active', 'Pending', 'Inactive'];

// PATCH { role?, status?, name?, phone? }: approve, suspend, promote users
export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const session = await requireRole('admin');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase, profile } = session;

    const body = await readJson(request);
    if (!body) return fail('Invalid JSON body.', 400);

    const update: Record<string, unknown> = {};
    for (const field of ['role', 'status', 'name', 'phone']) {
      if (Object.prototype.hasOwnProperty.call(body, field)) update[field] = body[field];
    }
    if (Object.keys(update).length === 0) return fail('No valid fields provided.', 400);

    if (update.role !== undefined && !ROLES.includes(update.role as string)) {
      return fail('Invalid role.', 400);
    }
    if (update.status !== undefined && !STATUSES.includes(update.status as string)) {
      return fail('Invalid status.', 400);
    }
    // Stop admins locking themselves out.
    if (id === profile.id && (update.role !== undefined || update.status !== undefined)) {
      return fail('You cannot change your own role or status.', 400);
    }

    const { data: user, error } = await supabase
      .from('profiles')
      .update(update)
      .eq('id', id)
      .select('id, role, name, email, phone, status, created_at')
      .maybeSingle();

    if (error) {
      console.error('Admin update user error:', error);
      return fail('Unable to update user.', 500);
    }
    if (!user) return fail('User not found.', 404);

    return ok({ message: 'User updated.', user });
  } catch (error) {
    console.error('Admin update user API error:', error);
    return fail('Something went wrong.', 500);
  }
}
