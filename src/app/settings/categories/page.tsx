import { supabase } from "@/lib/supabase"
import { Trash2, ArrowLeft, Tag } from 'lucide-react'
import Link from 'next/link'
import { getEmoji } from "@/lib/utils"
import CategoryForm from "@/components/CategoryForm"
import { deleteCategory } from "@/lib/actions"

export const dynamic = 'force-dynamic'

export default async function CategoriesPage() {
    const { data: categorias } = await supabase
        .from('categorias')
        .select('*')
        .order('nombre')

    return (
        <div className="flex flex-col min-h-screen px-4 pt-10 pb-32 max-w-md mx-auto relative animate-in fade-in duration-700">
            <header className="mb-8">
                <Link href="/settings" className="flex items-center gap-2 text-blue-400 mb-6 font-bold text-xs uppercase tracking-widest hover:text-blue-300 transition-colors w-fit bg-blue-500/10 px-4 py-2 rounded-full">
                    <ArrowLeft size={14} />
                    <span>Volver</span>
                </Link>
                <h1 className="text-3xl font-black text-white tracking-tight">Categorías</h1>
                <p className="text-slate-500 text-sm font-medium mt-1">Personaliza tus conceptos de gasto</p>
            </header>

            <div className="flex flex-col gap-8">

                {/* List of Categories */}
                <div className="flex flex-col gap-3">
                    <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-1">Registradas</h2>
                    <div className="glass-panel p-2 rounded-3xl flex flex-col gap-1 shadow-xl shadow-black/20">
                        {categorias?.map((cat) => (
                            <div key={cat.id} className="flex justify-between items-center p-3.5 rounded-2xl hover:bg-white/5 transition-all group animate-in slide-in-from-bottom-2 duration-300">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-inner relative overflow-hidden"
                                        style={{ backgroundColor: `${cat.color}15`, color: cat.color }}>
                                        <div className="absolute inset-0 bg-current opacity-5" />
                                        <span className="relative z-10">{getEmoji(cat.icono)}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-white font-bold tracking-tight">{cat.nombre}</span>
                                        <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{cat.tipo}</span>
                                    </div>
                                </div>

                                <form action={async (formData) => {
                                    'use server'
                                    await deleteCategory(formData.get('id') as string)
                                }}>
                                    <input type="hidden" name="id" value={cat.id} />
                                    <button type="submit" className="w-10 h-10 flex items-center justify-center text-slate-600 hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all active:scale-90">
                                        <Trash2 size={16} />
                                    </button>
                                </form>
                            </div>
                        ))}

                        {(!categorias || categorias.length === 0) && (
                            <div className="p-10 text-center flex flex-col items-center gap-2">
                                <Tag size={32} className="text-slate-700" />
                                <p className="text-slate-500 text-sm font-medium">No hay categorías.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Add New Category Form Component */}
                <CategoryForm />

            </div>
        </div>
    )
}
