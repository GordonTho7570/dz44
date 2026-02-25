import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useNameStore = create(
  persist(
    (set) => ({
      names: [],
      addName: (name) => set((state) => ({
        names: [name, ...state.names] 
      })),
    }),
    { name: 'names-storage' } 
  )
);

export default useNameStore;