while True:
  print("Welcome to THE CALCULATOR!")
  print()

  print("Which operations would you like to perform?")
  print("A) Additon(+), S) Subtruction(-), M) Multiplication(*), D) Division(\)")
  print()

  operator = input("Enter the operation: ")

  # Function to choose an operator.
  if operator == "A" or operator == "a":
    print()
    print(f"You pressed {operator}, Lets do some Addition(+)!")

    num1 = float(input("Enter first number: "))
    num2 = float(input("Enter second number: "))
    answer = num1 + num2

    print (f"{num1} + {num2} = {answer}")
  elif operator == "S" or operator == "s":
      print()
      print(f"You pressed {operator}, Lets do some Subtraction(-)!")

      num1 = float(input("Enter first number: "))
      num2 = float(input("Enter second number: "))
      answer = num1 - num2

      print (f"{num1} - {num2} = {answer}")
  elif operator == "M" or operator == "m":
    print()
    print(f"You pressed {operator}, Lets do some Multiplication(*)!")

    num1 = float(input("Enter first number: "))
    num2 = float(input("Enter second number: "))
    answer = num1 * num2

    print (f"{num1} * {num2} = {answer}")
  elif operator == "D" or operator == "d":
    print()
    print(f"You pressed {operator}, Lets do some Division(/)!")

    num1 = float(input("Enter first number: "))
    num2 = float(input("Enter second number: "))

    if num2 == 0:
      print(f"{num1} / 0 is math error!")
    else:
      answer = num1 / num2
      print (f"{num1} / {num2} = {answer}")

  else:
    print("Error!")

  # Ask if the user wants to perform another calculation.
  print()
  print("Press any key to perform another calculation or Press N to exit")
  repeat = input("Would you like to perform another calculation?(Yes / No) ").upper()

  if repeat == "N":
    print()
    print("Thank you for using THE CALCULATOR!")
    break


