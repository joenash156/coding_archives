import os
os.system("cls")

data = "john@gmail.com:18, nana@school.edu:21, baby@yt:0, fred@domain.com:hello, ama@hotmail.com:25".split(",")

valid_emails = 0

for user in data:
  email = user.split(":")[0]
  age = user.split(":")[1]

  #Task 1
  if age.isdigit():
    if int(age) >= 18:
      print(f"{email} is 18 years or older")
    else:
      print(f"{email} is less that 18 years")
    
  else:
    print(f"{email}'s age is not valid")
    # Task 3
    print(f"{email} is a suspicious email")
  
  # Task 2
  if "@" in email and (email.endswith(".com") or email.endswith(".edu")):
    valid_emails += 1

# Task 2
print(f"Valid emails are {valid_emails}")

#Task 4
e_mail = input("Enter your email: ")
a_ge = input("Enter you password: ")

found = False

for user in data:
    email = user.split(":")[0]
    age = user.split(":")[1]
    
    if age.isdigit():
        if e_mail == email and a_ge == age:
            print("Login Successful")
            found = True
            break

if not found:
    print("Login failed")




