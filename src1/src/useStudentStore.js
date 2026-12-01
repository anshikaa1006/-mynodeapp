import { create } from 'zustand';
import { toast } from 'react-toastify';
import { supabase } from './supabaseClient';

function getErrorMessage(error) {
  const message = error?.message?.trim();

  if (message && /failed to fetch|networkerror|load failed|network request failed/i.test(message)) {
    return 'Could not connect to Supabase. Check the project URL and network connectivity.';
  }

  return message || 'Unable to complete the student record request. Please try again.';
}

export const useStudentStore = create((set) => ({
  students: [],
  isLoading: false,
  recordsError: null,

  getRecords: async () => {
    set({ isLoading: true, recordsError: null });
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;
      set({ students: data ?? [] });
    } catch (err) {
      const message = getErrorMessage(err);
      set({ recordsError: message });
      toast.error(message);
    } finally {
      set({ isLoading: false });
    }
  },

  addRecord: async (newStudent) => {
    try {
      const { data, error } = await supabase
        .from('students')
        .insert([newStudent])
        .select()
        .single();

      if (error) throw error;

      set((store) => ({
        students: [...store.students, data],
      }));
      toast.success('Record added successfully!');
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err));
      return false;
    }
  },

  updateRecord: async (id, updatedStudent) => {
    try {
      const { data, error } = await supabase
        .from('students')
        .update(updatedStudent)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      set((store) => ({
        students: store.students.map((student) =>
          String(student.id) === String(id) ? data : student
        ),
      }));
      toast.success('Record updated successfully!');
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err));
      return false;
    }
  },

  deleteRecord: async (id) => {
    try {
      const { error } = await supabase.from('students').delete().eq('id', id);
      if (error) throw error;

      set((store) => ({
        students: store.students.filter(
          (student) => String(student.id) !== String(id)
        ),
      }));
      toast.success('Record removed successfully!');
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err));
      return false;
    }
  },
}));