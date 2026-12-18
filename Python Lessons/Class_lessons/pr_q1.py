import os
import time
os.system("cls")
# Vote and drive right checker

print()
# Take user's age
age = input("Enter your age: ")

# Check if the user did not enter an alphabetic character or negative number
if age.isalpha() or int(age) < 0:
    print("Invalid input. Please enter a valid age.")
else:
    age = int(age)
    print()
    time.sleep(1)
    print(f"Your are {age} years old")
    print()
    print("Checking eligibility for voting and driving...")
    time.sleep(2)
    print()
    match age:
        case age if age < 16:
            print("You are not eligible to vote or drive.")
        case age if age >= 16 and age < 18:
            print("You are eligible to drive but not to vote.")
        case _:
            print("You are eligible to vote and drive.")

print()
print("Thank you for using the eligibility checker!")
print()