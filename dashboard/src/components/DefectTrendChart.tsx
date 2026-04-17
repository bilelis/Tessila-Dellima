"use client";

import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import { WeeklyDefectSummary } from '@/types';

export function DefectTrendChart({ data }: { data: WeeklyDefectSummary[] }) {
    const chartData = data.map(d => ({
        name: `W${d.week}`,
        rate: Number((d.defect_rate * 100).toFixed(2))
    }));

    return (
        <div className="bg-slate-900/20 border border-slate-900 p-6 h-[400px]">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2">
                    <div className="w-1 h-3 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                    Strategic Yield Variance // Weekly
                </span>
                <span className="text-[8px] opacity-40">METRIC: DEFECT_PERCENTAGE</span>
            </h3>
            <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 6" stroke="#1e293b" vertical={false} />
                        <XAxis
                            dataKey="name"
                            stroke="#475569"
                            fontSize={10}
                            tickLine={false}
                            axisLine={false}
                            fontFamily="var(--font-geist-mono)"
                        />
                        <YAxis
                            stroke="#475569"
                            fontSize={10}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value}%`}
                            fontFamily="var(--font-geist-mono)"
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#020617',
                                border: '1px solid #1e293b',
                                borderRadius: '0px',
                                fontSize: '10px',
                                fontFamily: 'var(--font-geist-mono)',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                            }}
                            itemStyle={{ color: '#10b981', fontWeight: 900 }}
                        />
                        <Area
                            type="stepAfter"
                            dataKey="rate"
                            stroke="#10b981"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorRate)"
                            animationDuration={2500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-between items-center text-[8px] font-black text-slate-700 tracking-[.3em] uppercase">
                <span>Phase Analysis // v2.0-PRO</span>
                <span>Active Tracking: ON</span>
            </div>
        </div>
    );
}
