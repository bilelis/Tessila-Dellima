"use client";

import { StationDefectSummary } from '@/types';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';

export function StationAnalysis({ data }: { data: StationDefectSummary[] }) {
    const chartData = [...data].sort((a, b) => b.total_defective - a.total_defective).slice(0, 5);

    return (
        <div className="bg-slate-900/20 border border-slate-900 p-6 h-[400px]">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2">
                    <div className="w-1 h-3 bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]" />
                    Station Bottleneck Audit
                </span>
                <span className="text-[8px] opacity-40">SORT_DESC // DEFECT_VOL</span>
            </h3>
            <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ left: -10, right: 20 }}>
                        <CartesianGrid strokeDasharray="2 4" stroke="#1e293b" horizontal={false} />
                        <XAxis
                            type="number"
                            stroke="#475569"
                            fontSize={10}
                            tickLine={false}
                            axisLine={false}
                            fontFamily="var(--font-geist-mono)"
                        />
                        <YAxis
                            dataKey="station"
                            type="category"
                            stroke="#94a3b8"
                            fontSize={11}
                            tickLine={false}
                            axisLine={false}
                            fontWeight={900}
                            tick={{ fill: '#64748b' }}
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
                            itemStyle={{ color: '#f43f5e', fontWeight: 900 }}
                            cursor={{ fill: 'rgba(244, 63, 94, 0.05)' }}
                        />
                        <Bar dataKey="total_defective" radius={0} barSize={16}>
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={index === 0 ? "#f43f5e" : "#e11d48"}
                                    fillOpacity={0.8 - (index * 0.1)}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 flex justify-between items-center text-[8px] font-black text-slate-700 tracking-[.3em] uppercase">
                <span>Core Analytics // Source: T-Stream</span>
                <span>Latency: 12ms</span>
            </div>
        </div>
    );
}
