import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();

        int low = 0, mid = 0, high = n - 1;
        while (mid <= high) {
            int x = a[mid];
            if (x == 0) {
                a[mid++] = a[low];
                a[low++] = x;
            } else if (x == 1) {
                mid++;
            } else {
                a[mid] = a[high];
                a[high--] = x;
            }
        }
        for (int x : a) System.out.print(x + " ");
    }
}
