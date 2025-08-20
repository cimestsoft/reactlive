import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../utils/supabaseClient';

export interface LessonCompletion {
  user_id: string;
  lesson_slug: string;
}

// API function to get all completed lessons for the current user
const getCompletedLessons = async (): Promise<LessonCompletion[]> => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('lesson_completions')
    .select('lesson_slug, user_id')
    .eq('user_id', user.id);

  if (error) throw error;
  return data || [];
};

// API function to toggle the completion status of a lesson
const toggleLessonCompletion = async ({ lessonSlug, isCompleted }: { lessonSlug: string; isCompleted: boolean }) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  if (isCompleted) {
    // If it's already completed, unmark it by deleting the record
    const { error } = await supabase
      .from('lesson_completions')
      .delete()
      .match({ user_id: user.id, lesson_slug: lessonSlug });
    if (error) throw error;
  } else {
    // If it's not completed, mark it by inserting a new record
    const { error } = await supabase
      .from('lesson_completions')
      .insert({ user_id: user.id, lesson_slug: lessonSlug });
    if (error) throw error;
  }
};

// React Query hook to fetch completed lessons
export const useCompletedLessons = () => {
  return useQuery<LessonCompletion[], Error>({
    queryKey: ['completed-lessons'],
    queryFn: getCompletedLessons,
  });
};

// React Query hook to mutate lesson completion status
export const useToggleLessonCompletion = () => {
  const queryClient = useQueryClient();
  return useMutation<void, Error, { lessonSlug: string; isCompleted: boolean }>({ 
    mutationFn: toggleLessonCompletion,
    onSuccess: () => {
      // Invalidate and refetch the query to update the UI
      queryClient.invalidateQueries({ queryKey: ['completed-lessons'] });
    },
  });
};
