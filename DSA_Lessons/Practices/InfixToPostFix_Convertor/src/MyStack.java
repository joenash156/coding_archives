@SuppressWarnings("unchecked")
public class MyStack<T> {
  // data fields
  private T[] array;
  private int top;

  // constructor
  public MyStack() {
    array = (T[]) new Object[10];
    top = -1;
  }

  // method to push an item to the stack
  public void push(T element) {
    // check if array/stack is full and resize
    if(top == array.length - 1) {
      resize();
    }

    // increase top by 1 to prepare a place for incoming element
    top++;
    // insert the element
    array[top] = element;
  }

  // method to return the size of the stack
  public int size() {
    return top + 1;
  }

  // a helper method to resize the stack automatically when full
  private void resize() {
    // create a new array having twice the space of the old array
    T[] newArray = (T[]) new Object[array.length * 2];

    // copy elements from old array to new array
    for(int i = 0; i <= top; i++) {
      newArray[i] = array[i];
    }

    // make the old array the new array created
    array = newArray;
  }

  // method to check if the array/stack is empty
  public boolean isEmpty() {
    return top == -1;
  }

  // method to pop an element from stack
  public T pop() {
    // check if the stack is empty
    if(isEmpty()) {
      throw new IllegalStateException("Stack is empty and cannot remove an element");
    }

    // store item to returned later
    T removedElement = array[top];

    // remove item by assigning to null
    array[top] = null;

    // reduce top to point to previous element
    top--;

    // return removed item
    return removedElement;
  }

  // method to check the peek of the stack
  public T peek() {
    // check if the stack is empty
    if(isEmpty()) {
      throw new IllegalStateException("Stack is empty and cannot remove an element");
    }

    // return top of the stack
    return array[top];
  }

}
