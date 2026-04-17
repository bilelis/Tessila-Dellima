import { MachineEvent } from "@/types";
import { Bell, ShieldAlert, Wrench, RefreshCw, Terminal } from "lucide-react";

export function RecentEvents({ events }: { events: MachineEvent[] }) {
    const getIcon = (type: string) => {
        switch (type) {
            case 'ALERT': return <ShieldAlert className="w-3 h-3 text-rose-500" />;
            case 'MAINTENANCE': return <Wrench className="w-3 h-3 text-emerald-500" />;
            case 'SPEED_CHANGE': return <RefreshCw className="w-3 h-3 text-amber-500" />;
            default: return <Bell className="w-3 h-3 text-slate-500" />;
        }
    };

    return (
        <div className="bg-slate-900/20 border border-slate-900 p-6 flex flex-col h-full relative">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2">
                    <Terminal className="w-3 h-3 text-slate-600" />
                    Live Telemetry Stream
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[8px] opacity-40">SYNC_ACTIVE</span>
                </span>
            </h3>

            <div className="space-y-3 overflow-y-auto pr-2 flex-1 custom-scrollbar">
                {events.map((event, i) => (
                    <div key={i} className="group border border-slate-900 bg-slate-950/40 p-3 hover:bg-slate-900/40 transition-all relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-[2px] h-full bg-slate-800 group-hover:bg-slate-600 transition-colors" />

                        <div className="flex gap-3">
                            <div className="mt-0.5 shrink-0">
                                {getIcon(event.event_type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest tabular-nums">
                                        {event.station || "SYS"} // {event.event_type}
                                    </span>
                                    <span className="text-[8px] text-slate-700 font-black font-mono">
                                        ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}
                                    </span>
                                </div>
                                <p className="text-[11px] text-slate-300 font-medium leading-relaxed">
                                    {event.notes || "NOMINAL_OP_DETECTION"}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="mt-6 w-full py-2 bg-slate-950 hover:bg-slate-900 text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border border-slate-900 transition-all hover:text-slate-300 hover:border-slate-800">
                Access Archive // Full Logs
            </button>
        </div>
    );
}
