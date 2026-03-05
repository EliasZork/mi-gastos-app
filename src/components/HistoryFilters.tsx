'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Filter, X, Check } from 'lucide-react'
import { useState } from 'react'

interface HistoryFiltersProps {
    categorias: any[]
    metodos: any[]
}

export default function HistoryFilters({ categorias, metodos }: HistoryFiltersProps) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [isOpen, setIsOpen] = useState(false)

    const currentCategoria = searchParams.get('categoria') || ''
    const currentMetodo = searchParams.get('metodo') || ''
    const currentTime = searchParams.get('tiempo') || 'all'

    const updateFilter = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (value && value !== 'all') {
            params.set(key, value)
        } else {
            params.delete(key)
        }
        router.push(`/history?${params.toString()}`)
    }

    const clearFilters = () => {
        router.push('/history')
        setIsOpen(false)
    }

    const activeCount = [currentCategoria, currentMetodo, currentTime].filter(v => v && v !== 'all').length

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-10 h-10 rounded-2xl glass flex items-center justify-center transition-all ${isOpen || activeCount > 0 ? 'text-blue-400 border-blue-500/30' : 'text-slate-400 hover:text-white'}`}
            >
                {activeCount > 0 && !isOpen ? (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-[10px] font-black text-white rounded-full flex items-center justify-center border-2 border-[#09090b]">
                        {activeCount}
                    </span>
                ) : null}
                {isOpen ? <X size={18} /> : <Filter size={18} />}
            </button>

            {isOpen && (
                <div className="absolute top-14 right-0 w-[85vw] max-w-[320px] glass-panel p-6 rounded-[2.5rem] shadow-2xl shadow-black/80 z-50 animate-in slide-in-from-top-4 fade-in duration-300">
                    <div className="flex flex-col gap-6">
                        <div className="flex justify-between items-center px-1">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Filtrar Movimientos</h3>
                            {activeCount > 0 && (
                                <button onClick={clearFilters} className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500 hover:text-rose-400">Limpiar</button>
                            )}
                        </div>

                        {/* Tiempo */}
                        <div className="flex flex-col gap-2">
                            <label className="text-[9px] font-black uppercase text-slate-600 tracking-wider">Tiempo</label>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { id: 'all', label: 'Todo' },
                                    { id: 'month', label: 'Este Mes' },
                                    { id: 'week', label: '7 Días' }
                                ].map(t => (
                                    <button
                                        key={t.id}
                                        onClick={() => updateFilter('tiempo', t.id)}
                                        className={`px-4 py-2 rounded-xl text-[10px] font-bold transition-all border ${currentTime === t.id ? 'bg-blue-500 text-white border-blue-400' : 'bg-white/5 text-slate-400 border-white/5'}`}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Categoria */}
                        <div className="flex flex-col gap-2">
                            <label className="text-[9px] font-black uppercase text-slate-600 tracking-wider">Categoría</label>
                            <div className="flex flex-col gap-1 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                                <button
                                    onClick={() => updateFilter('categoria', 'all')}
                                    className={`flex items-center justify-between p-3 rounded-2xl text-[11px] font-bold transition-all ${!currentCategoria || currentCategoria === 'all' ? 'bg-white/10 text-white' : 'text-slate-500 hover:bg-white/5'}`}
                                >
                                    <span>Todas</span>
                                    {(!currentCategoria || currentCategoria === 'all') && <Check size={12} />}
                                </button>
                                {categorias.map(cat => (
                                    <button
                                        key={cat.id}
                                        onClick={() => updateFilter('categoria', cat.id)}
                                        className={`flex items-center justify-between p-3 rounded-2xl text-[11px] font-bold transition-all ${currentCategoria === cat.id ? 'bg-white/10 text-white' : 'text-slate-500 hover:bg-white/5'}`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <span>{cat.icono}</span>
                                            <span>{cat.nombre}</span>
                                        </div>
                                        {currentCategoria === cat.id && <Check size={12} />}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Metodo */}
                        <div className="flex flex-col gap-2">
                            <label className="text-[9px] font-black uppercase text-slate-600 tracking-wider">Pago</label>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => updateFilter('metodo', 'all')}
                                    className={`px-4 py-2 rounded-xl text-[10px] font-bold transition-all border ${!currentMetodo || currentMetodo === 'all' ? 'bg-blue-500 text-white border-blue-400' : 'bg-white/5 text-slate-400 border-white/5'}`}
                                >
                                    Todos
                                </button>
                                {metodos.map(m => (
                                    <button
                                        key={m.id}
                                        onClick={() => updateFilter('metodo', m.id)}
                                        className={`px-4 py-2 rounded-xl text-[10px] font-bold transition-all border ${currentMetodo === m.id ? 'bg-blue-500 text-white border-blue-400' : 'bg-white/5 text-slate-400 border-white/5'}`}
                                    >
                                        {m.nombre}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
