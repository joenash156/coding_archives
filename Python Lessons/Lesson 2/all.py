# import random
# import statistics
# import sys
# import cowsay
# import requests
# import json
# coin = choice(["head", "tail"])
# print(coin)

# x = random.randint(1, 10)
# print(x)

# cards = ["Jack", "Queen", "King"]
# random.shuffle(cards)

# for card in cards:
#   print (card)

# x = statistics.mean([100, 90])
# print(x)

# if len(sys.argv) < 2:
#   print("Too few arguments")

# for arg in sys.argv[1:]:
#   print("Hello, my name is", arg)

# if len(sys.argv) == 2:
#   cowsay.trex("Hello, " + sys.argv[1])

# if len(sys.argv) != 2:
#   sys.exit()

# response = requests.get("https://itunes.apple.com/search?entity=song&limit=8&term=" + sys.argv[1])
# # print(json.dumps(response.json(), indent=2))
# o = response.json()
# for result in o["results"]:
#   print(result["trackName"])

x = input("What's your username? ")

def main():
  hello(x)
  goodbye(x)

def hello(name):
  print(f"Hello, {name}")

def goodbye(name):
  print(f"Goodbye, {name}")

if __name__ == "__main__":
  main()