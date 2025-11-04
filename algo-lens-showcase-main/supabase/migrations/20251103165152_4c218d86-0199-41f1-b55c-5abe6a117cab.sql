-- Create user profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', '')
  );
  RETURN new;
END;
$$;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- User progress tracking
CREATE TABLE public.user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  algorithm_id TEXT NOT NULL,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP WITH TIME ZONE,
  views INTEGER DEFAULT 0,
  time_spent INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, algorithm_id)
);

ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own progress"
  ON public.user_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress"
  ON public.user_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress"
  ON public.user_progress FOR UPDATE
  USING (auth.uid() = user_id);

-- Algorithm performance stats
CREATE TABLE public.algorithm_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  algorithm_id TEXT NOT NULL,
  array_size INTEGER NOT NULL,
  comparisons INTEGER NOT NULL,
  swaps INTEGER NOT NULL,
  time_ms INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.algorithm_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own stats"
  ON public.algorithm_stats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own stats"
  ON public.algorithm_stats FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Practice problems
CREATE TABLE public.practice_problems (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  category TEXT NOT NULL,
  starter_code TEXT NOT NULL,
  test_cases JSONB NOT NULL,
  solution TEXT,
  hints JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.practice_problems ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view practice problems"
  ON public.practice_problems FOR SELECT
  TO authenticated
  USING (true);

-- Problem submissions
CREATE TABLE public.problem_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  problem_id UUID REFERENCES public.practice_problems(id) ON DELETE CASCADE NOT NULL,
  code TEXT NOT NULL,
  passed BOOLEAN NOT NULL,
  test_results JSONB,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.problem_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own submissions"
  ON public.problem_submissions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own submissions"
  ON public.problem_submissions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Saved visualizations
CREATE TABLE public.saved_visualizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  algorithm_id TEXT NOT NULL,
  array_data JSONB NOT NULL,
  settings JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.saved_visualizations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own saved visualizations"
  ON public.saved_visualizations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own visualizations"
  ON public.saved_visualizations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own visualizations"
  ON public.saved_visualizations FOR DELETE
  USING (auth.uid() = user_id);

-- Chat messages for AI tutor
CREATE TABLE public.chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  conversation_id UUID NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own messages"
  ON public.chat_messages FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own messages"
  ON public.chat_messages FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Insert some sample practice problems
INSERT INTO public.practice_problems (title, description, difficulty, category, starter_code, test_cases, hints) VALUES
('Implement Bubble Sort', 'Write a function that implements the bubble sort algorithm', 'easy', 'sorting', 
'function bubbleSort(arr) {\n  // Your code here\n  return arr;\n}',
'[{"input": [5,2,8,1,9], "expected": [1,2,5,8,9]}, {"input": [1,2,3], "expected": [1,2,3]}]',
'["Compare adjacent elements", "Swap if they are in wrong order", "Repeat for all elements"]'),

('Binary Search', 'Implement binary search to find an element in a sorted array', 'easy', 'searching',
'function binarySearch(arr, target) {\n  // Your code here\n  return -1;\n}',
'[{"input": {"arr": [1,2,3,4,5], "target": 3}, "expected": 2}, {"input": {"arr": [1,3,5,7,9], "target": 7}, "expected": 3}]',
'["Use two pointers", "Compare middle element", "Adjust search space based on comparison"]'),

('Find Maximum Subarray', 'Find the contiguous subarray with the largest sum (Kadane''s Algorithm)', 'medium', 'dynamic-programming',
'function maxSubArray(nums) {\n  // Your code here\n  return 0;\n}',
'[{"input": [-2,1,-3,4,-1,2,1,-5,4], "expected": 6}, {"input": [1], "expected": 1}, {"input": [5,4,-1,7,8], "expected": 23}]',
'["Track current and max sum", "Reset current sum if negative", "Update max when current is larger"]');

-- Create indexes
CREATE INDEX idx_user_progress_user_id ON public.user_progress(user_id);
CREATE INDEX idx_algorithm_stats_user_id ON public.algorithm_stats(user_id);
CREATE INDEX idx_problem_submissions_user_id ON public.problem_submissions(user_id);
CREATE INDEX idx_chat_messages_user_conversation ON public.chat_messages(user_id, conversation_id);
CREATE INDEX idx_saved_visualizations_user_id ON public.saved_visualizations(user_id);