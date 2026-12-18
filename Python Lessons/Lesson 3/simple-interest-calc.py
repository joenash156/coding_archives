# Simple interest Calculator

print()
print("Welcome to The Simple Interest Calculator!")
print()

principal = 0
rate = 0
time = 0
amount = 0
simple_interest = 0

while True:
  principal = float(input("Enter the principal: "))
  if principal < 0:
    print(f"You entered {principal}, It can't be negative!")
  else:
    break

while True:
  rate = float(input("Enter the rate: "))
  if rate < 0:
    print(f"You entered {rate}, It can't be negative!")
  else:
    break

while True:
  time = int(input("Enter the time: "))
  if time < 0:
    print(f"You entered {time}, It can't be negative!")
  else:
    break

print()
print(f"Your principal is ${principal:,.2f}")
print(f"Your rate is {rate}%")
print(f"The time is {time}years")
print()

simple_interest = (principal * rate * time) / 100

print(f"Your simple interest is ${simple_interest:,.2f}")
print()

