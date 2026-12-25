import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();

        int write = 0;
        for (int x : a) {
            if (write == 0 || x != a[write - 1]) a[write++] = x;
        }
        System.out.println(write);
        for (int i = 0; i < write; i++) System.out.print(a[i] + " ");
    }
}
