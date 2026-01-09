import { prisma } from '@/lib/prisma'
import { requireUser } from '@/lib/session'
import { StatsCard } from '@/app/components/StatsCard'
import Link from 'next/link'
import {
    Clock,
    CheckCircle,
    CreditCard,
    AlertCircle
} from 'lucide-react'
import EmployeeDashboardCharts from './EmployeeDashboardCharts'

export default async function EmployeeDashboardPage() {
    const session = await requireUser()

    // Fetch employee statistics
    const [
        totalClaims,
        pendingAmountResult,
        approvedAmountResult,
        paidAmountResult,
        claimsByStatus
    ] = await Promise.all([
        prisma.travelClaim.count({
            where: { employeeId: session.userId }
        }),
        prisma.travelClaim.aggregate({
            where: { employeeId: session.userId, status: 'PENDING' },
            _sum: { totalAmount: true }
        }),
        prisma.travelClaim.aggregate({
            where: { employeeId: session.userId, status: 'APPROVED' },
            _sum: { totalAmount: true }
        }),
        prisma.travelClaim.aggregate({
            where: { employeeId: session.userId, status: 'PAID' },
            _sum: { totalAmount: true }
        }),
        prisma.travelClaim.groupBy({
            by: ['status'],
            where: { employeeId: session.userId },
            _count: { _all: true },
            _sum: { totalAmount: true }
        })
    ])

    const pendingAmount = Number(pendingAmountResult._sum.totalAmount || 0)
    const approvedAmount = Number(approvedAmountResult._sum.totalAmount || 0)
    const paidAmount = Number(paidAmountResult._sum.totalAmount || 0)
    const totalAmount = pendingAmount + approvedAmount + paidAmount

    // Process status data for pie chart
    const statusData = claimsByStatus.map(item => ({
        name: item.status,
        value: Number(item._sum.totalAmount || 0),
        count: item._count._all
    })).filter(item => item.value > 0)

    return (
        <div className="p-10 max-w-7xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome, {session.name}</h1>
                    <p className="text-slate-500 mt-2 font-medium italic">Here&apos;s an overview of your travel expense claims.</p>
                </div>
                <Link
                    href="/employee/claims/new"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-0.5"
                >
                    Submit New Claim
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Claims"
                    value={totalClaims}
                    icon={Clock}
                    description="Total submitted"
                />
                <StatsCard
                    title="Pending"
                    value={`$${pendingAmount.toLocaleString()}`}
                    icon={AlertCircle}
                    description="Awaiting approval"
                    colorClass="bg-amber-50 border-amber-100"
                />
                <StatsCard
                    title="Approved"
                    value={`$${approvedAmount.toLocaleString()}`}
                    icon={CheckCircle}
                    description="Ready for payment"
                    colorClass="bg-green-50 border-green-100"
                />
                <StatsCard
                    title="Total Reimbursed"
                    value={`$${paidAmount.toLocaleString()}`}
                    icon={CreditCard}
                    description="Already paid"
                    colorClass="bg-indigo-50 border-indigo-100"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Pie Chart */}
                <div className="lg:col-span-1">
                    <EmployeeDashboardCharts statusData={statusData} />
                </div>

                {/* Summary Section */}
                <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-premium border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">Financial Overview</h3>
                    <div className="space-y-8">
                        <div>
                            <div className="flex justify-between text-sm mb-3">
                                <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Reimbursement Progress</span>
                                <span className="text-blue-600 font-black font-tabular">
                                    {totalAmount > 0 ? ((paidAmount / totalAmount) * 100).toFixed(1) : 0}%
                                </span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-3 shadow-inner">
                                <div
                                    className="bg-blue-600 h-3 rounded-full transition-all duration-1000 ease-out"
                                    style={{ width: `${totalAmount > 0 ? (paidAmount / totalAmount) * 100 : 0}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-lg bg-gray-50">
                                <p className="text-xs text-gray-500 uppercase">Average Claim Amount</p>
                                <p className="text-xl font-bold text-gray-900">
                                    ${totalClaims > 0 ? (totalAmount / totalClaims).toFixed(2) : 0}
                                </p>
                            </div>
                            <div className="p-4 rounded-lg bg-gray-50">
                                <p className="text-xs text-gray-500 uppercase">Largest Claim</p>
                                <p className="text-xl font-bold text-gray-900">
                                    ${totalAmount.toLocaleString()}
                                    <span className="text-xs font-normal text-gray-400 block">(Combined)</span>
                                </p>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h4 className="text-sm font-semibold text-gray-900 mb-4">Quick Tips</h4>
                            <ul className="text-sm text-gray-600 space-y-2">
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5"></div>
                                    <span>Always attach clear photos of original receipts for faster approval.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5"></div>
                                    <span>Claims move to &quot;Approved&quot; after admin review and &quot;Paid&quot; after disbursement.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
