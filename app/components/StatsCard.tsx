import { LucideIcon } from 'lucide-react'

interface StatsCardProps {
    title: string
    value: string | number
    icon: LucideIcon
    description?: string
    colorClass?: string
}

export function StatsCard({ title, value, icon: Icon, description, colorClass = "bg-white" }: StatsCardProps) {
    return (
        <div className={`p-6 rounded-xl shadow-premium border border-slate-200 ${colorClass} transition-shadow hover:shadow-premium-md overflow-hidden relative`}>
            <div className="flex items-start justify-between relative z-10">
                <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">{title}</p>
                    <h3 className="text-2xl font-bold mt-2 text-slate-900 font-tabular">{value}</h3>
                    {description && <p className="text-xs text-slate-400 mt-1 font-medium">{description}</p>}
                </div>
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 shadow-sm">
                    <Icon className="w-5 h-5 text-slate-600" />
                </div>
            </div>
            {/* Subtle background decoration */}
            <div className="absolute -right-4 -bottom-4 opacity-[0.03] text-slate-900 pointer-events-none">
                <Icon size={120} />
            </div>
        </div>
    )
}
