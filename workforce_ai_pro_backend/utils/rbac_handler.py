def check_access(role: str, required_role: str):
    roles_hierarchy = {"ADMIN": 4, "HR": 3, "MANAGER": 2, "EMPLOYEE": 1}
    return roles_hierarchy.get(role, 0) >= roles_hierarchy.get(required_role, 0)
