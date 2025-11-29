-- Drop the existing authenticated-only policy for viewing feedback
DROP POLICY IF EXISTS "Authenticated users can view all feedback" ON public.feedback;

-- Create new policy to allow anyone (including anonymous users) to view all feedback
CREATE POLICY "Anyone can view all feedback"
ON public.feedback
FOR SELECT
TO anon, authenticated
USING (true);