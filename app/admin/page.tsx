import { prisma } from '@/lib/prisma'
import { StatsCard } from '@/app/components/StatsCard'
import {
    Users,
    FileText,
    CreditCard,
    TrendingUp
} from 'lucide-react'

import AdminDashboardCharts from './AdminDashboardCharts'

export default async function AdminDashboardPage() {
    // Fetch statistics
    const [
        totalEmployees,
        totalClaims,
        totalAmountResult,
        claimsByCategory,
        claimsByMonth,
        topEmployees
    ] = await Promise.all([
        prisma.user.count({ where: { role: 'EMPLOYEE' } }),
        prisma.travelClaim.count(),
        prisma.travelClaim.aggregate({
            _sum: { totalAmount: true }
        }),
        prisma.category.findMany({
            include: {
                _count: {
                    select: { expenses: true }
                },
                expenses: {
                    select: { amount: true }
                }
            }
        }),
        prisma.travelClaim.findMany({
            select: {
                createdAt: true,
                totalAmount: true
            },
            orderBy: { createdAt: 'asc' }
        }),
        prisma.user.findMany({
            where: { role: 'EMPLOYEE' },
            select: {
                name: true,
                email: true,
                _count: {
                    select: { claims: true }
                },
                claims: {
                    select: { totalAmount: true }
                }
            },
            take: 5
        })
    ])

    const totalAmount = Number(totalAmountResult._sum.totalAmount || 0)

    // Process category data
    const categoryData = claimsByCategory.map(cat => ({
        name: cat.name,
        value: cat.expenses.reduce((sum, exp) => sum + Number(exp.amount), 0),
        count: cat._count.expenses
    })).filter(cat => cat.value > 0)

    // Process monthly data (simplified grouping)
    const monthlyDataMap: Record<string, number> = {}
    claimsByMonth.forEach(claim => {
        const month = claim.createdAt.toLocaleString('default', { month: 'short' })
        monthlyDataMap[month] = (monthlyDataMap[month] || 0) + Number(claim.totalAmount)
    })
    const monthlyData = Object.entries(monthlyDataMap).map(([name, amount]) => ({ name, amount }))

    // Process employee data
    const employeeSummary = topEmployees.map(emp => ({
        name: emp.name,
        email: emp.email,
        claimCount: emp._count.claims,
        totalClaimed: emp.claims.reduce((sum, c) => sum + Number(c.totalAmount), 0)
    })).sort((a, b) => b.totalClaimed - a.totalClaimed)

    return (
        <div className="p-10 max-w-7xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Admin Dashboard</h1>
                    <p className="text-slate-500 mt-2 font-medium">Real-time overview of company travel expenses and activity.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-premium flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Live System</span>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Employees"
                    value={totalEmployees}
                    icon={Users}
                    description="Active employees"
                />
                <StatsCard
                    title="Total Claims"
                    value={totalClaims}
                    icon={FileText}
                    description="Submitted to date"
                />
                <StatsCard
                    title="Total Expenses"
                    value={`₹${totalAmount.toLocaleString()}`}
                    icon={CreditCard}
                    description="Accumulated amount"
                    colorClass="bg-indigo-50 border-indigo-100"
                />
                <StatsCard
                    title="Avg Claim Size"
                    value={`₹${totalClaims > 0 ? (totalAmount / totalClaims).toFixed(2) : 0}`}
                    icon={TrendingUp}
                    description="Per claim average"
                />
            </div>

            {/* Charts Section */}
            <AdminDashboardCharts
                categoryData={categoryData}
                monthlyData={monthlyData}
            />

            {/* Top Employees Table */}
            <div className="bg-white rounded-2xl shadow-premium border border-slate-200 overflow-hidden">
                <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">Employee Expense Summary</h3>
                        <p className="text-sm text-slate-500 font-medium mt-1">Summary of claims processed per employee.</p>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50">
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">Employee</th>
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">Claim Count</th>
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">Total Amount</th>
                                <th className="px-6 py-4 text-sm font-medium text-gray-500">Average</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {employeeSummary.map((emp) => (
                                <tr key={emp.email} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{emp.name}</div>
                                        <div className="text-xs text-gray-500">{emp.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{emp.claimCount}</td>
                                    <td className="px-6 py-4 font-semibold text-gray-900">
                                        ${emp.totalClaimed.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        ${emp.claimCount > 0 ? (emp.totalClaimed / emp.claimCount).toFixed(2) : 0}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
