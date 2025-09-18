import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Mock data for restrooms (in real app, this would come from an API)
const initialRestrooms = [
  {
    restroomId: 'restroom_1',
    latitude: 48.8606,
    longitude: 2.3376,
    name: 'Louvre Museum Restroom',
    address: 'Rue de Rivoli, 75001 Paris',
    averageRating: 4.5,
    photoCount: 12,
    reviewCount: 45,
    amenities: ['wheelchair', 'baby', 'clean']
  },
  {
    restroomId: 'restroom_2',
    latitude: 48.8529,
    longitude: 2.3499,
    name: 'Notre-Dame Public Facility',
    address: '6 Parvis Notre-Dame, 75004 Paris',
    averageRating: 3.8,
    photoCount: 8,
    reviewCount: 23,
    amenities: ['wheelchair', 'secure']
  },
  {
    restroomId: 'restroom_3',
    latitude: 48.8738,
    longitude: 2.2950,
    name: 'Arc de Triomphe Restroom',
    address: 'Place Charles de Gaulle, 75008 Paris',
    averageRating: 4.2,
    photoCount: 15,
    reviewCount: 67,
    amenities: ['baby', 'clean', 'family']
  },
  {
    restroomId: 'restroom_4',
    latitude: 48.8584,
    longitude: 2.2945,
    name: 'Eiffel Tower Public Toilets',
    address: 'Champ de Mars, 75007 Paris',
    averageRating: 3.5,
    photoCount: 20,
    reviewCount: 89,
    amenities: ['wheelchair', 'baby', 'family']
  },
  {
    restroomId: 'restroom_5',
    latitude: 48.8467,
    longitude: 2.3431,
    name: 'Latin Quarter Facility',
    address: 'Place Saint-Michel, 75005 Paris',
    averageRating: 4.0,
    photoCount: 6,
    reviewCount: 31,
    amenities: ['clean', 'secure']
  }
];

export const useRestroomStore = create(
  persist(
    (set, get) => ({
      restrooms: [],
      reviews: [],
      photos: [],

      initializeRestrooms: () => {
        const existing = get().restrooms;
        if (existing.length === 0) {
          set({ restrooms: initialRestrooms });
        }
      },

      addReview: (review) => {
        const newReview = {
          ...review,
          reviewId: 'review_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
        };
        
        set((state) => {
          const updatedReviews = [...state.reviews, newReview];
          const updatedRestrooms = state.restrooms.map(restroom => {
            if (restroom.restroomId === review.restroomId) {
              const restroomReviews = updatedReviews.filter(r => r.restroomId === restroom.restroomId);
              const avgRating = restroomReviews.reduce((sum, r) => sum + r.rating, 0) / restroomReviews.length;
              return {
                ...restroom,
                averageRating: avgRating,
                reviewCount: restroomReviews.length
              };
            }
            return restroom;
          });
          
          return {
            reviews: updatedReviews,
            restrooms: updatedRestrooms
          };
        });
      },

      addPhoto: (photo) => {
        const newPhoto = {
          ...photo,
          photoId: 'photo_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
        };
        
        set((state) => {
          const updatedPhotos = [...state.photos, newPhoto];
          const updatedRestrooms = state.restrooms.map(restroom => {
            if (restroom.restroomId === photo.restroomId) {
              const restroomPhotos = updatedPhotos.filter(p => p.restroomId === restroom.restroomId);
              return {
                ...restroom,
                photoCount: restroomPhotos.length
              };
            }
            return restroom;
          });
          
          return {
            photos: updatedPhotos,
            restrooms: updatedRestrooms
          };
        });
      },

      getRestroomReviews: (restroomId) => {
        return get().reviews.filter(review => review.restroomId === restroomId);
      },

      getRestroomPhotos: (restroomId) => {
        return get().photos.filter(photo => photo.restroomId === restroomId);
      },

      getUserReviews: (userId) => {
        return get().reviews.filter(review => review.userId === userId);
      },

      getUserPhotos: (userId) => {
        return get().photos.filter(photo => photo.userId === userId);
      },
    }),
    {
      name: 'louvre-restroom-storage',
    }
  )
);