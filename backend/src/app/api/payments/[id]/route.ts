
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Check logged-in user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        {
          success: false,
          message: 'Unauthorized. Please log in.',
        },
        { status: 401 }
      );
    }

    // Read request body
    const body = await request.json();
    const { status, transaction_id } = body;

    // Users can only mark a payment as Failed
    if (status !== 'Failed') {
      return NextResponse.json(
        {
          success: false,
          message: 'Only failed payment status updates are allowed.',
        },
        { status: 403 }
      );
    }

    // Find payment
    const { data: payment, error: paymentError } = await supabase
      .from('payments')
      .select('id, booking_id, status')
      .eq('id', id)
      .maybeSingle();

    if (paymentError) {
      console.error('Payment lookup error:', paymentError);

      return NextResponse.json(
        {
          success: false,
          message: 'Unable to find payment.',
        },
        { status: 500 }
      );
    }

    if (!payment) {
      return NextResponse.json(
        {
          success: false,
          message: 'Payment not found.',
        },
        { status: 404 }
      );
    }

    // Verify booking belongs to logged-in user
    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .select('id')
      .eq('id', payment.booking_id)
      .eq('user_id', user.id)
      .maybeSingle();

    if (bookingError) {
      console.error('Booking verification error:', bookingError);

      return NextResponse.json(
        {
          success: false,
          message: 'Unable to verify booking.',
        },
        { status: 500 }
      );
    }

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          message: 'Payment not found or access denied.',
        },
        { status: 404 }
      );
    }

    // Only Pending payments can be marked Failed
    if (payment.status !== 'Pending') {
      return NextResponse.json(
        {
          success: false,
          message: 'Only pending payments can be marked as failed.',
        },
        { status: 400 }
      );
    }

    // Update payment
    const { data: updatedPayment, error: updateError } = await supabase
      .from('payments')
      .update({
        status: 'Failed',
        transaction_id: transaction_id || null,
      })
      .eq('id', id)
      .eq('status', 'Pending')
      .select('*')
      .single();

    if (updateError || !updatedPayment) {
      console.error('Payment update error:', updateError);

      return NextResponse.json(
        {
          success: false,
          message: 'Unable to update payment.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Payment marked as failed successfully.',
      payment: updatedPayment,
    });
  } catch (error) {
    console.error('Payment PATCH error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong.',
      },
      { status: 500 }
    );
  }
}
