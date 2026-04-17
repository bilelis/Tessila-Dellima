import { getProductionData } from "@/lib/data";
import { Activity, ShieldCheck, ShieldAlert, Zap, Thermometer, Clock } from "lucide-react";

export default async function ProductionPage() {
    const data = await getProductionData();

    return (
        <div className="bg-grid-hud min-h-screen">
            <div className="p-4 lg:p-8 max-w-[1600px] mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-700">
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
                    <div>
                        <h1 className="text-3xl font-black tracking-tighter flex items-center gap-3">
                            STATION BIO-HEALTH & VELOCITY
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-none border border-emerald-500/20 font-black uppercase tracking-[0.2em] animate-pulse">Live Feed</span>
                        </h1>
                        <p className="text-slate-500 mt-1 font-bold text-xs uppercase tracking-widest opacity-60">Operations // Phase Analytics & Machine Risk Mapping</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="px-4 py-2 bg-emerald-500 text-slate-900 font-black text-[10px] tracking-widest uppercase rounded-none flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                            <Activity className="w-3 h-3" />
                            System Optimal
                        </div>
                    </div>
                </header>

                {/* Station Health Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.stations.map((station, i) => (
                        <div key={station.name} className="p-0 bg-slate-900/20 border border-slate-900 group transition-all duration-300 hover:border-emerald-500/30 overflow-hidden">
                            {/* Status Bar */}
                            <div className={`h-1.5 w-full ${station.risk === 'HIGH' ? 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.5)]' :
                                station.risk === 'MEDIUM' ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]' :
                                    'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                                }`} />

                            <div className="p-6 space-y-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-black tracking-tighter text-slate-100 flex items-center gap-2">
                                            {station.name}
                                            {station.risk === 'LOW' && <ShieldCheck className="w-4 h-4 text-emerald-500" />}
                                            {station.risk === 'HIGH' && <ShieldAlert className="w-4 h-4 text-rose-500 animate-bounce" />}
                                        </h3>
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mt-1">{station.type}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className={`text-[8px] font-black px-1.5 py-0.5 border rounded-none ${station.risk === 'HIGH' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' :
                                            station.risk === 'MEDIUM' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                                'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                            }`}>
                                            RISK: {station.risk}
                                        </span>
                                    </div>
                                </div>

                                {/* Telemetry Grid */}
                                <div className="grid grid-cols-2 gap-px bg-slate-800 border border-slate-800">
                                    <TelemetryItem label="Temp" value={`${station.temp}°C`} icon={Thermometer} color="text-amber-500" />
                                    <TelemetryItem label="Vel" value={`${station.velocity} RPM`} icon={Zap} color="text-cyan-500" />
                                    <TelemetryItem label="Yield" value={`${station.yield}%`} icon={Activity} color="text-emerald-500" />
                                    <TelemetryItem label="Uptime" value={`${station.uptime}h`} icon={Clock} color="text-slate-400" />
                                </div>

                                {/* Issues */}
                                <div className="space-y-2">
                                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest leading-none">Known Stressors</p>
                                    <div className="space-y-1">
                                        {station.stressors.map((stressor: string, idx: number) => (
                                            <div key={idx} className="flex items-center gap-2 p-2 bg-slate-950/50 border border-slate-900 text-[10px] text-slate-400 italic font-mono">
                                                <div className="w-1 h-1 rounded-none bg-slate-700" />
                                                {stressor}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Action Corner */}
                            <div className="p-4 bg-slate-900/40 border-t border-slate-800 flex justify-between items-center opacity-60 group-hover:opacity-100 transition-opacity">
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Operator: {station.operator}</span>
                                <button className="px-3 py-1 bg-slate-950 border border-slate-800 text-[8px] font-black uppercase tracking-widest hover:text-emerald-400 transition-colors">
                                    Maintenance Console
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Shift Analysis Section */}
                <div className="p-8 bg-slate-900/20 border border-slate-900 rounded-none relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                        <Activity className="w-32 h-32" />
                    </div>

                    <div className="relative z-10 flex flex-col lg:flex-row gap-12">
                        <div className="lg:w-1/3 space-y-6">
                            <div>
                                <h3 className="text-xl font-black text-slate-100 uppercase tracking-tight">Shift Performance Log</h3>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1 italic">Cross-shift yield variance audit</p>
                            </div>
                            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                                Historical data indicates significant yield drift between Morning and Night shifts.
                                Night shift currently represents the highest risk profile for surface treatment defects.
                            </p>
                            <div className="p-4 bg-rose-500/5 border border-rose-500/20 rounded-none">
                                <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-1">Critical Insight</p>
                                <p className="text-xs text-rose-200/70 font-medium">
                                    Yield drops by avg. 12.4% during Night Shift at ST-05 booth.
                                </p>
                            </div>
                        </div>

                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <ShiftMetric label="Morning" yieldVal={94.2} defectCount={142} active />
                            <ShiftMetric label="Afternoon" yieldVal={91.8} defectCount={208} />
                            <ShiftMetric label="Night" yieldVal={82.1} defectCount={421} warning />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function TelemetryItem({ label, value, icon: Icon, color }: any) {
    return (
        <div className="p-3 bg-slate-950 hover:bg-slate-900 transition-colors">
            <div className="flex items-center gap-2 mb-1">
                <Icon className={`w-3 h-3 ${color}`} />
                <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{label}</span>
            </div>
            <p className="text-xs font-black text-slate-300 tabular-nums">{value}</p>
        </div>
    );
}

function ShiftMetric({ label, yieldVal, defectCount, active = false, warning = false }: any) {
    return (
        <div className={`p-6 border ${active ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-slate-950 border-slate-900'} relative`}>
            {warning && (
                <div className="absolute top-2 right-2 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                    <span className="text-[8px] font-black text-rose-500 uppercase">Attention</span>
                </div>
            )}
            <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">{label} Shift</h4>
            <div className="space-y-4">
                <div className="flex justify-between items-end">
                    <span className="text-3xl font-black text-slate-100 tabular-nums">{yieldVal}%</span>
                    <span className="text-[10px] font-black text-slate-500 mb-1">YIELD</span>
                </div>
                <div className="h-1 bg-slate-900 overflow-hidden">
                    <div className={`h-full ${warning ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${yieldVal}%` }} />
                </div>
                <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-slate-600 uppercase">Defects Logged</span>
                    <span className={warning ? 'text-rose-500' : 'text-slate-400'}>{defectCount}</span>
                </div>
            </div>
        </div>
    );
}
