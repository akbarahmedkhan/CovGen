import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import { Sidebar } from "@/components/sidebar";
import { DashboardHeader } from "@/components/dashboard-header";
import { Editor } from "@/components/editor";

export default async function DashboardPage() {
    const { userId } = await auth();

    if (!userId) {
        return null;
    }

    const userLetters = await db
        .select()
        .from(coverLetters)
        .where(eq(coverLetters.userId, userId))
        .orderBy(desc(coverLetters.createdAt));

    return (
        <div className="flex h-screen bg-[#0a0a0a] text-white">
            <Sidebar letters={userLetters} />
            <div className="flex-1 flex flex-col min-w-0">
                <DashboardHeader />
                <main className="flex-1 overflow-hidden">
                    <Editor />
                </main>
            </div>
        </div>
    );
}
