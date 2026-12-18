public class TestMyArrayList {
  public static void main(String[] args) throws Exception {
    System.out.println();

    MyArrayList<String> arrList = new MyArrayList<>();
    arrList.add("Joshua");
    arrList.add("Mary");
    arrList.add("Mark");
    arrList.add("Gift");
    arrList.add("Nick");

    System.out.println(arrList.size());
    System.out.println(arrList.capacity());
    System.out.println(arrList.get(4));
    System.out.println(arrList.isEmpty());

    System.out.println();

    System.out.println(arrList.remove(3));
    System.out.println(arrList.size());
    System.out.println(arrList.capacity());
    arrList.set(1, "William");
    System.out.println(arrList.get(1));

    System.out.println();

    System.out.println(arrList.display());

    System.out.println();
  }
}