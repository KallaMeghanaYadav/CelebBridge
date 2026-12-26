
import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';

// =====================================
// GET: FETCH USER MEMBERSHIPS
// =====================================

export async function GET() {
  try {
    const session = await requireRole('user');

    if (session.error) {
      return fail(
        session.error.message,
        session.error.status
      );
    }

    const { supabase, profile } = session;

    const { data: memberships, error: membershipError } =
      await supabase
        .from('memberships')
        .select(`
          *,
          membership_plans (
            name,
            price,
            duration_months,
            description
          )
        `)
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false });

    if (membershipError) {
      return fail(membershipError.message, 500);
    }

    const { data: payments, error: paymentError } =
      await supabase
        .from('membership_payments')
        .select('*')
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false });

    if (paymentError) {
      return fail(paymentError.message, 500);
    }

    const activeMembership =
      (memberships || []).find((membership) =>
        membership.status === 'Active' &&
        membership.end_at &&
        new Date(membership.end_at).getTime() > Date.now()
      ) || null;

    return ok({
      memberships: memberships || [],
      activeMembership,
      payments: payments || []
    });

  } catch (error) {
    console.error('Get memberships error:', error);
    return fail('Unable to fetch memberships.', 500);
  }
}

// =====================================
// PATCH: CANCEL ACTIVE MEMBERSHIP
// =====================================

export async function PATCH(request: Request) {
  try {
    const session = await requireRole('user');

    if (session.error) {
      return fail(
        session.error.message,
        session.error.status
      );
    }

    const { supabase, profile } = session;

    const body = await request.json().catch(() => null);

    if (!body || !body.membership_id) {
      return fail('Membership ID is required.', 400);
    }

    const membershipId = body.membership_id;

    // Check that this membership belongs to the logged-in user
    // and is currently Active.

    const { data: membership, error: updateError } =
      await supabase
        .from('memberships')
        .update({
          status: 'Cancelled'
        })
        .eq('id', membershipId)
        .eq('user_id', profile.id)
        .eq('status', 'Active')
        .select('id, status')
        .maybeSingle();

    if (updateError) {
      console.error('Membership cancellation error:', updateError);
      return fail('Unable to cancel membership.', 500);
    }

    if (!membership) {
      return fail(
        'Active membership not found. It may already be cancelled.',
        404
      );
    }

    return ok({
      message: 'Membership cancelled successfully.',
      membership
    });

  } catch (error) {
    console.error('Cancel membership error:', error);
    return fail('Unable to cancel membership.', 500);
  }
}
