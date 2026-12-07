# SeatCheck spreadsheet implementation

This is a local LibreOffice Calc Community Edition workbook (`SeatCheck.xlsx`), using only fictional rows. The sheet's five columns expose the same request code, seats requested, seats available, expected output, and formula output. The last column checks code length/type, integer ranges, repeated codes in earlier rows, then capacity. Formulas and sample inputs are visible in the exported workbook.

LibreOffice Calc was available locally as a free community edition; no account or paid feature was used. The workbook is portable as XLSX and can be opened offline. It is not a hosted form, shared atomic inventory, or protected multi-user reservation system. Users who edit input rows can alter the example ledger; protect formulas and use a server-side authoritative inventory before any production use. The `.xlsx` export is the implementation artifact. Screenshot evidence is stored in `evidence/lowcode-calc.png`.
