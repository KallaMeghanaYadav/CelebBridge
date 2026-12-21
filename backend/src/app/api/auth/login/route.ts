import { createClient } from '@/lib/supabase/server';
import { fail, ok, readJson } from '@/lib/http';

// POST { email, password, role? }
// If `role` ("user" | "celebrity" | "admin") is sent, login only succeeds
// for an account with that role (matches the login-page role selector).
export async function POST(request: Request) {
  try {
    const body = await readJson(request);
    if (!body) return fail('Invalid JSON body.', 400);

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const wantedRole = typeof body.role === 'string' ? body.role : null;

    if (!email || !password) return fail('Email and password are required.', 400);
    if (wantedRole && !['user', 'celebrity', 'admin'].includes(wantedRole)) {
      return fail('Invalid role.', 400);
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error || !data.user) {
      return fail('Invalid email or password.', 401);
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('id, role, name, email, phone, status')
      .eq('id', data.user.id)
      .maybeSingle();

    if (!profile) {
      await supabase.auth.signOut();
      return fail('Account profile not found.', 403);
    }
    if (profile.status !== 'Active') {
      await supabase.auth.signOut();
      return fail(
        profile.status === 'Pending'
          ? 'Your account is awaiting approval.'
          : 'Your account has been deactivated.',
        403
      );
    }
    if (wantedRole && profile.role !== wantedRole) {
      await supabase.auth.signOut();
      return fail(`This account is not registered as ${wantedRole}.`, 403);
    }

    return ok({ message: 'Logged in.', user: profile });
  } catch (error) {
    console.error('Login API error:', error);
    return fail('Something went wrong during login.', 500);
  }
}
