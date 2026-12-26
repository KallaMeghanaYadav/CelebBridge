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

    const paymentId =
      typeof body.payment_id === 'string'
        ? body.payment_id.trim()
        : '';

    const uuidPattern =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    if (!uuidPattern.test(paymentId)) {
      return fail('Valid payment_id is required.', 400);
    }

    const { data, error } = await supabase.rpc(
      'confirm_demo_membership_payment',
      {
        p_payment_id: paymentId,
      }
    );

    if (error) {
      console.error('Demo payment verification error:', error);

      return fail(error.message, 400);
    }

    return ok({
      message: 'Demo payment confirmed successfully.',
      result: data,
    });

  } catch (error) {
    console.error('Demo payment verification API:', error);

    return fail('Unable to confirm demo payment.', 500);
  }
}