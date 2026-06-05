def get_ui_state(component: str, state: str):
    return {
        "component": component,
        "state": state
    }

def reusable_table(data: list[dict]):
    return {"rows": len(data), "columns": list(data[0].keys()) if data else []}
