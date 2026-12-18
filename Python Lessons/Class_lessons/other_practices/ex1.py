import os
os.system("cls")

data = "xyz2@gmail.com:32, mer@hotmail.com:2, john@edu.com:18, baby@yt.com:0".split(",")

for i in data:
  age = int(i.split(":")[1])
  email = i.split(":")[0]
  
  if age >= 18:
    print(f"{email}", end="")

print()

username = input("Enter your username: ")

if username.isalnum():
  print("Valid Username")
else:
  print("Invalid username")

message = "Hello Joshua. Meet me at 5pm today. Don't be late."
words = message.split(" ")
print(len(words))