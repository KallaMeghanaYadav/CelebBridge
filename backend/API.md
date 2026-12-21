# CelebBridge API

All responses: `{ success: boolean, message?: string, ... }`. Auth is the Supabase session cookie.

## Auth
| Method | Path | Notes |
|---|---|---|
| POST | /api/auth/signup | `{name, email, phone?, password}`; always creates a `user` |
| POST | /api/auth/login | `{email, password, role?}`; role must match the account if sent |
| POST | /api/auth/logout | |
| GET | /api/auth/me | Current user and role (401 if logged out) |

## Public
| Method | Path | Notes |
|---|---|---|
| GET | /api/celebrities | Active celebrities |
| GET | /api/celebrities/[id] | One active celebrity |

## User (role `user`)
| GET | /api/bookings | Own bookings |
| POST | /api/bookings | `{celebrityId, eventType, eventDate, eventTime?, eventLocation, budget?, contactNumber, requirements?}` |
| PATCH | /api/bookings/[id] | `{status:"Cancelled"}` |

## Celebrity (role `celebrity`, linked via `celebrities.user_id`)
| GET | /api/celebrity/bookings?status= | Requests received (with user name/email/phone) |
| PATCH | /api/bookings/[id] | `Pending Review -> Confirmed/Rejected`, `Confirmed -> Cancelled` |
| GET/PUT | /api/celebrity/profile | Own profile (name, image_url, location, experience, price, availability, description) |
| GET | /api/celebrity/availability | `{ "YYYY-MM-DD": [slots] }` |
| PUT | /api/celebrity/availability | `{date, slots[]}` (empty slots clears the date) |

## Admin (role `admin`)
| GET | /api/admin/stats | Dashboard counts |
| GET | /api/admin/bookings?status=&celebrityId= | All bookings |
| PATCH | /api/bookings/[id] | Any status |
| GET | /api/admin/users?role=&search= | Profiles |
| PATCH | /api/admin/users/[id] | `{role?, status?, name?, phone?}` |
| GET/POST | /api/admin/celebrities | List all (incl. Inactive) / create (`userId` links a login) |
| PUT | /api/celebrities/[id] | Edit any celebrity |
| DELETE | /api/celebrities/[id] | Soft-delete (status Inactive) |

Setup: run `supabase/schema.sql`, then promote your first admin with the SQL at the bottom of that file.
