import { createClient } from '@/lib/supabase/server';
import { fail, ok, readJson } from '@/lib/http';

// POST { name, email, phone?, password }
// Always creates a normal "user". Celebrity/admin roles are granted by an admin.
export async function POST(request: Request) {
  try {
    const body = await readJson(request);
    if (!body) return fail('Invalid JSON body.', 400);

    const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
    const name = str(body.name);
    const email = str(body.email).toLowerCase();
    const phone = str(body.phone);
    const password = typeof body.password === 'string' ? body.password : '';

    if (!name || !email || !password) return fail('name, email and password are required.', 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Enter a valid email address.', 400);
    if (password.length < 8) return fail('Password must be at least 8 characters.', 400);
    if (phone && !/^[0-9]{10}$/.test(phone)) return fail('Phone number must be 10 digits.', 400);

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name, phone: phone || null } },
    });

    if (error) {
      console.error('Signup error:', error);
      return fail(error.status === 429 ? 'Too many attempts. Try again later.' : 'Unable to create account.', 400);
    }

    return ok(
      {
        message: data.session
          ? 'Account created.'
          : 'Account created. Please check your email to confirm your address.',
        emailConfirmationRequired: !data.session,
      },
      201
    );
  } catch (error) {
    console.error('Signup API error:', error);
    return fail('Something went wrong during signup.', 500);
  }
}
