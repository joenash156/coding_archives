from math import *
# Calculate for the hypotenus of a right-angle triangle.

print()
print("Welcome! Calculate the hypotenus of a right-angle triangle")
print()

oposite = float(input("Enter the oposite: "))
adjacent = float(input("Enter the adjacent: "))
hypotenus = sqrt(pow(oposite, 2) + pow(adjacent, 2))

print(f"The hypotenus is {round(hypotenus, 2)}cm")
print()