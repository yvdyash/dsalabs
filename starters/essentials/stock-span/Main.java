import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();

        Deque<Integer> days = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!days.isEmpty() && a[days.peek()] <= a[i]) days.pop();
            int barrier = days.isEmpty() ? -1 : days.peek();
            System.out.print((i - barrier) + " ");
            days.push(i);
        }
    }
}
