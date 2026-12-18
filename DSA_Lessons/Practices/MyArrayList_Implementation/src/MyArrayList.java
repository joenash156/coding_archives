public class MyArrayList<E> {
	
	private E[] array;
	private int size;
	
	// constructor to initialize the data fields
	public MyArrayList() {
		// initialize an array of Object of capacity/length of 10 and cast it to the generic type
		this.array = (E[]) new Object[10];
		this.size = 0;
	}
	
	// a method to add an element to the array
	public void add(E element) {
		// check if there is enought capacity/length to add a new element
		
		// if the size(number of items) of the array equals the lenght of the array, it means it's full already
		// it should resize the array be for it adds on to the array
		if(size == array.length) {
			resize();
		}
		
		// add the element to the array at the index of the size so it strictly continues from where it ends
		array[size] = element;
		
		// now we increase the size of the array by 1 since an element was just added
		size++;
	}
	
	// a method to resize the array
	private void resize() {
		// create a new array of the generic type
		
		// we double the capacity/length of the array now
		E[] newArray = (E[]) new Object[array.length * 2];
		
		// we can use the "arrayCopy()" method to copy the items to the new array from the old array
		// System.arrayCopy(array, 0, newArray, 0, size);
		// array = newArray;
		
		// we use a loop to copy the old elements to the new array
		for(int i = 0; i < size; i++) {
			newArray[i] = array[i];
		}
		array = newArray;
	}
	
	// a method to get the size of the ArrayList
	public int size() {
		return this.size;
	}
	
	// a method to get the capacity of the ArrayList
	public int capacity() {
		return this.array.length;
	}
	
	// a method to remove an element from the ArrayList at a given index
	public E remove(int index) {
		// we validate the index to cater for out of bound error
		if(index < 0 || index >= size) {
			throw new IndexOutOfBoundsException();
		}
		
		// now we store the element we want to remove
		E removedElement = this.array[index];
		
		for(int i = index; i < size - 1; i++) {
			this.array[i] = this.array[i + 1];
		}		
		
		// we now set the last element to be null handing it over to the garbage collector
		this.array[size - 1] = null;
		
		// we finally reduce the size of the array since an element was removedElement
		size--;
		
		// we return the removed the element
		return removedElement;
		
	}
	
	// a method to get an element from the ArrayList at a give index
	public E get(int index) {
		// we validate the index to cater for out of bound error
		if(index < 0 || index >= size) {
			throw new IndexOutOfBoundsException();
		}
		return this.array[index];
	}
	
	// a method to check if the ArrayList is empty
	public boolean isEmpty() {
		return this.size == 0;
	}
	
	// override the toString to display the list contents
	@Override
	public String toString() {
		if(size == 0) {
			return "[]";
		}
		
		String myArrayList = "";
		
		for(int i = 0; i < size; i++) {
			if(i == 0) {
				myArrayList += "[" + this.array[i] + ", ";
				
			} else if(i == size - 1) {
				myArrayList += this.array[i] + "]";
				
			} else {
				myArrayList += this.array[i] + ", ";
			}
		}
		
		// we now return the formated list
		return myArrayList;
	}
	
	// a method to display the contents of the list
	// public String display() {
		// return toString();
	// }
	
	// a method to set or modify an element at a given index
	public void set(int index, E element) {
		// we validate the index to cater for out of bound error
		if(index < 0 || index >= size) {
			throw new IndexOutOfBoundsException();
		}
		
		this.array[index] = element;
	}
}