# Database Setup Instructions

Your verification system is not working because the database tables need to be properly set up. Follow these steps to fix the issue:

## Step 1: Run Database Setup Scripts

In your Supabase SQL Editor, run the following scripts in order:

### 1. Main Database Setup
```sql
-- Copy and paste the contents of scripts/database_setup.sql
```

### 2. Storage Bucket Setup
```sql
-- Copy and paste the contents of scripts/001_setup_storage_bucket.sql
```

### 3. Verification Policies
```sql
-- Copy and paste the contents of scripts/002_verification_rls_policies.sql
```

### 4. Indexes and Functions
```sql
-- Copy and paste the contents of scripts/003_matching_indexes.sql
```

## Step 2: Verify Tables Exist

After running the scripts, verify these tables exist in your Supabase dashboard:

1. `profiles` - Should have columns: `is_verified`, `verification_status`, `verification_document`
2. `verification_documents` - Should be newly created with all required columns
3. Storage bucket `verification-documents` should exist in the Storage section

## Step 3: Test the Verification Flow

1. Try uploading verification documents on the `/verify` page
2. Check that files are uploaded to the `verification-documents` storage bucket
3. Verify that records are created in the `verification_documents` table

## Common Issues

- **"relation does not exist" error**: The table wasn't created - rerun the database setup script
- **"bucket does not exist" error**: The storage bucket wasn't created - run the storage setup script
- **"permission denied" error**: RLS policies weren't applied - run the verification policies script

## Environment Variables

Make sure these are set in your `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```
