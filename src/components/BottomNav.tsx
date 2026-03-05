'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PlusCircle, LayoutDashboard, History, Settings } from 'lucide-react'

export default function BottomNav() {
    const pathname = usePathname()

    const navItems = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Gasto', href: '/', icon: PlusCircle, isMain: true },
        { name: 'Historial', href: '/history', icon: History },
        { name: 'Ajustes', href: '/settings', icon: Settings },
    ]

    return (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-6 py-4 pb-safe-bottom">
            <div className="glass-panel-dark backdrop-blur-2xl px-6 py-4 rounded-[2.5rem] flex justify-between items-center max-w-md mx-auto relative shadow-2xl shadow-black/80 border-white/5 ring-1 ring-white/10">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    const Icon = item.icon

                    if (item.isMain) {
                        return (
                            <Link key={item.name} href={item.href} className="relative -top-10 group">
                                <div className={`flex items-center justify-center w-16 h-16 rounded-3xl shadow-2xl transition-all duration-300 active:scale-90 ${isActive ? 'bg-blue-600 shadow-blue-500/40' : 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-900/40 hover:scale-105'}`}>
                                    <Icon size={30} className="text-white drop-shadow-md" strokeWidth={2.5} />
                                </div>
                                <div className="absolute inset-0 w-16 h-16 bg-blue-400 blur-2xl opacity-0 group-hover:opacity-20 transition-opacity rounded-full -z-10" />
                            </Link>
                        )
                    }

                    return (
                        <Link key={item.name} href={item.href} className="flex flex-col items-center justify-center w-14 transition-all duration-300 relative">
                            <Icon
                                size={22}
                                className={`mb-1 transition-all duration-300 ${isActive ? 'text-blue-400 stroke-[2.5px] scale-110 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'text-slate-500 stroke-[2px] opacity-70'}`}
                            />
                            <span className={`text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${isActive ? 'text-blue-400 opacity-100' : 'text-slate-500 opacity-40'}`}>
                                {item.name}
                            </span>
                            {isActive && (
                                <div className="absolute -bottom-1 w-1 h-1 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                            )}
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}
