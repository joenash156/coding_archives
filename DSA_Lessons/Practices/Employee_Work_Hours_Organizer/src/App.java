import java.util.Scanner;

public class App {
	public static void main(String[] args) throws Exception {
		System.out.println();

		System.out.println("Welcome to Employee Work Hours Organizer");

		// use try-with-resource for scanner
		try(Scanner input = new Scanner(System.in)) {
			
			// ask the number of employees present
			System.out.print("Enter the number of employees available: ");
			int numberOfEmployees = input.nextInt();
			System.out.println();

			System.out.printf("There are %d employees available %n", numberOfEmployees);
			System.out.println();

			// create arrays to for names, days, working hours
      String[] names = new String[numberOfEmployees];
			String[] days = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday"};
			int[][] workingHours = new int[numberOfEmployees][5];

			// get the names and corresponding details
			for(int i = 0; i < names.length; i++) {
				System.out.printf("Enter the name of employee #%d: ", i + 1);
				String name = input.nextLine();

				// get the working hours
				for(int d = 0; d < days.length; d++) {
					System.out.printf("Enter %s's working hour(s) on %s: ", name.substring(0, 1).toUpperCase() + name.substring(1), days[d]);

					// insert into right position
					workingHours[i][d] = input.nextInt();

				}
			}


		}

		System.out.println();
}
}
