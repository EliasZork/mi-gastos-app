'use client'

import { useState, useEffect } from 'react'
import { Delete, Check, AlertCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { getEmoji, formatCurrency } from '@/lib/utils'

interface Category {
    id: string
    nombre: string
    tipo: string
    icono: string
    color: string
}

interface PaymentMethod {
    id: string
    nombre: string
    tipo: string
}

export default function ExpenseInput({
    initialCategories,
    initialPaymentMethods
}: {
    initialCategories: Category[],
    initialPaymentMethods: PaymentMethod[]
}) {
    const [amount, setAmount] = useState('0')
    const [categoryId, setCategoryId] = useState<string>(initialCategories[0]?.id || '')
    const [paymentMethodId, setPaymentMethodId] = useState<string>(initialPaymentMethods[0]?.id || '')
    const [description, setDescription] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [success, setSuccess] = useState(false)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)

    const handleNumpad = (val: string) => {
        setErrorMsg(null)
        if (amount === '0' && val !== '.') {
            setAmount(val)
        } else {
            if (val === '.' && amount.includes('.')) return
            if (amount.includes('.') && amount.split('.')[1].length >= 2) return
            if (amount.length > 9) return
            setAmount(prev => prev + val)
        }
    }

    const handleDelete = () => {
        setErrorMsg(null)
        if (amount.length > 1) {
            setAmount(amount.slice(0, -1))
        } else {
            setAmount('0')
        }
    }

    const handleSubmit = async () => {
        const numericAmount = parseFloat(amount)
        if (isNaN(numericAmount) || numericAmount <= 0) {
            setErrorMsg('El monto debe ser mayor a 0')
            return
        }
        if (!categoryId) {
            setErrorMsg('Selecciona una categoría')
            return
        }
        if (!paymentMethodId) {
            setErrorMsg('Selecciona un método de pago')
            return
        }

        setIsSubmitting(true)
        setErrorMsg(null)

        try {
            const { error } = await supabase.from('movimientos').insert({
                monto: numericAmount,
                categoria_id: categoryId,
                metodo_pago_id: paymentMethodId,
                descripcion: description.trim() || 'Gasto rápido'
            })

            if (error) throw error

            setSuccess(true)
            setTimeout(() => {
                setSuccess(false)
                setAmount('0')
                setDescription('')
            }, 1000)
        } catch (err: any) {
            console.error("SUPABASE SAVE ERROR:", err)
            setErrorMsg(err?.message || 'Error al guardar el gasto')
        } finally {
            setIsSubmitting(false)
        }
    }

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (document.activeElement?.tagName === 'INPUT') {
                if (e.key === 'Enter') {
                    ; (document.activeElement as HTMLElement).blur()
                }
                return
            }

            if (e.key >= '0' && e.key <= '9') {
                handleNumpad(e.key)
            } else if (e.key === '.' || e.key === ',') {
                handleNumpad('.')
            } else if (e.key === 'Backspace') {
                handleDelete()
            } else if (e.key === 'Enter') {
                handleSubmit()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [amount, categoryId, paymentMethodId, description, isSubmitting])

    if (!initialCategories || initialCategories.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 glass-panel rounded-3xl text-center mt-10 shadow-rose-500/10 border border-rose-500/20">
                <span className="text-4xl mb-4">⚠️</span>
                <h3 className="text-xl font-bold text-white mb-2">Faltan Categorías</h3>
                <p className="text-slate-400 text-sm">
                    No se encontraron categorías en la base de datos. <br /><br />
                    Por favor corre el código SQL para inicializar los datos.
                </p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Amount Display */}
            <div className={`flex flex-col items-center justify-center py-6 glass-panel rounded-3xl mb-2 transition-all duration-300 ${success ? 'bg-emerald-500/10 border-emerald-500/30' : errorMsg ? 'bg-rose-500/10 border-rose-500/30' : ''}`}>
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1">Monto a Registrar</span>
                <div className="flex items-baseline">
                    <span className="text-2xl text-slate-400 font-bold mr-2">Gs.</span>
                    <span className={`text-6xl font-black tracking-tighter transition-all ${amount === '0' ? 'text-slate-500 opacity-50' : 'text-white'}`}>
                        {amount === '0' ? '0' : Number(amount).toLocaleString('es-PY')}
                    </span>
                </div>
                {errorMsg && (
                    <div className="mt-3 flex items-center gap-1.5 text-rose-400 text-sm font-medium">
                        <AlertCircle size={14} /> {errorMsg}
                    </div>
                )}
            </div>

            {/* Categories */}
            <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center px-1">
                    <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Categoría</span>
                    <span className="text-[10px] text-blue-500/70 font-bold uppercase">Desliza para ver más</span>
                </div>
                <div className="flex overflow-x-auto no-scrollbar gap-3 pb-2 -mx-4 px-4 h-24">
                    {initialCategories.map(cat => {
                        const isSelected = categoryId === cat.id
                        return (
                            <button
                                key={cat.id}
                                onClick={() => { setCategoryId(cat.id); setErrorMsg(null); }}
                                className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl min-w-[85px] transition-all duration-300 ${isSelected
                                    ? 'bg-blue-600 shadow-xl shadow-blue-900/40 text-white scale-105 z-10'
                                    : 'glass text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                                    }`}
                            >
                                <span className="text-2xl transition-transform duration-300" style={{ transform: isSelected ? 'scale(1.2)' : 'scale(1)' }}>
                                    {getEmoji(cat.icono)}
                                </span>
                                <span className={`text-[10px] font-bold text-center leading-tight truncate w-full ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                                    {cat.nombre}
                                </span>
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Payment Methods */}
            <div className="flex flex-col gap-3">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider ml-1">Método de Pago</span>
                <div className="flex overflow-x-auto no-scrollbar gap-2.5 pb-2 -mx-2 px-2">
                    {initialPaymentMethods.map(pm => {
                        const isSelected = paymentMethodId === pm.id
                        return (
                            <button
                                key={pm.id}
                                onClick={() => { setPaymentMethodId(pm.id); setErrorMsg(null); }}
                                className={`px-5 py-3 rounded-2xl text-xs font-bold whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${isSelected
                                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-900/40 scale-105'
                                    : 'glass text-slate-400 hover:bg-slate-800'
                                    }`}
                            >
                                <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white animate-pulse' : 'bg-slate-600'}`} />
                                {pm.nombre}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2 group">
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Escribe una breve descripción..."
                    className="glass w-full rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-sm border border-transparent focus:border-blue-500/30"
                />
            </div>

            {/* Numpad */}
            <div className="grid grid-cols-3 gap-3.5 mt-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                    <button
                        key={num}
                        onClick={() => handleNumpad(num.toString())}
                        className="h-16 rounded-2xl glass text-2xl font-bold text-white active:scale-95 transition-all hover:bg-slate-800/80 hover:shadow-lg hover:shadow-white/5 flex items-center justify-center"
                    >
                        {num}
                    </button>
                ))}
                <button
                    onClick={() => handleNumpad('.')}
                    className="h-16 rounded-2xl glass text-3xl font-black text-slate-400 active:scale-95 transition-all hover:bg-slate-800/80 flex items-center justify-center"
                >
                    ·
                </button>
                <button
                    onClick={() => handleNumpad('0')}
                    className="h-16 rounded-2xl glass text-2xl font-bold text-white active:scale-95 transition-all hover:bg-slate-800/80 flex items-center justify-center"
                >
                    0
                </button>
                <button
                    onClick={handleDelete}
                    className="h-16 rounded-2xl glass flex items-center justify-center text-rose-500 active:scale-95 transition-all hover:bg-rose-500/10"
                >
                    <Delete size={28} />
                </button>
            </div>

            {/* Submit Button */}
            <button
                onClick={handleSubmit}
                disabled={isSubmitting || amount === '0' || amount === '0.'}
                className={`mt-4 w-full h-20 rounded-3xl flex items-center justify-center text-lg font-black tracking-tight transition-all shadow-2xl active:scale-[0.97] ${success
                    ? 'bg-emerald-500 text-white shadow-emerald-500/40'
                    : amount === '0' || amount === '0.' || isSubmitting
                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700/50'
                        : 'bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 text-white shadow-blue-500/30 hover:shadow-blue-500/50'
                    }`}
            >
                {isSubmitting ? (
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin" />
                        <span>Guardando...</span>
                    </div>
                ) : success ? (
                    <span className="flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                        <Check size={28} strokeWidth={3} /> GASTO REGISTRADO
                    </span>
                ) : (
                    <span className="flex items-center gap-2">REGISTRAR GASTO</span>
                )}
            </button>

        </div>
    )
}
