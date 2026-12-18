import os
import time
os.system("cls")
# Number type checker

print()
# Take user's number
number = input("Enter a number: ")

# Check if the user did not enter an alphabetic character
if number.isalpha():
    print("Invalid input. Please enter a number.")
else:
    number = int(number)
    print()
    time.sleep(1)
    print(f"Your number is {number}")
    print()
    print("Checking number status...")
    time.sleep(2)
    print()
    # Check the number status using match-case
    match number:
        case number if number > 0 and number % 2 == 0:
            print(f"{number} is both a positive number and an even number.")
        case number if number < 0 and number % 2 == 0:
            print(f"{number} is even but not positive.")
        case number if number > 0 and number % 2 != 0:
            print(f"{number} is both a positive number and an odd number.")
        case number if number < 0 and number % 2 != 0:
            print(f"{number} is odd but not positive.")
        case _:
            print(f"{number} is zero, which is neither positive nor negative.")

print()
print("Thank you for using number status checker!")
print()