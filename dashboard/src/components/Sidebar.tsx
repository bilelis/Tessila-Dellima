'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Cpu, LayoutDashboard, Settings, Layers, Box, Bell } from "lucide-react";

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex w-20 lg:w-64 border-r border-slate-800 flex-col items-center lg:items-stretch p-4 lg:p-6 gap-8 bg-slate-950/50 backdrop-blur-xl shrink-0 h-screen sticky top-0">
            <div className="flex items-center gap-3 px-2">
                <div className="w-8 h-8 bg-emerald-500 rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                    <Cpu className="text-slate-900 w-5 h-5" />
                </div>
                <span className="font-black text-xl tracking-tighter hidden lg:block text-slate-100">
                    TESSILA <span className="text-emerald-500">IND.</span>
                </span>
            </div>

            <nav className="flex flex-col gap-2 flex-1">
                <SidebarLink
                    href="/"
                    icon={LayoutDashboard}
                    label="Dashboard"
                    active={pathname === "/"}
                />
                <SidebarLink
                    href="/production"
                    icon={Layers}
                    label="Production"
                    active={pathname === "/production"}
                />
                <SidebarLink
                    href="/inventory"
                    icon={Box}
                    label="Inventory"
                    active={pathname === "/inventory"}
                />
                <SidebarLink
                    href="/settings"
                    icon={Settings}
                    label="Settings"
                    active={pathname === "/settings"}
                />
            </nav>

            <div className="mt-auto p-4 rounded-sm border border-slate-800 bg-slate-900/40 hidden lg:block relative overflow-hidden group">
                <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <p className="text-[10px] uppercase font-bold text-slate-500 mb-3 tracking-widest">Core Systems</p>
                <div className="space-y-3 relative z-10">
                    <HealthLine label="DATABASE" status="STABLE" color="emerald" />
                    <HealthLine label="NODES" status="3/3 ACTV" color="emerald" />
                    <HealthLine label="SENSORS" status="NOMINAL" color="amber" />
                </div>
            </div>
        </aside>
    );
}

function SidebarLink({ icon: Icon, label, href, active = false }: any) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-3 py-3 rounded-sm cursor-pointer transition-all duration-300 border border-transparent ${active
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)]'
                    : 'hover:bg-slate-800/50 text-slate-500 hover:text-slate-300'
                }`}
        >
            <Icon className={`w-5 h-5 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
            <span className="font-bold text-xs uppercase tracking-widest hidden lg:block leading-none">{label}</span>
            {active && (
                <div className="ml-auto w-1 h-4 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)] hidden lg:block" />
            )}
        </Link>
    );
}

function HealthLine({ label, status, color }: any) {
    const colors: any = {
        emerald: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]',
        cyan: 'bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]',
        amber: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
    };
    return (
        <div className="flex items-center justify-between gap-4">
            <span className="text-[9px] font-black text-slate-600 tracking-tighter">{label}</span>
            <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-slate-300">{status}</span>
                <span className={`w-1 h-1 ${colors[color] || 'bg-slate-400'} animate-pulse`} />
            </div>
        </div>
    );
}
