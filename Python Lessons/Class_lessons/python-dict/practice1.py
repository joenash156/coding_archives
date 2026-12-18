import os
os.system("cls")

students = {
  "first_name" : "Evans",
  "last_name" : "Adu",
  "course" : "Computer Science",
  "age" : [18, 19, 20, 21],
  "email" : "evans.adu@gmail.com"
}

students["school"] = "Ashesi University"

for key, value in students.items():
  print(f"{key} : {value}")

print()