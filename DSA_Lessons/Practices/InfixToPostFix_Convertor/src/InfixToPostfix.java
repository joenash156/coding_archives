public class InfixToPostfix {
  // a static method that checks the precedence of an operator
  public static int precedence(String operator) {
    // use switch to analyze operator
    return switch (operator) {
      case "-", "+" -> 1;
      case "*", "/" -> 2;
      case "^" -> 3;
      default -> -1;
    };
  }

  // method to check if a token is an operator
  public static boolean isOperator(String token) {
    // return true if precedence is greater than 0
    return precedence(token) > 0;
  }

  // method to make actual conversion from infix to postfix
  public static void convert(String expression) {
    // variables to store operator, input and output queue
    MyStack<String> operatorsStack = new MyStack<>();
    MyQueue<String> inputQueue = new MyQueue<>();
    MyQueue<String> outputQueue = new MyQueue<>();

    // split tokens by space, tab or new line
    String[] tokens = expression.split("\\s+");

    // enqueue tokens into input queue
    for(String token : tokens) {
      inputQueue.enqueue(token);
    }

    // loop through tokens in input queue to put them rightly into output token
    while(!inputQueue.isEmpty()) {
      // remove individual tokens and analyze
      String token = inputQueue.dequeue();

      // check whether token is an operand
      if(!isOperator(token) && !token.equals("(") && !token.equals(")")) {

        // enqueue confirmed operand into output queue
        outputQueue.enqueue(token);

      } else if (token.equals("(")) {
          // we push it to the operator stack if is (
          operatorsStack.push(token);

      } else if(token.equals(")")) {
          // we pop till we meet ( in operators stack
          while(!operatorsStack.isEmpty() && !operatorsStack.peek().equals("(")) {
            // we pop operators and enqueue into output stack till we meet ( to discard it
            outputQueue.enqueue(operatorsStack.pop());
          }

          // now we pop and discard (
          if(!operatorsStack.isEmpty()) {
            operatorsStack.pop();
          }

      } else if(isOperator(token)) {
          // if token is an operator we check its precedence
          while(!operatorsStack.isEmpty() && isOperator(operatorsStack.peek()) && precedence(operatorsStack.peek()) >= precedence(token)) {
            // we enqueue that token onto output queue
            outputQueue.enqueue(operatorsStack.pop());
          }

          // we then push the incoming operator to stack
          operatorsStack.push(token);

      }
    }

    // flush operators stack since input stack is empty
    while(!operatorsStack.isEmpty()) {
      outputQueue.enqueue(operatorsStack.pop());
    }

    // print resulting postfix
    outputQueue.displayPostfix();

    // print a new line
    System.out.println();

  }
  
}
