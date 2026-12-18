# task a
def is_shopping_list_empty(shopping_list:list):
  if len(shopping_list) == 0:
    return True
  else:
    return False

# task b  
def add_item(item_name:str, shopping_list:list):
  shopping_list.append(item_name)
  return shopping_list

# task c
def remove_item_by_name(item_name:str, shopping_list:list):
  # check if list in empty
  if not is_shopping_list_empty(shopping_list):
    shopping_list.remove(item_name)
    return shopping_list
  else:
    print("The list is empty")
  
# task d
def extend_shopping_list(new_list:list, shopping_list:list):
  if not len(new_list) == 0:
    shopping_list.extend(new_list)
    return shopping_list
  else:
    print("The new list is empty")

# task e
def delete_item_by_index(item_index:int, shopping_list:list):
  # check if list in empty
  if not is_shopping_list_empty(shopping_list):
    shopping_list.pop(item_index)
    return shopping_list
  else:
    print("The list is empty")
    
# task f
def delete_print_item(item_index:int, shopping_list:list):
  # check if list in empty
  if not is_shopping_list_empty(shopping_list):
    removed_item = shopping_list.pop(item_index)
    print(f"The removed item is {removed_item}")
    return shopping_list
  else:
    print("The list is empty")
    
# task g
def sub_shopping_list(st_index:int, end_index:int, shopping_list:list):
  # check if list in empty
  if not is_shopping_list_empty(shopping_list):
    for x in shopping_list[st_index : end_index]:
      print(x)

# task h
def print_shopping_list_items(shopping_list:list):
  # check if list in empty
  if not is_shopping_list_empty(shopping_list):
    for x in shopping_list:
      print(x)
      
# task i
def insert_item(item_index:int, item_name:str, shopping_list:list):
  shopping_list.insert(item_index, item_name)
  return shopping_list

# task j
def total_items(shopping_list:list):
  return len(shopping_list)