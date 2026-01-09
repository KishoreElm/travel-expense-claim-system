'use client'

import { useActionState } from 'react'
import { createCategory } from '@/app/actions/admin'

export default function CategoryForm() {
    const [state, action, isPending] = useActionState(createCategory, undefined)

    return (
        <form action={action} className="flex gap-4 items-start">
            <div className="flex-1">
                <input
                    name="name"
                    type="text"
                    placeholder="e.g. Corporate Travel, Meals, Logistics"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                />
                {state?.error && (
                    <p className="text-red-500 text-[10px] font-bold uppercase tracking-wider mt-2 ml-1">{state.error}</p>
                )}
            </div>
            <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-black text-xs uppercase tracking-widest shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:translate-y-0"
            >
                {isPending ? 'Adding...' : 'Add Category'}
            </button>
        </form>
    )
}
