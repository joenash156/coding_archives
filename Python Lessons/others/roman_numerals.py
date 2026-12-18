roman_numerals = {
    1 : "I",
    2 : "II",
    3 : "III",
    4 : "IV",
    5 : "V",
    6 : "VI",
    7 : "VII",
    8 : "VIII",
    9 : "IX",
    10 : "X"
}

x = True

while x:
    number = int(input("Enter a number: "))

    try:
        print(f"The roman numeral for {number} is {roman_numerals[number]}")
        
    except KeyError:
        print("The number is out of range")
    print()
    
    y = True
    
    while y:
        response = input("Again? (Y/N): ").lower()
        print()
        if response == "y":
            y = False
        elif response == "n":
            print("Thank you!")
            x = False
            y = False
        else :
            y = True
