# SplitSimple

A small command-line program that divides one fictional expense evenly among a group. It uses only Python's standard library and requires Python 3.10 or newer.

From this directory, run the automated tests, style check, and syntax check with:

```sh
python3 -m unittest discover -s tests -v
python3 lint.py
python3 -m compileall -q .
```

Run the interactive CLI with `python3 app.py`, then enter a numeric total and a whole number of people. There is no package installation or build step. This is a fictional learning demo, not a payment or billing system.
