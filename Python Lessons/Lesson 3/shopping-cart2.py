# Shopping cart program.

print()
print("Welcome to The Shopping cart Program!")
print()

foods = []
prices = []
total = 0

while True:
  food = input("Enter a food to buy! (Enter q to quit:) ").lower()
  if food == "q":
    break
  else:
    price = float(input(f"Enter the price of the {food}: $ "))
    foods.append(food)
    prices.append(price)

print()
print("------- YOUR CART -------")

for food in foods:
  print(food, end=" ")

for price in prices:
  total += price
  

print()
print(f"Total is: $ {total:,.2f}")

print(end="\n")
print("THANK YOU FOR SHOPPING")
print()