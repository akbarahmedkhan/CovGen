import { Search, Notifications, MessageSquare } from "lucide-react";

export function DashboardHeader() {
    return (
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0a0a0a]/50 backdrop-blur-md">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-96 max-w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                    <input
                        type="text"
                        placeholder="Search generations..."
                        className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                    />
                </div>
            </div>
            <div className="flex items-center gap-6">
                <button className="text-white/40 hover:text-white transition-colors">
                    <MessageSquare className="w-5 h-5" />
                </button>
                <div className="w-px h-6 bg-white/5" />
                <div className="flex gap-2 items-center px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20">
                    <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                    <span className="text-xs font-bold text-purple-400">Pro Plan</span>
                </div>
            </div>
        </header>
    );
}
