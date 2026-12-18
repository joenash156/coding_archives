# Function to show the state of the shopping list
def is_shopping_list_empty(shopping_list:list):
  return len(shopping_list) == 0

# Function to add an item to the shopping list
def add_item(item, shopping_list:list):
  try:
    shopping_list.append(item)
    return shopping_list
  except Exception as e:
    print(e)

# Function to remove an item from the shopping list by name
def remove_item_by_name(item, shopping_list:list):
  if not is_shopping_list_empty(shopping_list):
    try:
      shopping_list.remove(item)
    except Exception as e:
      print(e)
      print(f"The item, {item} might not be in the list to be removed. Please check and try again")
    finally:
      return shopping_list
  else:
    print("Your shopping list is empty")

# Function to extend the shopping list
def extend_shopping_list(new_list:list, shopping_list:list):
  if len(new_list) == 0:
    print("Your new list is empty. Shopping list cannot be extended")

  else:
    shopping_list.extend(new_list) 
  return shopping_list

# Function to delete an item from the shopping list by index
def delete_item_by_index(index:int, shopping_list:list):
  if not is_shopping_list_empty(shopping_list):
    try:
      shopping_list.pop(index)
      print(f"Item number {index + 1} is removed from the shopping list")
    except Exception as e:
      print(e)
      print(f"The item of the index, {index} might not be in the shopping list")
    finally:
      return shopping_list
  else:
    print("Your shopping list is empty")

# Function to delete an item from the shopping list by index
def delete_print_item(index:int, shopping_list:list):
  if not is_shopping_list_empty(shopping_list):
    try:
      deleted_item = shopping_list.pop(index)
      print(f"{deleted_item} is deleted from the shopping list")
    except Exception as e:
      print(e)
      print(f"The item of the index, {index} might not be in the shopping list")
    finally:
      return shopping_list
  else:
    print("Your shopping list is empty")
    
# Function to print the first X items in the list.
def sub_shopping_list(starting_index:int, ending_index:int, shopping_list:list):
  if not is_shopping_list_empty(shopping_list):
    for i in shopping_list[starting_index : ending_index]:
      print("---- Items ----")
      print(i)
  else:
    print("Your shopping list is empty")

# Function to print the individual items in the shopping list.
def print_shopping_list_items(shopping_list:list):
  if not is_shopping_list_empty(shopping_list):
    for i in shopping_list:
      print("---- Items in the shopping list ----")
      print(i)
  else:
    print("Your shopping list is empty")  
  
# Function to insert an item in a specific position in the shopping list.
def insert_item(index:int, item:str, shopping_list:list):
  shopping_list.insert(index, item)
  return shopping_list 

# Function to count the number of items in the shopping list.
def total_items(shopping_list:list):
  return len(shopping_list)