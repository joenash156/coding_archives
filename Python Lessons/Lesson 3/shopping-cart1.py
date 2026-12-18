from math import *
# Shopping Cart Program

item = input("What item would you like to but?: ")
price = float(input("What is the price?: "))
quantity = int(input("How many would you like?: "))
total = price * quantity
print()
print(f"You have bought {quantity} x {item}/s")
print(f"You total is: ${total}")
