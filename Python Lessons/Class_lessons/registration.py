import os
import time
os.system('cls')

# Sport club membership registration

while True:
  no_members = input("How many members do you want to register? ")
  
  # Check if input is valid
  if not no_members.isdigit():
    print(f"{no_members} is an invalid input. Try again!")
  else:
    no_members = int(no_members)

while True:
  name = input("Enter your name: ")

  # Check name validity
  if not name.isalpha():
    print("Input a valid name. Try again!") 
  elif len(name) < 3:
    print("You name must be at least three characters long. Try again")

  else:
    while True:
      print()
      code = input("Kindly enter you membership code: ")
      
      # Check validity of membership code
      if not code.isalnum() or len(code) != 7:
        print("Membership code is invalid. Try again")
      else:
        print()
        time.sleep(1)
        print("You are welcome!")
        print("-----------------")
        
        
