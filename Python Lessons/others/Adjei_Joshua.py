# Student registration automation

tuition_fee = 7000
considered_fee = (65 / 100) * tuition_fee
passed = False

num_of_students = input("How many students do you want to register? ")

while not num_of_students.isdigit():
    print("Invalid input. Enter a positive number")
    num_of_students = input("How many students do you want to register? ")
else:
    for student in num_of_students:
        name = input("Enter your full name (Surname Firstname Othername): ")
        while len(name) < 3 or not name.isalpha():
            print("Name must be at least three characters and contains only alphabets")
            name = input("Enter your full name (Surname Firstname Othername): ")
        else:
            number = input("Enter your 8-digit student number: ")
            while not len(number) == 8 or not number.isdigit():
                print("Invalid number. Number must be 8 digits")
                number = input("Enter your 8-digit student number: ")
            else:
                number = int(number)
                scholarship = input("Do you have any tution scholarship? ").lower()
                if scholarship == "yes":
                   num_of_courses = input("How many courses did you pass? ")
                   while not num_of_courses.isdigit() or int(num_of_courses) > 5:
                       print("Enter a valid number!")
                       num_of_courses = input("How many courses did you pass? ")
                   else:
                       passed = True
                       courses = input("Enter all your courses with the codes (eg. CourseCode:CourseName, CourseCode:CourseName): ")
                       print("Registration Message")
                          
                       print(f"{name}, you have succussfully registered for the first semester in the academic year 2025/2026.")
                       print(f"Below are the courses you have registered for this semester:")
                           
                       courses.split(",")
                       for course in courses:
                           code, course_name = course.split(":")
                           
                           prinr(f"{code}---------{course_name}")
                           
                elif scholarship == "no":
                    amount_paid = input("Enter amount paid for tuition: ")
                    if amount_paid == tuition or amount_paid >= considered_fee:
                        num_of_courses = input("How many courses did you pass? ")
                        while not num_of_courses.isdigit() or int(num_of_courses) > 5:
                           print("Enter a valid number!")
                           num_of_courses = input("How many courses did you pass? ")
                        else:
                           passed = True
                           print(f"{name}, you have succussfully registered for the first semester in the academic year 2025/2026.")
                           
                           print("Registration Message")
                           print()
                           print(f"{name}, you have succussfully registered for the first semester in the academic year 2025/2026.")
                           print(f"Below are the courses you have registered for this semester:")
                           
                           courses.split(",")
                           for course in courses:
                               code, course_name = course.split(":")
                               
                               prinr(f"{code}---------{course_name}")
                            
                           
                            
                           
                           
                    
                   
                    
                            
                       
                       
              