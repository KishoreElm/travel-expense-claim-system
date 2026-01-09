'use client'

import { Search, Bell, User, MessageSquare } from 'lucide-react'

interface TopbarProps {
    userName: string
    role: string
}

export default function Topbar({ userName, role }: TopbarProps) {
    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 fixed top-0 left-64 right-0 z-40 flex items-center justify-between px-8">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-96 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search records, claims..."
                        className="w-full bg-slate-100 border-none rounded-2xl py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors relative">
                        <MessageSquare className="w-5 h-5" />
                    </button>
                    <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                    </button>
                </div>

                <div className="h-8 w-[1px] bg-slate-200 mx-2" />

                <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-slate-900 leading-tight">{userName}</p>
                        <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">{role}</p>
                    </div>
                    <div className="w-11 h-11 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 text-primary font-bold shadow-sm">
                        {userName.charAt(0)}
                    </div>
                </div>
            </div>
        </header>
    )
}
