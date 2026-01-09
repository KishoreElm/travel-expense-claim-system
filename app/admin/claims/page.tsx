import { getAllClaims } from '@/app/actions/admin'
import Link from 'next/link'

export default async function AdminClaimsPage() {
    const claims = await getAllClaims()

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-900">All Travel Claims</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <table className="min-w-full">
                    <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/50">
                            <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Employee</th>
                            <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Travel Details</th>
                            <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Amount</th>
                            <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                            <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Submitted</th>
                            <th className="px-8 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {claims.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-6 py-4 text-center text-gray-500">No claims found.</td>
                            </tr>
                        ) : (
                            claims.map((claim) => (
                                <tr key={claim.id} className="hover:bg-slate-50/50 transition-colors border-b border-slate-50 last:border-0 group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs ring-2 ring-white shadow-sm">
                                                {claim.employee.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-900">{claim.employee.name}</div>
                                                <div className="text-[11px] text-slate-400 font-medium">{claim.employee.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-medium text-slate-700 text-sm">
                                        {claim.travelName}
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-sm font-black text-slate-900 font-tabular">${Number(claim.totalAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-widest shadow-sm
                                            ${claim.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                                claim.status === 'REJECTED' ? 'bg-red-50 text-red-600 border border-red-100' :
                                                    'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                                            {claim.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-xs text-slate-500 font-medium">
                                        {new Date(claim.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <Link
                                            href={`/admin/claims/${claim.id}`}
                                            className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors bg-blue-50/50 px-3 py-1.5 rounded-lg border border-blue-100/50 hover:bg-blue-50"
                                        >
                                            View Details
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
