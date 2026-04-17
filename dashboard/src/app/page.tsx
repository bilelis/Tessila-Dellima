import { getDashboardData } from "@/lib/data";
import { SummaryCards } from "@/components/SummaryCards";
import { DefectTrendChart } from "@/components/DefectTrendChart";
import { StationAnalysis } from "@/components/StationAnalysis";
import { WhatIfSimulator } from "@/components/WhatIfSimulator";
import { RecentEvents } from "@/components/RecentEvents";
import { Bell } from "lucide-react";

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <div className="bg-grid-hud min-h-screen">
      <div className="p-4 lg:p-8 max-w-[1600px] mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tighter flex items-center gap-3">
              OPERATIONAL INTELLIGENCE
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-none border border-emerald-500/20 font-black uppercase tracking-[0.2em] animate-pulse">V2.0 PRO</span>
            </h1>
            <p className="text-slate-500 mt-1 font-bold text-xs uppercase tracking-widest opacity-60">System Core // Logistics & Production Orchestration</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right hidden md:block border-l border-slate-800 pl-6">
              <p className="text-xs font-black text-emerald-500 tracking-widest">LIVE DATASTREAM</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter">Shift 3: Night Vision Protocol</p>
            </div>
            <div className="w-10 h-10 rounded-none bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-emerald-500/50 transition-colors cursor-pointer group shadow-xl">
              <Bell className="w-5 h-5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
            </div>
          </div>
        </header>

        {/* Top KPIs */}
        <SummaryCards
          weeklyData={data.weeklyData}
          stationData={data.stationData}
        />

        {/* Primary Analysis Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <DefectTrendChart data={data.weeklyData} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StationAnalysis data={data.stationData} />
              <RecentEvents events={data.recentEvents} />
            </div>
          </div>
          <div className="space-y-6">
            <WhatIfSimulator />
            <ActionPanel />
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionPanel() {
  return (
    <div className="p-6 rounded-sm space-y-6 bg-slate-900/20 border border-slate-900">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Urgent Directives</h3>
        <span className="text-[8px] font-black bg-rose-500/10 text-rose-500 px-2 py-0.5 border border-rose-500/20">PRIORITY ALPHA</span>
      </div>
      <div className="space-y-4">
        <ActionItem
          title="Audit ST-02 Vibration"
          priority="High"
          desc="ST-02 defect rate spike correlates with 1600+ RPM. Urgent technician review required."
        />
        <ActionItem
          title="Stabilize Night Shift"
          priority="Medium"
          desc="Night shift yield is 15% lower than morning. Review lighting and supervisor presence."
        />
      </div>
      <button className="w-full py-3 bg-slate-900 border border-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all">
        Disseminate Orders
      </button>
    </div>
  );
}

function ActionItem({ title, priority, desc }: any) {
  return (
    <div className="p-4 bg-slate-950 border border-slate-900 space-y-2 group hover:border-slate-800 transition-colors">
      <div className="flex justify-between items-center">
        <span className="text-[11px] font-black uppercase tracking-tight text-slate-300">{title}</span>
        <span className={`text-[8px] px-1.5 py-0.5 rounded-none uppercase font-black border ${priority === 'High'
          ? 'bg-rose-500/5 text-rose-500 border-rose-500/20'
          : 'bg-amber-500/5 text-amber-500 border-amber-500/20'
          }`}>
          {priority}
        </span>
      </div>
      <p className="text-[10px] text-slate-500 leading-relaxed font-medium italic opacity-70 group-hover:opacity-100 transition-opacity">{desc}</p>
    </div>
  );
}
