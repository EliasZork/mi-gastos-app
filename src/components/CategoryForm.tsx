'use client'

import { useState, useRef } from 'react'
import { PlusCircle, Tag, Check, AlertCircle } from 'lucide-react'
import { addCategory } from '@/lib/actions'

const SUGGESTED_EMOJIS = ['🛒', '🍕', '🚗', '🏠', '🎬', '👗', '💊', '🎓', '🎁', '🏦', '📶', '🧹', '🐶', '✈️', '🛠️']

export default function CategoryForm() {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selectedEmoji, setSelectedEmoji] = useState('')
    const formRef = useRef<HTMLFormElement>(null)

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setError(null)
        setSuccess(false)

        const result = await addCategory(formData)

        setLoading(false)
        if (result?.error) {
            setError(result.error)
        } else {
            setSuccess(true)
            formRef.current?.reset()
            setSelectedEmoji('')
            setTimeout(() => setSuccess(false), 3000)
        }
    }

    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-1">Crear Nueva</h2>
            <form
                ref={formRef}
                action={handleSubmit}
                className="glass-panel p-6 rounded-[2.5rem] flex flex-col gap-5 shadow-2xl shadow-blue-900/10 relative overflow-hidden"
            >
                {/* Background Decor */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />

                <div className="relative z-10">
                    <label className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black ml-1 mb-2 block">Nombre del Rubro</label>
                    <input
                        type="text"
                        name="nombre"
                        required
                        placeholder="Ej: Supermercado, Alquiler..."
                        className="w-full bg-slate-900/50 border border-white/5 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all font-medium"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4 relative z-10">
                    <div>
                        <label className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black ml-1 mb-2 block">Tipo</label>
                        <div className="relative">
                            <select
                                name="tipo"
                                className="w-full bg-slate-900/50 border border-white/5 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 appearance-none font-medium text-sm"
                            >
                                <option value="Variable">Variable</option>
                                <option value="Fijo">Fijo (Mensual)</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                <Tag size={14} />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black ml-1 mb-2 block">Emoji Icono</label>
                        <input
                            type="text"
                            name="icono"
                            value={selectedEmoji}
                            onChange={(e) => setSelectedEmoji(e.target.value)}
                            placeholder="💸"
                            maxLength={8}
                            className="w-full bg-slate-900/50 border border-white/5 rounded-2xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-center text-xl"
                        />
                    </div>
                </div>

                {/* Emoji Suggestions */}
                <div className="relative z-10">
                    <label className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black ml-1 mb-2 block">Sugerencias</label>
                    <div className="flex flex-wrap gap-2">
                        {SUGGESTED_EMOJIS.map(emoji => (
                            <button
                                key={emoji}
                                type="button"
                                onClick={() => setSelectedEmoji(emoji)}
                                className={`w-10 h-10 flex items-center justify-center rounded-xl bg-slate-900/40 border border-white/5 hover:bg-blue-500/20 hover:border-blue-500/30 transition-all active:scale-90 ${selectedEmoji === emoji ? 'bg-blue-500/20 border-blue-500/50 ring-2 ring-blue-500/20' : ''}`}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="relative z-10">
                    <label className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black ml-1 mb-2 block">Color Distintivo</label>
                    <div className="flex gap-3">
                        <input
                            type="color"
                            name="color"
                            defaultValue="#3b82f6"
                            className="h-14 w-14 rounded-2xl bg-slate-900/50 border border-white/5 cursor-pointer p-2 transition-transform hover:scale-105"
                        />
                        <div className="flex-1 flex items-center px-5 bg-slate-900/50 border border-white/5 rounded-2xl text-slate-500 text-[10px] font-black uppercase tracking-[0.15em]">
                            Selecciona color visual
                        </div>
                    </div>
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
                            : 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-900/40 hover:shadow-blue-600/20'
                        }`}
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : success ? (
                        <>
                            <Check size={18} />
                            Guardado Correctamente
                        </>
                    ) : (
                        <>
                            <PlusCircle size={18} />
                            Guardar Categoría
                        </>
                    )}
                </button>
            </form>
        </div>
    )
}
