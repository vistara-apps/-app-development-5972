import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,

      initializeUser: () => {
        const existingUser = get().user;
        if (!existingUser) {
          set({
            user: {
              userId: 'user_' + Date.now(),
              username: 'User' + Math.floor(Math.random() * 1000),
              profilePictureUrl: null,
              contributionPoints: 0,
            }
          });
        }
      },

      addContributionPoints: (points) => {
        set((state) => ({
          user: state.user ? {
            ...state.user,
            contributionPoints: state.user.contributionPoints + points
          } : null
        }));
      },

      updateUsername: (newUsername) => {
        set((state) => ({
          user: state.user ? {
            ...state.user,
            username: newUsername
          } : null
        }));
      },
    }),
    {
      name: 'louvre-user-storage',
    }
  )
);