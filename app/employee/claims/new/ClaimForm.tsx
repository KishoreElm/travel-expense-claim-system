'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { submitClaim } from '@/app/actions/claims'

interface ExpenseItem {
    tempId: string
    categoryId: string
    date: string
    amount: string
    description: string
    receiptFile: File | null
}

export default function ClaimForm({ categories }: { categories: any[] }) {
    const router = useRouter()
    const [travelName, setTravelName] = useState('')
    const [startDate, setStartDate] = useState('')
    const [endDate, setEndDate] = useState('')
    const [expenses, setExpenses] = useState<ExpenseItem[]>([
        { tempId: crypto.randomUUID(), categoryId: '', date: '', amount: '', description: '', receiptFile: null }
    ])
    const [isPending, setIsPending] = useState(false)

    const addExpense = () => {
        setExpenses([...expenses, { tempId: crypto.randomUUID(), categoryId: '', date: '', amount: '', description: '', receiptFile: null }])
    }

    const removeExpense = (index: number) => {
        if (expenses.length > 1) {
            setExpenses(expenses.filter((_, i) => i !== index))
        }
    }

    const updateExpense = (index: number, field: keyof ExpenseItem, value: any) => {
        const newExpenses = [...expenses]
        newExpenses[index] = { ...newExpenses[index], [field]: value }
        setExpenses(newExpenses)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsPending(true)

        try {
            const formData = new FormData()
            formData.append('travelName', travelName)
            formData.append('startDate', startDate)
            formData.append('endDate', endDate)

            const expensesData = expenses.map(exp => ({
                tempId: exp.tempId,
                categoryId: exp.categoryId,
                date: exp.date,
                amount: exp.amount,
                description: exp.description
            }))

            formData.append('expensesData', JSON.stringify(expensesData))

            expenses.forEach((expense) => {
                if (expense.receiptFile) {
                    formData.append(`file_${expense.tempId}`, expense.receiptFile)
                }
            })

            await submitClaim(formData)
            router.push('/employee/claims')
        } catch (error) {
            console.error('Error submitting claim:', error)
            alert('Failed to submit claim')
        } finally {
            setIsPending(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-10">
            <div className="bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="text-xl font-bold text-slate-900">Trip Information</h3>
                    <p className="text-sm text-slate-500 font-medium mt-1">Basic details about your travel journey.</p>
                </div>
                <div className="p-8 grid grid-cols-1 gap-y-8 gap-x-6 sm:grid-cols-6">
                    <div className="sm:col-span-6">
                        <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2">Travel Name</label>
                        <input
                            type="text"
                            required
                            placeholder="e.g. Q4 Client Presentation"
                            value={travelName}
                            onChange={(e) => setTravelName(e.target.value)}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                        />
                    </div>
                    <div className="sm:col-span-3">
                        <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2">Start Date</label>
                        <input
                            type="date"
                            required
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                        />
                    </div>
                    <div className="sm:col-span-3">
                        <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2">End Date</label>
                        <input
                            type="date"
                            required
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Expenses</h3>
                        <p className="text-sm text-slate-500 font-medium mt-1">Breakdown of specific costs incurred.</p>
                    </div>
                    <button
                        type="button"
                        onClick={addExpense}
                        className="inline-flex items-center px-5 py-2.5 rounded-xl bg-blue-50 text-blue-600 text-xs font-black uppercase tracking-widest hover:bg-blue-100 transition-colors border border-blue-100 shadow-sm"
                    >
                        Add Expense
                    </button>
                </div>

                <div className="p-8 space-y-12">
                    {expenses.map((expense, index) => (
                        <div key={expense.tempId} className="relative group">
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-black text-slate-500">{index + 1}</span>
                                    <h4 className="text-sm font-bold text-slate-600 tracking-tight uppercase">Expense Item</h4>
                                </div>
                                {expenses.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeExpense(index)}
                                        className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-1 gap-y-8 gap-x-6 sm:grid-cols-6">
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2">Category</label>
                                    <select
                                        required
                                        value={expense.categoryId}
                                        onChange={(e) => updateExpense(index, 'categoryId', e.target.value)}
                                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium appearance-none"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2">Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={expense.date}
                                        onChange={(e) => updateExpense(index, 'date', e.target.value)}
                                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2">Amount ($)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        required
                                        placeholder="0.00"
                                        value={expense.amount}
                                        onChange={(e) => updateExpense(index, 'amount', e.target.value)}
                                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-black font-tabular"
                                    />
                                </div>
                                <div className="sm:col-span-4">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2">Description</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="What was this expense for?"
                                        value={expense.description}
                                        onChange={(e) => updateExpense(index, 'description', e.target.value)}
                                        className="block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-medium"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2">Receipt Photo</label>
                                    <div className="relative group/file">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            required
                                            onChange={(e) => updateExpense(index, 'receiptFile', e.target.files?.[0] || null)}
                                            className="block w-full text-[10px] text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:uppercase file:tracking-widest file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 transition-all cursor-pointer"
                                        />
                                    </div>
                                </div>
                            </div>
                            {index < expenses.length - 1 && <div className="mt-12 border-t border-slate-100"></div>}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-end gap-4 pb-10">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="px-8 py-4 rounded-xl text-slate-500 font-bold hover:bg-slate-100 transition-all"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isPending}
                    className="px-10 py-4 rounded-xl bg-blue-600 text-white font-black shadow-xl hover:bg-blue-700 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:translate-y-0"
                >
                    {isPending ? 'Processing...' : 'Submit Claim'}
                </button>
            </div>
        </form>
    )
}
