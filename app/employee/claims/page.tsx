import Link from 'next/link'
import { requireUser } from '@/lib/session'
import { prisma } from '@/lib/prisma'

export default async function EmployeeClaimsPage() {
    const session = await requireUser()
    const claims = await prisma.travelClaim.findMany({
        where: { employeeId: session.userId },
        orderBy: { createdAt: 'desc' },
        include: { _count: { select: { expenses: true } } }
    })

    return (
        <div className="p-10 max-w-5xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Travel Claims</h1>
                    <p className="text-slate-500 mt-2 font-medium">Manage and track your travel expense submissions.</p>
                </div>
                <Link
                    href="/employee/claims/new"
                    className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-0.5"
                >
                    New Claim
                </Link>
            </div>

            <div className="bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden">
                <ul className="divide-y divide-slate-100">
                    {claims.length === 0 ? (
                        <li className="px-8 py-12 text-center text-slate-400 font-medium">
                            No claims found. Submit your first travel claim to get started.
                        </li>
                    ) : (
                        claims.map((claim) => (
                            <li key={claim.id} className="group transition-colors hover:bg-slate-50/50">
                                <Link href={`/employee/claims/${claim.id}`} className="block">
                                    <div className="px-8 py-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex flex-col gap-1">
                                                <p className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                    {claim.travelName}
                                                </p>
                                                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                                                    {new Date(claim.startDate).toLocaleDateString()} &mdash; {new Date(claim.endDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-widest shadow-sm
                                                    ${claim.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                                        claim.status === 'REJECTED' ? 'bg-red-50 text-red-600 border border-red-100' :
                                                            'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                                                    {claim.status}
                                                </span>
                                                <div className="w-8 h-8 rounded-full border border-slate-100 bg-white flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-all group-hover:border-blue-200 shadow-sm">
                                                    &rarr;
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-4">
                                            <div className="flex items-center gap-6">
                                                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                                                    {claim._count.expenses} Expenses
                                                </div>
                                            </div>
                                            <div className="text-lg font-black text-slate-900 font-tabular">
                                                ${Number(claim.totalAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    )
}
