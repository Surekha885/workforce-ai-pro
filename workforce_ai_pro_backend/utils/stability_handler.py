def calculate_stability(total_employees: int, attrition_count: int):
    if total_employees == 0:
        return 0.0
    return ((total_employees - attrition_count) / total_employees) * 100
