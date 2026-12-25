import java.util.Arrays;
import java.util.Scanner;

public class Main {
    static long cost(int i, long[] height, long[] memo) {
        if (i == 0) return 0;
        if (memo[i] != -1) return memo[i];
        long best = cost(i - 1, height, memo) + Math.abs(height[i] - height[i - 1]);
        if (i >= 2) {
            long two = cost(i - 2, height, memo) + Math.abs(height[i] - height[i - 2]);
            best = Math.min(best, two);
        }
        return memo[i] = best;
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int n = input.nextInt();
        if (n < 2 || n > 500) throw new IllegalArgumentException("n must be 2–500");
        long[] height = new long[n];
        for (int i = 0; i < n; i++) height[i] = input.nextLong();
        long[] memo = new long[n];
        Arrays.fill(memo, -1);
        System.out.println(cost(n - 1, height, memo));
    }
}
