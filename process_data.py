import csv
import io
import os

def clean_val(val):
    val = val.strip()
    if val == '' or val.lower() == 'null':
        return 'NULL'
    # Escape single quotes for SQL
    escaped = val.replace("'", "''")
    return f"'{escaped}'"

def clean_num(val):
    val = val.strip()
    if val == '' or val.lower() == 'null':
        return 'NULL'
    try:
        float(val)
        return val
    except ValueError:
        return 'NULL'

def process_production_log(file_path):
    sql = "INSERT INTO production_log (date, day, shift, operator_id, units_produced, units_rejected, defect_rate) VALUES\n"
    rows = []
    with open(file_path, 'r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            units_produced = int(row['units_produced']) if row['units_produced'] else 0
            units_rejected = int(row['units_rejected']) if row['units_rejected'] else 0
            day = int(row['day'])
            
            # Day 84 anomaly
            if day == 84 and units_produced == 1400 and units_rejected == 1400:
                continue
                
            defect_rate = row['defect_rate']
            if not defect_rate or defect_rate.strip() == '':
                if units_produced > 0:
                    defect_rate = str(round(units_rejected / units_produced, 4))
                else:
                    defect_rate = '0'
            
            rows.append(f"({clean_val(row['date'])}, {row['day']}, {clean_val(row['shift'])}, {clean_val(row['operator_id'])}, {units_produced}, {units_rejected}, {defect_rate})")
    
    return sql + ",\n".join(rows) + ";"

def process_inspection_report(file_path):
    sql = "INSERT INTO inspection_report (batch_id, date, day, station, defect_type, inspector_id, batch_outcome, units_in_batch, units_defective) VALUES\n"
    rows = []
    with open(file_path, 'r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            inspector_id = row['inspector_id'] if row['inspector_id'] and row['inspector_id'].strip() != '' else 'UNKNOWN'
            batch_outcome = row['batch_outcome'] if row['batch_outcome'] and row['batch_outcome'].strip() != '' else 'UNRECORDED'
            
            rows.append(f"({clean_val(row['batch_id'])}, {clean_val(row['date'])}, {row['day']}, {clean_val(row['station'])}, {clean_val(row['defect_type'])}, {clean_val(inspector_id)}, {clean_val(batch_outcome)}, {clean_num(row['units_in_batch'])}, {clean_num(row['units_defective'])})")
            
    return sql + ",\n".join(rows) + ";"

def process_machine_events(file_path):
    sql = "INSERT INTO machine_events (event_id, timestamp, day, event_type, station, operator_id, speed_before_rpm, speed_after_rpm, notes) VALUES\n"
    rows = []
    with open(file_path, 'r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            rows.append(f"({clean_val(row['event_id'])}, {clean_val(row['timestamp'])}, {row['day']}, {clean_val(row['event_type'])}, {clean_val(row['station'])}, {clean_val(row['operator_id'])}, {clean_num(row['speed_before_rpm'])}, {clean_num(row['speed_after_rpm'])}, {clean_val(row['notes'])})")
            
    return sql + ",\n".join(rows) + ";"

def process_cost_summary(file_path):
    sql = "INSERT INTO cost_summary (week, week_start, week_end, raw_material_cost_tnd, rework_labor_cost_tnd, waste_disposal_cost_tnd, overtime_expenditure_tnd, total_cost_tnd, notes) VALUES\n"
    rows = []
    with open(file_path, 'r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            rows.append(f"({row['week']}, {clean_val(row['week_start'])}, {clean_val(row['week_end'])}, {clean_num(row['raw_material_cost_tnd'])}, {clean_num(row['rework_labor_cost_tnd'])}, {clean_num(row['waste_disposal_cost_tnd'])}, {clean_num(row['overtime_expenditure_tnd'])}, {clean_num(row['total_cost_tnd'])}, {clean_val(row['notes'])})")
            
    return sql + ",\n".join(rows) + ";"

if __name__ == "__main__":
    base_dir = r"c:\Users\LOQ\Desktop\hackathon\data"
    output_file = r"c:\Users\LOQ\Desktop\hackathon\inserts.sql"
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(process_production_log(os.path.join(base_dir, "production_log.csv")))
        f.write("\n-- SPLIT --\n")
        f.write(process_inspection_report(os.path.join(base_dir, "inspection_report.csv")))
        f.write("\n-- SPLIT --\n")
        f.write(process_machine_events(os.path.join(base_dir, "machine_events.csv")))
        f.write("\n-- SPLIT --\n")
        f.write(process_cost_summary(os.path.join(base_dir, "cost_summary.csv")))
