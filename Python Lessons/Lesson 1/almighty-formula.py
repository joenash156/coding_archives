from math import *

# Almighty formula calcuator.

print()
print("Welcome to The Almighty Formula Calculator")
print()

# Declearing variables.
a = float(input("Enter a, the coefficient of x²: "))
b = float(input("Enter b, coefficient of x: "))
c = float(input("Enter c, the constant: "))
print()
print("The first value of x: ")
x = (-b + sqrt((b**2) - (4 * a * c))) / (2 * a)

print(f"The value for x is, {x:.4f}")
print()
print("The second value of x: ")
x = (-b - sqrt((b**2) - (4 * a * c))) / (2 * a)
print(f"The value for x is, {x:.4f}")
print()

# x = float(input("What do you want to find the square of? "))
# y = x **2
# print(f"The square of {x} is {y}")