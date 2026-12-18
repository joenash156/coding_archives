# Welcome to Fibonacci sequence generator
print()

# Create a function which will create the fibonacci.
def fibonacci():
    # A list which will hold the sequence.
    fib_list = []
    sequence_limit = int(input("What should be the limit of the sequence? "))
    a = 0
    b = 1

    # Update the list by adding the initial numbers to get the consecutive numbers.
    while a < sequence_limit:
        fib_list.append(a)
        c = a + b
        a = b
        b = c
    return fib_list

# print(fibonacci())

# Print out my fibonacci sequence.
for x in fibonacci():
    print (x, end=" ")