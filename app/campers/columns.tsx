"use client"

import { useState } from "react"
import { ColumnDef } from "@tanstack/react-table"
import { Camper } from "@/types"
import { Button } from "@/components/ui/button"
import { CamperDetailsSheet } from "./camper-details-sheet"

// We create a helper component so each row can manage its own open/close state
const ActionCell = ({ camper }: { camper: Camper }) => {
    const [isSheetOpen, setIsSheetOpen] = useState(false)

    return (
        <>
            <Button
                variant={camper.checkedIn ? "secondary" : "default"}
                size="sm"
                onClick={() => setIsSheetOpen(true)}
            >
                {camper.checkedIn ? "View Details" : "Check In"}
            </Button>

            <CamperDetailsSheet
                camper={camper}
                open={isSheetOpen}
                onOpenChange={setIsSheetOpen}
            />
        </>
    )
}

export const columns: ColumnDef<Camper>[] = [
    {
        accessorKey: "firstName",
        header: "First Name",
    },
    {
        accessorKey: "lastName",
        header: "Last Name",
    },
    {
        accessorKey: "roomAssigned",
        header: "Room",
    },
    {
        accessorKey: "checkedIn",
        header: "Status",
        cell: ({ row }) => {
            const camper = row.original;

            if (camper.checkedOut) {
                return <div className="font-medium text-slate-400">Checked Out</div>;
            }
            if (camper.checkedIn) {
                return <div className="font-medium text-emerald-600">Checked In</div>;
            }
            return <div className="font-medium text-slate-500">Pending</div>;
        }
    },
    {
        id: "actions",
        cell: ({ row }) => <ActionCell camper={row.original} />,
    },
]