// types/index.ts

export interface DailyMeals {
    breakfast: boolean;
    lunch: boolean;
    dinner: boolean;
}

export interface MealTracker {
    thursday: DailyMeals;
    friday: DailyMeals;
    saturday: DailyMeals;
}

export interface Camper {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    emergencyContact: string;
    emergencyPhone: string;
    roomAssigned: string;

    // Status Tracking
    checkedIn: boolean;
    checkInTime: string | null;
    checkedOut: boolean;
    checkOutTime: string | null;

    // Nested Feeding Matrix
    meals: MealTracker;
}