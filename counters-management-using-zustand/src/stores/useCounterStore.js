import { create } from 'zustand';

/**
 * Global state store for the counter application using Zustand.
 * Provides a simple numeric state and methods to modify it.
 */
export const useCounterStore = create((set) => ({
  // The initial state of the counter
  newCounter: 0,

  // Action to increase the counter by 1
  incrementCounter: () => set((state) => ({ 
    newCounter: state.newCounter + 1 
  })),

  // Action to decrease the counter by 1
  decrementCounter: () => set((state) => ({ 
    newCounter: state.newCounter - 1 
  })),

  // Action to reset the counter to zero
  resetCounter: () => set({ 
    newCounter: 0 
  }),
}));