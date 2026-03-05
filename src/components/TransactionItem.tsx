'use client'

import { useState } from 'react'
import { Trash2, CreditCard } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatCurrency } from '@/lib/utils'

export default function TransactionItem({ g, cat, method, formattedDate, emoji }: any) {
    const [isDeleting, setIsDeleting] = useState(false)
    const [isDeleted, setIsDeleted] = useState(false)

    const handleDelete = async () => {
        if (!confirm('¿Seguro que deseas eliminar este gasto?')) return

        setIsDeleting(true)
        try {
            const { error } = await supabase.from('movimientos').delete().eq('id', g.id)
            if (error) throw error
            setIsDeleted(true)
        } catch (err: any) {
            console.error(err)
            alert('Error al eliminar: ' + (err?.message || ''))
            setIsDeleting(false)
        }
    }

    if (isDeleted) return null

    return (
        <div className={`glass p-4 rounded-3xl flex flex-col gap-3 relative overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-left-4 ${isDeleting ? 'opacity-50 scale-95 blur-sm' : 'hover:bg-white/5 border border-transparent hover:border-white/5 shadow-sm'}`}>
            <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none grayscale scale-150 rotate-12">
                {emoji}
            </div>

            <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner relative" style={{ backgroundColor: `${cat.color}15`, color: cat.color }}>
                        <div className="absolute inset-0 bg-current opacity-5 rounded-2xl" />
                        <span className="relative z-10">{emoji}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-white font-bold leading-tight tracking-tight">{cat.nombre}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <CreditCard size={10} className="text-slate-500" />
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{method}</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-white font-black tracking-tighter text-lg -mb-1">
                        {formatCurrency(g.monto)}
                    </span>
                    <button
                        onClick={handleDelete}
                        disabled={isDeleting}
                        className="text-slate-600 hover:text-rose-500 transition-colors p-1.5 -mr-1.5 mt-1 rounded-full hover:bg-rose-500/10 active:scale-90"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
            </div>

            {g.descripcion && (
                <div className="bg-slate-900/40 rounded-xl px-4 py-2.5 text-[11px] text-slate-400 font-medium border border-slate-700/30 leading-relaxed italic">
                    "{g.descripcion}"
                </div>
            )}
        </div>
    )
}
