# Deployment Guide

This guide covers deploying your website to Vercel and managing your backend configuration.

---

## Table of Contents

1. [Backend Overview](#backend-overview)
2. [Deploying to Vercel](#deploying-to-vercel)
3. [Updating Secrets](#updating-secrets)
4. [Changing the Notification Email](#changing-the-notification-email)

---

## Backend Overview

This project uses **Lovable Cloud** for all backend functionality. You do NOT need a separate Supabase account—Lovable Cloud provides:

- **Database**: Stores testimonials, before/after examples, site content, and user roles
- **Authentication**: Admin login/authentication
- **Storage**: Image uploads for before/after examples
- **Edge Functions**: Email notifications for new testimonial submissions

Everything is already connected and configured. The backend deploys automatically when you make changes in Lovable.

---

## Deploying to Vercel

### Step 1: Connect GitHub

1. In Lovable, go to **Settings → GitHub**
2. Connect your GitHub account
3. Push your project to a GitHub repository

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel will auto-detect the Vite framework

### Step 3: Configure Environment Variables

In Vercel's project settings, add these environment variables:

| Variable | Value |
|----------|-------|
| `VITE_SUPABASE_URL` | `https://drxbzrvzhubzffewupqs.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRyeGJ6cnZ6aHViemZmZXd1cHFzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2ODg4NDgsImV4cCI6MjA4MDI2NDg0OH0.kkOI2bAJW3suGdouuc27-wR2om0556fyFqni4Df_l2g` |
| `VITE_SUPABASE_PROJECT_ID` | `drxbzrvzhubzffewupqs` |

### Step 4: Deploy

Click **"Deploy"** and Vercel will build and deploy your site.

### Important Notes

- The `vercel.json` file is already configured for client-side routing (SPA)
- Your backend (database, auth, edge functions) continues to run on Lovable Cloud
- Only the frontend is deployed to Vercel

---

## Updating Secrets

Secrets like API keys are stored securely in Lovable Cloud and are used by edge functions.

### Currently Configured Secrets

| Secret | Purpose |
|--------|---------|
| `RESEND_API_KEY` | Sends email notifications via Resend |
| `ADMIN_EMAIL` | Email address that receives testimonial notifications |

### How to Update a Secret

1. In Lovable, ask in chat: *"Update the RESEND_API_KEY secret"*
2. A secure form will appear for you to enter the new value
3. Click save—the new value takes effect immediately

### How to Get a Resend API Key

1. Go to [resend.com](https://resend.com) and create an account
2. Navigate to **API Keys** → [resend.com/api-keys](https://resend.com/api-keys)
3. Click **"Create API Key"**
4. Copy the key and update it in Lovable using the method above

### Important: Verify Your Domain

For emails to send properly (not just to test addresses):

1. Go to [resend.com/domains](https://resend.com/domains)
2. Add and verify your domain
3. Update the `from` address in the edge function if needed

---

## Changing the Notification Email

The notification email (where you receive alerts about new testimonials) is stored as the `ADMIN_EMAIL` secret.

### To Change It

1. In Lovable chat, say: *"Update the ADMIN_EMAIL secret"*
2. Enter your new email address in the secure form
3. Save—new notifications will go to the updated address

### Current Behavior

When someone submits a testimonial:
1. It's saved to the database with `status: pending`
2. An email is sent to your `ADMIN_EMAIL`
3. You review and approve it in the admin panel at `/admin`
4. Only approved testimonials appear on the public site

---

## Quick Reference

| Task | How |
|------|-----|
| Update notification email | Ask Lovable to update `ADMIN_EMAIL` secret |
| Update Resend API key | Ask Lovable to update `RESEND_API_KEY` secret |
| Access admin panel | Go to `/auth` to login, then `/admin` |
| Approve testimonials | Admin panel → Testimonials → Click "Approve" |
| View pending count | Admin panel shows pending badge automatically |

---

## Troubleshooting

### Emails not sending?
- Verify your domain at [resend.com/domains](https://resend.com/domains)
- Check that `RESEND_API_KEY` is set correctly
- View edge function logs in Lovable Cloud

### Can't login to admin?
- Admin accounts must be manually assigned in the database
- See `docs/ADMIN_MANAGEMENT.md` for instructions

### Site not updating after deploy?
- Frontend changes require clicking "Update" in Vercel
- Backend changes (edge functions, database) deploy automatically in Lovable
