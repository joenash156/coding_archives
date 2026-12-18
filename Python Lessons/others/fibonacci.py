num_of_numbers = int(input("Enter the number of numbers you want ot generate: "))

a = 0
b = 1

print(f"{a} {b}", end=" ")

for num in range(num_of_numbers - 2):
    c = a + b
    print(f"{c}", end=" ")
    a = b
    b = c