import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int k = in.nextInt();

        Deque<Integer> q = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (!q.isEmpty() && q.peekFirst() <= i - k) q.removeFirst();
            while (!q.isEmpty() && a[q.peekLast()] <= a[i]) q.removeLast();
            q.addLast(i);
            if (i >= k - 1) System.out.print(a[q.peekFirst()] + " ");
        }
    }
}
