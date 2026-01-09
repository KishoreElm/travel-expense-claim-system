'use client'

import { useActionState } from 'react'
import { createEmployee } from '@/app/actions/admin'
import Link from 'next/link'

export default function NewEmployeePage() {
    const [state, action, isPending] = useActionState(createEmployee, undefined)

    return (
        <div className="p-10 max-w-5xl mx-auto space-y-10">
            <div>
                <Link
                    href="/admin/employees"
                    className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 mb-6 inline-flex items-center gap-2 transition-colors group"
                >
                    <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> Back to Employees
                </Link>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Add New Employee</h1>
                <p className="text-slate-500 mt-2 font-medium">Create a new account for employee travel expense tracking.</p>
            </div>

            <form action={action} className="max-w-2xl bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden mb-10">
                <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="text-lg font-bold text-slate-900">Account Details</h3>
                    <p className="text-sm text-slate-500 font-medium mt-1">Provide the login credentials and profile name.</p>
                </div>

                <div className="p-8 space-y-8">
                    {state?.error && (
                        <div className="bg-red-50 border border-red-100 text-red-600 px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
                            {state.error}
                        </div>
                    )}

                    <div>
                        <label htmlFor="name" className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-3">
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            required
                            placeholder="e.g. John Doe"
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-3">
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            required
                            placeholder="john.doe@company.com"
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-3">
                            Initial Password
                        </label>
                        <input
                            type="text"
                            name="password"
                            id="password"
                            required
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                            placeholder="e.g. TempPass2026!"
                        />
                        <p className="mt-3 text-[10px] text-slate-400 font-bold uppercase tracking-widest pl-1">Provide this to the employee so they can log in.</p>
                    </div>
                </div>

                <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="px-6 py-3 rounded-xl text-slate-500 font-bold hover:bg-slate-100 transition-all text-sm"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="px-8 py-3 rounded-xl bg-blue-600 text-white font-black text-sm uppercase tracking-widest shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:translate-y-0"
                    >
                        {isPending ? 'Creating...' : 'Create Account'}
                    </button>
                </div>
            </form>
        </div>
    )
}
