from sqlalchemy.orm import Session
from models.testing import TestResult
from datetime import datetime

def create_result(db: Session, result):
    new_result = TestResult(
        module_name=result.module_name,
        test_case=result.test_case,
        passed=result.passed,
        executed_at=datetime.utcnow()
    )
    db.add(new_result)
    db.commit()
    db.refresh(new_result)
    return new_result

def get_all_results(db: Session):
    return db.query(TestResult).all()
