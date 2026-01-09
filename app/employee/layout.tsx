import { requireUser } from '@/lib/session'
import Link from 'next/link'
import { logout } from '@/app/actions/auth'

export default async function EmployeeLayout({
    children,
}: {
    children: React.ReactNode
}) {
    await requireUser()

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans">
            {/* Sidebar */}
            <div className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
                <div className="p-8 border-b border-slate-800">
                    <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-xs">TE</div>
                        TravelExpense
                    </h2>
                    <span className="block text-xs text-slate-400 font-medium mt-2 uppercase tracking-widest">Employee Portal</span>
                </div>

                <nav className="flex-1 p-4 mt-4 space-y-1">
                    <Link
                        href="/employee"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-all text-sm font-medium text-slate-300 hover:text-white group"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-indigo-500 transition-colors"></div>
                        Dashboard
                    </Link>
                    <Link
                        href="/employee/claims"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-all text-sm font-medium text-slate-300 hover:text-white group"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-indigo-500 transition-colors"></div>
                        My Claims
                    </Link>
                    <Link
                        href="/employee/claims/new"
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-all text-sm font-medium text-slate-300 hover:text-white group"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-indigo-500 transition-colors"></div>
                        New Claim
                    </Link>
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <form action={logout}>
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-red-900/40 text-red-400 text-sm font-semibold transition-all border border-slate-700 hover:border-red-900/50"
                        >
                            Logout
                        </button>
                    </form>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {children}
            </main>
        </div>
    )
}
