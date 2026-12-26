export const BOOKING_STATUSES = [
  'Pending Review',
  'Confirmed',
  'Rejected',
  'Cancelled',
  'Completed',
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
  agreed_amount,
  contact_number,
  requirements,
  status,
  created_at
`;

export const BOOKING_COLUMNS = `${BASE}, celebrities ( id, name, category, image_url )`;

export const BOOKING_COLUMNS_WITH_USER = `${BASE},
  celebrities ( id, name, category, image_url ),
  profiles ( id, name, email, phone )`;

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
    Confirmed: ['Cancelled', 'Completed'],
  },
};