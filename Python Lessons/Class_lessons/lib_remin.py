import os
os.system("cls")

no_serious_rem = 0
no_gentle_rem = 0
no_no_rem = 0

data = "James:xyz@gmail.com:42,Davis:xyz1@gmail.com:12,Lisa:zxy3@hotmail.com:10,Lily:zyxt@ashesi.com:20,Janet:zyxt@csis.com:17,Taps:zstr@gmail.com:33,Monia:hdfr@gmail.com:6".split(",")

for i in data:
  br_data = i.split(":")
  student_name = br_data[0]
  student_email = br_data[1]
  overdue_day = int(br_data[-1])

  if overdue_day > 30:
    no_serious_rem += 1
    mark_as = "Serious Reminder"
  elif overdue_day > 7:
    no_gentle_rem += 1
    mark_as = "Gentle Reminder"
  else:
    no_no_rem += 1
    mark_as = "No Reminder"

  #print()

  print(f"Student Email: {student_email}")
  print(f"Subject: {mark_as}")
  print(f"Dear: {student_name},")
  print(f"You are receiving this email from the Ashesi Library to remind you that your borrowed book is {overdue_day} day(s) overdue. This is a {mark_as} for you to submit the book to the library by the close of the week.")
  print()
  print("Thank you.")
  print()

print(f"Number of serious reminder: {no_serious_rem}")
print(f"Number of gentle reminder: {no_gentle_rem}")
print(f"Number of no reminder: {no_no_rem}")

  

#print(data)

print()