
public class App {

    public static void main(String[] args) throws Exception {
        System.out.println("Hello, World!");
        System.out.println();

    }
}

class Gen<T> {

    T ob;

    Gen(T o) {
        ob = o;
    }

    T getob() {
        return ob;
    }

    void showType() {
        System.out.println("Type of T is " + ob.getClass().getName());
    }
}
