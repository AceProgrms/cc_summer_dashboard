import { Camper } from "../types";

export const mockCampers: Camper[] = [
    {
        id: "CAMP-001",
        firstName: "Olaoluwa",
        lastName: "Lawal",
        email: "leo@example.com",
        phone: "+2348012345678",
        emergencyContact: "Parent Name",
        emergencyPhone: "+2348087654321",
        roomAssigned: "Cabin 4B",
        checkedIn: false,
        checkInTime: null,
        checkedOut: false,
        checkOutTime: null,
        meals: {
            thursday: { breakfast: true, lunch: true, dinner: false },
            friday: { breakfast: false, lunch: false, dinner: false },
            saturday: { breakfast: false, lunch: false, dinner: false }
        }
    },
    {
        id: "CAMP-002",
        firstName: "Jane",
        lastName: "Doe",
        email: "jane@example.com",
        phone: "+2348098765432",
        emergencyContact: "Guardian Name",
        emergencyPhone: "+2348012345678",
        roomAssigned: "Cabin 2A",
        checkedIn: true,
        checkInTime: "2026-07-16T08:00:00Z",
        checkedOut: false,
        checkOutTime: null,
        meals: {
            thursday: { breakfast: true, lunch: true, dinner: true },
            friday: { breakfast: true, lunch: true, dinner: true },
            saturday: { breakfast: true, lunch: false, dinner: false }
        }
    }
];