import java.util.Scanner;

public class App {
    public static void main(String[] args) throws Exception {
		System.out.println(); // print a new line
		
    System.out.println("Welcome to the STUDENTS QUIZ SCORE RANKER!");
    System.out.println("==========================================");
		System.out.println(); // print a new line

		// use try-with-resources for scanner
		try(Scanner input = new Scanner(System.in)) {
			System.out.print("Enter the number of students in the class: ");
			int numberOfStudents = input.nextInt();
			// input.nextLine();
			
			System.out.printf("There are %d students in the class %n", numberOfStudents);
			System.out.println(); // print a new line
			
			// create an array for the students and their scores
			String[] students = new String[numberOfStudents];
			double[] scores = new double[numberOfStudents];
			
			
			for(int i = 0; i < students.length; i++) {
				// take the name of student
				System.out.printf("Enter the name of student #%d: ", i + 1);
				String studentName = input.next();
				input.nextLine();
				students[i] = studentName;
				
				// take the score of student
				System.out.printf("Enter the score of %s: ", studentName.substring(0, 1).toUpperCase() + studentName.substring(1));
				scores[i] = input.nextInt();
				
				System.out.println(); // print a new line
				
			}
			
			// print out the scores and names
			System.out.print("--- Names and Scores of students ---");
			System.out.println(); // print a new line
			
			double tempScore;
			String tempName;
			// sort in descending order along with student name
			for(int i = 0; i < numberOfStudents; i++) {
				for(int j = i + 1; j < numberOfStudents; j++) {
					
					tempName = students[i];
					tempScore = scores[i];
					
					// compare
					if(scores[j] > scores[i]) {
						students[i] = students[j];
						scores[i] = scores[j];
						
						scores[j] = tempScore;
						students[j] = tempName;
					}
				}
			}
			
			
			System.out.println("Student				Total Quiz Score");
			for(int i = 0; i < students.length; i++) {
				System.out.printf("%s				%.2f %n", students[i].substring(0, 1).toUpperCase() + students[i].substring(1), scores[i]);
			}
			
			
		}
		
		
		System.out.println(); // print a new line
    }
}
