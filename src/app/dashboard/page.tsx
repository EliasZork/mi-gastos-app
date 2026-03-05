import { supabase } from "@/lib/supabase"
import DashboardCharts from "@/components/DashboardCharts"
import { Wallet, TrendingDown, ArrowUpRight } from 'lucide-react'
import { getEmoji, formatCurrency } from '@/lib/utils'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
    const date = new Date()
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).toISOString().split('T')[0]

    const { data: gastos } = await supabase
        .from('movimientos')
        .select(`
      *,
      categorias ( nombre, color, icono )
    `)
        .gte('fecha', firstDay)
        .order('fecha', { ascending: false })

    const total = gastos?.reduce((acc, curr) => acc + Number(curr.monto), 0) || 0

    const byCategory: Record<string, { name: string, value: number, color: string }> = {}
    gastos?.forEach(g => {
        // @ts-ignore - Supabase relations typings
        const cat = g.categorias || { nombre: 'Otro', color: '#cbd5e1', icono: 'circle' }
        if (!byCategory[cat.nombre]) byCategory[cat.nombre] = { name: cat.nombre, value: 0, color: cat.color }
        byCategory[cat.nombre].value += Number(g.monto)
    })

    const chartData = Object.values(byCategory)

    return (
        <div className="flex flex-col min-h-screen px-4 pt-10 pb-32 max-w-md mx-auto relative animate-in fade-in duration-700">
            <header className="mb-8">
                <h1 className="text-3xl font-black text-white tracking-tight">
                    Dashboard
                </h1>
                <p className="text-slate-500 text-sm font-medium mt-1">Resumen de tus finanzas este mes</p>
            </header>

            {/* Main Total Card */}
            <div className="glass-panel p-8 rounded-[2rem] flex flex-col items-center justify-center relative overflow-hidden shadow-2xl shadow-blue-900/20 border-white/5">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px]" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]" />

                <div className="bg-white/5 p-2 rounded-full mb-4 ring-1 ring-white/10">
                    <TrendingDown size={20} className="text-emerald-400" />
                </div>

                <span className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-2 relative z-10">
                    Total Gastado
                </span>

                <span className="text-5xl font-black text-white tracking-tighter relative z-10 drop-shadow-sm">
                    {formatCurrency(total)}
                </span>

                <div className="mt-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-wider relative z-10">
                    Mes de {new Intl.DateTimeFormat('es-PY', { month: 'long' }).format(date)}
                </div>
            </div>

            {chartData.length > 0 && (
                <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <DashboardCharts data={chartData} />
                </div>
            )}

            {/* Recent Activity Mini-list */}
            <div className="mt-10">
                <div className="flex justify-between items-end mb-5 px-1">
                    <h2 className="text-xl font-bold text-white tracking-tight">Actividad Reciente</h2>
                    <Link href="/history" className="text-blue-400 text-xs font-bold flex items-center gap-1 hover:text-blue-300 transition-colors">
                        Ver todo <ArrowUpRight size={14} />
                    </Link>
                </div>

                <div className="flex flex-col gap-3.5">
                    {(!gastos || gastos.length === 0) ? (
                        <div className="glass p-10 rounded-3xl flex flex-col items-center justify-center border-dashed border-slate-700/50">
                            <Wallet size={32} className="text-slate-600 mb-2" />
                            <p className="text-slate-500 text-center text-sm font-medium">No se encontraron movimientos registrados aún.</p>
                        </div>
                    ) : (
                        gastos.slice(0, 5).map((g, idx) => {
                            // @ts-ignore
                            const cat = g.categorias || { nombre: 'Otro', color: '#cbd5e1', icono: 'circle' }
                            return (
                                <div key={g.id}
                                    className="glass p-4 rounded-2xl flex justify-between items-center group hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/5"
                                    style={{ animationDelay: `${idx * 100}ms` }}>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner relative overflow-hidden"
                                            style={{ backgroundColor: `${cat.color}15`, color: cat.color }}>
                                            <div className="absolute inset-0 bg-current opacity-5 group-hover:opacity-10 transition-opacity" />
                                            <span className="relative z-10">{getEmoji(cat.icono)}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-white font-bold text-sm tracking-tight">{cat.nombre}</span>
                                            <span className="text-[11px] text-slate-500 font-medium line-clamp-1 max-w-[140px] italic">
                                                {g.descripcion || 'Sin descripción'}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-white font-black tracking-tight text-right">
                                        {formatCurrency(g.monto)}
                                    </span>
                                </div>
                            )
                        })
                    )}
                </div>
            </div>

        </div>
    )
}
