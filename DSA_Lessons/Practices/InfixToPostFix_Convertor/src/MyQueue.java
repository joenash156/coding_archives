public class MyQueue<T> {
  // data fields
  private final MyStack<T> inputStack;
  private final MyStack<T> outputStack;

  // constructor
  public MyQueue() {
    inputStack = new MyStack<>();
    outputStack = new MyStack<>();
  }

  // method to enqueue an item to the queue
  public void enqueue(T element) {
    // push the element onto the output stack
    outputStack.push(element);
  }

  // helper method to shit stacks, to transfer element from input stack
  private void shiftStacks() {
    if(outputStack.isEmpty()) {
      // use a loop to push items
      while(!inputStack.isEmpty()) {
        outputStack.push(inputStack.pop());
      }
    }
  }

  // method to dequeue/remove item from queue and return it
  public T dequeue() {
    // check if queue is empty
    if(isEmpty()) {
      throw new IllegalStateException("Queue is empty");
    }

    // shift items to output stack
    shiftStacks();
    
    // return dequeued item
    return outputStack.pop();
  }

  // check if queue is empty
  public boolean isEmpty() {
    return inputStack.isEmpty() && outputStack.isEmpty();
  }

  // return the size of the queue
  public int size() {
    // return the sum of sizes of both
    return inputStack.size() + outputStack.size();
  }

  // useful method to display postfix result
  public void displayPostfix() {
    while(!isEmpty()) {
      System.out.print(dequeue() + " ");
    }
  }

}
