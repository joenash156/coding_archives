# Key pad by 2d list
print()

num_pad = ((1, 2, 3),
           (4, 5, 6),
           (7, 8, 9),
           ("*", 0, "#"))

for row in num_pad:
  for e_row in row:
    print(e_row, end=" ")
  print()

# print(num_pad[2][2])

print()