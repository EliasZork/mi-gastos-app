import { supabase } from "@/lib/supabase"
import { Trash2, ArrowLeft, CreditCard, Wallet } from 'lucide-react'
import Link from 'next/link'
import PaymentMethodForm from "@/components/PaymentMethodForm"
import { deletePaymentMethod } from "@/lib/actions"

export const dynamic = 'force-dynamic'

export default async function PaymentMethodsPage() {
    const { data: metodos } = await supabase
        .from('metodos_pago')
        .select('*')
        .order('nombre')

    return (
        <div className="flex flex-col min-h-screen px-4 pt-10 pb-32 max-w-md mx-auto relative animate-in fade-in duration-700">
            <header className="mb-8">
                <Link href="/settings" className="flex items-center gap-2 text-emerald-400 mb-6 font-bold text-xs uppercase tracking-widest hover:text-emerald-300 transition-colors w-fit bg-emerald-500/10 px-4 py-2 rounded-full">
                    <ArrowLeft size={14} />
                    <span>Volver</span>
                </Link>
                <h1 className="text-3xl font-black text-white tracking-tight">Métodos de Pago</h1>
                <p className="text-slate-500 text-sm font-medium mt-1">Tus fuentes de dinero y tarjetas</p>
            </header>

            <div className="flex flex-col gap-8">

                {/* List of Methods */}
                <div className="flex flex-col gap-3">
                    <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-1">Registrados</h2>
                    <div className="glass-panel p-2 rounded-3xl flex flex-col gap-1 shadow-xl shadow-black/20">
                        {metodos?.map((met) => (
                            <div key={met.id} className="flex justify-between items-center p-3.5 rounded-2xl hover:bg-white/5 transition-all group animate-in slide-in-from-bottom-2 duration-300">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg bg-emerald-500/10 text-emerald-400 shadow-inner relative overflow-hidden ring-1 ring-emerald-500/20">
                                        {met.tipo === 'Efectivo' ? <Wallet size={20} /> : <CreditCard size={20} />}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-white font-bold tracking-tight">{met.nombre}</span>
                                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{met.tipo === 'Efectivo' ? 'Billetera' : met.tipo}</span>
                                    </div>
                                </div>

                                <form action={async (formData) => {
                                    'use server'
                                    await deletePaymentMethod(formData.get('id') as string)
                                }}>
                                    <input type="hidden" name="id" value={met.id} />
                                    <button type="submit" className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all active:scale-90">
                                        <Trash2 size={16} />
                                    </button>
                                </form>
                            </div>
                        ))}

                        {(!metodos || metodos.length === 0) && (
                            <div className="p-10 text-center flex flex-col items-center gap-2">
                                <CreditCard size={32} className="text-slate-700" />
                                <p className="text-slate-500 text-sm font-medium">No hay métodos registrados.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Add New Method Form Component */}
                <PaymentMethodForm />

            </div>
        </div>
    )
}
