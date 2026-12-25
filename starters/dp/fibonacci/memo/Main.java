import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static long fib(int n, long[] memo) {
        if (n < 2) return n;
        if (memo[n] != -1) return memo[n];
        return memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int n = input.nextInt();
        if (n < 0 || n > 92) throw new IllegalArgumentException("n must be 0–92");
        long[] memo = new long[n + 1];
        Arrays.fill(memo, -1);
        System.out.println(fib(n, memo));
    }
}
