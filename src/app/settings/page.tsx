'use client'

import { Settings, Download, SlidersHorizontal, Trash2 } from 'lucide-react'
import Link from 'next/link'

export default function SettingsPage() {

    const handleClearCache = () => {
        if (confirm('¿Estás seguro de que deseas borrar la caché local? Esto no borrará tus datos en la nube.')) {
            if (typeof window !== 'undefined') {
                window.localStorage.clear()
                window.sessionStorage.clear()
                alert('Caché borrada exitosamente.')
                window.location.reload()
            }
        }
    }

    const handleInstallPwa = () => {
        alert('Para instalar esta aplicación, dependemos del navegador.\n\nEn Chrome (Android/PC): Ve al menú y selecciona "Instalar aplicación" o "Añadir a la pantalla de inicio".\n\nEn Safari (iOS): Toca el botón de Compartir y luego "Agregar a inicio".')
    }

    const handleAdminSupabase = () => {
        window.open('https://supabase.com/dashboard/project/_/sql', '_blank')
    }

    return (
        <div className="flex flex-col min-h-screen px-4 pt-10 pb-32 max-w-md mx-auto relative md:max-w-2xl md:pt-20">
            <header className="mb-8">
                <h1 className="text-3xl font-extrabold text-white tracking-tight">Opciones</h1>
                <p className="text-slate-400 text-sm mt-1">Configuración de la cuenta y app</p>
            </header>

            <div className="flex flex-col gap-4">

                {/* Section 1 */}
                <div className="glass-panel p-2 rounded-3xl">
                    <Link href="/settings/categories" className="w-full text-left flex items-center gap-4 p-4 hover:bg-slate-800/50 rounded-2xl cursor-pointer transition-colors border-b border-slate-700/50">
                        <div className="w-10 h-10 min-w-10 min-h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                            <SlidersHorizontal size={20} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-white font-medium">Categorías de Gastos</span>
                            <span className="text-xs text-slate-400">Crear, editar o eliminar rubros</span>
                        </div>
                    </Link>

                    <Link href="/settings/payment-methods" className="w-full text-left flex items-center gap-4 p-4 hover:bg-slate-800/50 rounded-2xl cursor-pointer transition-colors border-b border-slate-700/50">
                        <div className="w-10 h-10 min-w-10 min-h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                            <Settings size={20} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-white font-medium">Métodos de Pago</span>
                            <span className="text-xs text-slate-400">Tarjetas, efectivo, cuentas</span>
                        </div>
                    </Link>

                    <button onClick={handleInstallPwa} className="w-full text-left flex items-center gap-4 p-4 hover:bg-slate-800/50 rounded-2xl cursor-pointer transition-colors">
                        <div className="w-10 h-10 min-w-10 min-h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                            <Download size={20} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-white font-medium">Instalar PWA</span>
                            <span className="text-xs text-slate-400">Instrucciones para instalar la app</span>
                        </div>
                    </button>
                </div>

                {/* Section 2 */}
                <div className="glass-panel p-2 rounded-3xl mt-4">
                    <button onClick={handleClearCache} className="w-full text-left flex items-center gap-4 p-4 hover:bg-rose-500/10 rounded-2xl cursor-pointer transition-colors text-rose-400">
                        <div className="w-10 h-10 min-w-10 min-h-10 rounded-full bg-rose-500/10 flex items-center justify-center">
                            <Trash2 size={20} />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-medium">Borrar Caché Local</span>
                            <span className="text-xs opacity-70">Limpiar almacenamiento si la app falla</span>
                        </div>
                    </button>
                </div>

            </div>
        </div>
    )
}
