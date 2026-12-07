"""Split one fictional expense evenly among a group."""


def calculate_share(total, people):
    """Return the amount each person pays."""
    if isinstance(people, bool) or not isinstance(people, int) or people <= 0:
        raise ValueError("number of people must be a positive integer")
    return total / people


def main():
    try:
        total = float(input("Total amount: "))
        people = int(input("Number of people: "))
        share = calculate_share(total, people)
    except (ValueError, EOFError) as error:
        print(f"Invalid input: {error}")
        return
    print(f"Each person pays: {share:.2f}")


if __name__ == "__main__":
    main()
