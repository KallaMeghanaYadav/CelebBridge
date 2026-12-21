export const BOOKING_STATUSES = [
  'Pending Review',
  'Confirmed',
  'Rejected',
  'Cancelled',
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

const BASE = `
  id,
  celebrity_id,
  event_type,
  event_date,
  event_time,
  event_location,
  budget,
  contact_number,
  requirements,
  status,
  created_at
`;

export const BOOKING_COLUMNS = `${BASE}, celebrities ( id, name, category, image_url )`;

/** Celebrity / admin view also includes who made the booking. */
export const BOOKING_COLUMNS_WITH_USER = `${BASE},
  celebrities ( id, name, category, image_url ),
  profiles ( id, name, email, phone )`;

/** Allowed status changes per role: from -> to[] */
export const TRANSITIONS: Record<
  'user' | 'celebrity',
  Partial<Record<BookingStatus, BookingStatus[]>>
> = {
  user: {
    'Pending Review': ['Cancelled'],
    Confirmed: ['Cancelled'],
  },
  celebrity: {
    'Pending Review': ['Confirmed', 'Rejected'],
    Confirmed: ['Cancelled'],
  },
};
