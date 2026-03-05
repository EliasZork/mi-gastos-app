'use client'

import { useState, useRef } from 'react'
import { PlusCircle, CreditCard, Wallet, Check, AlertCircle } from 'lucide-react'
import { addPaymentMethod } from '@/lib/actions'

export default function PaymentMethodForm() {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selectedType, setSelectedType] = useState('Debito')
    const formRef = useRef<HTMLFormElement>(null)

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setError(null)
        setSuccess(false)

        const result = await addPaymentMethod(formData)

        setLoading(false)
        if (result?.error) {
            setError(result.error)
        } else {
            setSuccess(true)
            formRef.current?.reset()
            setSelectedType('Debito')
            setTimeout(() => setSuccess(false), 3000)
        }
    }

    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-1">Añadir Nuevo</h2>
            <form
                ref={formRef}
                action={handleSubmit}
                className="glass-panel p-6 rounded-[2.5rem] flex flex-col gap-5 shadow-2xl shadow-emerald-900/10 relative overflow-hidden"
            >
                {/* Background Decor */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />

                <div className="relative z-10">
                    <label className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black ml-1 mb-2 block">Nombre del Método</label>
                    <input
                        type="text"
                        name="nombre"
                        required
                        placeholder="Ej: Tarjeta Ueno, Billetera Tigo..."
                        className="w-full bg-slate-900/50 border border-white/5 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all font-medium"
                    />
                </div>

                <div className="relative z-10">
                    <label className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black ml-1 mb-2 block">Tipo de Cuenta</label>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { value: 'Debito', label: 'Débito', icon: <CreditCard size={14} /> },
                            { value: 'Credito', label: 'Crédito', icon: <CreditCard size={14} /> },
                            { value: 'Efectivo', label: 'Efectivo', icon: <Wallet size={14} /> }
                        ].map((type) => (
                            <button
                                key={type.value}
                                type="button"
                                onClick={() => setSelectedType(type.value)}
                                className={`flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border transition-all active:scale-95 ${selectedType === type.value
                                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400 ring-2 ring-emerald-500/10'
                                        : 'bg-slate-900/40 border-white/5 text-slate-500 hover:bg-white/5'
                                    }`}
                            >
                                {type.icon}
                                <span className="text-[9px] font-black uppercase tracking-widest">{type.label}</span>
                            </button>
                        ))}
                    </div>
                    <input type="hidden" name="tipo" value={selectedType} />
                </div>

                {error && (
                    <div className="flex items-center gap-2 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs font-bold animate-in zoom-in-95">
                        <AlertCircle size={16} />
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className={`mt-2 w-full h-16 rounded-2xl flex items-center justify-center gap-2 text-white font-black uppercase tracking-widest text-xs shadow-xl active:scale-[0.98] transition-all duration-300 ${success
                            ? 'bg-emerald-500 shadow-emerald-500/20'
                            : 'bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-900/40 hover:shadow-emerald-600/20'
                        }`}
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : success ? (
                        <>
                            <Check size={18} />
                            Método Guardado
                        </>
                    ) : (
                        <>
                            <PlusCircle size={18} />
                            Guardar Método
                        </>
                    )}
                </button>
            </form>
        </div>
    )
}
