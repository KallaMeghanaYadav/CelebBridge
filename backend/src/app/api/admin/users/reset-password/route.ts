
import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { createAdminClient } from '@/lib/admin';

const SHALINI_USER_ID = '48208553-bc7d-4713-b650-19d18621a218';

export async function PATCH(request: NextRequest) {
  try {
    // Only authenticated admins can reset passwords
    const session = await requireRole('admin');

    if (session.error) {
      return NextResponse.json(
        { error: session.error.message },
        { status: session.error.status }
      );
    }

    const { password } = await request.json();

    if (
      typeof password !== 'string' ||
      password.length < 8
    ) {
      return NextResponse.json(
        { error: 'Password must contain at least 8 characters.' },
        { status: 400 }
      );
    }

    const supabaseAdmin = createAdminClient();

    const { error } =
      await supabaseAdmin.auth.admin.updateUserById(
        SHALINI_USER_ID,
        { password }
      );

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Password updated successfully.'
    });

  } catch (error) {
    console.error('Password reset error:', error);

    return NextResponse.json(
      { error: 'Unable to reset password.' },
      { status: 500 }
    );
  }
}
