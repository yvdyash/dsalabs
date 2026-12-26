import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();

        Deque<Integer> bars = new ArrayDeque<>();
        long best = 0;
        for (int i = 0; i <= n; i++) {
            // At the end, close every rectangle still open.
            while (!bars.isEmpty() && (i == n || a[bars.peek()] >= a[i])) {
                long height = a[bars.pop()];
                int left = bars.isEmpty() ? 0 : bars.peek() + 1;
                best = Math.max(best, height * (i - left));
            }
            if (i < n) bars.push(i);
        }
        System.out.println(best);
    }
}
