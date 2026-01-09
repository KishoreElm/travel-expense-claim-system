'use client'

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts'

const COLORS = {
    PENDING: '#f59e0b', // amber-500
    APPROVED: '#10b981', // emerald-500
    PAID: '#6366f1',     // indigo-500
    REJECTED: '#ef4444'  // red-500
}

interface EmployeeChartsProps {
    statusData: { name: string; value: number; count: number }[]
}

export default function EmployeeDashboardCharts({ statusData }: EmployeeChartsProps) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Claim Status Distribution</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={statusData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {statusData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[entry.name as keyof typeof COLORS] || '#9ca3af'}
                                />
                            ))}
                        </Pie>
                        <Tooltip
                            formatter={(value: number | undefined) => [value !== undefined ? `$${value.toLocaleString()}` : '$0', 'Amount']}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
                {statusData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2 p-2 rounded bg-gray-50">
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: COLORS[item.name as keyof typeof COLORS] || '#9ca3af' }}
                        ></div>
                        <span className="text-xs font-medium text-gray-700 capitalize">
                            {item.name.toLowerCase()}: {item.count}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}
