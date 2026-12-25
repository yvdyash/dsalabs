import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int budget = in.nextInt();

        int left = 0, best = 0;
        long sum = 0;
        for (int right = 0; right < n; right++) {
            sum += a[right];
            while (sum > budget) sum -= a[left++];
            best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
    }
}
