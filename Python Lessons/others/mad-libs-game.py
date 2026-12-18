import time

# A Mad Libs game.
print()
print("Welcome to the MAD LIBS!")
time.sleep(2)
print()
print("Please enter the following:")
print()

adjective = input("Enter an adjective: ")
animal = input("Enter an animal: ")
verb1 = input("Enter a verb: ")
exclamation = input("Enter an exclamation: ")
verb2 = input("Enter another verb: ")
verb3 = input("Enter one more verb: ")

time.sleep(2)

print()
print("Your story is: ")
print(f'The other day, I was really in trouble. It all started when I saw a very {adjective} {animal} {verb1} down the hallway. "{exclamation}!" I yelled. But all I could think to do was to {verb2} over and over. Miraculousy, that caused it to stop, but not before it tried to {verb3} right in front of my family.')

print()

