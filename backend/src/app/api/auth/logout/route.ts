import { createClient } from '@/lib/supabase/server';
import { fail, ok } from '@/lib/http';

export async function POST() {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Logout error:', error);
      return fail('Unable to log out.', 500);
    }
    return ok({ message: 'Logged out.' });
  } catch (error) {
    console.error('Logout API error:', error);
    return fail('Something went wrong during logout.', 500);
  }
}
