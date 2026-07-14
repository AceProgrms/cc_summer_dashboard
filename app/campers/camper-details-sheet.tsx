"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Pencil, X, Save } from "lucide-react"

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { Camper } from "@/types"
import { useCamperStore } from "@/store/useCamperStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// 1. Define the exact rules for what an Admin is allowed to submit
const editSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    roomAssigned: z.string().min(1, "Room assignment is required"),
    phone: z.string().min(10, "Valid phone number required"),
    emergencyContact: z.string().min(1, "Emergency contact name required"),
    emergencyPhone: z.string().min(10, "Valid emergency phone required"),
})

type EditFormValues = z.infer<typeof editSchema>

interface CamperDetailsSheetProps {
    camper: Camper
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function CamperDetailsSheet({ camper, open, onOpenChange }: CamperDetailsSheetProps) {
    const [isEditing, setIsEditing] = useState(false)

    const role = useCamperStore((state) => state.role) // <-- Add this
    const toggleMeal = useCamperStore((state) => state.toggleMeal)
    // ... rest of the existing hooks
    const toggleCheckIn = useCamperStore((state) => state.toggleCheckIn)
    const toggleCheckOut = useCamperStore((state) => state.toggleCheckOut)
    const updateCamper = useCamperStore((state) => state.updateCamper)

    const currentCamper = useCamperStore((state) =>
        state.campers.find(c => c.id === camper.id)
    ) || camper;

    const isActive = currentCamper.checkedIn && !currentCamper.checkedOut;

    // 2. Initialize React Hook Form
    const { register, handleSubmit, formState: { errors }, reset } = useForm<EditFormValues>({
        resolver: zodResolver(editSchema),
        defaultValues: {
            firstName: currentCamper.firstName,
            lastName: currentCamper.lastName,
            roomAssigned: currentCamper.roomAssigned,
            phone: currentCamper.phone,
            emergencyContact: currentCamper.emergencyContact,
            emergencyPhone: currentCamper.emergencyPhone,
        }
    })

    // 3. Handle the Save Action
    const onSubmit = (data: EditFormValues) => {
        updateCamper(currentCamper.id, data)
        setIsEditing(false) // Exit edit mode on success
    }

    // Handle closing the sheet (reset form state so it doesn't stay stuck in edit mode)
    const handleOpenChange = (isOpen: boolean) => {
        if (!isOpen) {
            setIsEditing(false)
            reset() // Reset form values to original state
        }
        onOpenChange(isOpen)
    }

    return (
        <Sheet open={open} onOpenChange={handleOpenChange}>
            <SheetContent className="overflow-y-auto sm:max-w-md bg-white border-l border-slate-200">

                {/* Toggle Edit Mode Button - ONLY VISIBLE TO ADMINS */}
                {role === 'ADMIN' && (
                    <div className="absolute right-12 top-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                                setIsEditing(!isEditing);
                                reset();
                            }}
                        >
                            {isEditing ? <X className="h-4 w-4 text-slate-500" /> : <Pencil className="h-4 w-4 text-slate-500" />}
                        </Button>
                    </div>
                )}

                {/* Dynamic Header: Form vs Static */}
                <SheetHeader className="mb-6 mt-2">
                    {isEditing ? (
                        <div className="space-y-3 pr-8">
                            <Input {...register("firstName")} placeholder="First Name" className="text-lg font-bold" />
                            {errors.firstName && <p className="text-xs text-red-500">{errors.firstName.message}</p>}

                            <Input {...register("lastName")} placeholder="Last Name" className="text-lg font-bold" />
                            {errors.lastName && <p className="text-xs text-red-500">{errors.lastName.message}</p>}

                            <Input {...register("roomAssigned")} placeholder="Room Assignment" />
                            {errors.roomAssigned && <p className="text-xs text-red-500">{errors.roomAssigned.message}</p>}
                        </div>
                    ) : (
                        <>
                            <SheetTitle className="text-2xl text-slate-900 pr-8">
                                {currentCamper.firstName} {currentCamper.lastName}
                            </SheetTitle>
                            <SheetDescription className="text-slate-500">
                                ID: {currentCamper.id} • Room: <span className="font-semibold text-slate-900">{currentCamper.roomAssigned}</span>
                            </SheetDescription>
                        </>
                    )}
                </SheetHeader>

