import java.util.*;

public class Main {
    static void swap(int[] a, int i, int j) {
        int temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }

    static void visit(int[] a, int d) {
        if (d == a.length) {
            for (int x : a) System.out.print(x + " ");
            System.out.println();
            return;
        }
        for (int i = d; i < a.length; i++) {
            swap(a, d, i);
            visit(a, d + 1);
            swap(a, d, i);
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int[] a = new int[in.nextInt()];
        for (int i = 0; i < a.length; i++) a[i] = in.nextInt();
        visit(a, 0);
    }
}
