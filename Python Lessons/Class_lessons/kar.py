import logging

logging.basicConfig(level = logging.INFO , format="%(asctime)s - %(levelname)s - %(message)s" , filename="sales.log" , filemode="a")


foods = {
    "banku" : 30,
    "rice" : 26,
    "water" : 5,
    "yam" : 10,
    "beans" : 15,
    "jollof" : 25
    }
price_list = []
buying_dict = {}

while True:
    food = input("Enter the food you want to buy: ").lower()
    if food not in foods:
        print("This food is not available")
        continue
    
    # Add the food price to our tracking
    buying_dict[food] = foods[food]
    price_list.append(foods[food])
    
    anymore = input("Do you want to buy another food? (yes/no): ").lower()
    if anymore == "no":
        print("The total price is", sum(price_list))
        logging.info(f"The total price is {sum(price_list)}")
        break
    elif anymore != "yes":
        print("Invalid input")
        continue
        

"""next phase: accept payment from the customer and return the change"""
user_payment = int(input("Enter the amount you want to pay: "))
if user_payment < sum(price_list):
    print("insufficient payment")

elif user_payment == sum(price_list):
    print("No change required")

else:
    change = user_payment - sum(price_list)
    print(f"Your change is {change}  cedis")
