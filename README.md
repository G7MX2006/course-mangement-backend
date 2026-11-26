# Course Management Backend

Node.js / Express / MongoDB e-learning API. All courses are free (no payments or orders).

## Architecture

```
Routes → Controller → Service → Repository → Model → MongoDB
```

- `src/database/models` — Mongoose models
- `src/middleware` — authenticate, authorize, rateLimit, errorHandler
- `src/modules/<name>` — feature modules
- `src/modules/lessons/youtube.js` — YouTube URL parsing

## Setup

1. Install Node.js 18+.
2. `npm install`
3. Copy `.env.example` to `.env` and set:
   - `MONGOURL` — MongoDB Atlas or local connection string
   - `JWT_SECRET` — long random secret (required at startup)
   - `CLIENT_URL` — frontend origin for CORS (default `http://localhost:5173`)
   - `NODE_ENV` — `development` or `production`
   - `PORT` — default `3000`
4. `npm run dev` (or `npm start`)

## Roles

| Role | Capabilities |
|------|----------------|
| student | Register/login, enroll in published courses, complete lessons in order, review completed courses |
| instructor | Create and manage own courses and lessons |
| admin | Manage categories and user roles/status |

New registrations are always `student`. Seed the first admin/instructor by updating `role` in MongoDB.

## Authentication

- JWT stored in httpOnly cookie named `token`
- Cookie: `httpOnly`, `secure` in production, `sameSite: lax`, 30-day maxAge
- Browser clients must send credentials
- Rate limiting on `/api/auth/register` and `/api/auth/login` (20 requests / 15 min per IP)

## YouTube lessons

Instructor submits a YouTube URL. Backend validates host and extracts an 11-character `videoId`. Supported forms:

- `youtube.com/watch?v=VIDEO_ID`
- `youtu.be/VIDEO_ID`
- `youtube.com/embed/VIDEO_ID`
- `youtube.com/shorts/VIDEO_ID`
- with or without `www.`

The API returns `embedUrl` for unlocked lessons. The browser uses the YouTube IFrame Player API and may send `PATCH /api/lessons/:id/complete` on `ENDED`.

**Limitation:** The browser `ENDED` event can be forged. Backend enforces enrollment, lesson order, and ownership, but does **not** cryptographically prove watch time. For stronger verification, use a host that provides authenticated playback analytics/webhooks.

## Lesson progress

- Lessons unlock in order of their `order` field (nearest previous by order, not `order - 1`)
- Locked lessons never expose `videoUrl`, `videoId`, `content`, or `embedUrl`
- Completion uses `$addToSet` (idempotent)
- When all lessons are completed, enrollment status becomes `completed`
- Deleting a lesson removes it from all `completedLessons` arrays and resets affected enrollments to `active`

## Course lifecycle

- Instructors create courses as `draft`
- Publish requires at least one lesson; status endpoint only accepts `draft` | `published`
- Delete: hard-delete only if no lessons/enrollments/reviews; otherwise archive
- Published list excludes archived/draft courses
- Students already enrolled keep access after archive; new enrollments require `published`

## Enrollment

- Student only; `studentId` taken from `req.user`, not body
- Only published courses
- Cancel via `DELETE /api/enrollments/:courseId`
- Re-enrolling after cancel reactivates the same enrollment

## Reviews

- Student only after enrollment status is `completed`
- One review per student per course
- Rating 1–5; comment max 1000 characters
- Draft course reviews are not public

## Users

- Profile update cannot change `role` or `status`
- Change password: `PATCH /api/users/me/password` with `currentPassword` and `newPassword`
- Admin cannot delete/deactivate/change role of self or the last active admin
- User “delete” soft-deactivates (`status: inactive`) to preserve educational data

## Main endpoints

| Area | Methods |
|------|---------|
| Auth | `POST /api/auth/register`, `/login`, `/logout`, `GET /me` |
| Users | `GET/PATCH /api/users/me`, `PATCH /me/password`, admin CRUD under `/api/users` |
| Categories | `GET /api/categories`, admin `POST/PATCH/DELETE` |
| Courses | `GET /api/courses` (search, categoryId, instructorId, page, limit), `GET /:id`, instructor `POST`, `PATCH`, `DELETE`, `PATCH /:id/status`, `GET /my-courses` |
| Enrollments | `POST /api/enrollments/:courseId`, `GET /my-courses`, `GET /:courseId`, `DELETE /:courseId` |
| Lessons | `POST /api/lessons`, `GET /course/:courseId`, `GET /:id`, `PATCH /:id`, `DELETE /:id`, `PATCH /:id/complete` |
| Reviews | `GET /api/reviews/course/:courseId`, `POST /`, `PATCH /:id`, `DELETE /:id` |

## Tests

```bash
npm test
```

Unit tests cover YouTube URL parsing and user email/password validators. Full integration tests require a running MongoDB instance.

## Security notes

- Passwords hashed with bcrypt (cost 12), never returned in responses
- JWT secret required at process start
- Helmet, CORS with credentials, input validation in services
- Duplicate key errors mapped to HTTP 409
