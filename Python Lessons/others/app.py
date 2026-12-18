import time
# Cast Your Vote
print()

total_votes = 0
# eligible_voters = 0
# ineligible_voters = 0
total_of_NDC = 0
total_of_NPP = 0
total_of_NF = 0

while total_votes < 20:
  print("Welcome to The Electoral Commission of Ghana!")
  # time.sleep()
  print()
  print("Kindly fill in your details to cast your vote")
  print()
  # Take user's details to make sure he/she is eligible to vote
  firstname = input("Enter your Firstname: ")
  lastname = input("Enter your Lastname: ")
  age = input("Enter your age: ")
  print()

  # Check if user entered valid age
  if not age.isdigit():
    print("Please enter a valid age!")
    print()
  else:
    # Check if user is eligible to vote
    if int(age) < 2:
      print(f"Dear {firstname} {lastname}, You are {age} years old, you are not eligible to vote. You must be 18 years and above to be eligible!")
      print("Thank you!")
      print()
    else:
      print(f"Welcome once again {firstname} {lastname}!")
      print()
      print("Which Party are you voting for? ")
      party_choice = input("NDC, NPP, NF(New Force): ").upper()

      print()
      if party_choice == "NDC":
        print(f"You voted for {party_choice}")
        print()
        total_of_NDC += 1
        total_votes += 1
      elif party_choice == "NPP":
        print(f"You voted for {party_choice}")
        print()
        total_of_NPP += 1
        total_votes += 1
      elif party_choice == "NF":
        print(f"You voted for {party_choice}")
        print()
        total_of_NF += 1
        total_votes += 1
      else:
        print(f"{party_choice} is an invalid party!")
        print()
  
  time.sleep(2)


print("Checking Votes...")
time.sleep(4)
# Report number of votes for each party
print()
print(f"Total votes of NDC is {total_of_NDC}")
print(f"Total votes of NPP is {total_of_NPP}")
print(f"Total votes of NF is {total_of_NF}")

print()
# Report number of total votes
print(f"Total votes casted is {total_votes}")
print()

# Announce the winner
party_votes = {
    "NDC": total_of_NDC,
    "NPP": total_of_NPP,
    "NF": total_of_NF
}

# Find the party with the highest votes
winner = max(party_votes, key=party_votes.get)

time.sleep(4)
print(f"The winner is {winner}!")
print()
print("Thank You!")

print()