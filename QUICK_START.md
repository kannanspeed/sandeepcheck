# Quick Start Guide

## 🚀 Get FinanceTracker Running in 5 Minutes

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign up
2. Click "New Project"
3. Choose your organization and enter project details
4. Wait for the project to be created (2-3 minutes)

### Step 2: Get Your Credentials
1. In your Supabase dashboard, go to **Settings** > **API**
2. Copy these values:
   - **Project URL** (looks like: `https://abc123.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

### Step 3: Set Up Database
1. Go to **SQL Editor** in your Supabase dashboard
2. Click "New Query"
3. Copy the entire contents of `supabase-schema.sql` from this project
4. Paste and click "Run"

### Step 4: Update Environment Variables
1. Open `.env.local` in your project root
2. Replace the placeholder values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-actual-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Step 5: Start the Application
```bash
npm run dev
```

Visit `http://localhost:3000` and you should see the login page!

## 🎉 You're Done!

The application will now:
- ✅ Handle authentication with magic links
- ✅ Store transactions securely
- ✅ Show financial trends and summaries
- ✅ Support dark/light mode
- ✅ Work on all devices

## 🔧 Troubleshooting

**"Invalid supabaseUrl" error?**
- Make sure your `.env.local` has real Supabase credentials, not placeholder values

**Database errors?**
- Ensure you ran the complete `supabase-schema.sql` file
- Check that RLS policies are enabled

**Authentication not working?**
- Verify your redirect URLs in Supabase Auth settings
- Check that the magic link email isn't in spam

## 📚 Next Steps

- Add your first transaction
- Customize categories
- Upload a profile picture
- Explore the settings page

Need help? Check the full [README.md](README.md) or [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for detailed instructions.
