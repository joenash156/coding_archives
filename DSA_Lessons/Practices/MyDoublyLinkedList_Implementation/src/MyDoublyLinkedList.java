public class MyDoublyLinkedList<T> {
  // data fields
  private Node<T> head;
  private Node<T> tail;

  // constructor
  public MyDoublyLinkedList() {
    this.head = null;
    this.tail = null;
  }

  // useful methods to help the list function

  // method to add an element (housed in a node) to the list
  public void add(T element) {
    // we create a node to house the element
    Node<T> newNode = new Node<>(element);

    // check if the head is null
    if(this.head == null) {
      // we make the incoming node both the head and the tail of the list
      this.head = newNode;
      this.tail = newNode;

    } else {
        // set the head of the new node to point to the existing node
        newNode.setPrev(this.tail);

        // set the tail of the existing node to point to the new node
        this.tail.setNext(newNode);

        // make the new node the tail in the list
        this.tail = newNode;
    }
  }

  // method to check if the list contains a given element
  public boolean contains(T element) {
    // assign the head to a variable to use it
    Node<T> currentNode = this.head;

    // till we are done traversing the list (the last node becomes null) we continue to search
    while(currentNode != null) {

      // we check if the element provided is equal the element in the current node and return true
      if(currentNode.getData().equals(element)) {
        return true;

      } 
        // else move to the next node to check
        currentNode = currentNode.getNext();
    }
    // return false if the loop ends while we did not find any matching data to the element
    return false;
  }

  // method to remove from the list with a given element
  public boolean remove(T element) {
    // assign the head to a variable to use it
    Node<T> currentNode = this.head;

    // till we are done traversing the list (the last node becomes null) we continue to search
    while(currentNode != null) {

      // we check if the element provided is equal the element in the current node
      if(currentNode.getData().equals(element)) {
        // if it was the first node

        // check if the node we want to remove it the head
        if(currentNode == this.head) {

          // set the new head to be the next of the current node
          this.head = currentNode.getNext();

          if(this.head != null) {
            this.head.setPrev(null);

          } else {
            this.tail = null;
          }

        } else if(currentNode == this.tail) {

            // if it was the last node

            // set the new tail to be the previous of the current node
            this.tail = currentNode.getPrev();
            this.tail.setNext(null);



        } else {

          // if it was in the middle of the list/middle node

          // we get the previous of the current node we want to remove and set its next to point to the next of the current node
          currentNode.getPrev().setNext(currentNode.getNext());

          // we get the next of the current node we want to remove and set its previous to point to the previous of the current node
          currentNode.getNext().setPrev(currentNode.getPrev());
        }

        return true;
      }

      // move to the next node if the element in the current node does not match with the parameter
      currentNode = currentNode.getNext();
    }

    // return false if nothing was removed
    return false;

  }

  // method to get the first node
  public Node<T> getFirst() {
    return this.head;
  }

  // method ot get the last node
  public Node<T> getLast() {
    return this.tail;
  }

  // method to display the nodes in the list forward
  public void displayForward() {

    // sets the head to be the current node
    Node<T> currentNode = this.head;

    // traverse till the node is null
    while(currentNode != null) {
      System.out.print(currentNode.getData() + (currentNode == this.tail ? "" : ", "));
      
      // update the current node to the next node
      currentNode = currentNode.getNext();
    }

    System.out.println();
  }

  // method to display the nodes in the list backward
  public void displayBackward() {

    // sets the head to be the current node
    Node<T> currentNode = this.tail;

    // traverse till the node is null
    while(currentNode != null) {
      System.out.print(currentNode.getData() + (currentNode == this.head ? "" : ", "));
      
      // update the current node to the next node
      currentNode = currentNode.getPrev();
    }

    System.out.println();
  }

}