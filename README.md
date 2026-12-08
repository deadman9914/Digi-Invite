# 💌 Invitation Studio

React + Vite + Supabase, deployed on Netlify. Same setup as the Cafe POS.

## What it does
- Sign up, then pick an **occasion** (wedding, engagement, reception, sangeet, haldi, mehendi, cocktail party, birthday, kids' birthday, baby shower, anniversary, housewarming, festival, gathering, graduation) and one of **76 templates** in different styles (traditional, floral, greenery, modern, elegant, night, playful), with four layouts (centred, editorial, arch, split).
- **Customise everything:** all the words, date/time/venue, colours, layout, background, fonts, decoration and border, and switch template at any time. Changes save automatically.
- **Publish** to get a link anyone can open on a phone. Guests see the card, open Maps, add it to their calendar and **RSVP** (yes / maybe / no, how many people).
- **Guest list:** add names and phones, send each person their own WhatsApp message with a personal link, and see who is coming.
- Download the card as an image.

## Setup
1. Create a **new** Supabase project (don't reuse the Cafe POS one). SQL Editor -> run `supabase/schema.sql`.
2. Authentication -> turn off "Confirm email" while testing. Leave sign-ups ON (customers create their own accounts).
3. Copy `.env.example` to `.env`, add the project URL and anon key (Project Settings -> API).
4. `npm install` then `npm run dev`.

## Deploy
1. Push to GitHub, import the repo in Netlify (settings come from `netlify.toml`).
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Netlify environment variables, deploy.
3. In Netlify make the site **Public** (Project configuration -> Visitor access), or guests can't open links.
4. Supabase -> Authentication -> URL Configuration: set Site URL to your Netlify address.

## Not included yet
Photo backgrounds, WhatsApp link previews with the card picture, reminders, payments, multi-language templates.

## Animated templates
Pick **✨ Animated** in the template picker (18 templates: falling petals, golden shimmer, champagne bubbles, dance-floor lights, confetti, rising balloons, fireworks, twinkling stars, fireflies, holi colours...). The card moves in the editor and on the guest page, and respects a phone's "reduce motion" setting.
In the Share tab, animated cards can be downloaded as a **GIF** (plays everywhere) or a **video** (recorded live in the browser, MP4 where supported). Any template can also be given a motion from Design -> Animation.
Run `npm install` once more (adds the GIF library).

## New in this version
- **Photos on the card:** Editor -> Photo. Upload a picture and choose circle, arch, polaroid, rounded square or full background. Zoom and move it. Stored in Supabase Storage (bucket `invite-media`).
- **Envelope intro, countdown and music:** Editor -> Extras. Guests tap a sealed envelope, music starts (built-in tunes, or your own MP3 under 8 MB), and a countdown shows under the card.
- **Several functions:** Editor -> Functions. Add Haldi, Sangeet, Reception... Guests see the schedule (Maps + calendar for each) and say which functions they will attend. The Guests tab shows attendance per function.
- **Hindi and Telugu:** Editor -> Details -> Language. Type Hindi or Telugu in any box and the card switches to fonts that can draw it. Dates and the words RSVP / Dress code / Hosted by follow the language, and the guest page is translated too.
- **Link preview with the card picture:** a Netlify function (`netlify/functions/og.js`) adds the preview image when an invitation link is shared. The picture is made automatically while the invitation is published.
- **Landing page:** the home page visitors see before signing in.

## Upgrade steps
1. Supabase -> SQL Editor: run `supabase/migration_2.sql` (once).
2. `npm install` (no new packages) and `npm run dev`.
3. Netlify: make sure your two `VITE_SUPABASE_...` variables are available to **Functions** too (Site configuration -> Environment variables -> scopes: All). Redeploy.
