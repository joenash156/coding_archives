students = "Jeffrey, Afia, Lily, James, Dogbey, Emmanuel, Kofi, Janet, Phoeby, and Adwoa".replace("and", "").split(",")
# students = students.split(",")

#print(students)
for i in range(0, 10, 2):
  print(f"{students[i]}, {students[i + 1]}")