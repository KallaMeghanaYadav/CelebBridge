
import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { createAdminClient } from '../../../../lib/admin';

type RouteContext = {
  params: Promise<{ id: string }>;
};

// PATCH: mark one notification as read
export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    const session = await requireRole('user', 'celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { profile } = session;
    const admin = createAdminClient();

    const { data: notification, error } = await admin
      .from('notifications')
      .update({ is_read: true })
      .eq('id', id)
      .eq('user_id', profile.id)
      .select(
        'id, user_id, booking_id, title, message, category, is_read, created_at'
      )
      .maybeSingle();

    if (error) {
      console.error('Mark notification read error:', error);
      return fail('Unable to update notification.', 500);
    }

    if (!notification) {
      return fail('Notification not found.', 404);
    }

    return ok({ notification });
  } catch (error) {
    console.error('Notification PATCH error:', error);
    return fail('Something went wrong.', 500);
  }
}

// DELETE: delete one notification
export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    const session = await requireRole('user', 'celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { profile } = session;
    const admin = createAdminClient();

    const { data: notification, error } = await admin
      .from('notifications')
      .delete()
      .eq('id', id)
      .eq('user_id', profile.id)
      .select('id')
      .maybeSingle();

    if (error) {
      console.error('Delete notification error:', error);
      return fail('Unable to delete notification.', 500);
    }

    if (!notification) {
      return fail('Notification not found.', 404);
    }

    return ok({ message: 'Notification deleted.' });
  } catch (error) {
    console.error('Notification DELETE error:', error);
    return fail('Something went wrong.', 500);
  }
}
