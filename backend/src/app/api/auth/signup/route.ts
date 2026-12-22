
import { createClient } from '@/lib/supabase/server';
import { fail, ok, readJson } from '@/lib/http';

// Public signup creates only normal user accounts.
// Celebrity and admin roles are managed separately.

export async function POST(request: Request) {
  try {
    const body = await readJson(request);

    if (!body) {
      return fail('Invalid JSON body.', 400);
    }

    const str = (value: unknown) =>
      typeof value === 'string' ? value.trim() : '';

    const name = str(body.name);
    const email = str(body.email).toLowerCase();
    const phone = str(body.phone);
    const password =
      typeof body.password === 'string' ? body.password : '';

    // Validate registration details
    if (!name || !email || !password) {
      return fail('Name, email and password are required.', 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return fail('Enter a valid email address.', 400);
    }

    if (password.length < 8) {
      return fail('Password must be at least 8 characters.', 400);
    }

    if (phone && !/^[0-9]{10}$/.test(phone)) {
      return fail('Phone number must be 10 digits.', 400);
    }

    // Connect to Supabase
    const supabase = await createClient();

    // Create authentication account
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          phone: phone || null,
        },
      },
    });

    // Show actual Supabase error
    if (error) {
      console.error('SUPABASE SIGNUP ERROR:', {
        message: error.message,
        status: error.status,
        code: error.code,
        name: error.name,
      });

      return fail(
        error.status === 429
          ? 'Too many signup attempts. Please try again later.'
          : error.message,
        error.status || 400
      );
    }

    // Verify that Supabase returned a user
    if (!data.user) {
      console.error('Signup failed: Supabase did not return a user.');

      return fail(
        'Account creation failed. Please try again.',
        400
      );
    }

    console.log('Signup successful:', {
      userId: data.user.id,
      email: data.user.email,
      emailConfirmationRequired: !data.session,
    });

    return ok(
      {
        message: data.session
          ? 'Account created successfully!'
          : 'Account created. Please check your email to confirm your address.',
        emailConfirmationRequired: !data.session,
      },
      201
    );

  } catch (error) {
    console.error('Signup API error:', error);

    return fail(
      'Something went wrong during signup. Please try again.',
      500
    );
  }
}
