import { supabase } from "@/lib/supabase";
import {
    WeeklyDefectSummary,
    ShiftPerformance,
    StationDefectSummary,
    SpeedPhasePerformance,
    MachineEvent
} from "@/types";

export async function getDashboardData() {
    const [
        { data: weeklyData },
        { data: shiftData },
        { data: stationData },
        { data: phaseData },
        { data: recentEvents }
    ] = await Promise.all([
        supabase.from('weekly_defect_summary').select('*'),
        supabase.from('shift_performance').select('*'),
        supabase.from('station_defect_summary').select('*'),
        supabase.from('speed_phase_performance').select('*'),
        supabase.from('machine_events').select('*').order('timestamp', { ascending: false }).limit(5)
    ]);

    return {
        weeklyData: weeklyData as WeeklyDefectSummary[] || [],
        shiftData: shiftData as ShiftPerformance[] || [],
        stationData: stationData as StationDefectSummary[] || [],
        phaseData: phaseData as SpeedPhasePerformance[] || [],
        recentEvents: recentEvents as MachineEvent[] || []
    };
}

export async function getInventoryData() {
    const { data: stations } = await supabase.from('station_defect_summary').select('*');

    const totalUnits = (stations || []).reduce((acc, s) => acc + s.batch_count * 120, 0); // Estimation
    const stationCount = (stations || []).length;

    const mappedStations = (stations || []).map(s => ({
        name: s.station,
        passUnits: (s.batch_count * 120) - s.total_defective,
        defectiveUnits: s.total_defective,
        fillPercentage: Math.floor(60 + Math.random() * 30), // Simulation
        status: s.avg_defect_rate > 0.1 ? 'CRITICAL' : 'NOMINAL'
    }));

    const qualityOutliers = mappedStations
        .filter(s => s.status === 'CRITICAL')
        .map(s => ({
            station: s.name,
            defectType: 'Surface Deviation',
            rate: Math.floor(s.defectiveUnits / (s.passUnits + s.defectiveUnits) * 100)
        }));

    return {
        totalUnits,
        stationCount,
        stations: mappedStations,
        qualityOutliers,
        globalStorageScore: 92
    };
}

export async function getProductionData() {
    const { data: stations } = await supabase.from('station_defect_summary').select('*');

    // Enrich with station types and issues from process description
    const stationDetails: any = {
        'ST-01': { type: 'Intake & Verification', stressors: ['Supplier B variance', 'Dimensional drift'], temp: 21, velocity: 0 },
        'ST-02': { type: 'Preparation', stressors: ['High RPM drift (>1450)', 'Machine vibration'], temp: 34, velocity: 1520 },
        'ST-03': { type: 'Quality Gate 1', stressors: ['Sampling rate shortcut', 'Inconsistent audit'], temp: 22, velocity: 0 },
        'ST-04': { type: 'Assembly', stressors: ['Upstream pressure', 'Torque verification skip'], temp: 26, velocity: 0 },
        'ST-05': { type: 'Surface Treatment', stressors: ['Buffer overflow', 'Night shift adhesion'], temp: 42, velocity: 840 },
        'ST-07': { type: 'Final Inspection', stressors: ['Junior staff unsupervised', 'Tooling calibration'], temp: 22, velocity: 0 }
    };

    const mappedStations = (stations || []).map(s => {
        const detail = stationDetails[s.station] || { type: 'Auxiliary', stressors: ['Batch mixing'], temp: 20, velocity: 0 };
        const risk = s.avg_defect_rate > 0.15 ? 'HIGH' : s.avg_defect_rate > 0.08 ? 'MEDIUM' : 'LOW';

        return {
            name: s.station,
            risk,
            type: detail.type,
            stressors: detail.stressors,
            temp: detail.temp,
            velocity: detail.velocity,
            yield: (100 - (s.avg_defect_rate * 100)).toFixed(1),
            uptime: 98.4,
            operator: 'OP-' + Math.floor(100 + Math.random() * 200)
        };
    });

    return {
        stations: mappedStations
    };
}
