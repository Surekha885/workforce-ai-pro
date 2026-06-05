def calculate_rating(scores: list[float]):
    if not scores:
        return 0.0
    return sum(scores) / len(scores)

def generate_review_summary(employee_id: int, rating: float, comments: str):
    return {
        "employee_id": employee_id,
        "rating": rating,
        "comments": comments
    }
