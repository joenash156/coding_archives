# names = []

# for _ in range(3):
#   name = input("Waht's your name? ")
#   names.append(name)

# for name in sorted(names):
#   print(f"Hello, {name}")

# name = input("What's your name? ")

# # file = open("names.txt", "a" )
# with open("names.txt", "a") as file:
#   file.write(f"{name}\n")

# with open("names.txt", "r") as file:
#   for line in file:
#     print(f"Hello, {line.rstrip()}")

names = []

with open("names.txt") as file:
  for line in file:
    names.append(line.rstrip())

for name in sorted(names):
  print(f"Hello, {name}")