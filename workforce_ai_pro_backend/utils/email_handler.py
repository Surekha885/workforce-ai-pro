import smtplib
from email.mime.text import MIMEText
from config import SMTP_SERVER, SMTP_PORT, SMTP_USER, SMTP_PASSWORD

def send_reset_email(to_email: str, token: str):
    subject = "Password Reset Request"
    body = f"Use this token to reset your password: {token}"

    msg = MIMEText(body)
    msg["Subject"] = subject
    msg["From"] = SMTP_USER
    msg["To"] = to_email

    try:
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASSWORD)
            server.sendmail(SMTP_USER, to_email, msg.as_string())
        return {"message": "Email sent successfully"}
    except Exception as e:
        return {"error": str(e)}

def send_risk_alert(employee_name: str, risk_level: float):
    """
    Sends a simple risk alert notification.
    Later you can extend this to send real emails.
    """
    print(f"⚠️ ALERT: {employee_name} has high risk level {risk_level}%")

    # Example: integrate with your existing email system
    # send_email(
    #     to="admin@company.com",
    #     subject=f"High Risk Alert: {employee_name}",
    #     body=f"{employee_name} has reached a risk level of {risk_level}%."
    # )
