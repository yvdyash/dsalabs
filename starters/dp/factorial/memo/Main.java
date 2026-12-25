import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static long factorial(int n, long[] memo) {
        if (n == 0) return 1;
        if (memo[n] != -1) return memo[n];
        return memo[n] = n * factorial(n - 1, memo);
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int n = input.nextInt();
        if (n < 0 || n > 20) throw new IllegalArgumentException("n must be 0–20");
        long[] memo = new long[n + 1];
        Arrays.fill(memo, -1);
        System.out.println(factorial(n, memo));
    }
}
