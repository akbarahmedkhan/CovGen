"use strict";

import { UserButton } from "@clerk/nextjs";
import { History, Plus, FileText, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Sidebar({ letters }: { letters: any[] }) {
    return (
        <aside className="w-72 border-r border-white/5 flex flex-col bg-[#0d0d0d]">
            <div className="p-6">
                <Link href="/" className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-lg font-bold tracking-tight">CoverLetter<span className="text-purple-400">Gen</span></span>
                </Link>

                <Link
                    href="/dashboard"
                    className="flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
                >
                    <Plus className="w-4 h-4 text-purple-400 group-hover:rotate-90 transition-transform" />
                    <span className="text-sm font-semibold">New Letter</span>
                </Link>
            </div>

            <div className="flex-1 overflow-y-auto px-4 space-y-1">
                <div className="px-2 py-2 text-[10px] font-bold text-white/30 uppercase tracking-widest flex items-center gap-2">
                    <History className="w-3 h-3" />
                    Recent Generations
                </div>
                {letters.length === 0 ? (
                    <div className="px-4 py-8 text-center">
                        <p className="text-xs text-white/20 italic">No history yet</p>
                    </div>
                ) : (
                    letters.map((letter) => (
                        <button
                            key={letter.id}
                            className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group text-left"
                        >
                            <div className="flex flex-col gap-0.5 min-w-0">
                                <span className="text-sm font-medium text-white/80 truncate group-hover:text-white">
                                    {letter.jobDescription.substring(0, 30)}...
                                </span>
                                <span className="text-[10px] text-white/30">
                                    {new Date(letter.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-white/40 transition-colors" />
                        </button>
                    ))
                )}
            </div>

            <div className="p-4 border-t border-white/5 flex items-center justify-between bg-[#0a0a0a]">
                <div className="flex items-center gap-3">
                    <UserButton appearance={{ elements: { userButtonAvatarBox: "w-8 h-8" } }} />
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold">Account</span>
                        <span className="text-[10px] text-white/30">Settings</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
