import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';

export async function POST(request: Request) {
  try {
    const session = await requireRole('user');

    if (session.error) {
      return fail(
        session.error.message,
        session.error.status
      );
    }

    const { supabase } = session;

    const body = await readJson(request);

    if (!body) {
      return fail('Invalid JSON body.', 400);
    }

    const planId =
      typeof body.plan_id === 'string'
        ? body.plan_id.trim()
        : '';

    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidPattern.test(planId)) {
      return fail('Valid plan_id is required.', 400);
    }

    const { data, error } = await supabase.rpc(
      'create_demo_membership_payment',
      {
        p_plan_id: planId,
      }
    );

    if (error) {
      console.error('Create demo payment error:', error);

      return fail(error.message, 400);
    }

    return ok({
      message: 'Demo payment created. Awaiting confirmation.',
      payment: data,
    }, 201);

  } catch (error) {
    console.error('Membership payment API:', error);

    return fail('Unable to create demo payment.', 500);
  }
}