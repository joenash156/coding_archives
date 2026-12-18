public class InfixToPostfix {
  // this contains useful static method since we do not want to create an instance of the class

  // method to check the precedence of an operator
  public static int precedence(String operator) {
    // use switch state for the analysis
    return switch(operator) {
      // return 1 if - or +
      case"-","+" -> 1;
      // return 2 if * or /
      case"*","/" -> 2;
      // return 3 if ^
      case"^" -> 3;
      // return -1 if any other String
      default -> -1;
    };
  }

  // methoc to check if a token is an operator
  public static boolean isOperator(String token) {
    // return true if precedence of operator is greater than 0 indicating the token is an operator
    return precedence(token) > 0;
  }

  // method to make actual conversion from infix to posfix
  public static void convert(String expression) {
    // first create variables to store operators, inputs and outputs
    MyStack<String> operatorsStack = new MyStack<>();
    MyQueue<String> inputQueue = new MyQueue<>();
    MyQueue<String> outputQueue = new MyQueue<>();

    // create an array to store tokens from user inputs
    // split expression by spaces, tabs, or newlines
    String[] tokens = expression.split("\\s+");

    // enqueue each of the tokens into the input queue
    for(String token : tokens) {
      inputQueue.enqueue(token);
    }

    // loop through the input queue till it is empty
    while(!inputQueue.isEmpty()) {
      // we dequeue a token to analyze
      String token = inputQueue.dequeue();

      // check if it is an operand
      if(!isOperator(token) && !token.equals("(") && !token.equals(")")) {
        // we enqueue comfirmed operand into output queue
        outputQueue.enqueue(token);

      } else if(token.equals("(")) {
          // we push it to the operator stack if token is (
          operatorsStack.push(token);

      } else if(token.equals(")")) {
          // we loop and enqueue each encountered token to the output queue till we meet (
          while(!operatorsStack.isEmpty() && !operatorsStack.peek().equals("(")) {
            // we enqueue to the output stack the pops of operators stack
            outputQueue.enqueue(operatorsStack.pop());
          }

          // check if operator stack is empty
          if(!operatorsStack.isEmpty()) {
            // we discard the (
            operatorsStack.pop();
          }
          
      } else if(isOperator(token)) {
              // if the token is an operator, we check the precedence of it with the peek of operators stack
              while(!operatorsStack.isEmpty() && isOperator(operatorsStack.peek()) && precedence(operatorsStack.peek()) >= precedence(token)) {
                outputQueue.enqueue(operatorsStack.pop());
              }

              // we then push the incoming lower precedent operator onto the stack
              operatorsStack.push(token);
          }
    }

    // after emptying the input queue, we flush the operators stack
    while(!operatorsStack.isEmpty()) {
      // we enqueue the remaining operators to the output stack
      outputQueue.enqueue(operatorsStack.pop());
    }

    // print/display resulting postfix
    outputQueue.displayPostfix();

    // print a new line for readability
    System.out.println();

  }
}
