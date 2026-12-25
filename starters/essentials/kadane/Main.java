import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();

        long ending = a[0], best = ending;
        for (int i = 1; i < n; i++) {
            ending = Math.max(a[i], ending + a[i]);
            best = Math.max(best, ending);
        }
        System.out.println(best);
    }
}
