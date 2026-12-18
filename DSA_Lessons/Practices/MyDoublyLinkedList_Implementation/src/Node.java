public class Node<T> {
  // data fields
  private T data;
  private Node<T> next;
  private Node<T> prev;

  // constructor
  public Node(T data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }

  // mutators and accessors

  // setters

  // method that sets data of the node
  public void setData(T data) {
    this.data = data;
  }

  // method that sets the next pointer of the node
  public void setNext(Node<T> next) {
    this.next = next;
  }

  // method that sets the previous pointer of the node
  public void setPrev(Node<T> prev) {
    this.prev = prev;
  }

  // getters

  // method to get the data of the node
  public T getData() {
    return this.data;
  }

  // method to get the next pointer of the node
  public Node<T> getNext() {
    return this.next;
  }

  // method to get the previous pointer of the node
  public Node<T> getPrev() {
    return this.prev;
  }

}