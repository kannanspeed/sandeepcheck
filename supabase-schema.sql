-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table (extends auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create transactions table
CREATE TABLE public.transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_transactions_user_id ON public.transactions(user_id);
CREATE INDEX idx_transactions_date ON public.transactions(date);
CREATE INDEX idx_transactions_type ON public.transactions(type);
CREATE INDEX idx_transactions_category ON public.transactions(category);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- RLS Policies for transactions table
CREATE POLICY "Users can view own transactions" ON public.transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions" ON public.transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions" ON public.transactions
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions" ON public.transactions
  FOR DELETE USING (auth.uid() = user_id);

-- Function to handle user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create user profile
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to update updated_at
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_transactions_updated_at
  BEFORE UPDATE ON public.transactions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to get financial trends
CREATE OR REPLACE FUNCTION public.get_financial_trend(
  p_user_id UUID,
  p_period_start DATE,
  p_period_end DATE,
  p_previous_start DATE,
  p_previous_end DATE
)
RETURNS TABLE (
  current_period DECIMAL,
  previous_period DECIMAL,
  trend_percentage DECIMAL
) AS $$
DECLARE
  current_total DECIMAL;
  previous_total DECIMAL;
  trend_pct DECIMAL;
BEGIN
  -- Calculate current period total
  SELECT COALESCE(SUM(
    CASE 
      WHEN type = 'income' THEN amount 
      ELSE -amount 
    END
  ), 0) INTO current_total
  FROM public.transactions
  WHERE user_id = p_user_id
    AND date >= p_period_start
    AND date <= p_period_end;

  -- Calculate previous period total
  SELECT COALESCE(SUM(
    CASE 
      WHEN type = 'income' THEN amount 
      ELSE -amount 
    END
  ), 0) INTO previous_total
  FROM public.transactions
  WHERE user_id = p_user_id
    AND date >= p_previous_start
    AND date <= p_previous_end;

  -- Calculate trend percentage
  IF previous_total = 0 THEN
    trend_pct := CASE WHEN current_total > 0 THEN 100 ELSE 0 END;
  ELSE
    trend_pct := ((current_total - previous_total) / ABS(previous_total)) * 100;
  END IF;

  RETURN QUERY SELECT current_total, previous_total, trend_pct;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get paginated transactions
CREATE OR REPLACE FUNCTION public.get_paginated_transactions(
  p_user_id UUID,
  p_limit INTEGER DEFAULT 20,
  p_offset INTEGER DEFAULT 0,
  p_type_filter TEXT DEFAULT NULL,
  p_category_filter TEXT DEFAULT NULL,
  p_date_from DATE DEFAULT NULL,
  p_date_to DATE DEFAULT NULL
)
RETURNS TABLE (
  id UUID,
  amount DECIMAL,
  description TEXT,
  category TEXT,
  type TEXT,
  date DATE,
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE,
  total_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  WITH filtered_transactions AS (
    SELECT t.*, COUNT(*) OVER() as total_count
    FROM public.transactions t
    WHERE t.user_id = p_user_id
      AND (p_type_filter IS NULL OR t.type = p_type_filter)
      AND (p_category_filter IS NULL OR t.category = p_category_filter)
      AND (p_date_from IS NULL OR t.date >= p_date_from)
      AND (p_date_to IS NULL OR t.date <= p_date_to)
    ORDER BY t.date DESC, t.created_at DESC
    LIMIT p_limit OFFSET p_offset
  )
  SELECT 
    ft.id,
    ft.amount,
    ft.description,
    ft.category,
    ft.type,
    ft.date,
    ft.created_at,
    ft.updated_at,
    ft.total_count
  FROM filtered_transactions ft;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Seed data function (for development)
CREATE OR REPLACE FUNCTION public.seed_sample_data(p_user_id UUID)
RETURNS VOID AS $$
BEGIN
  -- Insert sample transactions
  INSERT INTO public.transactions (user_id, amount, description, category, type, date) VALUES
  (p_user_id, 5000.00, 'Monthly Salary', 'Salary', 'income', CURRENT_DATE - INTERVAL '1 day'),
  (p_user_id, 1200.00, 'Freelance Project', 'Freelance', 'income', CURRENT_DATE - INTERVAL '2 days'),
  (p_user_id, 150.00, 'Grocery Shopping', 'Food', 'expense', CURRENT_DATE - INTERVAL '1 day'),
  (p_user_id, 80.00, 'Gas Station', 'Transportation', 'expense', CURRENT_DATE - INTERVAL '3 days'),
  (p_user_id, 200.00, 'Restaurant Dinner', 'Food', 'expense', CURRENT_DATE - INTERVAL '4 days'),
  (p_user_id, 1200.00, 'Rent Payment', 'Bills', 'expense', CURRENT_DATE - INTERVAL '5 days'),
  (p_user_id, 100.00, 'Netflix Subscription', 'Entertainment', 'expense', CURRENT_DATE - INTERVAL '6 days'),
  (p_user_id, 300.00, 'Investment Return', 'Investment', 'income', CURRENT_DATE - INTERVAL '7 days'),
  (p_user_id, 75.00, 'Coffee Shop', 'Food', 'expense', CURRENT_DATE - INTERVAL '8 days'),
  (p_user_id, 250.00, 'Gift from Friend', 'Gift', 'income', CURRENT_DATE - INTERVAL '9 days');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create storage bucket for avatars
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);

-- Storage policies for avatars
CREATE POLICY "Avatar images are publicly accessible" ON storage.objects
  FOR SELECT USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'avatars' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can update their own avatar" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'avatars' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own avatar" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'avatars' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
