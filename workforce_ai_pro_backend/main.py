from fastapi import FastAPI
from routers import (
    auth, employees, departments, attendance,
    leaves, payroll, notifications, chat,
    documents, dashboard, datasets, predictions, risk_monitor, forecasting,
    analytics, intervention, smart_alerts, monitoring,
    # ✅ Phase 3 Routers
    reports, audits, workflows, performance,
    recommendations, search_filters, uiux, rbac,
    stability, optimization, testing, integration
)
from database import Base, engine
from models import (
    chat as chat_model, payroll as payroll_model, employee, department,
    attendance as attendance_model,
    leave, notification, document, user
)

from fastapi.middleware.cors import CORSMiddleware

# ✅ Create tables if not exist
Base.metadata.create_all(bind=engine)

# ✅ FastAPI App
app = FastAPI(title="WorkForce AI Pro Backend", version="1.0.0")

# ✅ Add CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Register Routers (Phase 1 & Phase 2)
app.include_router(auth.router, prefix="/api")
app.include_router(employees.router, prefix="/api")
app.include_router(departments.router, prefix="/api")
app.include_router(attendance.router, prefix="/api")
app.include_router(leaves.router, prefix="/api")
app.include_router(payroll.router, prefix="/api")
app.include_router(notifications.router, prefix="/api")
app.include_router(chat.router, prefix="/api")
app.include_router(documents.router, prefix="/api")
app.include_router(dashboard.router, prefix="/api")

app.include_router(datasets.router, prefix="/api")
app.include_router(predictions.router, prefix="/api")
app.include_router(risk_monitor.router, prefix="/api")
app.include_router(forecasting.router, prefix="/api")
app.include_router(analytics.router, prefix="/api")
app.include_router(intervention.router, prefix="/api")
app.include_router(smart_alerts.router, prefix="/api")
app.include_router(monitoring.router, prefix="/api")

# ✅ Register Routers (Phase 3)
app.include_router(reports.router, prefix="/api")              # Module 19
app.include_router(audits.router, prefix="/api")           # Module 20
app.include_router(workflows.router, prefix="/api")             # Module 21
app.include_router(performance.router, prefix="/api")  # Module 22
app.include_router(recommendations.router, prefix="/api")      # Module 23
app.include_router(search_filters.router, prefix="/api")       # Module 24
app.include_router(uiux.router, prefix="/api")                 # Module 25
app.include_router(rbac.router, prefix="/api")                 # Module 26
app.include_router(stability.router, prefix="/api")            # Module 27
app.include_router(optimization.router, prefix="/api")         # Module 28
app.include_router(testing.router, prefix="/api")              # Module 29
app.include_router(integration.router, prefix="/api")          # Module 30


@app.get("/")
def root():
    return {"message": "WorkForce AI Pro Backend is running!"}
