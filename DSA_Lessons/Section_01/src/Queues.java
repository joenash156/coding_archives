// Tiny extra challenge version

import java.util.LinkedList;
import java.util.Queue;
import java.util.Scanner;

public class Queues {
  public static void main(String[] args) throws Exception {
    System.out.println(); // Print empty space

    System.out.println("WELCOME TO QUEUE IN DATA STRUCTURES AND ALGORITHMS (DSA)");
		System.out.println("===============================================");
		System.out.println();

    try(Scanner input = new Scanner(System.in)) {

      // Create a queue
      Queue<String> queue = new LinkedList<>();

      // Ask how many people joined the queue
      // System.out.print("Enter the number of people who joined the queue: ");
      // int numberOfPeople = input.nextInt();
      // input.nextLine();

      // for(int i = 0; i < numberOfPeople; i++) {
      //   System.out.printf("Enter the name of person #%d: ", i + 1);
      //   queue.add(input.nextLine());
      // }

      // Ask every severed person if there is another person who joined
      boolean thereIsNextPerson = false;
      do { 
        
        System.out.printf("Enter the name of the person to be added to the queue: ");
        queue.add(input.nextLine());

        System.out.println(); // Print a new line
        boolean validInput = false;

        while (!validInput) {

          System.out.print("Did a new person join the line? (Y / N): ");
          char response = Character.toUpperCase(input.next().charAt(0));
          input.nextLine();

          switch (response) {

              case 'Y' -> {
                  thereIsNextPerson = true;
                  validInput = true;
              }

              case 'N' -> {
                  thereIsNextPerson = false;
                  validInput = true;
              }

              default -> {
                  System.out.println("Wrong input, try again!");
              }
            }
          }
          
      } while (thereIsNextPerson);

      System.out.println();
			System.out.println("--- Queue ---");
			System.out.println(queue);
			System.out.println();

      if (!queue.isEmpty()) {

        String personRemoved = queue.remove();

        System.out.printf("%s was served and removed from the queue %n",
          personRemoved.substring(0, 1).toUpperCase()
          + personRemoved.substring(1).toLowerCase());

      } else {
          System.out.println("Queue is empty");
      }

      if(!queue.isEmpty()) {
        System.out.printf("The next person in the queue is %s %n", queue.peek().substring(0, 1).toUpperCase() + queue.peek().substring(1).toLowerCase());
      } else {
          System.out.println("No one is in the queue");
      }

      System.out.println();

			System.out.println("--- Updated Queue ---");
			System.out.println(queue);

    }

    System.out.println(); // Print empty space
  }
}


// import java.util.LinkedList;
// import java.util.Queue;
// import java.util.Scanner;

// public class Queues {
//   public static void main(String[] args) throws Exception {
//     System.out.println(); // Print empty space

//     System.out.println("WELCOME TO QUEUE IN DATA STRUCTURES AND ALGORITHMS (DSA)");
// 		System.out.println("===============================================");
// 		System.out.println();

//     try(Scanner input = new Scanner(System.in)) {

//       // Create a queue
//       Queue<String> queue = new LinkedList<>();

//       // Ask how many people joined the queue
//       System.out.print("Enter the number of people who joined the queue: ");
//       int numberOfPeople = input.nextInt();
//       input.nextLine();

//       for(int i = 0; i < numberOfPeople; i++) {
//         System.out.printf("Enter the name of person #%d: ", i + 1);
//         queue.add(input.nextLine());
//       }

//       System.out.println();
// 			System.out.println("--- Queue ---");
// 			System.out.println(queue);
// 			System.out.println();

//       String personRemoved = queue.remove();

//       System.out.printf("%s was served and removed from the queue %n", personRemoved.substring(0, 1).toUpperCase() + personRemoved.substring(1).toLowerCase());

//       if(!queue.isEmpty()) {
//         System.out.printf("The next person in the queue is %s %n", queue.peek().substring(0, 1).toUpperCase() + queue.peek().substring(1).toLowerCase());
//       } else {
//           System.out.println("No one is in the queue");
//       }

//       System.out.println();

// 			System.out.println("--- Updated Queue ---");
// 			System.out.println(queue);

//     }

//     System.out.println(); // Print empty space
//   }
// }
