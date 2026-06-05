import pandas as pd
from fpdf import FPDF

def export_to_excel(data: list[dict], filename: str):
    df = pd.DataFrame(data)
    df.to_excel(filename, index=False)
    return filename

def export_to_pdf(data: list[dict], filename: str):
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)
    for row in data:
        pdf.cell(200, 10, txt=str(row), ln=True)
    pdf.output(filename)
    return filename
