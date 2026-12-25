import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int target = in.nextInt();

        Map<Long, Integer> seen = new HashMap<>();
        for (int i = 0; i < n; i++) {
            long need = (long)target - a[i];
            if (seen.containsKey(need)) {
                System.out.println(seen.get(need) + " " + i);
                return;
            }
            seen.putIfAbsent((long)a[i], i);
        }
        System.out.println(-1);
    }
}
