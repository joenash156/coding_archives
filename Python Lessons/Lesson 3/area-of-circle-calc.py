from math import *
# Calculator to calculate the area of a circle.

print()
print("Welcome to Area of circle calculator!")
print()
radius = float(input("Enter the radius: "))
area = round(pi * pow(radius, 2), 2)

print(f"The area of the circle with radius, {radius}cm is {area}cm²")
print()