                {/* The Action Buttons (Hidden during edit mode to prevent confusion) */}
                {!isEditing && (
                    <div className="mb-6 flex flex-col gap-3">
                        {!currentCamper.checkedIn ? (
                            <Button className="w-full" onClick={() => toggleCheckIn(currentCamper.id)}>
                                Check In Camper
                            </Button>
                        ) : !currentCamper.checkedOut ? (
                            <>
                                <Button className="w-full bg-slate-900 hover:bg-slate-800" onClick={() => toggleCheckOut(currentCamper.id)}>
                                    Check Out Camper
                                </Button>
                                <Button variant="outline" className="w-full" onClick={() => toggleCheckIn(currentCamper.id)}>
                                    Undo Check-In
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button variant="secondary" className="w-full" disabled>Camper Checked Out</Button>
                                <Button variant="outline" className="w-full" onClick={() => toggleCheckOut(currentCamper.id)}>Undo Check-Out</Button>
                            </>
                        )}
                    </div>
                )}

                {/* Private Info & Form Area */}
                {isActive || isEditing ? (
                    <form id="edit-camper-form" onSubmit={handleSubmit(onSubmit)}>

                        {/* Emergency Info Card */}
                        <div className="mb-8 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                            <h3 className="font-semibold text-slate-900">Emergency Contact</h3>

                            {isEditing ? (
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-xs font-medium text-slate-500">Contact Name</label>
                                        <Input {...register("emergencyContact")} className="mt-1 bg-white" />
                                        {errors.emergencyContact && <p className="text-xs text-red-500 mt-1">{errors.emergencyContact.message}</p>}
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-slate-500">Emergency Phone</label>
                                        <Input {...register("emergencyPhone")} className="mt-1 bg-white" />
                                        {errors.emergencyPhone && <p className="text-xs text-red-500 mt-1">{errors.emergencyPhone.message}</p>}
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-slate-500">Camper Phone</label>
                                        <Input {...register("phone")} className="mt-1 bg-white" />
                                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-sm text-slate-600">
                                    <p><span className="font-medium text-slate-900">Name:</span> {currentCamper.emergencyContact}</p>
                                    <p><span className="font-medium text-slate-900">Phone:</span> {currentCamper.emergencyPhone}</p>
                                    <p className="mt-2"><span className="font-medium text-slate-900">Camper Phone:</span> {currentCamper.phone}</p>
                                </div>
                            )}
                        </div>

                        {/* Save Button (Only shows in Edit Mode) */}
                        {isEditing && (
                            <Button type="submit" className="w-full mb-8 bg-emerald-600 hover:bg-emerald-700">
                                <Save className="mr-2 h-4 w-4" /> Save Changes
                            </Button>
                        )}

                        {/* Interactive Feeding Matrix (Hidden during edit mode) */}
                        {!isEditing && (
                            <div>
                                <h3 className="mb-3 font-semibold text-slate-900">Feeding Tracker</h3>
                                <div className="space-y-4">
                                    {(Object.keys(currentCamper.meals) as Array<keyof Camper['meals']>).map((day) => (
                                        <div key={day} className="rounded-md border border-slate-200 p-3">
                                            <h4 className="mb-3 text-sm font-semibold capitalize text-slate-900">{day}</h4>
                                            <div className="flex gap-2">
                                                {(Object.keys(currentCamper.meals[day]) as Array<keyof Camper['meals']['thursday']>).map((meal) => {
                                                    const isEaten = currentCamper.meals[day][meal];
                                                    return (
                                                        <button
                                                            type="button"
                                                            key={meal}
                                                            onClick={() => toggleMeal(currentCamper.id, day, meal)}
                                                            className={`flex-1 rounded py-2 text-xs font-medium transition-colors ${
                                                                isEaten
                                                                    ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                                                                    : "bg-slate-100 text-slate-500 border border-slate-200 hover:bg-slate-200"
                                                            }`}
                                                        >
                                                            {meal.charAt(0).toUpperCase() + meal.slice(1)}
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </form>
                ) : (
                    <div className="mt-8 rounded-lg border border-slate-200 border-dashed bg-slate-50 p-8 text-center">
                        <p className="text-sm text-slate-500">
                            {currentCamper.checkedOut
                                ? "This camper has been checked out. Data is archived."
                                : "Check in this camper to view emergency contacts and log meals."}
                        </p>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    )
}