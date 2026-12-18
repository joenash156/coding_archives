# An input that will accept the score
score = int(input("What is your score? "))

# Conditions to determine grade with respect to score
if score >= 90 and score <= 100:
  print(f"The grade of your score, {score} is A")

elif score >= 80 and score < 90:
  print(f"The grade of your score, {score} is B")

elif score >= 70 and score < 80:
  print(f"The grade of your score, {score} is C")

elif score >= 60 and score < 70:
  print(f"The grade of your score, {score} is D")
  
elif score >= 50 and score < 60:
  print(f"The grade of your score, {score} is E")

else:
  print(f"The grade of your score, {score} is F")