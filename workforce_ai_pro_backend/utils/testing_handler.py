def run_test_case(module_name: str, test_case: str, expected, actual):
    passed = expected == actual
    return {
        "module_name": module_name,
        "test_case": test_case,
        "passed": passed
    }
