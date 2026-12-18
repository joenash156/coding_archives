import os
os.system("cls")

start_num = int(input("What number should be the start of the sequence? "))
diff = int(input("What should be the difference of the sequence: "))
terms = int(input("How many terms do you want to generate? "))

for i in range(start_num, terms*diff, diff):
  print(i)
  #start_num += diff