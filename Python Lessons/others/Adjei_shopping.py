import os
os.system("cls")

# task 1
shopping_list = []

items = input("Enter the groceries you want to buy (Kindly seperate each item with a comma): ").lower()

print("---- Items you want to buy ----")
print(items)
print()
items = items.replace(" ", "").split(",")

for i in items:
  shopping_list.append(i)

print(shopping_list)
print()

print(f"The first item in your shopping list: {shopping_list[0]}")
print(f"The last item in your shopping list: {shopping_list[-1]}")
print()

# task 2

new_item = input("Enter a new item: ").lower().strip()
shopping_list.insert(1, new_item) # add new item to the shopping list

essentials = ["bread", "rice", "eggs", "milk", "honey"]

shopping_list.extend(essentials) # form new list by adding essentials to shopping list
print(f"The new shopping list: {shopping_list}")

print()
unwanted_item = input("Enter an item to be removed from the shopping list: ").lower().strip()
print()

try:
  shopping_list.remove(unwanted_item)
  print(f"{unwanted_item} was removed from the shopping list")
except: 
  print(f"{unwanted_item} is not in the shopping list")
finally:
  print(f"Shopping list: {shopping_list}")
  
# Remove the last item and print it
try:
  last_item = shopping_list.pop()
  print(f"The last item, {last_item} was removed")
except:
  print(f"Unable to remove last item.")
finally:
  print(f"Shopping list: {shopping_list}")

# Remove the first item and print it
try:
  first_item = shopping_list.pop(0)
  print(f"The first item, {first_item} was removed")
except:
  print(f"Unable to remove first item.")
finally:
  print(f"Shopping list: {shopping_list}")
  
# Use the del statement to delete the third item
try:
  del shopping_list[2]
  print("The third item is deleted successfully!")
except:
  print(f"Unable to remove third item.")
finally:
  print(f"Shopping list: {shopping_list}")
  print()

# Print the first three shopping items using the slicing
print(f"The first three shopping items are: {shopping_list[0:3]}")
print()

# task 3

# Print items in list by numbering them
for i in range(len(shopping_list)):
  print(f"{i + 1}. {shopping_list[i]}")
print()

# Ask user to add item if yes or quit and print shopping list if response is no
while True:
  response = input("Do you want to add another item? (yes/no): ").lower()
  
  if response == "yes":
    item_name = input("Enter the item you want to add: ")
    shopping_list.append(item_name)
    continue
  elif response == "no":
    break
  else:
    print("Please enter yes or no")
    continue

print()
print("---- Shopping Items ----")
for i in range(len(shopping_list)):
  print(f"{i + 1}. {shopping_list[i]}")
  
# Check if the shopping list is empty or indicate the number of items in the list

if len(shopping_list) == 0:
  print("Your Shopping list is currently empty")
else:
  print(f"You have {len(shopping_list)} items in your shopping list.")

# Search for an item in the shopping list

searched_item = input("Enter an item name to search for it: ")

if searched_item in shopping_list:
  print(f"Your item, {searched_item} was found in the shopping list")
else:
  print(f"Your item, {searched_item} was not found in the shopping list")

print()