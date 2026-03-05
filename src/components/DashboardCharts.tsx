'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

export default function DashboardCharts({ data }: { data: any[] }) {
    if (!data || data.length === 0) {
        return (
            <div className="h-[280px] w-full glass-panel rounded-3xl p-6 mt-6 flex flex-col items-center justify-center text-slate-400">
                <p>No hay gastos registrados este mes.</p>
            </div>
        )
    }

    return (
        <div className="h-[280px] w-full glass-panel rounded-3xl p-6 mt-6 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 mb-2">Distribución de Gastos</h3>
            <div className="flex-1 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="transparent"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            formatter={(value: any) => `Gs. ${Number(value).toLocaleString('es-PY')}`}
                            contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', backdropFilter: 'blur(8px)' }}
                            itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
