'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PlusCircle, LayoutDashboard, History, Settings } from 'lucide-react'

export default function SideNav() {
    const pathname = usePathname()

    const navItems = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Nuevo Gasto', href: '/', icon: PlusCircle },
        { name: 'Historial', href: '/history', icon: History },
        { name: 'Ajustes', href: '/settings', icon: Settings },
    ]

    return (
        <div className="hidden md:flex flex-col w-64 glass-panel border-r border-slate-700/50 fixed left-0 top-0 bottom-0 z-40 p-6">
            <div className="mb-10">
                <h2 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Gastos App</h2>
                <p className="text-xs text-slate-500 mt-1">Gestión Personal</p>
            </div>

            <nav className="flex flex-col gap-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    const Icon = item.icon

                    return (
                        <Link key={item.name} href={item.href} className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all ${isActive
                                ? 'bg-blue-600/20 text-blue-400 font-bold border border-blue-500/30'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800'
                            }`}>
                            <Icon size={20} className={isActive ? 'text-blue-400' : 'text-slate-500'} />
                            <span>{item.name}</span>
                        </Link>
                    )
                })}
            </nav>
        </div>
    )
}
