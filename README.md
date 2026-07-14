# Ra1nningDay Portfolio

## Project CMS setup

The portfolio can run with its original project data before configuration. To enable the admin area and use Cloudinary for new images:

1. Create a Supabase project, then run `supabase/migrations/20260714000000_create_portfolio_projects.sql` in the Supabase SQL Editor.
2. Create an email/password user in Supabase Authentication. Copy that user's UUID and run `insert into public.admin_users (user_id) values ('USER_UUID');` in the SQL Editor.
3. Create a Cloudinary product environment and copy its cloud name, API key, and API secret.
4. Copy `.env.example` to `.env.local` and fill in all values. Keep `.env.local` private.
5. Run `npm run dev`, then sign in at `/admin/login`. Add and publish projects from `/admin`.

Images are uploaded directly from the authenticated admin page to Cloudinary using a short-lived server-generated signature. The Cloudinary API secret never reaches the browser.

## Contact form setup

Create a Resend API key and verify a sending domain in Resend. Add `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` to `.env.local`; the value of `CONTACT_FROM_EMAIL` must use that verified domain. Messages submitted at `/contact` are sent to `tkhamkawe@gmail.com` and use the visitor's address as the reply-to address.
