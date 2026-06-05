import time

def profile_query(query_func, *args, **kwargs):
    start = time.time()
    result = query_func(*args, **kwargs)
    end = time.time()
    return {"execution_time": end - start, "result": result}
