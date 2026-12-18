public class MyQueue<T> {
  // final data fields
  private final MyStack<T> inputStack;
  private final MyStack<T> outputStack;

  // constructor
  public MyQueue() {
    inputStack = new MyStack<>();
    outputStack = new MyStack<>();
  }

  // method to add/enqueue element to the queue
  public void enqueue(T element) {
    // we call the push method onto the input stack
    inputStack.push(element);
  }

  // helper method to shift stacks, transfere elements from input to output stack
  private void shiftStacks() {
    // check if output stack is empty
    if(outputStack.isEmpty()) {
      // we then transfere items
      while(!inputStack.isEmpty()) {
        // we push the elements to the output stack
        outputStack.push(inputStack.pop());
      }
    }
  }

  // method to dequeue or remove item from queue
  public T dequeue() {
    // check if the queue is empty
    if(isEmpty()) {
      throw new IllegalStateException("Queue is empty");
    }

    // if not, we call the shiftStacks method to load the output stack
    shiftStacks();
    
    // return the last element on the stack
    return outputStack.pop();
  }

  // method to check if queue is empty
  public boolean isEmpty() {
    // return true if both stacks are empty
    return inputStack.isEmpty() && outputStack.isEmpty();
  }

  // method to return the size of the queue
  public int size() {
    // return the sum of the sizes of the each stack
    return inputStack.size() + outputStack.size();
  }

  // useful method to display the postfix result
  public void displayPostfix() {
    // loop till the output sack is empty by dequeuing
    while(!isEmpty()) {
      System.out.print(this.dequeue() + " ");
    }
  }
}
