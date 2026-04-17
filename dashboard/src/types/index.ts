export interface ProductionLog {
    date: string;
    day: number;
    shift: 'Morning' | 'Afternoon' | 'Night';
    units_produced: number;
    units_rejected: number;
    defect_rate: number;
}

export interface WeeklyDefectSummary {
    week: number;
    total_produced: number;
    total_rejected: number;
    defect_rate: number;
}

export interface ShiftPerformance {
    shift: string;
    avg_defect_rate: number;
    max_defect_rate: number;
    total_produced: number;
    total_rejected: number;
}

export interface StationDefectSummary {
    station: string;
    batch_count: number;
    total_defective: number;
    fail_count: number;
    rework_count: number;
    avg_defect_rate: number;
}

export interface SpeedPhasePerformance {
    phase: string;
    avg_defect_rate: number;
    total_produced: number;
    total_rejected: number;
}

export interface MachineEvent {
    event_id: string;
    timestamp: string;
    day: number;
    event_type: 'ALERT' | 'MAINTENANCE' | 'SPEED_CHANGE';
    station: string;
    notes: string;
}
