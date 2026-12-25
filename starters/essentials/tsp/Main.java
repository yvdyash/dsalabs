import java.util.*;

public class Main {
    static int n;
    static int[] x, y, order;

    static int distanceTo(int i, int j) {
        return Math.abs(x[i] - x[j]) + Math.abs(y[i] - y[j]);
    }

    static void swap(int i, int j) {
        int temp = order[i];
        order[i] = order[j];
        order[j] = temp;
    }

    static int solve(int d, int last) {
        if (d == n) return distanceTo(last, n);
        int best = Integer.MAX_VALUE;
        for (int i = d; i < n; i++) {
            swap(d, i);
            int j = order[d];
            int cost = distanceTo(last, j);
            best = Math.min(best, cost + solve(d + 1, j));
            swap(d, i);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        n = in.nextInt();
        x = new int[n + 1];
        y = new int[n + 1];
        order = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        if (in.nextInt() != n) return;
        for (int i = 0; i < n; i++) {
            y[i] = in.nextInt();
            order[i] = i;
        }
        System.out.println(solve(0, n));
    }
}
