"use client";

import { useState, useMemo } from 'react';
import { Settings, DollarSign, Zap, AlertTriangle, Cpu } from 'lucide-react';

export function WhatIfSimulator() {
    const [rpm, setRpm] = useState(1200);
    const [hours, setHours] = useState(24);

    const results = useMemo(() => {
        const baseRpm = 1200;
        const baseDefectRate = 0.044;
        const unitsPerHourAtBase = 40;

        const throughputFactor = rpm / baseRpm;
        const totalProduction = Math.round(unitsPerHourAtBase * throughputFactor * hours);

        const stressFactor = Math.pow(throughputFactor, 3.2);
        const predictedDefectRate = baseDefectRate * stressFactor;
        const rejectedUnits = Math.round(totalProduction * predictedDefectRate);
        const salableUnits = totalProduction - rejectedUnits;

        const revenuePerUnit = 45;
        const rawCostPerUnit = 12;
        const wasteCostPerUnit = 25;

        const grossRevenue = salableUnits * revenuePerUnit;
        const totalCost = (totalProduction * rawCostPerUnit) + (rejectedUnits * wasteCostPerUnit) + (hours * 150); // Added labor overhead
        const netProfit = grossRevenue - totalCost;

        return {
            totalProduction,
            rejectedUnits,
            defectRate: (predictedDefectRate * 100).toFixed(1),
            netProfit: Math.round(netProfit),
            isOptimal: rpm <= 1450
        };
    }, [rpm, hours]);

    return (
        <div className="bg-slate-900/20 border border-slate-900 border-t-2 border-t-amber-500 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-5">
                <Cpu className="w-12 h-12" />
            </div>

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2">
                        <Settings className="w-3 h-3 animate-spin-slow" />
                        Predictive Engine // v4.0
                    </h3>
                    <p className="text-[9px] text-slate-500 font-bold uppercase mt-1 tracking-widest opacity-60">Modeling RPM impact on structural yield</p>
                </div>
                <div className="text-right">
                    <span className="text-[8px] font-black bg-slate-950 px-2 py-0.5 border border-slate-800 text-slate-500">SIM_RUNTIME: 14ms</span>
                </div>
            </div>

            <div className="space-y-10">
                {/* RPM Control */}
                <div className="space-y-4">
                    <div className="flex justify-between items-end">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Velocity Target (RPM)</span>
                        <div className="flex flex-col items-end">
                            <span className="text-2xl font-black text-slate-100 tabular-nums leading-none">{rpm}</span>
                            <span className="text-[8px] font-black text-amber-500 uppercase tracking-tighter">Current Limit: 1800</span>
                        </div>
                    </div>
                    <div className="relative h-6 flex items-center">
                        <input
                            type="range"
                            min="1000"
                            max="2000"
                            step="10"
                            value={rpm}
                            onChange={(e) => setRpm(parseInt(e.target.value))}
                            className="w-full h-1 bg-slate-800 rounded-none appearance-none cursor-crosshair accent-amber-500"
                        />
                    </div>
                    <div className="flex justify-between text-[8px] font-black text-slate-600 px-1 uppercase tracking-tighter">
                        <span>Min [1k]</span>
                        <span>Nominal [1.2k]</span>
                        <span className="text-amber-500/50">Stress [1.5k]</span>
                        <span className="text-rose-500/70">Danger [1.8k+]</span>
                    </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-950 p-4 border border-slate-900">
                        <div className="flex items-center gap-2 mb-2">
                            <Zap className="w-3 h-3 text-emerald-500" />
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Est. Yield</span>
                        </div>
                        <div className="text-2xl font-black text-slate-100 tabular-nums">
                            {(results.totalProduction - results.rejectedUnits).toLocaleString()}
                        </div>
                        <div className="text-[8px] font-bold text-slate-600 uppercase mt-1">Units per {hours}h</div>
                    </div>

                    <div className={`p-4 border ${parseFloat(results.defectRate) > 10 ? 'bg-rose-500/5 border-rose-500/30' : 'bg-slate-950 border-slate-900'}`}>
                        <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className={`w-3 h-3 ${parseFloat(results.defectRate) > 10 ? 'text-rose-500' : 'text-slate-500'}`} />
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Defect Risk</span>
                        </div>
                        <div className={`text-2xl font-black tabular-nums ${parseFloat(results.defectRate) > 10 ? 'text-rose-500' : 'text-slate-100'}`}>
                            {results.defectRate}%
                        </div>
                        <div className="text-[8px] font-bold text-slate-600 uppercase mt-1">Predictive Drift</div>
                    </div>
                </div>

                {/* Profit Result */}
                <div className="pt-6 border-t border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Net Revenue Estimate</span>
                            <span className="text-[8px] text-slate-600 font-bold uppercase italic mt-0.5">Adjusted for overhead & waste</span>
                        </div>
                        <div className={`text-3xl font-black tabular-nums transition-colors duration-500 ${results.netProfit < 0 ? 'text-rose-500' : 'text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.1)]'}`}>
                            {results.netProfit.toLocaleString()}
                            <span className="text-xs font-black ml-1.5 opacity-40">TND</span>
                        </div>
                    </div>

                    {parseFloat(results.defectRate) > 10 && (
                        <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 flex gap-3 items-start animate-in fade-in slide-in-from-top-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <p className="text-[10px] font-black leading-tight uppercase tracking-tight">
                                Profitability Threshold Exceeded: Reduced velocity recommended to stabilize material drift.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
