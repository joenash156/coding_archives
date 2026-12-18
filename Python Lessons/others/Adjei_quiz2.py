# Question 1
# While loop version

correct_password = "python123"

attempts = 3

i = 1
while i <= 3:
    password = input("Enter your password: ")
    if password == correct_password:
        print("Access granted")
        break
    else:
        attempts -= 1
        print(f"Incorrect password. Attempt remaining: {attempts}")
        i += 1
        if i > 3:
            print("Access denied")
            
 # Question 1
# For loop version
correct_password = "python123"

attempts = 3

for i in range(1, 4):
    password = input("Enter your password: ")
    if password == correct_password:
        print("Access granted")
        break
    else:
        attempts -= 1
        print(f"Incorrect password. Attempt remaining: {attempts}")
        if i >= 3:
            print("Access denied")

# Question 2

correct_password = "python123"

attempts = 0

while True:
    password = input("Enter your password: ")
    attempts += 1
    if password == correct_password:
        print(f"After {attempts} attempts, you have been granted access")
        break
    else:
        continue

#Question 3
numbers = "12, 7, 9, 24, 31, 4, 18, 3, 5"

evens = 0
odds = 0

sum_of_evens = 0
sum_of_odds = 0

for number in numbers.split(","):
    print(int(number))
    if number % 2 == 0:
        even += 1
        sum_of_evens += number 
     else:
        odds += 1
        sum_of_odds += number 
print(f"There are {evens} even numbers and {odds} odd numbers. The sum of all the even numbers is {sum_of_evens} and the sum of all odd numbers is {sum_of_odds}")
