import pandas as pd

class AnalyticsHandler:
    def __init__(self, df: pd.DataFrame):
        """
        df: Pandas DataFrame with employee attrition data
        Required columns: ['employee_id', 'department', 'attrition']
        attrition: 1 = left company, 0 = retained
        """
        self.df = df

    def attrition_statistics(self) -> dict:
        total = len(self.df)
        attrition_count = self.df["attrition"].sum()
        rate = (attrition_count / total) * 100 if total > 0 else 0
        return {
            "total_employees": total,
            "attrition_count": int(attrition_count),
            "attrition_rate": round(rate, 2)
        }

    def turnover_by_department(self) -> dict:
        dept_stats = (
            self.df.groupby("department")["attrition"]
            .mean()
            .mul(100)
            .round(2)
            .to_dict()
        )
        return {"department_turnover": dept_stats}

    def employee_trend_report(self) -> dict:
        # Simple trend: attrition over time if 'month' column exists
        if "month" in self.df.columns:
            trend = (
                self.df.groupby("month")["attrition"]
                .mean()
                .mul(100)
                .round(2)
                .to_dict()
            )
            return {"monthly_trend": trend}
        return {"monthly_trend": "No time data available"}
