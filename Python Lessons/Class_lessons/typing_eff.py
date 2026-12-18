import os
import time
os.system("cls")

text = input("Type in a text: ")

for i in range(1, len(text) + 1):
  print(f"{text[:i]}")
  time.sleep(1)