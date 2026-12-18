  # Validate user input (username)
# __________________________________
# username is not more than 12 characters
# username must not contain spaces
# username must not contain digits

# Print an empty space
print()

username = input("Enter your username: ")
username_lenght = len(username)
username_spaces = username.count(" ")

# if statements to validate username

if username_lenght > 12:
  print(f"username must not contain more than 12 characters!")

elif username_spaces > 0:
  print(f"Your username has a space. username must not have a space!")

elif not username.isalpha():
  print(f"username must have no digits!")

else: 
  print(f"Welcome {username}")

print()