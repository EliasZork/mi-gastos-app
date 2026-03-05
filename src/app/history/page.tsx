import { supabase } from "@/lib/supabase"
import { Calendar } from 'lucide-react'
import TransactionItem from "@/components/TransactionItem"
import { getEmoji } from "@/lib/utils"
import HistoryFilters from "@/components/HistoryFilters"

export const dynamic = 'force-dynamic'

interface PageProps {
    searchParams: {
        categoria?: string
        metodo?: string
        tiempo?: string
    }
}

export default async function HistoryPage(props: { searchParams: Promise<{ categoria?: string, metodo?: string, tiempo?: string }> }) {
    const searchParams = await props.searchParams

    // Fetch categories and methods for the Filter
    const { data: categorias } = await supabase.from('categorias').select('*').order('nombre')
    const { data: metodos } = await supabase.from('metodos_pago').select('*').order('nombre')

    // Build query for expenses
    let query = supabase
        .from('movimientos')
        .select(`
          *,
          categorias ( nombre, color, icono ),
          metodos_pago ( nombre )
        `)

    // Apply filters
    if (searchParams.categoria && searchParams.categoria !== 'all') {
        query = query.eq('id_categoria', searchParams.categoria)
    }
    if (searchParams.metodo && searchParams.metodo !== 'all') {
        query = query.eq('id_metodo', searchParams.metodo)
    }

    if (searchParams.tiempo) {
        const now = new Date()
        if (searchParams.tiempo === 'month') {
            const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
            query = query.gte('fecha', firstDay)
        } else if (searchParams.tiempo === 'week') {
            const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString()
            query = query.gte('fecha', lastWeek)
        }
    }

    const { data: gastos } = await query
        .order('fecha', { ascending: false })
        .order('creado_el', { ascending: false })

    // Grouping logic
    const groupedGastos: Record<string, any[]> = {}
    gastos?.forEach(g => {
        const d = new Date(g.fecha)
        const dateKey = `${d.getUTCDate().toString().padStart(2, '0')}/${(d.getUTCMonth() + 1).toString().padStart(2, '0')}/${d.getUTCFullYear()}`
        if (!groupedGastos[dateKey]) groupedGastos[dateKey] = []
        groupedGastos[dateKey].push(g)
    })

    const formatDateLabel = (dateStr: string) => {
        const [day, month, year] = dateStr.split('/')
        const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
        const today = new Date()
        const yesterday = new Date()
        yesterday.setDate(today.getDate() - 1)

        if (date.toDateString() === today.toDateString()) return 'Hoy'
        if (date.toDateString() === yesterday.toDateString()) return 'Ayer'

        return new Intl.DateTimeFormat('es-PY', { weekday: 'long', day: 'numeric', month: 'long' }).format(date)
    }

    return (
        <div className="flex flex-col min-h-screen px-4 pt-10 pb-32 max-w-md mx-auto relative animate-in fade-in duration-700">
            <header className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-black text-white tracking-tight">
                        Historial
                    </h1>
                    <p className="text-slate-500 text-sm font-medium mt-1">
                        {gastos?.length || 0} movimientos encontrados
                    </p>
                </div>
                <HistoryFilters
                    categorias={categorias || []}
                    metodos={metodos || []}
                />
            </header>

            <div className="flex flex-col gap-8">
                {(!gastos || gastos.length === 0) && (
                    <div className="glass-panel p-12 rounded-[2.5rem] flex flex-col items-center text-center mt-6 border-dashed border-slate-700/50">
                        <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
                            <Calendar size={32} className="text-slate-500" />
                        </div>
                        <p className="text-white font-bold text-lg leading-tight">Sin movimientos</p>
                        <p className="text-slate-500 text-sm mt-2 max-w-[200px]">Tus gastos aparecerán aquí cuando los registres.</p>
                    </div>
                )}

                {Object.entries(groupedGastos).map(([date, items]) => (
                    <div key={date} className="flex flex-col gap-3">
                        <div className="flex items-center gap-3 px-1">
                            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-500/80">
                                {formatDateLabel(date)}
                            </h3>
                            <div className="h-px flex-1 bg-blue-500/10" />
                        </div>

                        <div className="flex flex-col gap-3">
                            {items.map((g) => {
                                // @ts-ignore
                                const cat = g.categorias || { nombre: 'Otro', color: '#cbd5e1', icono: 'circle' }
                                // @ts-ignore
                                const method = g.metodos_pago?.nombre || 'Desconocido'

                                return (
                                    <TransactionItem
                                        key={g.id}
                                        g={g}
                                        cat={cat}
                                        method={method}
                                        formattedDate={date}
                                        emoji={getEmoji(cat.icono)}
                                    />
                                )
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
