# def car():
#   print("I will buy a car")

# car()

# response = ""

# def response():
#   response = input("You will like to play another game? (Y-yes, N-No): ").lower()
#   while True:
#     if response == "y":
#       print("Play another game")
#       break
#     elif response == "n":
#       print("Thanks for playing. Good bye!")
#       break
#     else:
#       response = input("You will like to play another game? (Y-yes, N-No): ").lower()

# response()

# Rock Paper Scissors Game
from random import *

x = True

while x:
  print()
  print("WELCOME TO ROCK PAPER SCISSORS GAME!")
  print()
  computer_move = random()
  player_move = input("Enter your move. (R-rock, P-paper, S-scissors): ").lower()
  print()

  # Function to compare computer move if player move is rock.
  if player_move == "r":
    if computer_move < 0.4:
      print("Your move is Rock, Computer Move is Rock: Tie!😊")
      
    elif computer_move < 0.7:
      print("Your move is Rock, Computer Move is Paper: You Lose!😓")
      
    elif computer_move < 1.1:
      print("Your move is Rock, Computer Move is Scissors: You Win!😀")
      

  # Function to compare computer move if player move is paper.
  elif player_move == "p":
    if computer_move < 0.4:
      print("Your move is Paper, Computer Move is Rock: You Win!😀")
      
    elif computer_move < 0.7:
      print("Your move is Paper, Computer Move is Paper: Tie!😊")
      
    elif computer_move < 1.1:
      print("Your move is Paper, Computer Move is Scissors: You Lose!😓")
      

  # Function to compare computer move if player move is scissors.
  elif player_move == "s":
    if computer_move < 0.4:
      print("Your move is Scissors, Computer Move is Rock: You Lose!😓")
      
    elif computer_move < 0.7:
      print("Your move is Scissors, Computer Move is Paper: You Win!😀")
      
    elif computer_move < 1.1:
      print("Your move is Scissors, Computer Move is Scissors: Tie!😊")
      
  else:
    print(f"You entered {player_move}, Your move is invalid!")


  response = ""
  y = True

  print()
  while y:
    response = input("You will like to play another game? (Y-yes, N-No): ").lower()
    if response == "y":
      y = False
      x = True
    elif response == "n":
      break
    else:
      input("You will like to play another game? (Y-yes, N-No): ").lower()

  print()
  
