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

  // method to push element to stack
  public void push(T element) {
    // check if the stack is full
    if(top == array.length - 1) {
      // we resize the stack/array
      resize();
    }

    // we can now push

    // increase the top by 1 to prepare a space for incoming element
    top++;

    // insert the element in the space
    array[top] = element;
  }

  // method to return the size of the stack
  public int size() {
    // returns the top + 1 which is the last element index + 1
    return top + 1;
  }

  // helper method to resize the stack when full
  private void resize() {
    // create a new array to contain the element

    // we increase the size of the array twice the length of the old array
    T[] newArray = (T[]) new Object[array.length * 2];

    //copy elements from old array to new one
    for(int i = 0; i <= top; i++) {
      newArray[i] = array[i];
    }

    // let array now be the new array
    array = newArray;
  }

  // method to check if stack is empty
  public boolean isEmpty() {
    // returns true if top is staill -1
    return top == -1;
  }

  // method to pop an element from the stack and return it
  public T pop() {
    // firstly check if the array to empty
    if(isEmpty()) {
      // we throw and exception
      throw new IllegalStateException("The stack is empty, cannot remove item");
    }

    // if not empty we remove item/element

    // we save the element to be removed so we don't lose it
    T removedElement = array[top];

    // make that element null
    array[top] = null;

    // reduce top by 1 to point to previous element
    top--;

    // return the element removed
    return removedElement;
  }

  // method to check the top/peek of the stack without removing it
  public T peek() {
    // we firstly check if stack is not empty
    if(isEmpty()) {
      throw new IllegalStateException("Stack is empty");
    }

    // we now return the peek element if not empty
    return array[top];
  }
}
