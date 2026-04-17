import { WeeklyDefectSummary, StationDefectSummary } from "@/types";
import { Factory, AlertTriangle, TrendingDown, Target, Activity } from "lucide-react";

export function SummaryCards({
    weeklyData,
    stationData
}: {
    weeklyData: WeeklyDefectSummary[],
    stationData: StationDefectSummary[]
}) {
    const totalProduced = weeklyData.reduce((acc, curr) => acc + curr.total_produced, 0);
    const avgDefectRate = (weeklyData.reduce((acc, curr) => acc + curr.defect_rate, 0) / weeklyData.length * 100).toFixed(2);

    // Calculate top bottleneck based on avg_defect_rate in stationData
    const sortedStations = [...stationData].sort((a, b) => b.avg_defect_rate - a.avg_defect_rate);
    const topBottleneck = sortedStations[0]?.station || "N/A";
    const worstWeekDefect = Math.max(...weeklyData.map(w => w.defect_rate)) * 100;

    const cards = [
        {
            title: "CUMULATIVE PRODUCTION",
            value: totalProduced.toLocaleString(),
            unit: "Units",
            icon: Factory,
            color: "text-emerald-500",
            borderColor: "border-emerald-500",
            trend: "+4.2%",
            status: "NOMINAL"
        },
        {
            title: "AVG DEFECT FREQUENCY",
            value: avgDefectRate,
            unit: "%",
            icon: AlertTriangle,
            color: "text-amber-500",
            borderColor: "border-amber-500",
            trend: "-0.8%",
            status: "STABLE"
        },
        {
            title: "PRIMARY BOTTLENECK",
            value: topBottleneck,
            unit: "Station",
            icon: Target,
            color: "text-rose-500",
            borderColor: "border-rose-500",
            trend: "ST-02 RISK",
            status: "CRITICAL"
        },
        {
            title: "PEAK DEFECT DRIFT",
            value: worstWeekDefect.toFixed(1),
            unit: "%",
            icon: TrendingDown,
            color: "text-rose-500",
            borderColor: "border-rose-500",
            trend: "WEEK 12",
            status: "WARNING"
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => (
                <div key={i} className={`bg-slate-900/20 border border-slate-900 border-l-2 ${card.borderColor} p-6 flex flex-col gap-4 relative group overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-8 h-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <card.icon className="w-full h-full" />
                    </div>

                    <div className="flex justify-between items-start">
                        <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase">{card.title}</span>
                        <div className={`flex items-center gap-1.5 px-1.5 py-0.5 bg-slate-950 border border-slate-900`}>
                            <span className={`w-1 h-1 rounded-full animate-pulse ${card.color.replace('text-', 'bg-')}`} />
                            <span className="text-[8px] font-black text-slate-400">{card.status}</span>
                        </div>
                    </div>

                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black tracking-tighter text-slate-100 tabular-nums">
                            {card.value}
                        </span>
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{card.unit}</span>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-900 pt-3">
                        <div className="flex items-center gap-1">
                            <Activity className="w-3 h-3 text-slate-700" />
                            <span className="text-[9px] font-black text-slate-600 uppercase tracking-tighter">Velocity Delta</span>
                        </div>
                        <span className={`text-[10px] font-black ${card.borderColor.replace('border-', 'text-')}`}>
                            {card.trend}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}
