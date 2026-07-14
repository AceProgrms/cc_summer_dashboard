import { create } from 'zustand'
import { Camper } from '@/types'
import { mockCampers } from '@/data/mock-campers'

type UserRole = 'VOLUNTEER' | 'ADMIN'

interface CamperStore {
    campers: Camper[];
    role: UserRole; // <-- Track the current user's role
    setRole: (role: UserRole) => void; // <-- Action to switch roles
    toggleCheckIn: (id: string) => void;
    toggleCheckOut: (id: string) => void;
    toggleMeal: (id: string, day: keyof Camper['meals'], meal: keyof Camper['meals']['thursday']) => void;
    updateCamper: (id: string, data: Partial<Camper>) => void;
}

export const useCamperStore = create<CamperStore>((set) => ({
    campers: mockCampers,
    role: 'ADMIN', // Set default to ADMIN for testing

    setRole: (role) => set({ role }),

    updateCamper: (id, updatedData) => set((state) => ({
        campers: state.campers.map((camper) =>
            camper.id === id ? { ...camper, ...updatedData } : camper
        )
    })),

    toggleCheckIn: (id) => set((state) => ({
        campers: state.campers.map((camper) =>
            camper.id === id
                ? {
                    ...camper,
                    checkedIn: !camper.checkedIn,
                    checkInTime: !camper.checkedIn ? new Date().toISOString() : null,
                    checkedOut: false,
                    checkOutTime: null
                }
                : camper
        )
    })),

    toggleCheckOut: (id) => set((state) => ({
        campers: state.campers.map((camper) =>
            camper.id === id
                ? {
                    ...camper,
                    checkedOut: !camper.checkedOut,
                    checkOutTime: !camper.checkedOut ? new Date().toISOString() : null
                }
                : camper
        )
    })),

    toggleMeal: (id, day, meal) => set((state) => ({
        campers: state.campers.map((camper) =>
            camper.id === id
                ? {
                    ...camper,
                    meals: {
                        ...camper.meals,
                        [day]: {
                            ...camper.meals[day],
                            [meal]: !camper.meals[day][meal]
                        }
                    }
                }
                : camper
        )
    }))
}))