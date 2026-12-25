import java.util.Scanner;

public class Main {
    static long cost(int i, long[] height) {
        if (i == 0) return 0;
        long best = cost(i - 1, height) + Math.abs(height[i] - height[i - 1]);
        if (i >= 2) {
            long two = cost(i - 2, height) + Math.abs(height[i] - height[i - 2]);
            best = Math.min(best, two);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int n = input.nextInt();
        if (n < 2 || n > 25) throw new IllegalArgumentException("n must be 2–25");
        long[] height = new long[n];
        for (int i = 0; i < n; i++) height[i] = input.nextLong();
        System.out.println(cost(n - 1, height));
    }
}
