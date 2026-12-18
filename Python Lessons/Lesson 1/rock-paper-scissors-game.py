# Rock Paper Scissors Game
from random import *

play_game = True

while play_game:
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

# Ask Player whether he/she will play another game.
  ask_again = True

  print()
  while ask_again:
    response = input("You will like to play another game? (Y-yes, N-No): ").lower()
    if response == "y":
      ask_again = False
      play_game = True
    elif response == "n":
      play_game = False
      print()
      print("Thanks for playing. Good bye!")
      break
    else:
      print()
      print("An invalid input!")
      print()


print()
  
