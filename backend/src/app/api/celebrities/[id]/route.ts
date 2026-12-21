
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { requireRole } from '@/lib/auth';

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET: Fetch celebrity by ID
export async function GET(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    const { data: celebrity, error } = await supabase
      .from('celebrities')
      .select('*')
      .eq('id', id)
      .eq('status', 'Active')
      .maybeSingle();

    if (error) {
      console.error('Fetch celebrity error:', error);

      return NextResponse.json(
        {
          success: false,
          message: 'Unable to retrieve celebrity.',
        },
        { status: 500 }
      );
    }

    if (!celebrity) {
      return NextResponse.json(
        {
          success: false,
          message: 'Celebrity not found.',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      celebrity,
    });

  } catch (error) {
    console.error('Celebrity API error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong.',
      },
      { status: 500 }
    );
  }
}

// PUT: Update celebrity details
export async function PUT(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    // Admin, or the celebrity who owns this profile (RLS enforces ownership).
    const session = await requireRole('admin', 'celebrity');
    if (session.error) {
      return NextResponse.json(
        { success: false, message: session.error.message },
        { status: session.error.status }
      );
    }

    const body = await request.json();

    const allowedFields = [
      'name',
      'category',
      'image_url',
      'location',
      'experience',
      'price',
      'availability',
      'description',
    ];

    const updateData: Record<string, string | null> = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        updateData[field] = body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'No valid fields provided for update.',
        },
        { status: 400 }
      );
    }

    const allowedCategories = [
      'Actor',
      'Actress',
      'Singer',
      'Dancer',
      'Influencer',
    ];

    if (
      updateData.category !== undefined &&
      !allowedCategories.includes(updateData.category as string)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid celebrity category.',
        },
        { status: 400 }
      );
    }

    const allowedAvailability = [
      'Available',
      'Unavailable',
      'Contact for availability',
    ];

    if (
      updateData.availability !== undefined &&
      !allowedAvailability.includes(updateData.availability as string)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid availability value.',
        },
        { status: 400 }
      );
    }

    const { supabase } = session;

    const { data: celebrity, error } = await supabase
      .from('celebrities')
      .update(updateData)
      .eq('id', id)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Update celebrity error:', error);

      return NextResponse.json(
        {
          success: false,
          message: 'Unable to update celebrity.',
        },
        { status: 500 }
      );
    }

    if (!celebrity) {
      return NextResponse.json(
        {
          success: false,
          message: 'Celebrity not found or update not permitted.',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Celebrity updated successfully.',
      celebrity,
    });

  } catch (error) {
    console.error('Update celebrity API error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong while updating celebrity.',
      },
      { status: 500 }
    );
  }
}

// DELETE: Soft-delete celebrity
export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    const session = await requireRole('admin');
    if (session.error) {
      return NextResponse.json(
        { success: false, message: session.error.message },
        { status: session.error.status }
      );
    }
    const { supabase } = session;

    const { data: celebrity, error } = await supabase
      .from('celebrities')
      .update({ status: 'Inactive' })
      .eq('id', id)
      .eq('status', 'Active')
      .select()
      .maybeSingle();

    if (error) {
      console.error('Delete celebrity error:', error);

      return NextResponse.json(
        {
          success: false,
          message: 'Unable to deactivate celebrity.',
        },
        { status: 500 }
      );
    }

    if (!celebrity) {
      return NextResponse.json(
        {
          success: false,
          message: 'Celebrity not found or already inactive.',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Celebrity deactivated successfully.',
      celebrity,
    });

  } catch (error) {
    console.error('Delete celebrity API error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Something went wrong while deactivating celebrity.',
      },
      { status: 500 }
    );
  }
}
