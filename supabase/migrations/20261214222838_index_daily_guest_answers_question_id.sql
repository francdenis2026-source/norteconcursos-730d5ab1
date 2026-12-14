SET LOCAL lock_timeout = '3s';
CREATE INDEX IF NOT EXISTS idx_daily_guest_answers_question_id ON public.daily_guest_answers (question_id);
