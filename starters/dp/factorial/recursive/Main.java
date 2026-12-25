import java.util.Scanner;

public class Main {
    static long factorial(int n) {
        if (n == 0) return 1;
        return n * factorial(n - 1);
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int n = input.nextInt();
        if (n < 0 || n > 20) throw new IllegalArgumentException("n must be 0–20");
        System.out.println(factorial(n));
    }
}
