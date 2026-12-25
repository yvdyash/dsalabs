import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static long ways(int n, long[] memo) {
        if (n < 2) return 1;
        if (memo[n] != -1) return memo[n];
        return memo[n] = ways(n - 1, memo) + ways(n - 2, memo);
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int n = input.nextInt();
        if (n < 0 || n > 45) throw new IllegalArgumentException("n must be 0–45");
        long[] memo = new long[n + 1];
        Arrays.fill(memo, -1);
        System.out.println(ways(n, memo));
    }
}
