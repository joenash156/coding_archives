
public class List<T extends Number> {

    private T[] elements;

    public List() {
        elements = (T[]) new Number[10];
    }

    public void add(T element) {
        elements[elements.length - 1] = element;
    }

    public T get(int index) {
        return elements[index];
    }
}
