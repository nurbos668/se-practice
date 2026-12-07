"""Split one fictional expense evenly among a group."""


def calculate_share(total, people):
    """Return the amount each person pays."""
    return total / people


def main():
    total = float(input("Total amount: "))
    people = int(input("Number of people: "))
    print(f"Each person pays: {calculate_share(total, people):.2f}")


if __name__ == "__main__":
    main()
