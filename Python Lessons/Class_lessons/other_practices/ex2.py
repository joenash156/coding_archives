import os
os.system("cls")

records = "john-23, albert-17, ama-0, steve-28, kofi-".split(",")

for i in records:
  name = i.split("-")[0]
  age = i.split("-")[1]
  
  if age.isdigit():
    print(name)

for x in records:
  if x.split("-")[1].isdigit():
    name = x.split("-")[0]
    age = int(x.split("-")[1])
  
    if age >= 18:
      print(name)
  else:
    name = x.split("-")[0]
    print(f"{name}'s age is not a number or missing")


print()

u_name = input("Enter your username: ")
passwd = input("Enter your password: ")

users = "joshua:1234, alice:pass, king:9999".split(",")

for user in users:
  username = user.split(":")[0]
  password = user.split(":")[1]

if u_name in users and passwd == password:
  print("Login successful")
else:
  print("Login failed")

emails = "max@gmail.com, roy@hotmail, jane@yahoo.com, drake@yt, tasha@school.edu".split(",")

valid_emails = 0

for email in emails:
  if "@" in email and (email.endswith(".com") or email.endswith(".edu")):
    valid_emails += 1
    
print(valid_emails)

  
  
