def generate_recommendations(employee_data: dict):
    suggestions = []
    if employee_data.get("attendance_rate", 100) < 90:
        suggestions.append("Improve attendance consistency")
    if employee_data.get("performance_score", 0) < 3:
        suggestions.append("Focus on skill development")
    return {
        "employee_id": employee_data.get("id"),
        "suggestions": suggestions,
        "confidence_score": 0.85
    }
