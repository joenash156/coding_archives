public class TestMyArrayList {
	public static void main(String[] args) throws Exception {
		System.out.println(); // print a new line
		
		MyArrayList<String> arrList = new MyArrayList<>();
		Movie m1 = new Movie("Action", 2019, 5.7);
		
		// get the capacity of arrList to test the resize worked
		System.out.printf("Initial capacity: %d %n %n", arrList.capacity());
		
		System.out.printf("The ArrayList is empty: %b %n", arrList.isEmpty());
		
		arrList.add("Monday");
		arrList.add("Tuesday");
		arrList.add("Friday");
		arrList.add("Sunday");
		arrList.add("Wednesday");
		
		System.out.println();
		
		// System.out.printf("My ArrayList: %s %n %n", arrList.display());
		
		System.out.printf("Current size: %d %n %n", arrList.size());
		
		System.out.printf("Current capacity: %d %n %n", arrList.capacity());
		
		System.out.printf("The item removed: %s %n %n", arrList.remove(2));
		
		System.out.printf("The element at index 1: %s %n %n", arrList.get(1));
		
		System.out.printf("The ArrayList is empty: %b %n %n", arrList.isEmpty());
		
		arrList.set(3, "Saturday");
		
		// System.out.printf("My ArrayList: %s %n %n", arrList.display());
		
		System.out.printf("My first movie: %s %n", m1);
		
		
		
		System.out.println(); // print a new line
	}
}