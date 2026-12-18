public class MyArrayList<E> {

  private E[] array;
  private int size;

  // constructor
  public MyArrayList() {
    this.array = (E[]) new Object[10];
    this.size = 0;
  }

  // to add to the custom array list
  public void add(E element) {
    if(size == array.length) {
      resize();
    }
    this.array[size] = element;
    size++;
  }

  // resize the array list automatically
  public void resize() {

    E[] newArray = (E[]) new Object[array.length * 2];

    System.arraycopy(array, 0, newArray, 0, size);
    array = newArray;
  }

  // get the size of the array list
  public int size() {
    return size;
  }

  // get the capacity of the array list
  public int capacity() {
    return array.length;
  }

  // get the value of the array list at an index
  public E get(int index) {
    if (index < 0 || index >= size) {
      throw new IndexOutOfBoundsException();
    }
    return array[index];
  }

  // check if the array list is empty
  public boolean isEmpty() {
    return size() == 0;
  }

  // remove an element from the array list at an index
  public E remove(int index) {

    if (index < 0 || index >= size) {
      throw new IndexOutOfBoundsException();
    }

    E removedItem = array[index];

    for(int i = index; i < size - 1; i++) {
      array[i] = array[i + 1];
    }

    array[size - 1] = null;
    size--;

    return removedItem;
  }

  // set an item of an array list at an index
  public void set(int index, E element) {
    if (index < 0 || index >= size) {
      throw new IndexOutOfBoundsException();
    }

    array[index] = element;
  }

  // display the list
  @Override
  public String toString() {
    String arrayList = "";

    for(int i = 0; i < size; i++) {
      if (i == 0) {
        arrayList += "[" + array[i] + ", ";
      } else if (i == size - 1) {
          arrayList += array[i] + "]";
      } else {
          arrayList += array[i] + ", ";
      }
    }

    return arrayList;
  }

  public String display() {
    return toString();
  }

}