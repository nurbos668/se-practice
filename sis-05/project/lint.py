"""Check project Python files for trailing whitespace, tabs and long lines."""
from pathlib import Path
import sys

ROOT = Path(__file__).parent
LIMIT = 100
errors = []
for path in sorted(ROOT.rglob("*.py")):
    if any(part.startswith(".") or part == "__pycache__" for part in path.parts):
        continue
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
        if line.rstrip(" \t") != line:
            errors.append(f"{path.relative_to(ROOT)}:{number}: trailing whitespace")
        if "\t" in line:
            errors.append(f"{path.relative_to(ROOT)}:{number}: tab character")
        if len(line) > LIMIT:
            errors.append(f"{path.relative_to(ROOT)}:{number}: line exceeds {LIMIT} characters")
if errors:
    print("\n".join(errors))
    sys.exit(1)
print("lint: PASS (Python files have no tabs, trailing whitespace or lines over 100 characters)")
