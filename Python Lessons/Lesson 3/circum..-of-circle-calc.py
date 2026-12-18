from math import *
# Circumference of a circle calculator.

print()
print("Welcome to Circumference of a circle calculator!")
print()
radius = float(input("Enter radius: "))
circumference = round(2 * pi * radius, 2)
print()
print(f"The circumference of the circle with radius, {radius}cm is {circumference}cm")
print()