import java.util.Scanner;
import java.util.Stack;

public class Stacks {
	public static void main(String[] args) throws Exception {
		System.out.println();

		System.out.println("WELCOME TO STACK IN DATA STRUCTURES AND ALGORITHMS (DSA)");
		System.out.println("===============================================");
		System.out.println();

		try (Scanner input = new Scanner(System.in)) {

			Stack<String> stack = new Stack<>();

			System.out.printf("Stack empty: %b", stack.empty());

			System.out.print("Enter number of items you want to add to the stack: ");
			int numOfItems = input.nextInt();
			input.nextLine();

			for (int i = 0; i < numOfItems; i++) {
				System.out.printf("Enter item %d: ", i + 1);
				stack.push(input.nextLine());

			}

			System.out.println();
			System.out.println("--- Stack ---");
			System.out.println(stack);
			System.out.println();
		
			String removedItem = stack.pop();

			System.out.printf("%s was removed from the top of the stack %n", removedItem.substring(0, 1).toUpperCase() + removedItem.substring(1));

			if (!stack.empty()) {
    		System.out.printf("The top most item of the stack is: %s %n", stack.peek());
			} else {
    			System.out.println("Stack is now empty");
			}

			System.out.println();

			System.out.println("--- Stack ---");
			System.out.println(stack);

		}

		System.out.println();
	}
}
