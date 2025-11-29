-- Create feedback table
CREATE TABLE IF NOT EXISTS public.feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert feedback (public form)
CREATE POLICY "Anyone can insert feedback"
ON public.feedback
FOR INSERT
TO anon
WITH CHECK (true);

-- Create policy to allow authenticated users to read all feedback (for admin view)
CREATE POLICY "Authenticated users can view all feedback"
ON public.feedback
FOR SELECT
TO authenticated
USING (true);

-- Create index on created_at for better query performance
CREATE INDEX idx_feedback_created_at ON public.feedback(created_at DESC);