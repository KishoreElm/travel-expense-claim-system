'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    ReceiptText,
    Users,
    Settings,
    LogOut,
    ChevronRight,
    ClipboardList
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
    role: 'ADMIN' | 'EMPLOYEE'
}

export default function Sidebar({ role }: SidebarProps) {
    const pathname = usePathname()

    const navItems = [
        {
            name: 'Dashboard',
            href: role === 'ADMIN' ? '/admin/dashboard' : '/dashboard',
            icon: LayoutDashboard
        },
        {
            name: 'Claims',
            href: role === 'ADMIN' ? '/admin/claims' : '/employee/claims',
            icon: ClipboardList
        },
        ...(role === 'ADMIN' ? [
            { name: 'Employees', href: '/admin/employees', icon: Users },
            { name: 'Categories', href: '/admin/categories', icon: ReceiptText },
        ] : []),
        { name: 'Settings', href: '/settings', icon: Settings },
    ]

    return (
        <aside className="w-64 bg-sidebar text-sidebar-foreground h-screen fixed left-0 top-0 flex flex-col z-50">
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    <ReceiptText className="text-primary w-6 h-6" />
                </div>
                <div className="flex flex-col">
                    <span className="font-bold text-lg leading-tight uppercase tracking-wider">TE System</span>
                    <span className="text-[10px] opacity-70 uppercase tracking-[0.2em] font-medium">Expense Tracker</span>
                </div>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-white/10 text-white shadow-sm"
                                    : "hover:bg-white/5 text-white/70 hover:text-white"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-white/60 group-hover:text-white")} />
                            <span className="font-medium flex-1">{item.name}</span>
                            {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_white]" />}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 mt-auto">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-xs font-medium text-white/50 uppercase tracking-wider">Storage Plan</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full mb-2 overflow-hidden">
                        <div className="bg-white h-full w-[65%] rounded-full shadow-[0_0_10px_white]" />
                    </div>
                    <span className="text-[10px] text-white/40">15 active claims this month</span>
                </div>

                <button
                    onClick={() => {/* logout logic will be added */ }}
                    className="w-full mt-4 flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium text-sm">Logout</span>
                </button>
            </div>
        </aside>
    )
}
