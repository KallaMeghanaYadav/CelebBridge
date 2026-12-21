import type { SupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';

export type Role = 'user' | 'celebrity' | 'admin';

export type SessionProfile = {
  id: string;
  role: Role;
  name: string | null;
  email: string | null;
  status: string;
};

/**
 * Returns the supabase client plus the logged-in user's profile
 * (or profile = null when not logged in / no profile / not Active).
 */
export async function getSession() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();

  if (!auth.user) return { supabase, profile: null as SessionProfile | null };

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, role, name, email, status')
    .eq('id', auth.user.id)
    .maybeSingle();

  if (!profile || profile.status !== 'Active') {
    return { supabase, profile: null as SessionProfile | null };
  }

  return { supabase, profile: profile as SessionProfile };
}

export type RoleResult =
  | { error: { message: string; status: number } }
  | { error?: undefined; supabase: SupabaseClient; profile: SessionProfile };

/** Use in routes: `if (session.error) return fail(...)`, otherwise { supabase, profile }. */
export async function requireRole(...roles: Role[]): Promise<RoleResult> {
  const { supabase, profile } = await getSession();

  if (!profile) return { error: { message: 'Please log in.', status: 401 } };
  if (!roles.includes(profile.role)) {
    return { error: { message: 'You do not have permission to do this.', status: 403 } };
  }
  return { supabase, profile };
}
