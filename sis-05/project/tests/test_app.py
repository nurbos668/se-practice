import math
import io
import unittest
from contextlib import redirect_stdout
from unittest.mock import patch

from app import calculate_share, main


class TestSplitSimple(unittest.TestCase):
    def test_AC1_even_split(self):
        self.assertEqual(calculate_share(100.0, 4), 25.0)

    def test_AC2_zero_total_is_allowed(self):
        self.assertEqual(calculate_share(0.0, 2), 0.0)

    def test_R1_zero_people_rejected(self):
        with self.assertRaises(ValueError):
            calculate_share(100.0, 0)

    def test_R1_fractional_people_rejected(self):
        with self.assertRaises(ValueError):
            calculate_share(100.0, 2.5)

    def test_R2_negative_total_rejected(self):
        with self.assertRaises(ValueError):
            calculate_share(-10.0, 2)

    def test_R2_non_finite_total_rejected(self):
        with self.assertRaises(ValueError):
            calculate_share(math.nan, 2)

    def test_R2_oversized_integer_total_rejected(self):
        with self.assertRaises(ValueError):
            calculate_share(10**10000, 2)

    def test_AC5_bad_text_shows_error_without_traceback(self):
        output = io.StringIO()
        with patch("builtins.input", side_effect=["not-a-number", "2"]):
            with redirect_stdout(output):
                main()
        self.assertIn("Invalid input:", output.getvalue())


if __name__ == "__main__":
    unittest.main()
