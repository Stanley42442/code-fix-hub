# Admin Management Guide

This document explains how to manually assign admin roles to users in your CodeFix website.

## Understanding the Security Model

Your website uses a **role-based access control (RBAC)** system:

- **Authentication**: Users can create accounts via Supabase Auth
- **Authorization**: Only users with the `admin` role in the `user_roles` table can access the admin panel
- **Security**: The `user_roles` table is protected by Row Level Security (RLS) policies that prevent users from modifying their own roles

**Important**: Simply creating an account does NOT grant admin access. Admin roles must be manually assigned in the database.

---

## How to Assign Admin Roles

### Step 1: Get the User's ID

First, the user must create an account by logging in (or signing up if signup is enabled). Once they have an account, you need to find their `user_id`.

**Option A: Using Lovable Cloud**

1. Open your project in Lovable
2. Go to the **Cloud** tab in the right panel
3. Navigate to **Database** → **Tables**
4. You cannot view `auth.users` directly, but you can check if a user exists by querying the `user_roles` table

**Option B: Using SQL Query (if you have direct database access)**

```sql
-- List all users
SELECT id, email, created_at 
FROM auth.users 
ORDER BY created_at DESC;
```

### Step 2: Insert the Admin Role

Once you have the user's ID, insert a record into the `user_roles` table.

**Using Lovable Cloud:**

1. Go to **Cloud** → **Database** → **Tables** → **user_roles**
2. Click **Insert Row**
3. Fill in:
   - `user_id`: The UUID of the user (from Step 1)
   - `role`: Select `admin`
4. Click **Save**

**Using SQL (if you have direct database access):**

```sql
-- Replace 'USER_UUID_HERE' with the actual user ID
INSERT INTO public.user_roles (user_id, role)
VALUES ('USER_UUID_HERE', 'admin');
```

### Step 3: Verify Admin Access

1. Have the user log out and log back in (or refresh their browser)
2. Navigate to `/admin`
3. They should now have full access to the admin panel

---

## How to Remove Admin Access

**Using Lovable Cloud:**

1. Go to **Cloud** → **Database** → **Tables** → **user_roles**
2. Find the row with the user's ID and `admin` role
3. Delete the row

**Using SQL:**

```sql
-- Replace 'USER_UUID_HERE' with the actual user ID
DELETE FROM public.user_roles 
WHERE user_id = 'USER_UUID_HERE' AND role = 'admin';
```

---

## Database Schema Reference

### `user_roles` Table

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `user_id` | UUID | References the user in `auth.users` |
| `role` | enum (`admin`, `user`) | The user's role |
| `created_at` | timestamp | When the role was assigned |

### `app_role` Enum

- `admin` - Full access to the admin panel
- `user` - Standard user (no admin access)

---

## Security Notes

1. **RLS Protection**: The `user_roles` table has Row Level Security enabled. Users can only view their own roles and cannot insert, update, or delete any roles.

2. **Database Function**: The `has_role()` function is used to check if a user has a specific role. It runs with `SECURITY DEFINER` privileges to prevent RLS bypass attacks.

3. **No Self-Promotion**: Users cannot make themselves admins through the application. Only someone with direct database access can assign admin roles.

4. **Login-Only Auth Page**: The `/auth` page only allows login, not signup. This prevents unauthorized account creation while still allowing legitimate admins to log in.

---

## Troubleshooting

### "Access Denied" after assigning admin role

- Make sure the `user_id` is correct
- Have the user log out completely and log back in
- Clear browser cache/cookies if issues persist

### Cannot find user ID

- The user must have logged in at least once to create their auth record
- Check that you're looking at the correct Supabase project

### Role not taking effect

- Verify the role was inserted correctly: `SELECT * FROM user_roles WHERE user_id = 'USER_ID';`
- Ensure the role value is exactly `admin` (not `Admin` or `ADMIN`)

---

## Quick Reference Commands

```sql
-- List all admins
SELECT u.email, ur.created_at as admin_since
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE ur.role = 'admin';

-- Check if a specific user is admin
SELECT * FROM public.user_roles 
WHERE user_id = 'USER_UUID_HERE' AND role = 'admin';

-- Add admin role
INSERT INTO public.user_roles (user_id, role)
VALUES ('USER_UUID_HERE', 'admin');

-- Remove admin role  
DELETE FROM public.user_roles 
WHERE user_id = 'USER_UUID_HERE' AND role = 'admin';
```
