import os
os.system("cls")

print()

todo = [
  "Buy groceries",
  "Clean the house",
  "Pay bills",
  "Go for a walk",
  ]

print("Welcome to the To-Do List App!")
print("=================================")
print()

# Add a new todo
new_todo = input("Enter a new todo item: ")
todo.append(new_todo)
print("Updated To-Do List:")
print()

# Display the current todo list
print("Current To-Do List:")
print("======================")
for todo_item in todo:
    print(f"- {todo_item}")

print()