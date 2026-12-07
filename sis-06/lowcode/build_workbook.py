from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

wb = Workbook()
ws = wb.active
ws.title = 'SeatCheck'
ws.append(['SeatCheck — fictional demo only', '', '', '', ''])
ws.append(['Request code (1–8 chars)', 'Seats requested (1–4)', 'Seats available (0–4)', 'Expected result', 'Formula result'])
rows = [
    ('REQ01',2,4,'Accepted'),('REQ02',1,1,'Accepted'),('REQ03',4,4,'Accepted'),
    ('REQ04',4,3,'Not enough seats'),('REQ05',0,4,'Choose 1–4 seats'),
    ('TOOLONG09',1,4,'Invalid request code'),('REQ07',1,4,'Accepted'),('REQ07',1,4,'Duplicate request'),
    ('REQ08',1,'not-a-number','Invalid capacity')]
for idx, row in enumerate(rows, start=3):
    ws.append([*row[:3], row[3], None])
    prior = f'$A$3:A{idx-1}' if idx > 3 else '$A$1:A2'
    formula = (f'=IF(OR(NOT(ISTEXT(A{idx})),LEN(TRIM(A{idx}))<1,LEN(TRIM(A{idx}))>8),"Invalid request code",'
               f'IF(NOT(ISNUMBER(B{idx})),"Choose 1–4 seats",IF(OR(B{idx}<>INT(B{idx}),B{idx}<1,B{idx}>4),"Choose 1–4 seats",'
               f'IF(NOT(ISNUMBER(C{idx})),"Invalid capacity",IF(OR(C{idx}<>INT(C{idx}),C{idx}<0,C{idx}>4),"Invalid capacity",'
               f'IF(COUNTIF({prior},A{idx})>0,"Duplicate request",IF(B{idx}>C{idx},"Not enough seats","Accepted")))))))')
    ws.cell(idx,5,formula)
ws.merge_cells('A1:E1')
ws['A1'].font = Font(size=16,bold=True,color='FFFFFF')
ws['A1'].fill = PatternFill('solid',fgColor='173B70')
for cell in ws[2]:
    cell.font = Font(bold=True,color='FFFFFF'); cell.fill = PatternFill('solid',fgColor='2864A0'); cell.alignment=Alignment(wrap_text=True)
for col, width in enumerate([28,24,25,28,32],1): ws.column_dimensions[get_column_letter(col)].width=width
ws.freeze_panes='A3'; ws.auto_filter.ref=f'A2:E{ws.max_row}'
ws.sheet_properties.pageSetUpPr.fitToPage = True
ws.page_setup.orientation = 'landscape'; ws.page_setup.paperSize = ws.PAPERSIZE_A4
ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 1
ws.print_area = f'A1:E{ws.max_row}'
ws['A14']='All values are fictional sample inputs. Results use formulas; rows after earlier entries detect duplicates.'
ws.merge_cells('A14:E14'); ws['A14'].alignment=Alignment(wrap_text=True)
ws.row_dimensions[2].height=36
for r in range(3,ws.max_row+1):
    ws.cell(r,5).number_format='@'
# Keep formulas recalculated when opened in Calc/Excel.
wb.calculation.fullCalcOnLoad = True
wb.calculation.forceFullCalc = True
wb.save('SeatCheck.xlsx')
