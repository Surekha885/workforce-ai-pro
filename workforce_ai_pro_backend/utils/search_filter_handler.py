def apply_filters(data: list[dict], filters: dict):
    results = data
    for key, value in filters.items():
        results = [item for item in results if item.get(key) == value]
    return results
