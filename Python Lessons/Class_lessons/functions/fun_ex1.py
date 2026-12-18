import os
os.system("cls")
balance = 1000

def deposit(amount:float):
  global balance
  return balance + amount
  
def withdraw(amount:float):
  global balance
  return balance - amount

def apply_interest(rate:float = 0.05):
  global balance
  return balance + (balance * rate)

def deduct_monthly_fee(fee:float = 10):
  global balance
  return balance - fee

def display_balance():
  print(f"Current balance: GHC {balance:.2f}")
  
if __name__ == "__main__":

  
  tasks = " 1. Deposit money, 2. Withdraw money, 3. Apply interest, 4. Deduct monthly fee, 5. Display current balance".split(",")
  
  for i in tasks:
    print(i)
    
  print()
  task = input("What do you want to perform? ")
  
  allowed = "12345"
  
  while not task in allowed:
  
    if task == "1" or task == 1:
      try:
        deposit_amount = float(input("Enter the amount you want to deposit: "))
        balance = deposit(deposit_amount)
        display_balance()
      
      except:
        print("An error occured. Please try again")
    elif task == "2" or task == 2:
      try:
        withdraw_amount = float(input("Enter the amount you want to withdraw: "))
        balance = withdraw(withdraw_amount)
        print(f"You've withdrawn {withdraw_amount}. {display_balance()}")
        
      except:
        print("An error occured. Please try again")  
      
  