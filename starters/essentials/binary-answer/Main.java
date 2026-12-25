import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int limit = in.nextInt();

        long low = 0, high = 0;
        for (int x : a) {
            low = Math.max(low, x);
            high += x;
        }
        while (low < high) {
            long capacity = low + (high - low) / 2;
            long load = 0;
            int days = 1;
            for (int x : a) {
                if (load + x > capacity) {
                    days++;
                    load = 0;
                }
                load += x;
            }
            if (days <= limit) high = capacity;
            else low = capacity + 1;
        }
        System.out.println(low);
    }
}
