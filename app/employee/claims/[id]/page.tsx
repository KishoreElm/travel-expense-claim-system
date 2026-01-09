import { getClaimById } from '@/app/actions/claims'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function EmployeeClaimDetailPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const claim = await getClaimById(id)

    if (!claim) {
        notFound()
    }

    return (
        <div className="p-10 max-w-5xl mx-auto space-y-10">
            <div>
                <Link
                    href="/employee/claims"
                    className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 mb-6 inline-flex items-center gap-2 transition-colors group"
                >
                    <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> Back to My Claims
                </Link>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{claim.travelName}</h1>
                        <p className="text-slate-500 mt-2 font-medium">Submitted on <span className="text-slate-900 font-bold">{new Date(claim.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span></p>
                    </div>
                    <span className={`px-4 py-2 text-[10px] font-black rounded-xl uppercase tracking-[0.2em] shadow-sm self-start md:self-center border
                        ${claim.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                            claim.status === 'REJECTED' ? 'bg-red-50 text-red-600 border-red-100' :
                                'bg-amber-50 text-amber-600 border-amber-100'}`}>
                        {claim.status}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden">
                        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                            <h3 className="text-lg font-bold text-slate-900">Trip Timeline</h3>
                        </div>
                        <div className="p-8 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Departure</span>
                                <span className="text-sm font-bold text-slate-900">{new Date(claim.startDate).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                            </div>
                            <div className="flex-1 border-t-2 border-dashed border-slate-100 mx-8"></div>
                            <div className="flex flex-col text-right">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Return</span>
                                <span className="text-sm font-bold text-slate-900">{new Date(claim.endDate).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                            </div>
                        </div>
                    </div>

                    <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Expense Items</h3>
                    <div className="space-y-6">
                        {claim.expenses.map((item: any) => (
                            <div key={item.id} className="bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden group hover:border-blue-200 transition-colors">
                                <div className="p-6 border-b border-slate-50 flex justify-between items-center group-hover:bg-slate-50/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            <span className="text-xs font-black uppercase">{item.category.name.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{item.category.name}</h4>
                                            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">{new Date(item.dateOfExpense).toLocaleDateString(undefined, { dateStyle: 'medium' })}</p>
                                        </div>
                                    </div>
                                    <span className="text-xl font-black text-slate-900 font-tabular">${Number(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                </div>
                                <div className="p-6">
                                    <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">{item.description}</p>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-1">Receipt Image</p>
                                        <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-sm max-w-sm">
                                            <img
                                                src={`/api/claims/receipt/${item.id}`}
                                                alt="Receipt"
                                                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
                        <div className="relative z-10">
                            <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">Total Value</span>
                            <div className="text-4xl font-black mt-2 font-tabular tracking-tighter">${Number(claim.totalAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                        </div>
                        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
                    </div>

                    {claim.status === 'REJECTED' && claim.rejectionReason && (
                        <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
                            <h4 className="text-red-800 font-black text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
                                Admin Feedback
                            </h4>
                            <p className="text-red-700 text-sm leading-relaxed font-bold">{claim.rejectionReason}</p>
                        </div>
                    )}

                    {claim.status === 'APPROVED' && (
                        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8">
                            <h4 className="text-emerald-800 font-black text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
                                Approval Note
                            </h4>
                            <p className="text-emerald-700 text-sm leading-relaxed font-medium">Your claim has been verified and approved for reimbursement.</p>
                        </div>
                    )}

                    {claim.status === 'PENDING' && (
                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
                            <h4 className="text-slate-400 font-black text-xs uppercase tracking-widest mb-3">Status Update</h4>
                            <p className="text-slate-500 text-sm leading-relaxed font-medium italic">Pending administrator review.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
