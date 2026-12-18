import java.util.Scanner;

public class Main {
  public static void main(String[] args) {
    System.out.println("Infix to Postfix Converter");
    System.out.println();

    // test case
    InfixToPostfix.convert("A + B * C");
    InfixToPostfix.convert("( A + B ) * C - D");

    System.out.println();

    // test with user input

    System.out.println("NOTE: Expression should have spaces between each character. Eg. A + B");
    System.out.println();

    try(Scanner input = new Scanner(System.in)) {
      // take user input
      String expression = input.nextLine().trim();

      System.out.println("Postfix Result");
      System.out.println("--------------");
      InfixToPostfix.convert(expression);
    }

  }
}
