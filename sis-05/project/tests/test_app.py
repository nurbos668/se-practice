import math
import unittest

from app import calculate_share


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


if __name__ == "__main__":
    unittest.main()
