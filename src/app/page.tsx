import ExpenseInput from "@/components/ExpenseInput"
import { supabase } from "@/lib/supabase"
import { PlusCircle } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function Home() {
  const { data: categorias } = await supabase.from('categorias').select('*').order('nombre')
  const { data: metodos } = await supabase.from('metodos_pago').select('*').order('nombre')

  return (
    <div className="flex flex-col min-h-screen px-4 pt-10 pb-32 max-w-md mx-auto relative">
      <header className="mb-10 flex justify-between items-center animate-in slide-in-from-top-4 duration-1000">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            Nouveau <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Gasto</span>
          </h1>
          <p className="text-slate-500 text-sm font-medium mt-1">¿En qué invertiste hoy?</p>
        </div>
        <div className="w-10 h-10 rounded-2xl glass-panel flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/10">
          <PlusCircle size={20} />
        </div>
      </header>

      <ExpenseInput
        initialCategories={categorias || []}
        initialPaymentMethods={metodos || []}
      />
    </div>
  )
}
