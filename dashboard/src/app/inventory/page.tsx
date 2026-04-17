import { getInventoryData } from "@/lib/data";
import { Package, MapPin, AlertCircle, CheckCircle2 } from "lucide-react";

export default async function InventoryPage() {
    const data = await getInventoryData();

    return (
        <div className="bg-grid-hud min-h-screen">
            <div className="p-4 lg:p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-700">
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
                    <div>
                        <h1 className="text-3xl font-black tracking-tighter flex items-center gap-3">
                            STOCK & BATCH REPOSITORY
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-none border border-emerald-500/20 font-black uppercase tracking-[0.2em]">Live Inventory</span>
                        </h1>
                        <p className="text-slate-500 mt-1 font-bold text-xs uppercase tracking-widest opacity-60">Logistics // Batch Allocation & Storage Status</p>
                    </div>
                    <div className="flex gap-4">
                        <InventoryMetric label="TOTAL UNITS" value={data.totalUnits.toLocaleString()} icon={Package} />
                        <InventoryMetric label="STATIONS" value={data.stationCount.toString()} icon={MapPin} />
                    </div>
                </header>

                {/* Station Overview Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {data.stations.map((station) => (
                        <div key={station.name} className="p-6 bg-slate-900/20 border border-slate-900 relative group overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 -rotate-45 translate-x-8 -translate-y-8 group-hover:bg-emerald-500/10 transition-colors" />

                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-xl font-black tracking-tighter text-slate-100">{station.name}</h3>
                                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest leading-none mt-1">Allocation Zone</p>
                                </div>
                                <div className={`p-1.5 rounded-none ${station.status === 'CRITICAL' ? 'bg-rose-500/20 text-rose-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
                                    {station.status === 'CRITICAL' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                                        <span>Stock Levels</span>
                                        <span>{station.fillPercentage}%</span>
                                    </div>
                                    <div className="h-1 bg-slate-800 rounded-none overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-1000 ${station.fillPercentage > 85 ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                                                }`}
                                            style={{ width: `${station.fillPercentage}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-slate-950/50 border border-slate-900">
                                        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Pass Units</p>
                                        <p className="text-sm font-black text-slate-200">{station.passUnits.toLocaleString()}</p>
                                    </div>
                                    <div className="p-3 bg-slate-950/50 border border-slate-900">
                                        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Defective</p>
                                        <p className="text-sm font-black text-rose-500">{station.defectiveUnits.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            <button className="mt-6 w-full py-2 bg-slate-900 border border-slate-800 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-emerald-400 hover:border-emerald-500/30 transition-all">
                                Audit Batch Log
                            </button>
                        </div>
                    ))}
                </div>

                {/* Bottom Insight Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 p-6 bg-slate-900/40 border border-slate-900 rounded-none">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6">Quality Outliers // Station Specific</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-800">
                                        <th className="py-3 text-[10px] font-black text-slate-600 uppercase tracking-widest">Station</th>
                                        <th className="py-3 text-[10px) font-black text-slate-600 uppercase tracking-widest">Primary Defect</th>
                                        <th className="py-3 text-[10px] font-black text-slate-600 uppercase tracking-widest">Impact Rate</th>
                                        <th className="py-3 text-[10px] font-black text-slate-600 uppercase tracking-widest text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-900">
                                    {data.qualityOutliers.map((outlier) => (
                                        <tr key={outlier.station} className="group hover:bg-slate-900/40 transition-colors">
                                            <td className="py-4 font-black text-xs text-slate-300">{outlier.station}</td>
                                            <td className="py-4">
                                                <span className="px-2 py-0.5 bg-rose-500/10 text-rose-500 text-[9px] font-black border border-rose-500/20 rounded-none">
                                                    {outlier.defectType}
                                                </span>
                                            </td>
                                            <td className="py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-12 h-1 bg-slate-800 overflow-hidden rounded-none">
                                                        <div className="h-full bg-rose-500" style={{ width: `${outlier.rate}%` }} />
                                                    </div>
                                                    <span className="text-[10px] font-black text-slate-500">{outlier.rate}%</span>
                                                </div>
                                            </td>
                                            <td className="py-4 text-right">
                                                <button className="text-[9px] font-black text-emerald-500 hover:text-emerald-400 uppercase tracking-widest transition-colors">
                                                    Initiate Review
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="p-6 bg-slate-900/10 border border-slate-900 rounded-none flex flex-col">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6">Storage Integrity</h3>
                        <div className="flex-1 flex flex-col justify-center items-center text-center space-y-4">
                            <div className="relative w-32 h-32 flex items-center justify-center">
                                <svg className="w-full h-full -rotate-90">
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="58"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        className="text-slate-900"
                                    />
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="58"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        strokeDasharray={364}
                                        strokeDashoffset={364 * (1 - data.globalStorageScore / 100)}
                                        className="text-emerald-500"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-black text-slate-100">{data.globalStorageScore}%</span>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-black text-emerald-500 uppercase tracking-widest">Optimal</p>
                                <p className="text-[10px] text-slate-500 font-bold max-w-[150px] leading-tight mt-2 italic uppercase">
                                    Climate rotation parameters active.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InventoryMetric({ label, value, icon: Icon }: any) {
    return (
        <div className="flex items-center gap-4 px-6 py-3 bg-slate-900/20 border border-slate-900 rounded-sm">
            <div className="w-10 h-10 bg-slate-950 border border-slate-800 flex items-center justify-center">
                <Icon className="w-5 h-5 text-slate-500" />
            </div>
            <div className="text-right">
                <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] leading-none mb-1">{label}</p>
                <p className="text-xl font-black text-slate-200 tracking-tighter tabular-nums">{value}</p>
            </div>
        </div>
    );
}
