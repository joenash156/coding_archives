import turtle

bob = turtle.Turtle()
bob.getscreen().bgcolor("yellow")

bob.color("red", "green")
bob.speed()

bob.begin_fill()
bob.backward(250)

i = 0
while i < 40:
    bob.forward(350)
    bob.left(170)
    i = i + 1

bob.end_fill()

turtle.done()