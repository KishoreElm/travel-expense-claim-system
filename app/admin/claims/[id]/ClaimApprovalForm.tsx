'use client'

import { useState } from 'react'
import { updateClaimStatus } from '@/app/actions/admin'
import { ClaimStatus } from '@prisma/client'

export default function ClaimApprovalForm({ claimId }: { claimId: string }) {
    const [isPending, setIsPending] = useState(false)
    const [rejectionReason, setRejectionReason] = useState('')
    const [showRejectionForm, setShowRejectionForm] = useState(false)

    const handleStatusUpdate = async (status: ClaimStatus) => {
        if (status === ClaimStatus.REJECTED && !rejectionReason.trim()) {
            alert('Please provide a reason for rejection')
            return
        }

        setIsPending(true)
        try {
            await updateClaimStatus(claimId, status, rejectionReason)
        } catch (error) {
            console.error('Error updating claim status:', error)
            alert('Failed to update claim status')
        } finally {
            setIsPending(false)
        }
    }

    return (
        <div className="space-y-6">
            {!showRejectionForm ? (
                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => handleStatusUpdate(ClaimStatus.APPROVED)}
                        disabled={isPending}
                        className="w-full bg-blue-600 text-white px-6 py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:translate-y-0"
                    >
                        Approve Submission
                    </button>
                    <button
                        onClick={() => setShowRejectionForm(true)}
                        disabled={isPending}
                        className="w-full bg-white text-red-500 border border-red-100 px-6 py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-red-50 transition-all disabled:opacity-50"
                    >
                        Reject Claim
                    </button>
                </div>
            ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Rejection Feedback</label>
                        <textarea
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-red-600/20 focus:border-red-600 outline-none transition-all font-medium text-sm"
                            placeholder="Explain the reason for rejection..."
                            rows={4}
                        />
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => handleStatusUpdate(ClaimStatus.REJECTED)}
                            disabled={isPending}
                            className="flex-1 bg-red-600 text-white px-6 py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-red-700 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:translate-y-0"
                        >
                            Confirm Rejection
                        </button>
                        <button
                            onClick={() => setShowRejectionForm(false)}
                            disabled={isPending}
                            className="px-6 py-4 rounded-xl bg-slate-100 text-slate-500 font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
