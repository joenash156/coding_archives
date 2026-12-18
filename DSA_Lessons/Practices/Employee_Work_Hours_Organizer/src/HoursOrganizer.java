import java.util.Scanner;

public class HoursOrganizer {
	public static void main(String[] args) throws Exception {
		System.out.println();

		System.out.println("Welcome to THE EMPLOYEE WORKING HOURS ORGANIZER");
		System.out.println("===============================================");
		System.out.println();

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
			int[] totalWeeklyHours = new int[numberOfEmployees];

			// get the names and corresponding details
			for(int i = 0; i < names.length; i++) {
				System.out.printf("Enter the name of employee #%d: ", i + 1);
				String name = input.next();
				input.nextLine();
				names[i] = name;

				System.out.println();

				int totalHours = 0;
				// get the working hours
				for(String day : days) {
					System.out.printf("Enter %s's working hour(s) on %s: ", name.substring(0, 1).toUpperCase() + name.substring(1), day);

					// accumulate the working hours
					totalHours += input.nextInt();

				}

				// insert the total weekly hours
				totalWeeklyHours[i] = totalHours;
				System.out.println();
			}

			// arrange the names and hours in increasing order of total hours
			for(int i = 0; i < totalWeeklyHours.length - 1; i++) {
				for(int j = 0; j < totalWeeklyHours.length - i - 1; j++) {

					// make comparisons
					if(totalWeeklyHours[j] > totalWeeklyHours[j + 1]) {

						// have a container for temporary values
						int tempHour = totalWeeklyHours[j];
						String tempName = names[j];

						// do a swap of values at index
						totalWeeklyHours[j] = totalWeeklyHours[j + 1];
						names[j] = names[j + 1];

						totalWeeklyHours[j + 1] = tempHour;
						names[j + 1] = tempName;

					}
				}
			}

			System.out.println();
			System.out.println("--- Employees and their Total Weekly Working Hours ---");
			System.out.println();

			// display the names and hours in increasing order of total hours
			for(int i = 0; i < totalWeeklyHours.length; i++) {
				System.out.printf("%s worked for: %d hours %n", names[i].substring(0, 1).toUpperCase() + names[i].substring(1), totalWeeklyHours[i]);
			}


		}

		System.out.println();
	}
}
