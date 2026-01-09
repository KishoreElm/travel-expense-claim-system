import Link from 'next/link'
import { getEmployees, deleteEmployee } from '@/app/actions/admin'

export default async function EmployeesPage() {
    const employees = await getEmployees()

    return (
        <div className="p-10 max-w-5xl mx-auto space-y-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Employees</h1>
                    <p className="text-slate-500 mt-2 font-medium">Manage corporate user accounts and access.</p>
                </div>
                <Link
                    href="/admin/employees/new"
                    className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-0.5"
                >
                    Add Employee
                </Link>
            </div>

            <div className="bg-white shadow-premium border border-slate-200 rounded-2xl overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Registered Users</h3>
                        <p className="text-sm text-slate-500 font-medium mt-1">Total active employees in the system.</p>
                    </div>
                    <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-black text-slate-500 uppercase tracking-widest">{employees.length} Total</span>
                </div>
                <ul className="divide-y divide-slate-100">
                    {employees.length === 0 ? (
                        <li className="p-12 text-center text-slate-400 font-medium">
                            No employees found. Create one to get started.
                        </li>
                    ) : (
                        employees.map((employee) => (
                            <li key={employee.id} className="px-8 py-5 flex items-center justify-between hover:bg-slate-50/50 transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-black text-sm ring-2 ring-white shadow-sm group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                                        {employee.name.charAt(0)}
                                    </div>
                                    <div className="flex flex-col">
                                        <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{employee.name}</p>
                                        <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">{employee.email}</p>
                                    </div>
                                </div>
                                <form action={async () => {
                                    'use server'
                                    await deleteEmployee(employee.id)
                                }}>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
                                    >
                                        Remove Access
                                    </button>
                                </form>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </div>
    )
}
