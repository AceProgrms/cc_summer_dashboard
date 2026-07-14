"use client"

import { columns } from "./campers/columns";
import { DataTable } from "./campers/data-table";
import { useCamperStore } from "@/store/useCamperStore";
import { Button } from "@/components/ui/button";
import { Shield, User } from "lucide-react";

export default function Home() {
    const campers = useCamperStore((state) => state.campers);
    const role = useCamperStore((state) => state.role);
    const setRole = useCamperStore((state) => state.setRole);

    return (
        <main className="min-h-screen bg-slate-50 p-8">
            <div className="mx-auto max-w-5xl">

                {/* Dashboard Header with Role Switcher */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Camper Directory</h1>
                        <p className="text-slate-500 mt-2">Manage check-ins and registrations for summer camp.</p>
                    </div>

                    {/* Quick Toggle for Development Testing */}
                    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
                        <span className="text-sm font-medium text-slate-500 px-2">Viewing as:</span>
                        <Button
                            variant={role === 'ADMIN' ? 'default' : 'outline'}
                            size="sm"
                            className="gap-2"
                            onClick={() => setRole('ADMIN')}
                        >
                            <Shield className="h-4 w-4" /> Admin
                        </Button>
                        <Button
                            variant={role === 'VOLUNTEER' ? 'default' : 'outline'}
                            size="sm"
                            className="gap-2"
                            onClick={() => setRole('VOLUNTEER')}
                        >
                            <User className="h-4 w-4" /> Volunteer
                        </Button>
                    </div>
                </div>

                {/* Pass the Zustand state into the table */}
                <DataTable columns={columns} data={campers} />

            </div>
        </main>
    );
}