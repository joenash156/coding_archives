import os
os.system('cls')

# Sport club membership registration

while True:
  no_members = input("How many members do you want to register? ")
  
  # Check if input is valid
  if not no_members.isdigit():
    print(f"{no_members} is an invalid input. Try again by entering a number!")
    
  else:
    no_members = int(no_members)
    print(f"You want to register {no_members} members")
    #break
  
print()